GaonEvent.page("B/index", {
  uses: [],
  flip: true,
  lang: "",
  htmlClass: "",
  body: {},
  css: `
:root{--bg:#000;--fg:#e9eef0;--dim:rgba(233,238,240,.55);color-scheme:dark}
html,body{height:100%;margin:0;background:var(--bg);color:var(--fg);overflow:hidden;overscroll-behavior:none;touch-action:none}
#st{position:fixed;inset:0;overflow:hidden;background:var(--bg)}
#st iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;pointer-events:none;will-change:transform,opacity}
#film{opacity:0}
#fx,#lt{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#hint{position:fixed;left:0;right:0;bottom:calc(18px + env(safe-area-inset-bottom,0px));text-align:center;font:500 11px Inter, "GAON Event Sans",system-ui,sans-serif;letter-spacing:.14em;color:var(--dim);transition:opacity .8s;pointer-events:none;padding-inline:max(16px,env(safe-area-inset-left,0px))}
#ui{position:fixed;top:calc(14px + env(safe-area-inset-top,0px));right:calc(14px + env(safe-area-inset-right,0px));z-index:5;display:flex;gap:8px}
#ui button{font:500 12px Inter, "GAON Event Sans",system-ui,sans-serif;color:var(--fg);background:rgba(20,24,28,.55);border:1px solid rgba(233,238,240,.18);border-radius:16px;padding:7px 13px;cursor:pointer;backdrop-filter:blur(6px)}
#ui button.on{background:rgba(233,238,240,.85);color:#111}
#ui button:focus-visible{outline:2px solid var(--fg);outline-offset:2px}
#pv{position:fixed;inset:0;z-index:9;background:rgba(0,0,0,.86);display:none;align-items:center;justify-content:center}
#pv.on{display:flex}
#pvf{width:390px;height:844px;border:0;border-radius:22px;transform-origin:50% 50%;flex:none;background:#000}
@media (hover:none){#pvb{display:none}}
`,
  html: `<div id="st">
  <v-frame id="sea" src="sea.html?embed=1" title="Sea World"></v-frame>
  <v-frame id="film" src="film.html?embed=1" title="Film"></v-frame>
  <canvas id="fx"></canvas>
  <canvas id="lt"></canvas>
</div>
<div id="hint"></div>
<div id="ui"><button id="pvb" type="button"></button></div>
<div id="pv"><v-frame id="pvf" title=""></v-frame></div>`,
  run(window, document) {
const Q = new URLSearchParams(window.location.search);
const PV = Q.has('pv');
const VER = 3;
function setVer(v) {
  try {
    window.localStorage.setItem('sfVer', v);
  } catch (e) {}
  for (const i of [1, 2]) {
    const b = document.getElementById('vb' + i);
    if (b) b.classList.toggle('on', i === v);
  }
}
window.addEventListener('DOMContentLoaded', () => {
  for (const i of [1, 2]) {
    const b = document.getElementById('vb' + i);
    if (b) b.onclick = () => setVer(i);
  }
  setVer(VER);
});
const st = document.getElementById('st'),
  seaF = document.getElementById('sea'),
  filmF = document.getElementById('film'),
  cv = document.getElementById('fx'),
  cx = cv.getContext('2d');
const hint = document.getElementById('hint');
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)),
  lerp = (a, b, t) => a + (b - a) * t;
const sm = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
{
  const b = document.getElementById('pvb'),
    pv = document.getElementById('pv'),
    fr = document.getElementById('pvf');
  if (PV) b.parentNode.remove();else {
    const fit = () => {
      fr.style.transform = 'scale(' + Math.min(1, (window.innerHeight - 40) / 864, (window.innerWidth - 40) / 410) + ')';
    };
    b.onclick = () => {
      const on = !pv.classList.contains('on');
      pv.classList.toggle('on', on);
      b.textContent = on ? '' : '';
      if (on && !fr.src) fr.src = window.location.pathname + '?pv=1';
      fit();
    };
    window.addEventListener('resize', fit);
  }
}
let W = 0,
  H = 0,
  DPR = 1;
function size() {
  DPR = Math.min(window.devicePixelRatio || 1, 1.5);
  W = window.innerWidth;
  H = window.innerHeight;
  cv.width = Math.round(W * DPR);
  cv.height = Math.round(H * DPR);
}
window.addEventListener('resize', size);
size();
const portrait = () => W < H;
const seaSun = () => {
  const P = portrait(),
    A = P ? 1084 / 2356 : 2400 / 1462,
    a = W / H,
    dx = P ? .0071 : .0038,
    dy = P ? -.1723 : -.2623;
  const kx = a > A ? 1 : A / a,
    ky = a > A ? a / A : 1;
  return [.5 + dx * kx, .5 + dy * ky];
};
const filmSun = () => {
  const hy = portrait() ? -.25 : -.26;
  return [.5, .5 - hy - .008];
};
const post = (f, m) => {
  try {
    f.contentWindow.postMessage(m, '*');
  } catch (e) {}
};
const SM = {};
function seaMsg(m) {
  const k = JSON.stringify(m);
  if (SM.k === k) return;
  SM.k = k;
  post(seaF, Object.assign({
    sea: 1
  }, m));
}
const FM = {};
function filmMsg(m) {
  const k = JSON.stringify(m);
  if (FM.k === k) return;
  FM.k = k;
  post(filmF, Object.assign({
    film: 1
  }, m));
}
seaF.addEventListener('load', () => {
  SM.k = null;
  seaMsg({
    run: 1,
    h: 0,
    fast: 1,
    solo: 1
  });
});
filmF.addEventListener('load', () => {
  FM.k = null;
  filmMsg({
    run: 0,
    df: 1,
    fd: .55,
    arrive: 0
  });
});
let mode = 'sea',
  P = 0,
  Pt = 0,
  U = 0,
  dir = 0,
  vel = 0,
  lastP = 0;
function startRun(d) {
  mode = 'run';
  dir = d;
  if (d > 0) U = Math.max(U, 0);
  hint.style.opacity = 0;
  if (d < 0) {
    filmF.style.pointerEvents = 'none';
    filmMsg({
      arrive: 0,
      run: 1
    });
    seaMsg({
      run: 1,
      solo: 0,
      h: 0,
      fast: 1
    });
  }
}
window.addEventListener('wheel', e => {
  if (document.getElementById('pv').classList.contains('on')) return;
  if (mode !== 'sea') return;
  Pt = clamp(Pt + e.deltaY * .0011, 0, 1);
}, {
  passive: true
});
let ty = null;
window.addEventListener('touchstart', e => {
  ty = e.touches[0].clientY;
}, {
  passive: true
});
window.addEventListener('touchmove', e => {
  if (ty == null) return;
  const y = e.touches[0].clientY;
  if (mode === 'sea') Pt = clamp(Pt + (y - ty) * .0032, 0, 1);
  ty = y;
}, {
  passive: true
});
window.addEventListener('touchend', () => {
  ty = null;
}, {
  passive: true
});
window.addEventListener('keydown', e => {
  if (mode !== 'sea') return;
  if (e.key === 'ArrowDown' || e.key === ' ') Pt = clamp(Pt + .12, 0, 1);
  if (e.key === 'ArrowUp') Pt = clamp(Pt - .12, 0, 1);
});
window.addEventListener('message', e => {
  if (e.source === filmF.contentWindow && e.data && e.data.film === 'back' && mode === 'film') startRun(-1);
});
window.addEventListener('pointermove', e => {
  if (mode === 'sea' && P < .05) post(seaF, {
    sea: 1,
    px: e.clientX,
    py: e.clientY
  });
});
function blade(n, r, rot) {
  const p = new Path2D();
  for (let i = 0; i <= n; i++) {
    const a = rot + i / n * Math.PI * 2,
      b = rot + (i + .5) / n * Math.PI * 2;
    const x = Math.cos(a) * r,
      y = Math.sin(a) * r;
    if (i === 0) p.moveTo(x, y);else {
      const bx = Math.cos(b - Math.PI / n) * r * 1.07,
        by = Math.sin(b - Math.PI / n) * r * 1.07;
      p.quadraticCurveTo(bx, by, x, y);
    }
  }
  return p;
}
function makeSprite(rgb) {
  const S = 128,
    c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  g.translate(S / 2, S / 2);
  const sh = (r, col, a) => {
    g.save();
    g.globalAlpha = a;
    g.fillStyle = col;
    g.fill(blade(7, r, .3));
    g.restore();
  };
  g.globalCompositeOperation = 'lighter';
  const [R, G, B] = rgb;
  sh(56, `rgb(${R * .9 | 0},${G * .55 | 0},${B * .45 | 0})`, .25);
  sh(54, `rgb(${R},${G},${B})`, .36);
  const gr = g.createRadialGradient(0, 0, 0, 0, 0, 54);
  gr.addColorStop(0, 'rgba(0,0,0,0)');
  gr.addColorStop(.72, 'rgba(0,0,0,0)');
  gr.addColorStop(.93, `rgba(${R},${G},${B},.28)`);
  gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr;
  g.fill(blade(7, 54, .3));
  const ri = g.createRadialGradient(0, 0, 20, 0, 0, 40);
  ri.addColorStop(0, 'rgba(0,0,0,0)');
  ri.addColorStop(.5, `rgba(${R},${G},${B},.08)`);
  ri.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = ri;
  g.fill(blade(7, 52, .3));
  sh(50, `rgb(${R * .45 | 0},${G * .6 | 0},${B | 0})`, .12);
  return c;
}
const PAL = {
  sea: [[150, 235, 230], [120, 190, 255], [210, 170, 255], [255, 255, 250], [140, 255, 205], [255, 215, 170]],
  film: [[255, 226, 170], [210, 255, 220], [255, 245, 225], [255, 200, 140], [190, 240, 255], [255, 255, 255]]
};
const SPR = {
  sea: PAL.sea.map(makeSprite),
  film: PAL.film.map(makeSprite)
};
let seed = 7;
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
function makeLayer(kind, n, dep, place) {
  const L = [];
  for (let i = 0; i < n; i++) {
    const [x, y] = place();
    L.push({
      x,
      y,
      dep,
      s: .6 + .8 * rnd(),
      c: rnd() * 6 | 0,
      a: .5 + .5 * rnd(),
      tw: rnd() * 6.28
    });
  }
  return L;
}
const placeSea = () => {
  const r = rnd();
  if (r < .45) {
    const a = rnd() * 6.28,
      d = Math.pow(rnd(), .7) * .45;
    return [Math.cos(a) * d * 1.5, Math.sin(a) * d * .6];
  }
  if (r < .8) return [(rnd() - .5) * 1.9, (rnd() - .6) * .35];
  const a = rnd() * 6.28;
  return [Math.cos(a) * .16, .42 + Math.sin(a) * .16];
};
const placeFilm = () => {
  const r = rnd();
  if (r < .3) {
    const a = rnd() * 6.28,
      d = Math.pow(rnd(), .8) * .12;
    return [Math.cos(a) * d * 1.6, Math.sin(a) * d * .5];
  }
  if (r < .65) return [(rnd() - .5) * (.1 + rnd() * .6), .02 + rnd() * .2];
  if (r < .85) return [(rnd() - .5) * 1.8, .12 + rnd() * .14];
  return [(rnd() - .5) * 1.6, -.05 - rnd() * .5];
};
const BOK = {
  sea: [...makeLayer('sea', 70, .9, placeSea), ...makeLayer('sea', 32, .55, placeSea), ...makeLayer('sea', 9, .15, placeSea)],
  film: [...makeLayer('film', 80, 1, placeFilm), ...makeLayer('film', 36, .6, placeFilm), ...makeLayer('film', 10, .2, placeFilm)]
};
function drawBokeh(list, kind, amt, blur, focus, ax, ay, sc, T) {
  if (amt < .003) return;
  const U = Math.min(W, H),
    spr = SPR[kind];
  for (const b of list) {
    const coc = blur * (Math.abs(b.dep - focus) * 1.4 + .12);
    if (coc < .004) continue;
    const R = coc * U * .11 * b.s;
    const x = ax + b.x * H * sc,
      y = ay + b.y * H * sc;
    if (x < -R || x > W + R || y < -R || y > H + R) continue;
    const ex = (x - W / 2) / (W / 2),
      ey = (y - H / 2) / (H / 2),
      e = Math.min(1, Math.hypot(ex, ey) / 1.25),
      ang = Math.atan2(ey, ex);
    const al = .45 * amt * b.a * (.55 + .45 * Math.sin(T * .7 + b.tw)) / (1 + R / (U * .05));
    cx.save();
    cx.translate(x, y);
    cx.rotate(ang);
    cx.scale(1 - .38 * e * e, 1);
    cx.globalAlpha = Math.min(1, al);
    cx.drawImage(spr[b.c], -R, -R, 2 * R, 2 * R);
    cx.restore();
  }
}
const LAND = .62;
const PK = .5,
  HS = .58,
  HE = .6,
  RE = .68;
const FL0 = .5,
  FL1 = .63;
const bump = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return Math.pow(Math.sin(Math.PI * t), 2);
};
let FS = null;
const fSun = () => [.5, FS != null ? FS : filmSun()[1]];
let S0 = 0;
const W0 = 15,
  WP = 420;
const nz = u => .55 * Math.sin(u * 37 + 1.3) + .3 * Math.sin(u * 83 + .4) + .15 * Math.sin(u * 151 + 2.1);
function omega(u) {
  if (u >= HS) return 0;
  let w = W0 + (WP - W0) * Math.pow(sm(.12, PK - .02, u), 2.4);
  w *= (1 + .32 * nz(u) * sm(.08, .18, u)) * (1 - .55 * bump(.265, .3, u) - .4 * bump(.33, .352, u));
  if (u > PK) w *= Math.pow(1 - (u - PK) / (HS - PK), 3);
  return w;
}
const NI = 1200,
  IT = new Float32Array(NI + 1);
for (let i = 1; i <= NI; i++) {
  const a = (i - 1) / NI * HE,
    b = i / NI * HE;
  IT[i] = IT[i - 1] + (omega(a) + omega(b)) / 2 * (b - a);
}
const Ib = u => {
  const x = clamp(u / HE, 0, 1) * NI,
    i = Math.min(NI - 1, x | 0);
  return IT[i] + (IT[i + 1] - IT[i]) * (x - i);
};
function spin(u) {
  if (u <= HE) return S0 + Ib(u) + .04 * Math.sin(u * 900) * bump(HS, HE, u);
  if (u <= RE) {
    const x = (u - HE) / (RE - HE);
    return (S0 + Ib(HE)) * (1 - x) * (1 - .5 * x);
  }
  const y = (u - RE) / .16;
  return y < 1 ? -.9 * Math.sin(Math.PI * y) * Math.exp(-2.2 * y) : 0;
}
function spinRate(u) {
  const d = .004;
  return (spin(Math.min(1, u + d)) - spin(Math.max(0, u - d))) / (2 * d) / 3;
}
function tl(p, u) {
  const ss = seaSun(),
    fs = fSun(),
    k = eio(sm(.05, .42, u));
  const o = {
    ax: lerp(ss[0], fs[0], k),
    ay: lerp(ss[1], fs[1], k)
  };
  o.mix = sm(.2, .5, u);
  o.tx = mode === 'sea' ? p * .85 : u < HE ? .85 + .15 * sm(0, PK, u) : Math.max(0, 1 - sm(RE - .05, RE + .1, u));
  o.df = mode === 'sea' ? 0 : .55 * sm(.05, .35, u) * (1 - o.mix);
  o.gl = mode === 'sea' ? p * .15 : (.08 + 2.6 * Math.pow(sm(.08, RE, u), 2.4)) * (1 - sm(RE + .01, RE + .13, u));
  o.gl *= .55 + .45 * Math.pow(.5 + .5 * Math.sin(T * 7.3) * Math.sin(T * 3.1 + 1.7), .6) + .35 * (Math.sin(T * 23.) > .7);
  const sn = mode === 'sea' ? p * p * .15 : Math.min(1.3, Math.abs(spinRate(u)) / (WP / 3));
  const tight = mode === 'sea' ? p * .3 : sm(.1, PK, u) * (1 - sm(HE, RE + .06, u));
  o.gl *= .45;
  o.rz = .05 + .22 * Math.min(1, sn);
  o.ds = 1 + .8 * sn;
  o.vg = .55 + .4 * tight;
  o.dz = mode === 'sea' ? 0 : .45 * sm(HE + .02, RE + .02, u) * (1 - sm(RE + .1, .98, u)) - .06 * bump(.92, 1, u);
  o.fdf = .4 * (1 - sm(HE, RE + .08, u)) + 1.1 * bump(RE - .09, RE + .15, u);
  o.ffd = 1 - .6 * bump(RE - .09, RE + .15, u);
  o.tb = mode === 'sea' ? p * .15 : .15 + .55 * sm(.1, PK, u) * (1 - sm(HE, RE, u));
  o.seaOp = 1 - sm(.3, .6, u);
  o.filmOp = sm(.2, .5, u);
  o.sn = sn;
  const h = mode === 'sea' ? .7 * p * p : Math.min(1, .7 + .3 * sm(.1, .3, u) + .4 * Math.min(1, sn)) * (1 - sm(RE - .06, RE + .08, u));
  o.hv = [+(-(fs[0] - ss[0]) * .3 * h + .03 * h).toFixed(4), +((fs[1] - ss[1]) * .3 * h).toFixed(4), +Math.min(1, h * 1.3).toFixed(3)];
  o.dk = VER !== 1 ? 0 : mode === 'sea' ? .65 * p * p : .65 + .35 * sm(0, .4, u);
  o.sm = VER !== 1 ? 0 : mode === 'sea' ? .35 * p * p : .35 + .65 * sm(0, .25, u);
  o.blk = VER === 1 && mode !== 'sea' ? sm(RE - .008, RE, u) * (1 - sm(RE + .04, RE + .27, u)) : 0;
  if (VER === 3) {
    const run = mode !== 'sea',
      kf = run ? eio(sm(FL0, FL1, u)) : 0;
    o.ax = lerp(ss[0], fs[0], kf);
    o.ay = lerp(ss[1], fs[1], kf);
    o.bk = run ? (() => {
      const R = lerp(1.3, 0, eio(sm(0, .46, u)));
      return [+R.toFixed(4), +(.5 * R + .015).toFixed(4)];
    })() : p < .01 ? [9, 1] : [+lerp(2.2, 1.3, p).toFixed(4), +(.5 * lerp(2.2, 1.3, p) + .015).toFixed(4)];
    o.df = run ? .1 + .25 * sm(0, .4, u) : .1 * p * p;
    o.fdf = run ? .6 * (1 - sm(.7, .95, u)) : 0;
    o.ffd = 1;
    o.seaOp = run ? 1 - sm(.48, .5, u) : 1;
    o.filmOp = run ? sm(.6, .625, u) : 0;
    o.gl = 0;
    o.hv = [0, 0, 0];
    o.hh = 0;
    o.ss = ss;
    o.fs = fs;
    o.li = run ? lerp(.3, 1, sm(.05, .45, u)) * (1 - sm(.66, .9, u)) : .3 * p * p;
    o.gc = run ? sm(FL0, FL1, u) : 0;
    const ua = FL1 + .002;
    o.bu = run ? sm(ua - .01, ua, u) * (u < ua ? 1 : .55 * Math.exp(-(u - ua) / .03) + .45 * Math.exp(-(u - ua) / .085)) * (1 - sm(.76, .92, u)) : 0;
    o.be = run ? 1 - Math.pow(1 - sm(ua - .006, ua + .14, u), 3) : 0;
    o.blk = run ? sm(.42, .5, u) * (1 - sm(.645, .8, u)) : 0;
    o.rv = run ? 2.6 * (1 - Math.pow(1 - sm(ua - .004, ua + .17, u), 2.4)) : 0;
    o.dz = run ? .85 * sm(.6, .63, u) * (1 - sm(.66, 1, u)) : 0;
    o.sg = 0;
  }
  if (VER === 1 && mode !== 'sea') {
    o.seaOp = 1 - sm(RE - .004, RE + .004, u);
    o.filmOp = sm(RE - .01, RE, u);
    o.dz = .85 * sm(RE - .01, RE, u) * (1 - sm(RE + .03, .97, u)) - .08 * bump(.93, 1, u);
  }
  return o;
}
let S = 0;
const MIST = [];
function addMist(a, big) {
  const r = () => Math.random();
  const blobs = [],
    drops = [];
  const cx0 = big ? .5 : r() < .5 ? .08 + r() * .3 : .62 + r() * .3,
    cy0 = big ? .62 : .7 + r() * .3;
  const nb = big ? 16 : 5 + (r() * 5 | 0);
  for (let i = 0; i < nb; i++) blobs.push({
    x: cx0 + (r() - .5) * (big ? .9 : .45),
    y: cy0 + (r() - .5) * (big ? .7 : .35),
    R: (big ? .28 : .12) + r() * (big ? .25 : .16),
    s: r()
  });
  const nd = Math.round((big ? 380 : 110 + r() * 120) * a);
  for (let i = 0; i < nd; i++) {
    const b = blobs[r() * nb | 0];
    drops.push({
      x: b.x + (r() - .5) * b.R * 1.6,
      y: b.y + (r() - .5) * b.R * 1.2,
      R: .0008 + Math.pow(r(), 3) * .004,
      h: r()
    });
  }
  MIST.push({
    t: 0,
    life: (big ? 4.5 : 2.6) + r() * 2,
    a: a * (big ? 1 : .75),
    blobs,
    drops,
    dir: r() * 6.28
  });
}
function drawMist(dt) {
  const Uu = Math.min(W, H);
  let haze = 0;
  for (let i = MIST.length - 1; i >= 0; i--) {
    const m = MIST[i];
    m.t += dt;
    if (Q.has('mh')) m.t = +Q.get('mh') * m.life;
    const x = m.t / m.life;
    if (x >= 1) {
      MIST.splice(i, 1);
      continue;
    }
    const fin = Math.min(1, m.t / .18),
      k = m.a * fin * Math.pow(1 - x, 1.3);
    haze = Math.max(haze, k);
    cx.globalCompositeOperation = 'source-over';
    for (const b of m.blobs) {
      const sh = 1 - .6 * x;
      const X = b.x * W + Math.cos(m.dir) * x * Uu * .04,
        Y = b.y * H + Math.sin(m.dir) * x * Uu * .03,
        R = b.R * Uu * sh * (.9 + .2 * b.s);
      const g = cx.createRadialGradient(X, Y, 0, X, Y, R);
      g.addColorStop(0, `rgba(188,196,198,${.12 * k})`);
      g.addColorStop(.55, `rgba(178,186,188,${.06 * k})`);
      g.addColorStop(1, 'rgba(190,200,200,0)');
      cx.globalAlpha = 1;
      cx.fillStyle = g;
      cx.fillRect(X - R, Y - R, 2 * R, 2 * R);
    }
    for (const d of m.drops) {
      const life = 1 - x * (1.3 - d.h * .6);
      if (life <= 0) continue;
      const R = d.R * Uu * Math.sqrt(life),
        X = d.x * W,
        Y = d.y * H;
      cx.globalAlpha = .1 * k * life;
      cx.fillStyle = 'rgb(176,184,186)';
      cx.beginPath();
      cx.arc(X, Y, R * 1.6, 0, 6.283);
      cx.fill();
    }
  }
  cx.globalAlpha = 1;
  return haze;
}
window.addEventListener('message', e => {
  if (e.source !== filmF.contentWindow || !e.data) return;
  const d = e.data;
  if (d.film === 'sun') FS = d.y;
  if (d.film === 'wave' && mode === 'film') addMist(d.a, false);
});
const FLY = [];
for (let i = 0; i < 620; i++) FLY.push({
  x: rnd() * 2 - 1,
  y: rnd() * 2 - 1,
  z: .05 + rnd() * .95,
  h: rnd(),
  b: .4 + .6 * rnd()
});
function flyers(ax, ay, a, v, S, dt, T) {
  if (a < .005) {
    return;
  }
  const U = Math.max(W, H) * .45;
  cx.globalCompositeOperation = 'lighter';
  cx.lineCap = 'round';
  const ca = Math.cos(S * .04),
    sa = Math.sin(S * .04);
  for (const f of FLY) {
    const z0 = f.z;
    f.z -= v * dt;
    if (f.z < .03) {
      f.z += 1;
      f.x = rnd() * 2 - 1;
      f.y = rnd() * 2 - 1;
      continue;
    }
    const rx = f.x * ca - f.y * sa,
      ry = f.x * sa + f.y * ca;
    const zb = Math.min(1.2, f.z * (1 + .35 * v) + .006);
    const x1 = ax + rx / f.z * U * .35,
      y1 = ay + ry / f.z * U * .35,
      x0 = ax + rx / zb * U * .35,
      y0 = ay + ry / zb * U * .35;
    if (x1 < -60 || x1 > W + 60 || y1 < -60 || y1 > H + 60) {
      f.z += 1;
      f.x = rnd() * 2 - 1;
      f.y = rnd() * 2 - 1;
      continue;
    }
    const near = Math.min(1, .13 / f.z),
      hue = (f.h * 360 + Math.atan2(ry, rx) * 57 + T * 90) % 360;
    const g = cx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, `hsla(${hue},90%,70%,0)`);
    g.addColorStop(1, `hsla(${hue},90%,${68 + 27 * near}%,${Math.min(1, a * f.b * (.45 + .9 * near))})`);
    const lw = Math.max(.9, 5.5 * near * (Math.min(W, H) / 700));
    cx.strokeStyle = g;
    cx.lineWidth = lw;
    cx.beginPath();
    cx.moveTo(x0, y0);
    cx.lineTo(x1, y1);
    cx.stroke();
    cx.fillStyle = `hsla(${hue},70%,92%,${Math.min(1, a * f.b * (.4 + near))})`;
    cx.beginPath();
    cx.arc(x1, y1, lw * .8, 0, 6.283);
    cx.fill();
  }
}
function draw(T, p, u, o, dt) {
  if (VER === 3) return draw3(T, p, u, o, dt);
  cx.setTransform(DPR, 0, 0, DPR, 0, 0);
  cx.clearRect(0, 0, W, H);
  cx.globalCompositeOperation = 'lighter';
  const U = Math.min(W, H);
  const ax = o.ax * W,
    ay = o.ay * H;
  const sg = (VER === 1 && mode !== 'sea' ? 1.35 * (1 + 2.2 * Math.pow(sm(.52, RE, u), 2)) : VER === 1 ? 1.35 : 1) * (mode === 'sea' ? .25 + .5 * p : (1 - sm(.5, RE + .06, u)) * (.75 + .25 * sm(.2, .5, u)));
  if (sg > .01) {
    const r = U * (.05 + .05 * p);
    const g = cx.createRadialGradient(ax, ay, 0, ax, ay, r * 2.4);
    g.addColorStop(0, `rgba(255,255,250,${.7 * sg})`);
    g.addColorStop(.12, `rgba(215,255,235,${.28 * sg})`);
    g.addColorStop(.5, `rgba(140,200,220,${.05 * sg})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    cx.fillStyle = g;
    cx.fillRect(0, 0, W, H);
  }
  const fx = VER === 1 ? 0 : Math.pow(sm(RE - .05, RE, u), 2) * (1 - sm(RE + .01, RE + .17, u));
  if (fx > .01) {
    cx.globalAlpha = 1;
    for (const [hh, a, col] of [[.004, .95, '235,245,255'], [.016, .4, '170,210,255'], [.055, .14, '120,170,255']]) {
      const h = U * hh * (.6 + .4 * fx),
        L = W * (.35 + .75 * fx);
      const g = cx.createLinearGradient(ax - L, 0, ax + L, 0);
      g.addColorStop(0, `rgba(${col},0)`);
      g.addColorStop(.5, `rgba(${col},${a * fx})`);
      g.addColorStop(1, `rgba(${col},0)`);
      cx.fillStyle = g;
      cx.save();
      cx.beginPath();
      cx.ellipse(ax, ay, L, h, 0, 0, 6.283);
      cx.clip();
      cx.fillRect(ax - L, ay - h, 2 * L, 2 * h);
      cx.restore();
    }
    const R = U * (.12 + .3 * fx);
    cx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const an = i / 8 * Math.PI * 2 + .2 + u * 1.5,
        len = R * (i % 2 ? .55 : 1),
        hue = (i * 45 + u * 400) % 360;
      const g = cx.createLinearGradient(ax, ay, ax + Math.cos(an) * len, ay + Math.sin(an) * len);
      g.addColorStop(0, `hsla(${hue},90%,85%,${.75 * fx})`);
      g.addColorStop(1, `hsla(${hue},90%,70%,0)`);
      cx.strokeStyle = g;
      cx.lineWidth = Math.max(1, U * .004);
      cx.beginPath();
      cx.moveTo(ax, ay);
      cx.lineTo(ax + Math.cos(an) * len, ay + Math.sin(an) * len);
      cx.stroke();
    }
    const c = cx.createRadialGradient(ax, ay, 0, ax, ay, U * .09);
    c.addColorStop(0, `rgba(255,255,255,${.95 * fx})`);
    c.addColorStop(.3, `rgba(215,240,255,${.4 * fx})`);
    c.addColorStop(1, 'rgba(0,0,0,0)');
    cx.fillStyle = c;
    cx.fillRect(ax - U * .09, ay - U * .09, U * .18, U * .18);
  }
  const fl = VER === 1 ? 0 : bump(RE - .015, RE + .1, u);
  if (fl > .01) {
    const r = U * .16;
    const g = cx.createRadialGradient(ax, ay, 0, ax, ay, r);
    g.addColorStop(0, `rgba(255,255,248,${.85 * fl})`);
    g.addColorStop(.18, `rgba(225,255,235,${.35 * fl})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    cx.fillStyle = g;
    cx.fillRect(ax - r, ay - r, 2 * r, 2 * r);
  }
  drawBokeh(BOK.sea, 'sea', o.df * 1.6 * (VER === 1 ? o.seaOp : 1), .3 + .8 * o.df, 1.1, ax, ay, 1, T);
  if (false) {
    const a = mode === 'sea' ? p * p * .35 : (.35 + .65 * sm(.05, .25, u)) * (1 - sm(RE - .04, RE + .06, u));
    flyers(ax, ay, a, .12 + 1.6 * (o.sn || 0) + (mode === 'sea' ? p * .3 : 0), S, Math.max(dt, 1 / 60), T);
  }
  if (o.blk > .001) {
    cx.globalCompositeOperation = 'source-over';
    cx.globalAlpha = 1;
    cx.fillStyle = `rgba(0,0,0,${Math.min(1, o.blk)})`;
    cx.fillRect(0, 0, W, H);
  }
  return drawMist(dt);
}
const sunAt = (o, u) => {
  const k = eio(sm(FL0, FL1, u));
  return [lerp(o.ss[0], o.fs[0], k) * W, lerp(o.ss[1], o.fs[1], k) * H];
};
function rings(x, y, U, a, rot) {
  if (a < .004) return;
  for (const [rr, lw, al] of [[.07, .010, .55], [.1, .007, .4], [.14, .012, .3], [.19, .006, .22], [.25, .009, .14]]) {
    const R = U * rr;
    let g;
    try {
      g = cx.createConicGradient(rot + rr * 9, x, y);
      for (let i = 0; i <= 6; i++) g.addColorStop(i / 6, `hsla(${(i * 60 + rr * 400) % 360},95%,72%,${al * a})`);
    } catch (e) {
      g = `hsla(${rr * 900 % 360},90%,72%,${al * a})`;
    }
    cx.strokeStyle = g;
    cx.lineWidth = Math.max(1, U * lw);
    cx.beginPath();
    cx.arc(x, y, R, 0, 6.283);
    cx.stroke();
  }
}
function prismFlight(o, u, U) {
  const a = o.hh;
  cx.globalCompositeOperation = 'lighter';
  const N = 14,
    pts = [];
  for (let i = 0; i <= N; i++) pts.push(sunAt(o, u - i * .007));
  for (let i = N; i >= 1; i--) {
    const [x0, y0] = pts[i],
      [x1, y1] = pts[i - 1],
      f = 1 - i / N;
    cx.lineCap = 'round';
    cx.strokeStyle = `hsla(${(i * 26 + u * 900) % 360},90%,70%,${.35 * a * f})`;
    cx.lineWidth = U * .03 * f;
    cx.beginPath();
    cx.moveTo(x0, y0);
    cx.lineTo(x1, y1);
    cx.stroke();
    cx.strokeStyle = `rgba(240,255,248,${.6 * a * f})`;
    cx.lineWidth = Math.max(1, U * .006 * f);
    cx.beginPath();
    cx.moveTo(x0, y0);
    cx.lineTo(x1, y1);
    cx.stroke();
  }
  for (let i = N; i >= 2; i -= 3) {
    const [x, y] = pts[i];
    rings(x, y, U * (.6 + .4 * (1 - i / N)), a * .35 * (1 - i / N), u * 20 - i);
  }
  rings(pts[0][0], pts[0][1], U, a, u * 20);
}
const LT = (() => {
  const c = document.getElementById('lt'),
    g = c.getContext('webgl', {
      premultipliedAlpha: true,
      alpha: true,
      antialias: false
    });
  if (!g) return null;
  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `precision highp float;
uniform vec2 uR,uC;uniform float uT,uI,uG,uB,uE,uK,uRv;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 pal(float t){vec3 c=.5+.5*cos(6.2832*(t+vec3(0.,.2,.45)));return mix(c,vec3(1.,.95,1.),.08);}
// the same star as Intro's far light (Moffat core, six spikes, corona, anamorphic streak, prism fringes, ghosts), tinted green by uG,
// plus the burst on arrival: the source blows out and its light floods outward in layers
void main(){
  vec2 q=(gl_FragCoord.xy-.5*uR)/uR.y,d=q-uC;float t=uT,r=length(d),an=atan(d.y,d.x);
  vec3 GN=vec3(.36,1.,.56),GD=vec3(.12,.85,.45),tint=mix(vec3(1.),GN,uG);
  float B=uB,I=uI+1.6*B;
  I*=.93+.07*vn(vec3(t*2.3,.5,1.))+.05*vn(vec3(t*6.1,2.,3.));
  float rho=.0012+.004*B,re=max(r-rho,0.);const float rp=.0026;
  vec3 c=mix(vec3(1.,.99,.975),vec3(.9,1.,.92),uG)*exp(-pow(re/rp,2.)*1.2)*7.
        +tint*1.25/pow(1.+pow(re/(rp*3.2),2.),1.5)
        +mix(vec3(.86,.9,1.),GN,uG)*.11/(1.+pow(re/(.05+rho*.3),2.));
  vec2 ax=uC;float axl=length(ax);vec2 axn=ax/max(axl,1e-4);float lk=min(axl*2.5,1.);
  float L=(.16+.07*sqrt(I))*(1.+rho*6.)*(1.+2.2*B*uE);
  for(int k=0;k<3;k++){float th=float(k)*1.0472+.2618;vec2 u=vec2(cos(th),sin(th));
    float al=dot(d,u),pd=abs(d.x*u.y-d.y*u.x),ae=max(abs(al)-rho,0.);
    float Lk=L*(1.+.6*lk*dot(sign(al)*u,axn));
    float sp=exp(-pd/(.0011+rho*.012+.002*B))*(rp*4./(ae+rp*4.))*exp(-ae/Lk);
    c+=mix(tint,mix(pal(ae/Lk*1.2+.15+t*.03),GN*1.2,uG*.6),smoothstep(.15,.8,ae/Lk)*.7)*sp*1.4;}
  float ai=an*150./6.2832,id=floor(ai),fa=fract(ai)-.5;
  float h=fract(sin(id*127.1)*43758.5),h2=vn(vec3(id*.37,t*.35,4.));
  float Ln=L*1.7*(.15+.85*h*h*h)*(.6+.8*h2)*(1.+.4*lk*dot(normalize(d+1e-5),axn));
  c+=mix(mix(vec3(.88,.93,1.),vec3(1.),h)*tint,mix(pal(id*.137+h*.5+t*.04),GN,uG*.5)*1.5,.25)*exp(-abs(fa)*(18.+r*60.))*exp(-re/Ln)*(rp*6./(re+rp*6.))*smoothstep(0.,rp*3.,re)*.85;
  float sx=1./(1.+abs(d.x)/(.04+rho*.6+.5*B*uE));
  c+=mix(vec3(.75,.86,1.),GN,uG)*(exp(-abs(d.y)/(.0011+rho*.02))*sx*exp(-abs(d.x)*(.9-.6*B))*.6+exp(-abs(d.y)/(.012+rho*.1+.02*B))*sx*exp(-abs(d.x)*(2.-1.2*B))*.07)*(1.+1.5*B);
  float wv=vn(vec3(d.x*3.,t*.15,d.y*20.));
  c+=mix(pal(d.x*.9+wv*.6+t*.04+d.y*14.),pal(d.x*.5+wv*.4+.28)*vec3(.7,1.2,.8),uG*.85)*exp(-abs(abs(d.y)-.014-rho*.15-.02*B*uE-wv*.008)*130.)*exp(-abs(d.x)*(1.8-B))*(.16+.3*B);
  vec3 gh=vec3(0.);
  for(int k=0;k<5;k++){float fk=float(k);
    float ga=fk<.5?-.45:fk<1.5?-.9:fk<2.5?.42:fk<3.5?-1.45:1.35, gr=fk<.5?.035:fk<1.5?.07:fk<2.5?.018:fk<3.5?.11:.05;
    float gd=length(q-ax*ga)/gr;
    gh+=mix(pal(gd*.5+fk*.21+.1),GN*pal(gd*.3+fk*.17+.3).g*1.2,uG*.6)*smoothstep(1.,.75,gd)*(.35+.65*smoothstep(.55,1.,gd))*.025;}
  c=c*I+gh*sqrt(I)*(.35+.65*lk)*(1.+.5*B);
  // the burst: a white-hot bloom round the source, a green body of light spreading out fast, a wide emerald veil over the whole screen
  if(B>.001){float E=uE;
    c+=vec3(.85,1.,.9)*exp(-r/(.012+.05*E))*2.2*B;
    c+=GN*1.1*B/(1.+pow(r/(.03+.28*E),2.));
    c+=GD*.55*B/(1.+pow(r/(.12+.9*E),1.6));
    c+=GD*.05*B*(1.-smoothstep(.2,1.4,r));
    // the light rolls outward with a soft, slightly uneven front
    float fr=.85*E*(1.+.06*(vn(vec3(cos(an)*2.,sin(an)*2.,t*.4))-.5));
    c+=mix(GN,vec3(.7,1.,.85),.3)*.22*B*exp(-pow((r-fr)/(.06+.22*E),2.));}
  vec3 lc=1.-exp(-c*1.3);float la=max(lc.r,max(lc.g,lc.b));
  // the black: gone first inside the light, its edge a little uneven
  float rr=r*(1.+.12*(vn(vec3(cos(an)*1.6,sin(an)*1.6,t*.3))-.5));
  float K=uK*smoothstep(uRv*.3,uRv,rr);
  gl_FragColor=vec4(lc,la+K*(1.-la));}`;
  const sh = (t, src) => {
    const o = g.createShader(t);
    g.shaderSource(o, src);
    g.compileShader(o);
    if (!g.getShaderParameter(o, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(o));
    return o;
  };
  const pr = g.createProgram();
  g.attachShader(pr, sh(g.VERTEX_SHADER, vs));
  g.attachShader(pr, sh(g.FRAGMENT_SHADER, fs));
  g.linkProgram(pr);
  g.useProgram(pr);
  const b = g.createBuffer();
  g.bindBuffer(g.ARRAY_BUFFER, b);
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  const lp = g.getAttribLocation(pr, 'p');
  g.enableVertexAttribArray(lp);
  g.vertexAttribPointer(lp, 2, g.FLOAT, false, 0, 0);
  const U = {};
  for (const n of ['uR', 'uC', 'uT', 'uI', 'uG', 'uB', 'uE', 'uK', 'uRv']) U[n] = g.getUniformLocation(pr, n);
  let on = true;
  return (o, T) => {
    const w = Math.round(W * DPR),
      h = Math.round(H * DPR);
    if (c.width !== w || c.height !== h) {
      c.width = w;
      c.height = h;
    }
    g.viewport(0, 0, w, h);
    if ((o.li || 0) < .002 && (o.bu || 0) < .002 && (o.blk || 0) < .002) {
      if (on) {
        g.clearColor(0, 0, 0, 0);
        g.clear(g.COLOR_BUFFER_BIT);
        on = false;
      }
      return;
    }
    on = true;
    g.uniform2f(U.uR, w, h);
    g.uniform2f(U.uC, (o.ax - .5) * W / H, .5 - o.ay);
    g.uniform1f(U.uT, T);
    g.uniform1f(U.uI, o.li || 0);
    g.uniform1f(U.uG, o.gc || 0);
    g.uniform1f(U.uB, o.bu || 0);
    g.uniform1f(U.uE, o.be || 0);
    g.uniform1f(U.uK, Math.min(1, o.blk || 0));
    g.uniform1f(U.uRv, o.rv || 0);
    g.drawArrays(g.TRIANGLES, 0, 3);
  };
})();
function draw3(T, p, u, o, dt) {
  cx.setTransform(DPR, 0, 0, DPR, 0, 0);
  cx.clearRect(0, 0, W, H);
  if (LT) LT(o, T);else if (o.blk > .001) {
    cx.fillStyle = `rgba(0,0,0,${Math.min(1, o.blk)})`;
    cx.fillRect(0, 0, W, H);
  }
  return drawMist(dt);
}
let last = window.performance.now(),
  T = 0,
  GT = 0,
  wasRun = false;
let UNW = false,
  PRE = 0;
function frame(now) {
  const dtU = Math.min(.12, (now - last) / 1000);
  const dt = Math.min(.05, (now - last) / 1000);
  last = now;
  T += dt;
  if (mode === 'sea') {
    P += (Pt - P) * (1 - Math.exp(-dtU * (UNW ? 3.6 : 5)));
    if (UNW) {
      S = S0 * Math.pow(P, 3);
      if (P < .12 && !PRE) {
        PRE = 1;
        window.parent.postMessage(Object.assign({
          bl: 1
        }, {
          pre: -1
        }), '*');
      }
      if (P < .015) {
        UNW = false;
        P = Pt = 0;
        S = 0;
        window.parent.postMessage(Object.assign({
          bl: 1
        }, {
          done: -1
        }), '*');
        seaMsg({
          run: 1,
          solo: 1,
          h: 0,
          fast: 1
        });
        post(seaF, {
          sea: 1,
          bk: [9, 1]
        });
      }
    } else if (Pt >= 1 && P > .985) {
      P = 1;
      S0 = S;
      startRun(1);
    }
  }
  vel = lerp(vel, Math.abs(P - lastP) / Math.max(dt, 1e-3) * .05, 1 - Math.exp(-dt * 6));
  lastP = P;
  if (mode === 'run') {
    const U0 = U;
    U = clamp(U + dtU * (dir > 0 ? 1 / 3.4 : dir < 0 ? -1 / 1.8 : 0), 0, 1);
    if (dir > 0 && U0 < .8 && U >= .8) addMist(1, true);
    if (dir > 0 && U >= 1) {
      window.parent.postMessage(Object.assign({
        bl: 1
      }, {
        done: 1
      }), '*');
      mode = 'film';
      filmF.style.pointerEvents = 'auto';
      filmMsg({
        df: 0,
        fd: 1,
        arrive: 1,
        run: 1,
        sw: [.5, .5, 0, 0],
        sws: 0,
        sx: [0, .55, 1, 0],
        dz: 0,
        tb: 0,
        hv: [0, 0, 0]
      });
      seaMsg({
        run: 0,
        solo: 0,
        h: 0,
        fast: 1
      });
    }
    if (dir < 0 && U <= 0) {
      mode = 'sea';
      UNW = true;
      U = 0;
      P = 1;
      Pt = 0;
      lastP = 1;
      if (!S0) S0 = 2.7;
    }
    if (dir > 0 && U > .82 && !PRE) {
      PRE = 1;
      window.parent.postMessage(Object.assign({
        bl: 1
      }, {
        pre: 1
      }), '*');
    }
  }
  const u = mode === 'sea' ? 0 : U,
    p = mode === 'sea' ? P : 1;
  const o = tl(p, u);
  const w = mode === 'sea' ? 5 * p * p * (1 + .3 * Math.sin(T * 2.3) * Math.sin(T * .7 + 1)) : mode === 'run' ? spinRate(u) : 0;
  if (mode === 'sea') {
    if (!UNW) S += w * dt;
  } else if (mode === 'run') S = spin(u);
  const trail = Math.min(6, Math.abs(w) * .08);
  GT += dt * (12 + 10 * o.gl) * (.3 + 1.7 * Math.pow(.5 + .5 * Math.sin(T * 5.7 + Math.sin(T * 1.9) * 2.), 2));
  const gs = Math.floor(GT);
  if (mode !== 'film') post(seaF, {
    sea: 1,
    run: mode === 'sea' || u < .54 ? 1 : 0,
    h: 0,
    fast: 1,
    tx: +o.tx.toFixed(4),
    s: +S.toFixed(4),
    w: +trail.toFixed(4),
    cx: o.ax,
    cy: o.ay,
    df: +o.df.toFixed(4),
    gl: +o.gl.toFixed(4),
    rz: +o.rz.toFixed(3),
    vg: +o.vg.toFixed(3),
    ds: +o.ds.toFixed(3),
    tb: +o.tb.toFixed(3),
    dk: +o.dk.toFixed(3),
    sm: +o.sm.toFixed(3),
    hv: o.hv,
    bk: o.bk || [9, 1]
  });
  seaF.style.opacity = o.seaOp;
  seaF.style.visibility = o.seaOp <= .001 ? 'hidden' : 'visible';
  filmF.style.opacity = mode === 'film' ? 1 : o.filmOp;
  if (mode !== 'film') {
    post(filmF, {
      film: 1,
      sw: [o.ax, 1 - o.ay, S, trail],
      sws: VER === 3 ? 0 : +o.tx.toFixed(4),
      sx: [o.rz, o.vg, o.ds, o.gl],
      gs,
      dz: +o.dz.toFixed(4),
      tb: +o.tb.toFixed(3),
      hv: o.hv
    });
    filmMsg({
      df: +o.fdf.toFixed(3),
      fd: +o.ffd.toFixed(3),
      run: u >= .56 ? 1 : 0,
      arrive: u >= 1 ? 1 : 0
    });
  }
  if (mode === 'sea') seaMsg({
    run: 1,
    solo: P < .6 ? 1 : 0,
    h: 0,
    fast: 1
  });
  hint.style.opacity = mode === 'sea' && P < .03 ? 1 : 0;
  const haze = draw(T, p, u, o, dt);
  if (mode === 'film') filmMsg({
    df: +(haze * .15).toFixed(2),
    fd: 1
  });
  window.__rp = mode === 'sea' ? .25 * P : mode === 'run' ? .25 + .75 * U : 1;
  window.requestAnimationFrame(frame);
}
window.__seg = {
  start() {
    PRE = 0;
    UNW = false;
    mode = 'sea';
    P = Pt = 0;
    U = 0;
    dir = 0;
    filmF.style.pointerEvents = 'none';
    FM.k = null;
    filmMsg({
      run: 0,
      df: 1,
      fd: .55,
      arrive: 0
    });
    SM.k = null;
    seaMsg({
      run: 1,
      h: 0,
      fast: 1,
      solo: 1
    });
  },
  back() {
    PRE = 0;
    U = 1;
    startRun(-1);
  },
  auto() {
    if (mode === 'sea') Pt = 1;
  }
};
window.requestAnimationFrame(frame);
filmF.addEventListener('load', () => post(filmF, {
  film: 1,
  hello: 1
}));
if (Q.has('p')) {
  Pt = P = +Q.get('p');
}
if (Q.has('u')) {
  mode = 'run';
  dir = 0;
  U = +Q.get('u');
  P = 1;
  S0 = +(Q.get('s') || 0);
}
if (Q.has('mist')) window.setTimeout(() => addMist(1, true), +Q.get('mist') || 0);
window.__def({ setVer: () => setVer, size: () => size, seaMsg: () => seaMsg, filmMsg: () => filmMsg, startRun: () => startRun, blade: () => blade, makeSprite: () => makeSprite, makeLayer: () => makeLayer, drawBokeh: () => drawBokeh, omega: () => omega, spin: () => spin, spinRate: () => spinRate, tl: () => tl, addMist: () => addMist, drawMist: () => drawMist, flyers: () => flyers, draw: () => draw, rings: () => rings, prismFlight: () => prismFlight, draw3: () => draw3, frame: () => frame });
  },
});
