GaonEvent.page("sound/cook", {
  run(window, document) {
(function () {
  const B = window.BS_ENGINE;
  if (!B || !B.ck) return;
  const tl = document.querySelector('#bl-ui .bl-tl');
  if (!tl || document.getElementById('bsCook')) return;
  const KITCHEN = window.GaonEvent.content.KITCHEN;
  const DISH = KITCHEN.dish;
  let v = {
    rice: 100,
    dish: 100
  };
  try {
    const s = JSON.parse(window.localStorage.getItem('bsCook') || 'null');
    if (s) v = s;
  } catch (e) {}
  B.ck(v.rice / 100, v.dish / 100);
  const ko = () => document.querySelector('#bl-ui').classList.contains('ko');
  const css = document.createElement('style');
  css.textContent = `#bsCook{all:unset;cursor:pointer;font:inherit;letter-spacing:inherit;color:inherit;pointer-events:auto}#bsCookP{position:fixed;z-index:60;left:calc(var(--fl,0px) + var(--edge,24px));top:84px;width:min(78vw,260px);padding:14px 16px;background:rgba(8,10,14,.82);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid rgba(233,237,243,.16);border-radius:10px;color:#dfe6f2;font:300 11px/1.5 "JetBrains Mono","GAON Event Sans",ui-monospace,monospace;letter-spacing:.06em;pointer-events:auto}#bsCookP[hidden],#bsCookB[hidden]{display:none}#bsCookB{position:fixed;inset:0;z-index:59;background:transparent}#bsCookP .x{all:unset;position:absolute;top:6px;right:6px;width:32px;height:32px;cursor:pointer;border-radius:50%}#bsCookP .x::before,#bsCookP .x::after{content:"";position:absolute;left:50%;top:50%;width:12px;height:1.2px;background:#dfe6f2}#bsCookP .x::before{transform:translate(-50%,-50%) rotate(45deg)}#bsCookP .x::after{transform:translate(-50%,-50%) rotate(-45deg)}#bsCookP .x:hover{background:rgba(255,255,255,.1)}#bsCookP .x:focus-visible{outline:1px solid #fff}#bsCookP .t{font-size:12px;color:#fff;margin-bottom:10px;padding-right:28px}#bsCookP label{display:grid;grid-template-columns:78px minmax(0,1fr) 34px;gap:8px;align-items:center;margin:6px 0}#bsCookP input{width:100%;height:26px;margin:0;background:transparent;-webkit-appearance:none;appearance:none;cursor:pointer}#bsCookP input::-webkit-slider-runnable-track{height:1px;background:rgba(233,237,243,.38)}#bsCookP input::-moz-range-track{height:1px;background:rgba(233,237,243,.38)}#bsCookP input::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:26px;height:26px;margin-top:-13px;border:0;background:center/contain no-repeat}#bsCookP input::-moz-range-thumb{width:26px;height:26px;border:0;background:center/contain no-repeat}#bsCookP .r-rice input::-webkit-slider-thumb{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%230a0c11' stroke='%23e8edf6' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 12c0-3.5 2.8-6 6-6s6 2.5 6 6'/%3E%3Cpath d='M4 12h16a8 8 0 0 1-16 0z'/%3E%3Cpath d='M9 21h6'/%3E%3Cpath d='M10 9.2h.01M13.6 8.6h.01M12 10.4h.01'/%3E%3C/svg%3E")}#bsCookP .r-rice input::-moz-range-thumb{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%230a0c11' stroke='%23e8edf6' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 12c0-3.5 2.8-6 6-6s6 2.5 6 6'/%3E%3Cpath d='M4 12h16a8 8 0 0 1-16 0z'/%3E%3Cpath d='M9 21h6'/%3E%3Cpath d='M10 9.2h.01M13.6 8.6h.01M12 10.4h.01'/%3E%3C/svg%3E")}#bsCookP .r-dish input::-webkit-slider-thumb{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%230a0c11' stroke='%23e8edf6' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M10 9c-.9-1 .9-2 0-3.2M14 9c-.9-1 .9-2 0-3.2'/%3E%3Cpath d='M7 16.5c0-3 2.2-5 5-5s5 2 5 5'/%3E%3Cpath d='M3 16.5h18c-1 2.6-4.2 3.6-9 3.6s-8-1-9-3.6z'/%3E%3C/svg%3E")}#bsCookP .r-dish input::-moz-range-thumb{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%230a0c11' stroke='%23e8edf6' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M10 9c-.9-1 .9-2 0-3.2M14 9c-.9-1 .9-2 0-3.2'/%3E%3Cpath d='M7 16.5c0-3 2.2-5 5-5s5 2 5 5'/%3E%3Cpath d='M3 16.5h18c-1 2.6-4.2 3.6-9 3.6s-8-1-9-3.6z'/%3E%3C/svg%3E")}#bsCookP input:focus-visible{outline:1px solid #fff;outline-offset:2px}#bsCookP output{text-align:right;font-variant-numeric:tabular-nums}`;
  document.head.appendChild(css);
  const b = document.createElement('button');
  b.id = 'bsCook';
  b.className = 'bl-m';
  const p = document.createElement('div');
  p.id = 'bsCookP';
  p.hidden = true;
  const t = document.createElement('div');
  t.className = 't';
  p.append(t);
  const xb = document.createElement('button');
  xb.className = 'x';
  xb.type = 'button';
  p.append(xb);
  const bd = document.createElement('div');
  bd.id = 'bsCookB';
  bd.hidden = true;
  const row = (k, zhN, enN) => {
    const l = document.createElement('label');
    l.className = 'r-' + k;
    const n = document.createElement('span'),
      i = document.createElement('input'),
      o = document.createElement('output');
    i.type = 'range';
    i.min = 0;
    i.max = 150;
    i.value = v[k];
    o.textContent = v[k];
    i.oninput = () => {
      v[k] = +i.value;
      o.textContent = v[k];
      B.ck(v.rice / 100, v.dish / 100);
      try {
        window.localStorage.setItem('bsCook', JSON.stringify(v));
      } catch (e) {}
    };
    l.append(n, i, o);
    p.append(l);
    return () => {
      n.textContent = ko() ? zhN : enN;
    };
  };
  const r1 = row('rice', ...KITCHEN.a),
    r2 = row('dish', ...KITCHEN.b);
  document.body.append(bd, p);
  tl.append(b);
  const ren = () => {
    xb.setAttribute('aria-label', ko() ? "닫기" : "Close");
    b.textContent = ko() ? "소리 섞기" : "MIXER";
    const x = Math.min(6, Math.round(B.x() || 0) % 7);
    t.textContent = DISH[x][ko() ? 0 : 1];
    r1();
    r2();
  };
  ren();
  window.setInterval(ren, 800);
  const op = o => {
    p.hidden = !o;
    bd.hidden = !o;
    if (o) ren();
  };
  b.addEventListener('click', e => {
    e.stopPropagation();
    op(p.hidden);
  });
  xb.addEventListener('click', e => {
    e.stopPropagation();
    op(false);
  });
  bd.addEventListener('click', e => {
    e.stopPropagation();
    op(false);
  });
  bd.addEventListener('wheel', e => {
    e.stopPropagation();
    op(false);
  }, {
    passive: true
  });
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !p.hidden) op(false);
  });
  ['wheel', 'touchstart', 'touchmove', 'pointerdown'].forEach(k => p.addEventListener(k, e => e.stopPropagation()));
})();
  },
});
