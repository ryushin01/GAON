GaonEvent.page("kit/ui", {
  run(window, document) {
(function () {
  const KIT = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '');
  const FONT_CSS = KIT + 'gf/gf.css';
  function link(h) {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = h;
    document.head.appendChild(l);
  }
  link(FONT_CSS);
  const ACTS = window.GaonEvent.content.ACTS;
  const MF = window.GaonEvent.content.LINES;
  const INP = window.GaonEvent.content.INPUTS;
  const DEF_INPUTS = {
    1: [0, 1, 3],
    2: [0, 1, 2]
  };
  const BUS = window.GaonEvent.content.BUSES;
  const FOOT = window.GaonEvent.content.FOOT;
  const HOTPOT = window.GaonEvent.content.PLAY;
  const PAGES = window.GaonEvent.content.PAGES;
  function pageHTML(i, Z) {
    const P = PAGES[i];
    const L = a => Z ? a[1] : a[0];
    let h = `<button class="bl-back bl-m">${Z ? "← 목차로" : "← BACK TO CONTENTS"}</button><div class="bl-hp bl-pg"><div class="n bl-m">${P.n}</div><h3 class="bl-m">${Z ? P.ko : P.en}</h3>`;
    if (P.quote) h += `<p class="q">${L(P.quote)}</p>`;
    if (P.lead) h += `<p class="intro">${L(P.lead)}</p>`;
    P.sec.forEach(s => {
      h += `<section><h4 class="bl-m">${Z ? s.hk : s.h}</h4>`;
      if (s.it) h += s.it.map(w => `<div class="w"><div class="wt">${w[0]}</div><div class="wr bl-m">${Z ? '' : w[1]}</div><div class="wd">${Z ? w[3] : w[2]}</div></div>`).join('');
      if (s.li) h += '<ul>' + s.li.map(x => `<li>${L(x)}</li>`).join('') + '</ul>';
      if (s.kv) h += '<dl>' + s.kv.map(x => `<dt class="bl-m">${Z ? x[1] : x[0]}</dt><dd>${Array.isArray(x[2]) ? L(x[2]) : x[2]}</dd>`).join('') + '</dl>';
      if (s.p) h += `<p class="pl">${L(s.p)}</p>`;
      h += '</section>';
    });
    return h + '</div>';
  }
  const CR_T = window.GaonEvent.content.MARKS;
  const CR_M = [[2, 8.42, 5.52, .5], [3, 9.76, 8.65, .5], [4, 11.06, 8.65, .5], [6, 13.59, 11.79, .5], [8, 19.6, 18.07, .5], [10, 22.04, 18.07, .5], [12, 23.2, 21.21, .5], [14, 25.66, 24.35, .5], [16, 28.1, 27.49, .5], [18, 30.5, 27.49, .5], [20, 33, 30.63, .5]];
  const crF = v => 20 * Math.pow(1000, v / 1000),
    crV = f => Math.log(f / 20) / Math.log(1000) * 1000;
  function condiHTML(ko) {
    const tk = CR_T.map(t => `<button type="button" class="m bl-m" data-f="${t.f}" style="left:calc(5px + (100% - 10px)*${(crV(t.f) / 1000).toFixed(4)})"><i></i>${ko ? t.ko : t.en}</button>`).join('');
    return `<div class="bl-cr"><svg class="ic" viewBox="0 0 64 64" aria-hidden="true"><path fill="none" stroke="#e8edf6" stroke-width=".8" stroke-linecap="round"/></svg><div class="b"><div class="hd"><span class="t bl-m">${ko ? "주파수 공명" : "FREQUENCY RESONANCE"}</span><button type="button" class="sw bl-m" role="switch" aria-checked="false">OFF</button></div><p class="h">${ko ? "단추를 켜고 막대를 밀어 높이를 바꿔 보세요" : "Switch it on, then slide to change the pitch"}</p><div class="sl"><input type="range" min="0" max="1000" step="1" aria-label="${ko ? "주파수" : "Frequency"}"><output class="bl-m"></output><div class="tk"><span class="e l bl-m">20</span>${tk}<span class="e r bl-m">20K</span></div></div></div></div>`;
  }
  function condiInit(pg, ko) {
    const box = pg.querySelector('.bl-cr');
    if (!box) return;
    const pth = box.querySelector('.ic path'),
      sw = box.querySelector('.sw'),
      hint = box.querySelector('.h'),
      hint0 = hint.textContent,
      inp = box.querySelector('input'),
      out = box.querySelector('output');
    let f = 432,
      on = false,
      stopT = 0,
      lastM = -1;
    const crT = {};
    const crJ = (n, al) => {
      const k = n + '|' + al;
      if (crT[k]) return crT[k];
      const A = new Float32Array(257);
      for (let i = 0; i <= 256; i++) {
        const x = al * 1.45 * i / 256;
        let s = 0;
        for (let j = 0; j < 40; j++) {
          const t = (j + .5) / 40 * Math.PI;
          s += Math.cos(n * t - x * Math.sin(t));
        }
        A[i] = s / 40;
      }
      return crT[k] = A;
    };
    const fig = () => {
      const i = Math.min(CR_M.length - 1, Math.floor(crV(f) / 1000 * CR_M.length));
      if (i === lastM) return;
      lastM = i;
      const M = CR_M[i],
        Ja = crJ(M[0], M[1]),
        Jb = crJ(0, M[2]),
        G = 64,
        S = 64 / G,
        V = new Float32Array((G + 1) * (G + 1));
      for (let y = 0; y <= G; y++) for (let x = 0; x <= G; x++) {
        const X = x / G * 2 - 1,
          Y = y / G * 2 - 1,
          r = Math.min(255, Math.hypot(X, Y) / 1.45 * 256 | 0);
        V[y * (G + 1) + x] = Ja[r] * Math.cos(M[0] * Math.atan2(Y, X)) + M[3] * Jb[r];
      }
      const N = t => (t * S).toFixed(1);
      let d = '';
      for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) {
        const o = y * (G + 1) + x,
          A = V[o],
          B = V[o + 1],
          C = V[o + G + 2],
          D = V[o + G + 1],
          p = [];
        if (A * B < 0) p.push(N(x + A / (A - B)) + ' ' + N(y));
        if (B * C < 0) p.push(N(x + 1) + ' ' + N(y + B / (B - C)));
        if (D * C < 0) p.push(N(x + D / (D - C)) + ' ' + N(y + 1));
        if (A * D < 0) p.push(N(x) + ' ' + N(y + A / (A - D)));
        for (let k = 0; k + 1 < p.length; k += 2) d += 'M' + p[k] + 'L' + p[k + 1];
      }
      pth.setAttribute('d', d);
    };
    const fmt = v => v < 1000 ? Math.round(v) + ' Hz' : (v / 1000).toFixed(v < 10000 ? 2 : 1) + ' kHz';
    const snd = d => {
      try {
        window.BoliSound && window.BoliSound.event && window.BoliSound.event('condiment', d);
      } catch (e) {}
    };
    const setF = (v, snap) => {
      f = v;
      out.textContent = fmt(f);
      if (snap) inp.value = Math.round(crV(f));
      fig();
      if (on) snd({
        on: true,
        f
      });
    };
    const set = v => {
      on = v;
      window.clearTimeout(stopT);
      box.classList.toggle('on', v);
      sw.setAttribute('aria-checked', v);
      sw.textContent = v ? 'ON' : 'OFF';
      if (v) {
        snd({
          on: true,
          f
        });
        stopT = window.setTimeout(() => set(false), 60000);
        let s = true;
        try {
          s = !window.BoliSound || !window.BoliSound.soundOn || window.BoliSound.soundOn();
        } catch (e) {}
        hint.textContent = s ? hint0 : ko ? "공간음을 켜야 들립니다" : "Turn on Room tone to hear it";
      } else {
        snd({
          on: false
        });
        hint.textContent = hint0;
      }
    };
    sw.addEventListener('click', e => {
      e.stopPropagation();
      set(!on);
    });
    inp.addEventListener('input', () => setF(crF(+inp.value)));
    ['pointerdown', 'touchstart', 'touchmove'].forEach(k => inp.addEventListener(k, e => e.stopPropagation(), {
      passive: true
    }));
    box.querySelectorAll('.m').forEach(b => b.addEventListener('click', e => {
      e.stopPropagation();
      setF(+b.dataset.f, true);
    }));
    setF(f, true);
  }
  if (window === window.top) window.setTimeout(() => {
    new Image().src = window.__u(KIT + 'card.jpg');
  }, 3000);
  function cardHTML() {
    return '<div class="bl-gc" aria-hidden="true"><img src="' + KIT + 'card.jpg" alt="" width="112" height="157" decoding="async" draggable="false"></div>';
  }
  function hotpotHTML(ko) {
    const H = ko ? HOTPOT.ko : HOTPOT.en;
    return `<button class="bl-back bl-m">${H.back}</button><div class="bl-hp"><div class="n bl-m">BUS.05</div><h3 class="bl-m">${H.t}</h3><p class="intro">${H.p}</p>
${cardHTML()}${condiHTML(ko)}</div>`;
  }
  const PROMPT = window.GaonEvent.content.PROMPTS;
  function autoLang() {
    try {
      const q = new URLSearchParams(window.location.search).get('lang');
      if (q === 'ko' || q === 'en') return q;
      const m = window.window.GaonEvent.lang;
      if (m === 'ko' || m === 'en') return m;
    } catch (e) {}
    try {
      const c = /(?:^|; )bl_cc=([A-Z]{2})/.exec(document.cookie);
      if (c) return /^KR$/.test(c[1]) ? 'ko' : 'en';
    } catch (e) {}
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if (/Seoul/.test(tz)) return 'ko';
    } catch (e) {}
    return /^ko/i.test(navigator.language || '') ? 'ko' : 'en';
  }
  function mount(o) {
    o = Object.assign({
      act: 0,
      title: '',
      titleKo: '',
      titleStyle: 'cold',
      role: '',
      roleKo: '',
      inputs: null,
      prompt: 'start',
      lang: 'auto',
      manifesto: true,
      phone: null,
      glass: true,
      logo: KIT + 'logo.png',
      onAct: null,
      onMenu: null,
      onPrompt: null
    }, o || {});
    let PH = o.phone != null ? o.phone : window.innerWidth < 600;
    const st = {
      lang: o.lang === 'auto' ? autoLang() : o.lang,
      res: true,
      menu: false,
      mf: false,
      fresh: true,
      near: false
    };
    const root = document.createElement('div');
    root.id = 'bl-ui';
    root.innerHTML = `<div class="bl-glass"><i></i><i></i></div><div class="bl-frame"></div><div class="bl-fx"></div>
 <div class="bl-tl"><img class="bl-logo" role="button" tabindex="0" data-press src="${o.logo}" alt=""><button class="bl-res bl-brk bl-m"><span class="bl-bars"><i></i><i></i><i></i></span><span class="bl-lbl"></span></button><button type="button" class="bl-cv bl-m"></button></div><div class="bl-cvt bl-m"></div>
 <div class="bl-tr"><button class="bl-spec bl-brk bl-m"><span class="bl-plus">+</span><span class="bl-lbl"></span></button><button class="bl-ask bl-m"><span></span></button><button class="bl-lang bl-m" title="한국어 / EN"><span></span></button></div>
 <div class="bl-center"><div class="bl-act bl-m"></div><div class="bl-title"></div><div class="bl-role bl-m"></div></div>
 <div class="bl-mf"><div class="bl-mft"></div><div class="src bl-m"></div></div>
 <div class="bl-prompt bl-m pre"><span class="bl-pt"></span><svg viewBox="0 0 60 14"><path fill="none" stroke="currentColor" stroke-width="1"/></svg></div>
 <div class="bl-inputs bl-m"></div><div class="bl-ruler bl-m"></div><div class="bl-probe bl-m"></div>
 <div class="bl-menu"><div class="bl-veil"></div><div class="bl-in"><button class="bl-close bl-m">−∞ dBFS<i class="bl-x"></i></button><div class="bl-buses"></div><div class="bl-page"></div><div class="bl-foot bl-m"></div></div></div>`;
    document.body.appendChild(root);
    const q = s => root.querySelector(s);
    function cls() {
      root.className = [PH && 'ph', st.menu && 'menu', !o.glass && 'noglass', st.lang === 'ko' && 'ko', st.mf && 'mf', st.fresh && 'fresh', st.near && 'near', root.classList.contains('view') && 'view', st.page != null && 'pg'].filter(Boolean).join(' ');
    }
    function render() {
      document.documentElement.classList.toggle('bl-ko', st.lang === 'ko');
      document.documentElement.classList.toggle('bl-menu-open', !!st.menu);
      const Z = st.lang === 'ko',
        L = st.lang,
        a = o.act;
      q('.bl-ruler').innerHTML = ACTS.map((x, i) => {
        const d = Math.abs(i - a);
        return `<div class="bl-r ${i === a ? 'on' : ''} ${d === 1 ? 'nb' : ''} ${d > 1 ? 'far' : ''}" data-i="${i}"><span class="bl-tick"></span><span class="bl-t">${Z ? x.ks : x.s}</span><span class="bl-dot"></span></div>`;
      }).join('');
      q('.bl-act').textContent = Z ? ACTS[a].ko : ACTS[a].k;
      const t = q('.bl-title'),
        zt = Z && o.titleKo;
      t.className = 'bl-title ' + (zt ? 'zt' : o.titleStyle);
      t.textContent = zt ? o.titleKo : o.title;
      q('.bl-center').style.display = o.title ? '' : 'none';
      q('.bl-role').textContent = Z ? o.roleKo : o.role;
      {
        const c = q('.bl-cv');
        c.textContent = PH ? Z ? "나가기" : "EXIT" : Z ? "나가기" : "EXIT";
        c.title = Z ? "GAON으로 돌아가기" : "Back to GAON";
      }
      q('.bl-mft').innerHTML = Z ? `<div class="ko">${MF[a].ko}</div>` : `<div class="en">“${MF[a].en}”</div>`;
      q('.bl-mf .src').textContent = Z ? '떠도는 주파수 · ' + ACTS[a].ko : 'THE TRAVELLING FREQUENCY · ' + ACTS[a].k;
      const ins = o.inputs || DEF_INPUTS[a] || [0, 1];
      const pl = Z ? "방위각 · <b class=\"az\">+0°</b> | 도플러 · <b class=\"dp\">+0 Hz</b>" : "AZIMUTH · <b class=\"az\">+0°</b> | DOPPLER · <b class=\"dp\">+0 Hz</b>";
      q('.bl-inputs').innerHTML = ins.map((i, k) => `<div class="${k === rot % (ins.length + 1) ? 'cur' : ''}">${INP[i][L]}</div>`).join('') + (PH ? `<div class="probe ${rot % (ins.length + 1) === ins.length ? 'cur' : ''}">${pl}</div>` : '');
      {
        const P = PROMPT[o.prompt],
          ph = PH,
          pe = q('.bl-prompt');
        pe.classList.toggle('bx', !!P.bx);
        if (P.bx) {
          const x = P.bx[L];
          q('.bl-pt').innerHTML = '<i class="ar"></i><span class="tx"><span class="c">' + [...x[0]].map(c => '<i>' + c + '</i>').join('') + '</span><span class="o">' + [...'or scroll'].map(c => '<i>' + (c === ' ' ? '&nbsp;' : c) + '</i>').join('') + '</span></span>';
        } else q('.bl-pt').textContent = ph && P[L + 'P'] || P[L];
      }
      root.querySelectorAll('.bl-res .bl-lbl').forEach(e => e.textContent = st.res ? Z ? "공간음" : "ROOM TONE" : Z ? "고요" : "SILENT");
      q('.bl-res').classList.toggle('off', !st.res);
      // 휴대폰에서는 글자가 숨어 막대만 보이므로 이름을 따로 답니다.
      q('.bl-res').setAttribute('aria-label', q('.bl-res .bl-lbl').textContent);
      q('.bl-res').setAttribute('aria-pressed', st.res);
      q('.bl-logo').alt = Z ? '이 막의 한 마디 보기' : 'Read a line for this act';
      q('.bl-spec .bl-lbl').textContent = Z ? "목차" : "CONTENTS";
      q('.bl-ask span').textContent = window.GaonEvent.content.UI.ask[Z ? 0 : 1];
      q('.bl-lang span').textContent = Z ? 'EN' : '한';
      q('.bl-probe').innerHTML = Z ? "방위각 · <b class=\"az\">+0°</b> &nbsp;|&nbsp; 도플러 · <b class=\"dp\">+0 Hz</b>" : "AZIMUTH · <b class=\"az\">+0°</b> &nbsp;|&nbsp; DOPPLER · <b class=\"dp\">+0 Hz</b>";
      {
        const pg = q('.bl-page');
        pg.innerHTML = st.page === 4 ? hotpotHTML(Z) : st.page != null ? pageHTML(st.page, Z) : '';
        root.classList.toggle('pg', st.page != null);
        pg.scrollTop = 0;
        if (st.page === 4) condiInit(pg, Z);
        const bk = pg.querySelector('.bl-back');
        if (bk) bk.onclick = e => {
          e.stopPropagation();
          st.page = null;
          render();
        };
      }
      q('.bl-buses').innerHTML = BUS.map((b, i) => `<div class="bl-bus" role="button" tabindex="0" data-press data-i="${i}" style="transition-delay:${st.menu ? .08 + i * .07 : 0}s"><span class="n bl-m">BUS.0${i + 1}</span><span class="name bl-m">${Z ? b[1] : b[0]}${b[2] ? `<small>${Z ? b[3] : b[2]}</small>` : ''}</span><canvas width="240" height="16"></canvas></div>`).join('');
      q('.bl-foot').innerHTML = FOOT[L];
      cls();
      if (st.rx != null) applyRx();
    }
    function applyRx() {
      const ru = q('.bl-ruler');
      if (!ru) return;
      const it = [...ru.querySelectorAll('.bl-r')],
        n = it.length;
      if (!n) return;
      const x = (st.rx % n + n) % n,
        sp = PH ? 96 : 150;
      ru.classList.add('loop');
      ru.style.setProperty('--ro', (-x * sp).toFixed(1) + 'px');
      let cur = ru.querySelector('.bl-rcur');
      if (!cur) {
        cur = document.createElement('i');
        cur.className = 'bl-rcur';
        ru.appendChild(cur);
      }
      cur.style.left = '50%';
      cur.style.opacity = 1;
      it.forEach((el, i) => {
        let d = i - x;
        d = (d % n + n * 1.5) % n - n / 2;
        const ad = Math.abs(d),
          w = Math.max(0, 1 - ad),
          e = w * w * (3 - 2 * w);
        el.classList.remove('on', 'nb', 'far');
        el.style.transition = 'none';
        el.style.margin = '';
        el.style.transform = `translateX(calc(-50% + ${(d * sp).toFixed(1)}px))`;
        const vis = Math.max(0, 1 - ad / (PH ? 2.2 : 3));
        el.style.display = vis <= 0 ? 'none' : '';
        el.style.opacity = vis.toFixed(3);
        el.style.color = `color-mix(in srgb, var(--w) ${(e * 100).toFixed(1)}%, var(--faint))`;
        const tk = el.querySelector('.bl-tick'),
          t = el.querySelector('.bl-t'),
          dt = el.querySelector('.bl-dot');
        tk.style.transition = 'none';
        tk.style.height = (9 + 5 * e).toFixed(2) + 'px';
        tk.style.top = (-12 - 2 * e).toFixed(2) + 'px';
        tk.style.boxShadow = e > .01 ? `0 0 ${(6 * e).toFixed(1)}px rgba(255,255,255,${(.7 * e).toFixed(2)})` : 'none';
        t.style.transition = 'none';
        t.style.maxWidth = 'none';
        t.style.opacity = 1;
        if (dt) dt.style.display = 'none';
      });
    }
    function rulerAt(x) {
      const n = ACTS.length;
      st.rx = x;
      const r = (Math.round(x) % n + n) % n;
      if (r !== o.act) {
        o.act = r;
        render();
      } else applyRx();
    }
    let freshT, mfT, pT;
    let rot = 0;
    {
      let sz = 12.4,
        hp = 1.15,
        lastQ = null;
      const put = () => {
        root.querySelectorAll('.bl-inputs .sz').forEach(b => b.textContent = sz.toFixed(1) + ' Hz');
        root.querySelectorAll('.bl-inputs .hp').forEach(b => b.textContent = hp.toFixed(2) + ' Hz');
        if (oc) {
          const v = Math.max(.02, oc * (1 + (Math.random() - .5) * .03)),
            h = (st.lang === 'ko' ? "물결 " : "SWELL ") + '<b class="ocv">' + v.toFixed(3) + ' Hz</b> · ';
          root.querySelectorAll('.bl-inputs .oc').forEach(e => {
            if (e.innerHTML !== h) e.innerHTML = h;
            const d = e.parentNode,
              c = d.querySelector('.cb'),
              lim = Math.min(window.innerWidth - 16, q('.bl-inputs').getBoundingClientRect().right + 2);
            if (c) {
              c.style.display = '';
              if (d.scrollWidth > d.clientWidth + 1 || c.getBoundingClientRect().right > lim) c.style.display = 'none';
            }
            if (d.scrollWidth > d.clientWidth + 1) e.innerHTML = '';
          });
        }
      };
      let oc = 0;
      const sea = () => {
        if (window.__blTier === 'lite') return;
        window.fetch('https://marine-api.open-meteo.com/v1/marine?latitude=24.75&longitude=54.0&current=wave_period').then(r => r.json()).then(j => {
          const p = j && j.current && +j.current.wave_period;
          if (p > 0) {
            oc = 1 / p;
            put();
          }
        }).catch(() => {});
      };
      window.setTimeout(sea, 2500);
      window.setInterval(sea, 900000);
      const feed = () => window.fetch('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_hour.geojson').then(r => r.json()).then(j => {
        const f = j.features && j.features[0];
        if (!f) return;
        const id = f.id,
          m = +f.properties.mag || 1;
        sz = Math.max(4, Math.min(24, 6 + m * 3.1 + Math.random() * .6));
        if (lastQ && id !== lastQ) {
          const b = q('.bl-inputs .sz');
          if (b) {
            b.dataset.m = m;
            b.classList.add('hit', 'quake');
            window.setTimeout(() => b.classList.remove('hit'), 600);
            window.setTimeout(() => b.classList.remove('quake'), 2000);
          }
        }
        lastQ = id;
        put();
      }).catch(() => {});
      feed();
      window.setInterval(feed, 60000);
      window.setInterval(() => {
        sz = Math.max(4, Math.min(24, sz + (Math.random() - .5) * .3));
        hp = Math.max(1.02, Math.min(1.3, hp + (Math.random() - .5) * .02));
        put();
      }, 1000);
    }
    window.setInterval(() => {
      if (!PH) return;
      const it = root.querySelectorAll('.bl-inputs > div');
      if (!it.length) return;
      rot = (rot + 1) % it.length;
      it.forEach((e, k) => e.classList.toggle('cur', k === rot));
    }, 10000);
    function enter() {
      st.fresh = true;
      cls();
      window.clearTimeout(freshT);
      freshT = window.setTimeout(() => {
        st.fresh = false;
        cls();
      }, 4200);
    }
    function showPrompt() {
      const p = q('.bl-prompt');
      p.classList.remove('rest', 'pre');
      p.classList.add('pin');
      window.clearTimeout(pT);
      pT = window.setTimeout(() => {
        p.classList.remove('pin');
        p.classList.add('rest');
      }, 3200);
    }
    function playManifesto() {
      showPrompt();
      return;
      if (!o.manifesto) {
        showPrompt();
        return;
      }
      window.clearTimeout(mfT);
      st.mf = true;
      cls();
      mfT = window.setTimeout(() => {
        st.mf = false;
        cls();
        showPrompt();
      }, 3700);
    }
    if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
      const HS = '.bl-logo,.bl-res,.bl-spec,.bl-ask,.bl-lang,.bl-prompt,.bl-r';
      root.addEventListener('pointerdown', e => {
        const t = e.target.closest && e.target.closest(HS);
        if (!t) return;
        t.classList.remove('bl-calm');
        t.classList.add('bl-flash');
        window.setTimeout(() => {
          t.classList.remove('bl-flash');
          t.classList.add('bl-calm');
        }, 150);
        const off = () => {
          t.classList.remove('bl-calm');
          t.removeEventListener('pointerleave', off);
        };
        t.addEventListener('pointerleave', off);
      }, true);
    }
    q('.bl-prompt').addEventListener('click', e => {
      e.stopPropagation();
      e.preventDefault();
      if (o.onPrompt) o.onPrompt();else if (o.onAct) o.onAct(o.act + 1);
    });
    q('.bl-buses').addEventListener('click', e => {
      const b = e.target.closest('.bl-bus');
      if (!b) return;
      const i = +b.dataset.i;
      st.page = i;
      render();
    });
    q('.bl-res').onclick = () => {
      st.res = !st.res;
      render();
    };
    {
      let cvT;
      q('.bl-cv').addEventListener('click', e => {
        e.stopPropagation();
        window.GaonEvent.leave();
        const t = q('.bl-cvt');
        t.textContent = st.lang === 'ko' ? "GAON으로 돌아갑니다" : "Going back to GAON";
        t.classList.add('on');
        window.clearTimeout(cvT);
        cvT = window.setTimeout(() => t.classList.remove('on'), 3200);
      });
    }
    q('.bl-lang').onclick = () => {
      st.lang = st.lang === 'en' ? 'ko' : 'en';
      render();
      o.onLang && o.onLang(st.lang);
    };
    q('.bl-spec').onclick = () => {
      st.menu = true;
      st.page = null;
      render();
      o.onMenu && o.onMenu(true);
    };
    q('.bl-close').onclick = () => {
      st.menu = false;
      st.page = null;
      render();
      o.onMenu && o.onMenu(false);
    };
    q('.bl-ruler').addEventListener('click', e => {
      const r = e.target.closest('.bl-r');
      if (r && o.onAct) o.onAct(+r.dataset.i);
    });
    let mx = window.innerWidth / 2,
      my = window.innerHeight / 2,
      pmx = mx,
      vel = 0,
      moved = false;
    let tilt = null,
      lastTouch = -9e9;
    window.addEventListener('deviceorientation', e => {
      if (e.gamma == null) return;
      if (!tilt) tilt = {
        g: 0,
        b: 0,
        pb: e.beta || 0
      };
      tilt.g = e.gamma;
      tilt.b = e.beta || 0;
    });
    window.addEventListener('pointerdown', e => {
      lastTouch = window.performance.now();
      mx = e.clientX;
      my = e.clientY;
      pmx = mx;
      if (window.DeviceOrientationEvent && DeviceOrientationEvent.requestPermission && !tilt) DeviceOrientationEvent.requestPermission().catch(() => {});
    }, {
      passive: true
    });
    window.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') lastTouch = window.performance.now();
      mx = e.clientX;
      my = e.clientY;
      moved = true;
      const n = !PH && my > window.innerHeight - 150;
      if (n !== st.near) {
        st.near = n;
        cls();
        if (st.rx != null) applyRx();
      }
    });
    const fx = q('.bl-fx'),
      FD = Math.min(2, window.devicePixelRatio || 1);
    let W,
      H,
      fxL = 0,
      fxT = 0,
      fxOn = true,
      curC = null,
      curK = -1,
      curX = null,
      curY = null,
      azS = '',
      dpS = '';
    const fxMk = s => {
      const c = document.createElement('canvas');
      c.width = c.height = s * FD;
      c.style.cssText = `position:absolute;left:0;top:0;width:${s}px;height:${s}px`;
      fx.appendChild(c);
      const x = c.getContext('2d');
      x.setTransform(FD, 0, 0, FD, 0, 0);
      return {
        c,
        x,
        s
      };
    };
    function rs() {
      W = window.innerWidth;
      H = window.innerHeight;
      const r = fx.getBoundingClientRect();
      fxL = r.left;
      fxT = r.top;
      curX = null;
    }
    window.addEventListener('resize', rs);
    rs();
    window.addEventListener('resize', () => {
      if (o.phone != null) return;
      const p = window.innerWidth < 600;
      if (p !== PH) {
        PH = p;
        render();
      }
    });
    const rings = [];
    let lastRing = -9,
      quake = 0,
      nextQuake = 4 + Math.random() * 6;
    const T0 = window.performance.now();
    function frame(now) {
      const t = (now - T0) / 1000;
      let az, dp;
      if (PH && tilt && now - lastTouch > 1500) {
        az = Math.round(tilt.g * 2);
        vel += ((tilt.b - tilt.pb) * 3 - vel) * .08;
        tilt.pb = tilt.b;
        dp = Math.round(vel);
      } else {
        az = Math.round(Math.atan2(mx - W / 2, H / 2 - my) * 180 / Math.PI);
        vel += (mx - pmx - vel) * .08;
        pmx = mx;
        dp = Math.round(vel * 1.4);
      }
      az = Math.max(-180, Math.min(180, az));
      {
        const a = (az >= 0 ? '+' : '') + az + '°',
          b = (dp >= 0 ? '+' : '') + dp + ' Hz';
        if (a !== azS) {
          azS = a;
          root.querySelectorAll('.az').forEach(A => A.textContent = a);
        }
        if (b !== dpS) {
          dpS = b;
          root.querySelectorAll('.dp').forEach(D => D.textContent = b);
        }
      }
      root.querySelectorAll('.bl-bars i').forEach((b, i) => {
        b.style.height = st.res ? (35 + 60 * Math.abs(Math.sin(t * (1.3 + i * .7) + i))).toFixed(0) + '%' : '12%';
      });
      let d = '';
      {
        const pa0 = window.__pAmp || 1,
          nw = window.performance.now();
        window.__pPh = (window.__pPh || 0) + Math.min(.1, (nw - (window.__pLt || nw)) / 1000) * 2.2 * (1 + .15 * Math.min(1, Math.max(0, (pa0 - 1) / 1.1)));
        window.__pLt = nw;
      }
      for (let i = 0; i <= 60; i += 2) {
        const pa = window.__pAmp || 1;
        const y = 7 + Math.min(6, 4 * pa) * Math.sin(i * .25 - window.__pPh) * Math.sin(i / 60 * Math.PI);
        d += (i ? 'L' : 'M') + i + ' ' + y.toFixed(2);
      }
      q('.bl-prompt path').setAttribute('d', d);
      if (t > nextQuake) {
        quake = t;
        nextQuake = t + 6 + Math.random() * 8;
        const b = q('.bl-inputs b');
        if (b) {
          b.classList.add('hit');
          window.setTimeout(() => b.classList.remove('hit'), 500);
        }
      }
      const qk = Math.max(0, 1 - (t - quake) / 1.4);
      {
        const show = !PH && moved && !st.menu;
        if (show !== fxOn) {
          fxOn = show;
          fx.style.display = show ? '' : 'none';
        }
      }
      if (!PH && moved && !st.menu) {
        if (!curC) curC = fxMk(40);
        {
          const k = Math.round(qk * 60);
          if (k !== curK) {
            curK = k;
            const x = curC.x;
            x.clearRect(0, 0, 40, 40);
            const gl = x.createRadialGradient(20, 20, 0, 20, 20, 9 + 5 * qk);
            gl.addColorStop(0, `rgba(240,244,250,${.32 + .4 * qk})`);
            gl.addColorStop(1, 'rgba(240,244,250,0)');
            x.fillStyle = gl;
            x.beginPath();
            x.arc(20, 20, 14 + 5 * qk, 0, 6.2832);
            x.fill();
          }
          if (mx !== curX || my !== curY) {
            curX = mx;
            curY = my;
            curC.c.style.transform = `translate(${(mx - fxL - 20).toFixed(1)}px,${(my - fxT - 20).toFixed(1)}px)`;
          }
        }
        if (t - lastRing > 1.7) {
          rings.push({
            x: mx,
            y: my,
            b: t,
            R: 16,
            a: .1
          });
          lastRing = t;
        }
        if (qk > .99 && !rings.some(r => r.big && t - r.b < .2)) rings.push({
          x: mx,
          y: my,
          b: t,
          R: 30,
          a: .22,
          big: 1
        });
        for (let i = rings.length - 1; i >= 0; i--) {
          const R = rings[i],
            u = (t - R.b) / 1.6;
          if (u > 1) {
            if (R.k) R.k.c.remove();
            rings.splice(i, 1);
            continue;
          }
          const h = R.R + 6;
          if (!R.k) {
            R.k = fxMk(h * 2);
            R.k.c.style.transform = `translate(${(R.x - fxL - h).toFixed(1)}px,${(R.y - fxT - h).toFixed(1)}px)`;
          }
          const x = R.k.x;
          x.clearRect(0, 0, h * 2, h * 2);
          x.beginPath();
          x.arc(h, h, 3 + R.R * (1 - Math.pow(1 - u, 2)), 0, 6.2832);
          x.strokeStyle = `rgba(233,237,243,${R.a * Math.pow(1 - u, 1.5)})`;
          x.lineWidth = .7;
          x.stroke();
        }
      }
      if (st.menu) root.querySelectorAll('.bl-bus canvas').forEach((m, i) => {
        const c = m.getContext('2d');
        c.clearRect(0, 0, 240, 16);
        for (let k = 0; k < 30; k++) {
          const lv = .35 + .4 * Math.abs(Math.sin(t * (.9 + i * .23) + i)) + .1 * Math.sin(t * 7 + k);
          c.fillStyle = k / 30 < lv ? 'rgba(233,237,243,.75)' : 'rgba(233,237,243,.1)';
          c.fillRect(2 + k * 8, 3, 5, 10);
        }
      });
      window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
    const vw = document.createElement('div');
    vw.className = 'bl-view';
    vw.innerHTML = '<div class="bl-vveil"></div><div class="bl-vin bl-safe"><div class="bl-vhd"><span class="bl-vct"></span><button class="bl-vx bl-m"></button></div><div class="bl-vmedia"></div><a class="bl-vlink bl-m" target="_blank" rel="noopener"></a><div class="bl-vtext"><div class="bl-vrole bl-m"></div><h2 class="bl-vtitle"></h2><p class="bl-vdesc"></p><div class="bl-vaw"></div></div></div>';
    root.insertBefore(vw, root.firstChild);
    let W0 = null;
    function openWork(w) {
      W0 = w || {};
      const Z = st.lang === 'ko',
        id = ytId(W0.youtube),
        poster = W0.poster || (id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : '');
      vw.querySelector('.bl-vct').innerHTML = W0.i && W0.n ? count(W0.i, W0.n, Z) : '';
      vw.querySelector('.bl-vx').textContent = Z ? "닫기 ✕" : "CLOSE ✕";
      const md = vw.querySelector('.bl-vmedia');
      md.innerHTML = `<button class="bl-vplay" aria-label="play">${poster ? `<img src="${esc(poster)}" alt="">` : ''}<i><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></i></button>`;
      md.querySelector('.bl-vplay').onclick = () => {
        if (W0.video) {
          md.innerHTML = `<video src="${esc(W0.video)}" ${poster ? `poster="${esc(poster)}"` : ''} controls autoplay playsinline></video>`;
        } else if (id && W0.loop) {
          md.innerHTML = `<video src="${esc(W0.loop)}" ${poster ? `poster="${esc(poster)}"` : ''} autoplay muted loop playsinline></video>`;
        } else if (id) {
          md.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
        } else if (W0.link) window.open(W0.link, '_blank');
      };
      vw.querySelector('.bl-vrole').textContent = Z ? W0.roleKo || W0.role || '' : W0.role || '';
      vw.querySelector('.bl-vtitle').textContent = Z ? W0.titleKo || W0.title || '' : W0.title || '';
      vw.querySelector('.bl-vdesc').textContent = Z ? W0.descKo || W0.desc || '' : W0.desc || '';
      vw.querySelector('.bl-vaw').innerHTML = W0.awards && W0.awards.length ? awardsHTML(W0.awards, Z) : '';
      const ln = vw.querySelector('.bl-vlink'),
        href = W0.link || (id ? `https://www.youtube.com/watch?v=${id}` : '');
      ln.style.display = href ? '' : 'none';
      ln.href = href;
      ln.textContent = Z ? "" : "";
      root.classList.add('view');
      vw.querySelector('.bl-vin').scrollTop = 0;
    }
    function closeWork() {
      root.classList.remove('view');
      {
        const m = vw.querySelector('.bl-vmedia');
        m.querySelectorAll('video').forEach(v => {
          try {
            v.pause();
            v.removeAttribute('src');
            v.load();
          } catch (e) {}
        });
        m.querySelectorAll('iframe').forEach(f => {
          try {
            f.src = 'about:blank';
          } catch (e) {}
        });
        m.innerHTML = '';
      }
      o.onCloseWork && o.onCloseWork();
    }
    vw.querySelector('.bl-vx').onclick = vw.querySelector('.bl-vveil').onclick = closeWork;
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape' && root.classList.contains('view')) closeWork();
    });
    document.documentElement.style.setProperty('--bl-safe-x', PH ? '24px' : 'clamp(64px,6vw,96px)');
    document.documentElement.classList.toggle('bl-ph', !!PH);
    render();
    enter();
    return {
      set(n) {
        Object.assign(o, n);
        if (n.lang) st.lang = n.lang;
        render();
      },
      enter() {
        enter();
        playManifesto();
      },
      playManifesto,
      showPrompt,
      count: (i, n) => count(i, n, st.lang === 'ko'),
      awards: list => awardsHTML(list, st.lang === 'ko'),
      act: () => {
        const A = ACTS[o.act] || ACTS[0];
        return st.lang === 'ko' ? A.ko : A.k;
      },
      openWork,
      closeWork,
      menu(v) {
        st.menu = v;
        render();
      },
      rulerAt,
      setLang(l) {
        if (l !== st.lang) {
          st.lang = l;
          render();
        }
      },
      get lang() {
        return st.lang;
      },
      el: root
    };
  }
  const esc = x => String(x == null ? '' : x).replace(/[&<>"]/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;'
  })[c]);
  function ytId(u) {
    if (!u) return '';
    const m = String(u).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    return m ? m[1] : /^[\w-]{11}$/.test(u) ? u : '';
  }
  function awardsHTML(list, ko) {
    return `<ul class="bl-awards">${(list || []).map(a => `<li><span class="lg">${a.img ? `<img src="${esc(a.img)}" alt="">` : ''}</span><span class="tx">${esc(ko && a.textKo ? a.textKo : a.text)}</span></li>`).join('')}</ul>`;
  }
  function count(i, n, ko) {
    const p = x => String(x).padStart(2, '0');
    return `<span class="bl-count">${ko ? "곡" : "TRACKS"} <b>${p(i)}</b> / ${p(n)}</span>`;
  }
  window.BoliUI = {
    mount,
    ACTS,
    MF,
    count,
    awardsHTML,
    ytId
  };
})();
  },
});
