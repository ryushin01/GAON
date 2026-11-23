#!/usr/bin/env python3
"""웹 데모 배포 산출물에 sitemap.xml과 공유용 og-image.png(1200x630)를 만듭니다.

사용법: python scripts/generate-seo.py <산출물 폴더>   (예: site)
외부 요청이 없고 저장소의 로고 자산(assets/brand/spectrum-mark.png)과 글꼴만 씁니다.
공개 주소는 /GAON/ 하위 경로입니다. 루트 robots.txt는 둘 수 없어 만들지 않습니다.
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

BASE_URL = "https://ryushin01.github.io/GAON/"
# 산출물에 실제로 있을 때만 sitemap에 올리는 정적 페이지입니다.
STATIC_PAGES = ["privacy.html"]
ROOT = Path(__file__).resolve().parent.parent
INK = (11, 11, 11)
WHITE = (250, 250, 250)
MUTED = (170, 170, 170)


def write_sitemap(out):
    urls = [BASE_URL] + [BASE_URL + page for page in STATIC_PAGES if (out / page).exists()]
    body = "\n".join(f"  <url><loc>{url}</loc></url>" for url in urls)
    (out / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        f'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{body}\n</urlset>\n',
        encoding="utf-8",
    )


def write_og_image(out):
    img = Image.new("RGB", (1200, 630), INK)
    mark = Image.open(ROOT / "assets" / "brand" / "spectrum-mark.png").convert("RGBA").resize((460, 460), Image.LANCZOS)
    img.paste(mark, (90, 85), mark)
    draw = ImageDraw.Draw(img)
    fonts = ROOT / "assets" / "fonts"
    title = ImageFont.truetype(str(fonts / "LINESeedKR-Bold.ttf"), 150)
    sub = ImageFont.truetype(str(fonts / "LINESeedKR-Regular.ttf"), 38)
    draw.text((600, 200), "GAON", font=title, fill=WHITE)
    draw.text((606, 400), "Hi-Res FLAC 음악 스트리밍", font=sub, fill=MUTED)
    draw.text((606, 456), "손실 압축 없이 원음 그대로", font=sub, fill=MUTED)
    img.save(out / "og-image.png", optimize=True)


def main():
    if len(sys.argv) != 2:
        sys.exit("사용법: python scripts/generate-seo.py <산출물 폴더>")
    out = Path(sys.argv[1])
    out.mkdir(parents=True, exist_ok=True)
    write_sitemap(out)
    write_og_image(out)
    print(f"OK: {out}/sitemap.xml, {out}/og-image.png")


if __name__ == "__main__":
    main()
