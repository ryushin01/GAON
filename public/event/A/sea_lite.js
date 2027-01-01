GaonEvent.page("A/sea_lite", {
  uses: [],
  flip: false,
  lang: "",
  htmlClass: "",
  body: {},
  css: `html,body{margin:0;height:100%;overflow:hidden;background:#06121c}
#i{position:fixed;inset:0;width:100%;height:100%;object-fit:cover;transform-origin:50% 55%;animation:z 20s ease-in-out infinite alternate}
#w{position:fixed;inset:0;background:#fff;opacity:0;pointer-events:none}
@keyframes z{from{transform:scale(1)}to{transform:scale(1.07)}}
@media (prefers-reduced-motion:reduce){#i{animation:none}}`,
  html: `<img id="i" alt=""><div id="w"></div>`,
  run(window, document) {
(() => {
  const i = document.getElementById('i'),
    w = document.getElementById('w');
  const pick = () => {
    const s = window.innerHeight > window.innerWidth ? window.__u('sea_port.jpg?v=2') : window.__u('sea_land.jpg?v=2');
    if (!i.src.endsWith(s)) i.src = s;
  };
  pick();
  window.addEventListener('resize', pick);
  window.__seaWarm = () => true;
  const ss = (a, b, x) => {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  window.addEventListener('message', e => {
    const d = e.data;
    if (d && d.sea && d.h != null) w.style.opacity = ss(.62, 1, +d.h).toFixed(3);
  });
})();
  },
});
