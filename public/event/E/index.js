GaonEvent.page("E/index", {
  uses: [],
  flip: true,
  lang: "",
  htmlClass: "",
  body: {},
  css: `
:root{color-scheme:dark}
html,body{margin:0;height:100%;background:#000;overflow:hidden;overscroll-behavior:none}
iframe{position:fixed;inset:0;width:100%;height:100%;border:0;display:block}
#up{mix-blend-mode:screen}
#intro{opacity:0;transform-origin:50% 76%;will-change:transform}
#dof{position:fixed;inset:0;pointer-events:none;display:none}
#catch{position:fixed;inset:0;touch-action:none}
#hint{position:fixed;left:0;right:0;bottom:calc(22px + env(safe-area-inset-bottom,0px));text-align:center;font:400 10px/1 ui-monospace,Menlo,monospace;letter-spacing:.4em;color:rgba(190,215,235,.7);pointer-events:none;transition:opacity .4s}
`,
  html: `<v-frame id="intro" src="intro.html?v=17" title="Coda"></v-frame>
<v-frame id="up" src="up.html?v=16" title="Upcoming"></v-frame>
<div id="dof"></div>
<div id="catch"></div>
<div id="hint">SCROLL ↓ CODA</div>`,
  run(window, document) {
const up = document.getElementById('up'),
  intro = document.getElementById('intro'),
  hint = document.getElementById('hint'),
  cat = document.getElementById('catch');
const W = window.innerWidth,
  H = window.innerHeight,
  PH = W < H;
const PT = PH ? [.5, .615] : [.5, .7625];
document.getElementById('intro').style.transformOrigin = `${PT[0] * 100}% ${PT[1] * 100}%`;
const dof = document.getElementById('dof');
let goal = 0,
  P = 0,
  V = 0,
  lastIn = -1e9,
  introReady = false;
const IW = () => intro.contentWindow,
  UW = () => up.contentWindow;
up.addEventListener('load', () => {
  UW().PT = PT;
});
intro.addEventListener('load', () => {
  window.setTimeout(() => {
    try {
      IW().__enter(false);
      IW().__S.morphStart = -100;
    } catch (e) {}
    window.setTimeout(() => {
      introReady = true;
      window.__coReady = 1;
      if (P < .4) try {
        IW().__PAUSE = true;
      } catch (e) {}
    }, 1200);
  }, 300);
});
function codaScale(p) {
  const rv = Math.min(1, Math.max(0, (p - .64) / .36));
  return rv < .5 ? 3.2 + (.95 - 3.2) * (1 - Math.pow(1 - rv / .5, 3)) : .95 + .05 * (1 - Math.cos(Math.PI * Math.min(1, (rv - .5) / .5))) / 2;
}
const AUTO = .04;
let dir = 1;
function push(d) {
  dir = d > 0 ? 1 : -1;
  if (d > 0 && goal >= AUTO) return;
  goal = Math.max(0, Math.min(1, goal + d));
  lastIn = window.performance.now();
}
cat.addEventListener('wheel', e => {
  e.preventDefault();
  push(e.deltaY * (e.deltaMode ? .04 : 1) / (PH ? 900 : 1500));
}, {
  passive: false
});
let ty = null;
cat.addEventListener('touchstart', e => {
  ty = e.touches[0].clientY;
}, {
  passive: true
});
cat.addEventListener('touchmove', e => {
  e.preventDefault();
  const y = e.touches[0].clientY;
  if (ty != null) push((y - ty) / (H * 1.1));
  ty = y;
}, {
  passive: false
});
cat.addEventListener('touchend', () => {
  ty = null;
});
window.addEventListener('keydown', e => {
  if (e.key == 'ArrowDown' || e.key == ' ' || e.key == 'PageDown') push(.25);
  if (e.key == 'ArrowUp' || e.key == 'PageUp') push(-.25);
});
window.__push = push;
window.__toStart = () => {
  window.parent.postMessage(Object.assign({
    bl: 1
  }, {
    edge: 1
  }), '*');
};
let last = window.performance.now();
const cl = (x, a, b) => Math.min(1, Math.max(0, (x - a) / (b - a)));
function tick(now) {
  const dt = Math.min(.05, (now - last) / 1000);
  last = now;
  if (dir > 0 && goal >= AUTO && goal < 1) goal = Math.min(1, goal + dt * (goal < .62 ? .58 / 1.6 : .38 / 1.5));else if (now - lastIn > 220) {
    if (dir < 0 && goal < 1 && goal > .3) goal = Math.max(0, goal - dt / 1.6);else if (goal < .3 && goal > 0) goal = Math.max(0, goal - dt / .9);
  }
  const w = 11;
  V += (w * w * (goal - P) - 2 * w * V) * dt;
  P += V * dt;
  if (Math.abs(goal - P) < 1e-4 && Math.abs(V) < 1e-3) {
    P = goal;
    V = 0;
  }
  const p = Math.max(0, Math.min(1, P));
  try {
    const u = UW();
    u.TR = p;
    if (p >= .999 && introReady) {
      u.__PAUSE = true;
    } else u.__resume && u.__resume();
  } catch (e) {}
  try {
    const i = IW();
    if (p > .4 || !introReady) i.__resume && i.__resume();else if (introReady) i.__PAUSE = true;
  } catch (e) {}
  try {
    IW().document.body.classList.toggle('show', p > .985 && introReady && now >= (window.__showAt || 0));
  } catch (e) {}
  cat.style.pointerEvents = up.style.pointerEvents = p > .985 && introReady ? 'none' : 'auto';
  try {
    const i = IW();
    if (p > .55 && p < .995) {
      i.__P = 0;
      i.__V = -2.6 * cl(p, .6, .67) * (1 - cl(p, .72, .94));
    } else if (i.__P != null) {
      i.__P = null;
      i.__V = 0;
    }
  } catch (e) {}
  const io = cl(p, .5, .6) * (introReady ? 1 : 0);
  intro.style.opacity = io;
  {
    const uo = introReady ? 1 - cl(p, .64, .74) : 1;
    up.style.opacity = uo;
    up.style.visibility = uo < .002 ? 'hidden' : '';
  }
  try {
    const i = IW();
    const up1 = cl(p, .5, .62),
      dn = 1 - cl(p, .64, .71);
    i.__CX = Math.pow(up1, 1.5) * dn * dn * (p < .64 ? 1 : 1 + .25 * Math.exp(-(p - .64) / .012));
    i.__CW = 1 - 1.6 * cl(p, .64, .71);
    i.__CP = PT;
  } catch (e) {}
  const rv = cl(p, .64, 1),
    re = 1 - Math.pow(1 - rv, 2.6);
  const sc = codaScale(p);
  const gk = Math.max(0, 1 - rv / .6);
  let gx = 0;
  if (gk > 0 && Math.random() < .35 * gk) gx = (Math.random() - .5) * 80 * gk;
  if (!(gk > 0 && Math.random() < .18 * gk)) {
    intro.style.transform = `translateX(${gx.toFixed(1)}px) scale(${sc.toFixed(4)})`;
  }
  const fb = Math.sin(Math.PI * cl(rv, .7, .97));
  const bl = 26 * (1 - re) * cl(p, .66, .71) + 9 * fb;
  if (io > 0 && bl > .3) {
    dof.style.display = 'block';
    const R0 = (3 + 75 * re) * (1 - fb),
      c = `${PT[0] * 100}% ${PT[1] * 100}%`;
    dof.style.backdropFilter = dof.style.webkitBackdropFilter = `blur(${bl.toFixed(1)}px)`;
    const m = `radial-gradient(ellipse 80% 90% at ${c},transparent ${R0.toFixed(1)}%,#000 ${(R0 + 30).toFixed(1)}%)`;
    dof.style.maskImage = dof.style.webkitMaskImage = m;
  } else dof.style.display = 'none';
  hint.style.opacity = p < .02 ? 1 : 0;
  hint.textContent = p > .98 ? 'SCROLL ↑ UPCOMING' : 'SCROLL ↓ CODA';
  window.__rp = p;
  if (p > .05) window.__wasUp = 1;
  if (window.__wasUp && p < .004 && goal <= 0 && dir < 0) {
    window.__wasUp = 0;
    window.parent.postMessage(Object.assign({
      bl: 1
    }, {
      done: -1
    }), '*');
  }
  window.requestAnimationFrame(tick);
}
window.__seg = {
  start() {
    goal = P = 0;
    V = 0;
    dir = 1;
    window.__wasUp = 0;
  },
  back() {
    goal = .97;
    P = 1;
    V = 0;
    dir = -1;
    lastIn = window.performance.now() - 1000;
    window.__wasUp = 1;
  },
  auto() {
    if (goal < .06) {
      goal = .06;
      dir = 1;
    }
  }
};
window.requestAnimationFrame(tick);
window.__go = v => {
  goal = P = v;
  V = 0;
  dir = 0;
  lastIn = window.performance.now() + 1e9;
};
window.__def({ codaScale: () => codaScale, push: () => push, tick: () => tick });
  },
});
