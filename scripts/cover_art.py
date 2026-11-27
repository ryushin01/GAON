"""장르·분위기에 맞춘 앨범 커버(글자 없는 정사각형 그림)를 그립니다.

모두 코드로 직접 그리고 스톡 사진·그림을 쓰지 않습니다. 앨범마다 색(album["colors"])과 씨앗이 달라
같은 장르라도 모양·배치·질감이 다르게 나옵니다. 「빛」처럼 디스크를 따로 디자인한 앨범은 disc_labels.cover_for가 맡습니다.
"""
from __future__ import annotations

import math
import random

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

SIZE = 1024


def rgb(value: str) -> tuple[int, int, int]:
    return tuple(int(value[i:i + 2], 16) for i in (1, 3, 5))


def mix(a, b, t: float):
    return tuple(int(a[i] * (1 - t) + b[i] * t) for i in range(3))


def gradient(a, b, *, angle: float = 0.6, power: float = 1.2) -> Image.Image:
    y, x = np.mgrid[0:SIZE, 0:SIZE] / SIZE
    t = np.clip((x * math.cos(angle) + y * math.sin(angle)) / (abs(math.cos(angle)) + abs(math.sin(angle))), 0, 1) ** power
    arr = np.array(a)[None, None, :] * (1 - t[..., None]) + np.array(b)[None, None, :] * t[..., None]
    return Image.fromarray(np.uint8(arr))


def grain(img: Image.Image, rng: random.Random, amount: float = 6.0) -> Image.Image:
    noise = np.random.default_rng(rng.randint(0, 2**31)).normal(0, amount, (SIZE, SIZE, 1))
    return Image.fromarray(np.uint8(np.clip(np.asarray(img.convert("RGB"), np.float32) + noise, 0, 255)))


def radial(a, b, cx: float, cy: float, radius: float) -> Image.Image:
    y, x = np.mgrid[0:SIZE, 0:SIZE] / SIZE
    t = np.clip(np.hypot(x - cx, y - cy) / radius, 0, 1) ** 1.3
    arr = np.array(a)[None, None, :] * (1 - t[..., None]) + np.array(b)[None, None, :] * t[..., None]
    return Image.fromarray(np.uint8(arr))


def overlay(base: Image.Image, draw_fn, blur: float = 0.0) -> Image.Image:
    layer = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    draw_fn(ImageDraw.Draw(layer), layer)
    if blur:
        layer = layer.filter(ImageFilter.GaussianBlur(blur))
    return Image.alpha_composite(base.convert("RGBA"), layer)


def ballad(a, b, rng):
    """발라드: 부드러운 빛망울(보케)과 번지는 큰 원."""
    base = gradient(mix(a, (0, 0, 0), 0.2), mix(b, a, 0.35), angle=rng.uniform(0.9, 1.6))

    def bokeh(d, _):
        for _ in range(26):
            r = rng.randint(20, 120)
            x, y = rng.randint(0, SIZE), rng.randint(0, SIZE)
            d.ellipse((x - r, y - r, x + r, y + r), fill=(*mix(b, (255, 255, 255), rng.random() * 0.6), rng.randint(30, 110)))
    base = overlay(base, bokeh, blur=14)
    r = rng.randint(220, 320)
    cx, cy = rng.randint(380, 640), rng.randint(360, 600)
    return overlay(base, lambda d, _: d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(*mix(b, (255, 255, 255), 0.5), 120)), blur=40)


def rock(a, b, rng):
    """록: 대비가 센 사선 띠와 찢긴 듯한 조각."""
    base = Image.new("RGB", (SIZE, SIZE), mix(a, (0, 0, 0), 0.55))

    def slashes(d, _):
        angle = rng.uniform(-0.7, -0.35)
        for i in range(rng.randint(4, 7)):
            off = rng.randint(-600, 900)
            w = rng.randint(30, 160)
            color = b if i % 2 == 0 else (236, 232, 224)
            pts = [(off, 0), (off + w, 0), (off + w + SIZE * math.tan(-angle), SIZE), (off + SIZE * math.tan(-angle), SIZE)]
            d.polygon(pts, fill=(*color, rng.randint(150, 240)))
        for _ in range(9):
            x, y = rng.randint(0, SIZE), rng.randint(0, SIZE)
            pts = [(x + rng.randint(-160, 160), y + rng.randint(-160, 160)) for _ in range(5)]
            d.polygon(pts, fill=(0, 0, 0, rng.randint(80, 170)))
    return grain(overlay(base, slashes), rng, 14)


def hiphop(a, b, rng):
    """힙합: 굵은 블록과 망점(하프톤) 원."""
    base = Image.new("RGB", (SIZE, SIZE), mix(b, (255, 255, 255), 0.25))

    def blocks(d, _):
        for _ in range(4):
            x0, y0 = rng.randint(-100, 700), rng.randint(-100, 700)
            d.rectangle((x0, y0, x0 + rng.randint(220, 520), y0 + rng.randint(120, 380)), fill=(*a, 235))
        cx, cy, r = rng.randint(300, 720), rng.randint(300, 720), rng.randint(220, 340)
        step = 26
        for gx in range(0, SIZE, step):
            for gy in range(0, SIZE, step):
                dist = math.hypot(gx - cx, gy - cy)
                if dist < r:
                    dot = (1 - dist / r) * step * 0.55
                    d.ellipse((gx - dot, gy - dot, gx + dot, gy + dot), fill=(20, 20, 20, 230))
    return grain(overlay(base, blocks), rng, 8)


def rnb(a, b, rng):
    """R&B: 겹겹이 흐르는 물결 선과 보랏빛 노을."""
    base = gradient(a, mix(b, a, 0.2), angle=1.57, power=0.9)

    def waves(d, _):
        phase, amp = rng.uniform(0, 6), rng.uniform(30, 70)
        for i in range(34):
            y0 = 120 + i * 24
            pts = [(x, y0 + amp * math.sin(x / rng.uniform(120, 180) + phase + i * 0.18)) for x in range(-20, SIZE + 40, 16)]
            d.line(pts, fill=(*mix(b, (255, 255, 255), 0.35), 70 + i * 5), width=4)
    return overlay(base, waves, blur=1.2)


def jazz(a, b, rng):
    """재즈: 평평한 색면, 가는 선, 기울어진 사각형(블루 노트풍 구성)."""
    base = Image.new("RGB", (SIZE, SIZE), mix(a, (10, 10, 18), 0.35))

    def blocks(d, _):
        split = rng.randint(380, 640)
        d.rectangle((0, split, SIZE, SIZE), fill=(*b, 255))
        for i in range(rng.randint(3, 6)):
            x = rng.randint(80, 900)
            d.rectangle((x, rng.randint(60, 300), x + rng.randint(10, 60), rng.randint(500, 960)), fill=(*mix(a, (255, 255, 255), 0.75), 220))
        d.line((0, split - 30, SIZE, split - 30), fill=(240, 236, 228, 255), width=4)
        cx, cy = rng.randint(250, 780), rng.randint(200, 420)
        d.ellipse((cx - 90, cy - 90, cx + 90, cy + 90), outline=(240, 236, 228, 255), width=6)
    return grain(overlay(base, blocks), rng, 5)


def classical(a, b, rng):
    """클래식: 대리석 결과 금빛 호."""
    y, x = np.mgrid[0:SIZE, 0:SIZE] / SIZE
    seed = rng.uniform(0, 10)
    vein = np.sin((x * 6 + y * 3 + np.sin(y * 9 + seed) * 1.6 + np.sin(x * 13 + seed) * 0.5) * math.pi)
    t = (np.abs(vein) ** 0.35)[..., None]
    light = np.array(mix(b, (250, 246, 238), 0.7))
    dark = np.array(mix(a, (60, 52, 44), 0.4))
    base = Image.fromarray(np.uint8(light * t + dark * (1 - t) * 0.25 + light * (1 - t) * 0.75))

    def arcs(d, _):
        cx, cy = rng.randint(300, 720), rng.randint(300, 720)
        gold = (196, 160, 92)
        for i in range(5):
            r = 120 + i * 70
            start = rng.randint(0, 360)
            d.arc((cx - r, cy - r, cx + r, cy + r), start, start + rng.randint(90, 220), fill=(*gold, 220), width=5)
    return overlay(base, arcs)


def electronic(a, b, rng):
    """일렉트로닉: 원근 격자 위 네온 동심원."""
    base = gradient((6, 6, 16), mix(a, (0, 0, 0), 0.3), angle=1.57)

    def grid(d, _):
        horizon = rng.randint(480, 620)
        for i in range(-12, 13):
            d.line((SIZE / 2 + i * 30, horizon, SIZE / 2 + i * 160, SIZE), fill=(*b, 150), width=2)
        y, step = horizon, 8
        while y < SIZE:
            d.line((0, y, SIZE, y), fill=(*b, 120), width=2)
            step *= 1.35
            y += step
        cx, cy = SIZE / 2 + rng.randint(-120, 120), horizon - rng.randint(120, 220)
        for i in range(7):
            r = 40 + i * 34
            d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=(*mix(b, (255, 255, 255), i / 10), 230 - i * 22), width=4)
    glow = overlay(base, grid, blur=6)
    return overlay(glow, grid)


def indie(a, b, rng):
    """인디: 리소그래프처럼 어긋난 두 색 도형과 종이 질감."""
    paper = (238, 232, 218)
    base = Image.new("RGB", (SIZE, SIZE), paper)

    def shapes(d, _):
        for color, shift in ((b, 0), (a, 14)):
            for _ in range(3):
                kind = rng.choice(["circle", "rect", "tri"])
                x, y, s = rng.randint(100, 760), rng.randint(100, 760), rng.randint(160, 340)
                fill = (*color, 200)
                if kind == "circle":
                    d.ellipse((x + shift, y + shift, x + s + shift, y + s + shift), fill=fill)
                elif kind == "rect":
                    d.rectangle((x + shift, y + shift, x + s + shift, y + s * 0.7 + shift), fill=fill)
                else:
                    d.polygon([(x + shift, y + s + shift), (x + s / 2 + shift, y + shift), (x + s + shift, y + s + shift)], fill=fill)
    return grain(overlay(base, shapes), rng, 10)


def ost(a, b, rng):
    """OST: 겹친 산 능선과 지평선 위 해(영화의 한 장면처럼)."""
    base = gradient(mix(b, (255, 255, 255), 0.2), a, angle=1.57, power=1.4)

    def scene(d, _):
        sx, sy, sr = rng.randint(300, 720), rng.randint(330, 470), rng.randint(70, 120)
        d.ellipse((sx - sr, sy - sr, sx + sr, sy + sr), fill=(255, 244, 224, 230))
        for layer in range(4):
            top = 480 + layer * 90
            pts = [(0, SIZE)]
            for x in range(0, SIZE + 64, 64):
                pts.append((x, top + 60 * math.sin(x / rng.uniform(90, 160) + layer * 2 + rng.random())))
            pts.append((SIZE, SIZE))
            d.polygon(pts, fill=(*mix(a, (0, 0, 0), 0.2 + layer * 0.18), 255))
    return grain(overlay(base, scene), rng, 4)


def folk(a, b, rng):
    """포크: 흙빛 바탕 위 손으로 그린 듯한 잎과 줄기."""
    base = gradient(mix(b, (240, 230, 210), 0.5), mix(a, (90, 70, 40), 0.3), angle=1.2)

    def leaves(d, _):
        for _ in range(rng.randint(5, 9)):
            x0, y0 = rng.randint(80, 940), SIZE
            x1, y1 = x0 + rng.randint(-200, 200), rng.randint(200, 600)
            d.line((x0, y0, x1, y1), fill=(*mix(a, (40, 40, 20), 0.4), 200), width=5)
            for k in range(6):
                t = (k + 1) / 7
                px, py = x0 + (x1 - x0) * t, y0 + (y1 - y0) * t
                side = 1 if k % 2 else -1
                x_end = px + side * 90
                d.ellipse((min(px, x_end), py - 22, max(px, x_end), py + 22), fill=(*mix(a, b, rng.random() * 0.5), 210))
    return grain(overlay(base, leaves), rng, 9)


def citypop(a, b, rng):
    """시티팝: 줄무늬 석양과 수평선, 반사."""
    base = gradient(mix(b, (255, 200, 160), 0.3), a, angle=1.57, power=0.8)

    def sunset(d, _):
        cx, cy, r = SIZE / 2 + rng.randint(-80, 80), rng.randint(420, 520), rng.randint(180, 240)
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(255, 214, 150, 255))
        for i in range(6):
            y = cy + i * 26 - 10
            d.rectangle((cx - r, y, cx + r, y + 6 + i * 2), fill=(*a, 255))
        horizon = cy + r - 20
        d.rectangle((0, horizon, SIZE, SIZE), fill=(*mix(a, (0, 30, 60), 0.4), 255))
        for i in range(14):
            y = horizon + 12 + i * 22
            w = r * (1 - i / 16)
            d.line((cx - w, y, cx + w, y), fill=(255, 214, 150, 180 - i * 10), width=4)
    return overlay(base, sunset)


def dance(a, b, rng):
    """댄스: 가운데서 터지는 빛줄기와 반짝이."""
    base = radial(mix(b, (255, 255, 255), 0.4), a, rng.uniform(0.4, 0.6), rng.uniform(0.4, 0.6), 0.9)

    def burst(d, _):
        cx, cy = SIZE / 2, SIZE / 2
        rays = rng.randint(18, 28)
        for i in range(rays):
            ang = i / rays * 2 * math.pi + rng.random() * 0.1
            w = 0.06
            d.polygon([(cx, cy), (cx + 900 * math.cos(ang - w), cy + 900 * math.sin(ang - w)), (cx + 900 * math.cos(ang + w), cy + 900 * math.sin(ang + w))], fill=(255, 255, 255, 46))
        for _ in range(60):
            x, y, s = rng.randint(0, SIZE), rng.randint(0, SIZE), rng.randint(4, 14)
            d.polygon([(x, y - s * 2), (x + s / 2, y), (x, y + s * 2), (x - s / 2, y)], fill=(255, 255, 255, 220))
    return overlay(base, burst)


def lofi(a, b, rng):
    """로파이: 흐린 파스텔 창문과 비, 거친 입자."""
    base = gradient(mix(b, (250, 240, 230), 0.4), mix(a, b, 0.5), angle=1.0)

    def window(d, _):
        x0, y0 = rng.randint(160, 300), rng.randint(140, 260)
        w, h = rng.randint(420, 560), rng.randint(460, 600)
        d.rectangle((x0, y0, x0 + w, y0 + h), fill=(*mix(a, (30, 30, 50), 0.4), 255))
        d.line((x0 + w / 2, y0, x0 + w / 2, y0 + h), fill=(*mix(b, (255, 255, 255), 0.5), 255), width=10)
        d.line((x0, y0 + h / 2, x0 + w, y0 + h / 2), fill=(*mix(b, (255, 255, 255), 0.5), 255), width=10)
        d.rectangle((x0, y0, x0 + w, y0 + h), outline=(*mix(b, (255, 255, 255), 0.5), 255), width=14)
        for _ in range(70):
            x, y = rng.randint(x0, x0 + w), rng.randint(y0, y0 + h)
            d.line((x, y, x - 6, y + 26), fill=(220, 230, 255, 120), width=2)
    return grain(overlay(base, window, blur=1.5), rng, 16)


def ambient(a, b, rng):
    """앰비언트: 천천히 번지는 안개와 수평선."""
    base = gradient(a, mix(b, (255, 255, 255), 0.2), angle=1.57, power=1.6)

    def mist(d, _):
        cx, cy, r = rng.randint(300, 720), rng.randint(260, 420), rng.randint(90, 150)
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(*mix(b, (255, 255, 255), 0.7), 200))
        for _ in range(9):
            y = rng.randint(380, 980)
            d.ellipse((-200, y - 50, SIZE + 200, y + 50), fill=(*mix(a, (255, 255, 255), 0.8), rng.randint(50, 120)))
    return overlay(base, mist, blur=24)


def synthpop(a, b, rng):
    """신스팝: 줄무늬 해와 크롬 띠."""
    base = gradient((20, 10, 40), mix(a, (40, 0, 60), 0.3), angle=1.57)

    def sun(d, _):
        cx, cy, r = SIZE / 2, rng.randint(400, 500), rng.randint(220, 280)
        for i in range(r * 2):
            y = cy - r + i
            if (i // 18) % 3 == 2 and i > r * 0.8:
                continue
            half = math.sqrt(max(0, r * r - (y - cy) ** 2))
            d.line((cx - half, y, cx + half, y), fill=(*mix((255, 220, 120), b, i / (r * 2)), 255))
        for i in range(5):
            y = cy + r + 40 + i * 40
            d.rectangle((0, y, SIZE, y + 8 + i * 3), fill=(*mix(b, (255, 255, 255), 0.5), 180))
    return overlay(base, sun)


def watercolor(a, b, rng):
    """발라드 변형: 번지는 물감 얼룩 여러 겹."""
    base = Image.new("RGB", (SIZE, SIZE), mix(b, (255, 255, 255), 0.55))

    def washes(d, _):
        for i in range(9):
            r = rng.randint(140, 320)
            x, y = rng.randint(80, 940), rng.randint(80, 940)
            color = mix(a, b, rng.random())
            d.ellipse((x - r, y - r * 0.8, x + r, y + r * 0.8), fill=(*color, rng.randint(60, 130)))
    return grain(overlay(base, washes, blur=26), rng, 4)


def moon_horizon(a, b, rng):
    """발라드·앰비언트 변형: 큰 달과 잔잔한 물."""
    base = gradient(mix(a, (0, 0, 0), 0.3), mix(b, a, 0.5), angle=1.57, power=1.2)

    def moon(d, _):
        cx, cy, r = rng.randint(360, 660), rng.randint(280, 420), rng.randint(110, 170)
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(*mix(b, (255, 255, 255), 0.75), 255))
        water = rng.randint(600, 700)
        d.rectangle((0, water, SIZE, SIZE), fill=(*mix(a, (0, 0, 0), 0.45), 255))
        for i in range(18):
            y = water + 10 + i * 20
            w = r * (1.1 - i / 22) * rng.uniform(0.7, 1.1)
            d.line((cx - w, y, cx + w, y), fill=(*mix(b, (255, 255, 255), 0.6), 200 - i * 9), width=3)
    return overlay(base, moon)


def shatter(a, b, rng):
    """록 변형: 가운데서 갈라지는 금과 굵은 고리."""
    base = radial(mix(b, (255, 255, 255), 0.2), mix(a, (0, 0, 0), 0.6), 0.5, 0.5, 0.7)

    def cracks(d, _):
        cx, cy = rng.randint(380, 640), rng.randint(380, 640)
        for i in range(rng.randint(14, 22)):
            ang = rng.uniform(0, 2 * math.pi)
            x, y = cx, cy
            for _ in range(6):
                nx, ny = x + math.cos(ang) * rng.randint(60, 140), y + math.sin(ang) * rng.randint(60, 140)
                d.line((x, y, nx, ny), fill=(10, 10, 10, 230), width=rng.randint(3, 8))
                x, y, ang = nx, ny, ang + rng.uniform(-0.5, 0.5)
        for k in range(3):
            r = 160 + k * 120
            d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=(*b, 160), width=14 - k * 4)
    return grain(overlay(base, cracks), rng, 12)


def graffiti(a, b, rng):
    """힙합 변형: 비스듬한 굵은 붓 자국과 흘러내린 물감."""
    base = Image.new("RGB", (SIZE, SIZE), mix(a, (30, 30, 30), 0.5))

    def paint(d, _):
        for i in range(5):
            y = rng.randint(120, 860)
            color = b if i % 2 == 0 else mix(b, (255, 255, 255), 0.6)
            d.polygon([(-40, y), (SIZE + 40, y - rng.randint(60, 200)), (SIZE + 40, y - rng.randint(0, 40) + 90), (-40, y + 90)], fill=(*color, 220))
            for _ in range(5):
                x = rng.randint(40, 980)
                d.rectangle((x, y + 60, x + 10, y + 60 + rng.randint(60, 220)), fill=(*color, 200))
    return grain(overlay(base, paint), rng, 10)


def orbs(a, b, rng):
    """R&B 변형: 겹친 매끈한 빛의 구."""
    base = gradient(mix(a, (0, 0, 0), 0.35), a, angle=0.8)

    def glow(d, _):
        for i in range(3):
            r = rng.randint(200, 340)
            x, y = rng.randint(200, 820), rng.randint(200, 820)
            d.ellipse((x - r, y - r, x + r, y + r), fill=(*mix(b, (255, 200, 230), i / 3), 150))
    return overlay(base, glow, blur=50)


def tiles(a, b, rng):
    """재즈 변형: 서로 다른 색의 사각 타일과 굵은 선."""
    base = Image.new("RGB", (SIZE, SIZE), (18, 18, 22))

    def grid(d, _):
        n = rng.choice([3, 4])
        cell = SIZE // n
        palette = [a, b, mix(a, b, 0.5), (236, 230, 216), mix(b, (0, 0, 0), 0.4)]
        for i in range(n):
            for j in range(n):
                if rng.random() < 0.8:
                    d.rectangle((i * cell + 8, j * cell + 8, (i + 1) * cell - 8, (j + 1) * cell - 8), fill=(*rng.choice(palette), 255))
        d.line((0, rng.randint(100, 900), SIZE, rng.randint(100, 900)), fill=(236, 230, 216, 255), width=10)
    return grain(overlay(base, grid), rng, 5)


def arches(a, b, rng):
    """클래식 변형: 금빛 아치가 이어진 회랑."""
    base = gradient(mix(b, (250, 244, 232), 0.5), mix(a, (40, 30, 20), 0.4), angle=1.57, power=1.3)

    def colonnade(d, _):
        n = rng.choice([3, 4, 5])
        w = SIZE / n
        top = rng.randint(220, 380)
        for i in range(n):
            x0 = i * w + w * 0.15
            x1 = (i + 1) * w - w * 0.15
            d.rectangle((x0, top + (x1 - x0) / 2, x1, SIZE), fill=(*mix(a, (0, 0, 0), 0.35), 235))
            d.pieslice((x0, top, x1, top + (x1 - x0)), 180, 360, fill=(*mix(a, (0, 0, 0), 0.35), 235))
            d.arc((x0 - 10, top - 10, x1 + 10, top + (x1 - x0) + 10), 180, 360, fill=(196, 160, 92, 255), width=6)
    return grain(overlay(base, colonnade), rng, 5)


def staff(a, b, rng):
    """클래식 변형: 오선과 흩어진 음표 점."""
    base = Image.new("RGB", (SIZE, SIZE), mix(b, (248, 242, 230), 0.7))

    def lines(d, _):
        for g in range(3):
            top = 180 + g * 260
            for k in range(5):
                y = top + k * 22
                d.line((60, y, SIZE - 60, y + rng.randint(-20, 20)), fill=(*mix(a, (20, 20, 20), 0.4), 200), width=3)
            for _ in range(rng.randint(6, 12)):
                x, y = rng.randint(80, 940), top + rng.randint(-20, 110)
                d.ellipse((x - 14, y - 10, x + 14, y + 10), fill=(*a, 255))
                d.line((x + 13, y, x + 13, y - 80), fill=(*a, 255), width=4)
    return grain(overlay(base, lines), rng, 4)


def equalizer(a, b, rng):
    """일렉트로닉 변형: 빛나는 이퀄라이저 막대."""
    base = gradient((8, 8, 18), mix(a, (0, 0, 0), 0.5), angle=1.57)

    def bars(d, _):
        n = rng.choice([16, 24, 32])
        w = SIZE / n
        for i in range(n):
            h = abs(math.sin(i * 0.4 + rng.random())) * rng.uniform(250, 700) + 60
            color = mix(b, (255, 255, 255), i / n * 0.5)
            d.rectangle((i * w + 4, SIZE / 2 - h / 2, (i + 1) * w - 4, SIZE / 2 + h / 2), fill=(*color, 220))
    glow = overlay(base, bars, blur=10)
    return overlay(glow, bars)


def collage(a, b, rng):
    """인디 변형: 찢은 종이 띠를 겹친 콜라주."""
    base = Image.new("RGB", (SIZE, SIZE), (232, 226, 210))

    def strips(d, _):
        for i in range(7):
            y = rng.randint(0, SIZE)
            h = rng.randint(60, 200)
            color = [a, b, mix(a, b, 0.5), (40, 40, 40)][i % 4]
            pts = [(x, y + rng.randint(-12, 12)) for x in range(-20, SIZE + 40, 40)] + [(x, y + h + rng.randint(-12, 12)) for x in range(SIZE + 20, -40, -40)]
            d.polygon(pts, fill=(*color, 215))
    return grain(overlay(base, strips), rng, 12)


def skyline(a, b, rng):
    """OST 변형: 노을 진 도시 실루엣."""
    base = gradient(mix(b, (255, 210, 170), 0.4), mix(a, (0, 0, 0), 0.2), angle=1.57)

    def city(d, _):
        x = 0
        while x < SIZE:
            w, h = rng.randint(40, 110), rng.randint(120, 460)
            d.rectangle((x, SIZE - h, x + w, SIZE), fill=(*mix(a, (0, 0, 0), 0.6), 255))
            for wy in range(SIZE - h + 20, SIZE - 20, 30):
                if rng.random() < 0.3:
                    d.rectangle((x + 10, wy, x + 18, wy + 10), fill=(255, 220, 150, 230))
            x += w + rng.randint(0, 12)
    return overlay(base, city)


def hills(a, b, rng):
    """포크 변형: 굽이진 언덕과 해."""
    base = gradient(mix(b, (255, 244, 220), 0.5), mix(b, a, 0.3), angle=1.57)

    def land(d, _):
        sx, sy = rng.randint(200, 820), rng.randint(180, 340)
        d.ellipse((sx - 90, sy - 90, sx + 90, sy + 90), fill=(255, 236, 190, 255))
        for k in range(4):
            top = 520 + k * 110
            pts = [(0, SIZE)] + [(x, top + 70 * math.sin(x / 210 + k * 1.7 + rng.random())) for x in range(0, SIZE + 40, 40)] + [(SIZE, SIZE)]
            d.polygon(pts, fill=(*mix(a, (30, 50, 20), 0.15 + k * 0.17), 255))
    return grain(overlay(base, land), rng, 7)


VARIANTS = {
    "발라드": ["ballad", "watercolor", "moon_horizon"], "록": ["rock", "shatter"], "힙합": ["hiphop", "graffiti"],
    "R&B": ["rnb", "orbs"], "재즈": ["jazz", "tiles"], "클래식": ["classical", "arches", "staff"],
    "일렉트로닉": ["electronic", "equalizer"], "인디": ["indie", "collage"], "OST": ["ost", "skyline", "moon_horizon"],
    "포크": ["folk", "hills"], "앰비언트": ["ambient", "moon_horizon"],
}


GENRE_ART = {
    "발라드": ballad, "록": rock, "힙합": hiphop, "R&B": rnb, "재즈": jazz, "클래식": classical, "일렉트로닉": electronic,
    "인디": indie, "OST": ost, "포크": folk, "시티팝": citypop, "댄스": dance, "로파이": lofi, "앰비언트": ambient, "신스팝": synthpop,
}


def make_cover(album: dict, seed: int) -> Image.Image:
    """장르에 맞는 그림을 앨범마다 다른 색·씨앗으로 그립니다. 라이브 앨범은 무대 조명 띠를 더합니다."""
    rng = random.Random(seed)
    a, b = rgb(album["colors"][0]), rgb(album["colors"][1])
    # 같은 장르라도 앨범마다 그림 방식이 달라지도록 변형을 돌려 씁니다.
    names = VARIANTS.get(album["genre"])
    draw = globals()[names[seed % len(names)]] if names else GENRE_ART.get(album["genre"], ballad)
    img = draw(a, b, rng).convert("RGB")
    if album.get("albumType") == "라이브":
        def stage(d, _):
            for i in range(4):
                x = 120 + i * 260 + rng.randint(-40, 40)
                d.polygon([(x, 0), (x - 160, SIZE), (x + 160, SIZE)], fill=(255, 250, 230, 34))
        img = overlay(img, stage, blur=18).convert("RGB")
    return img
