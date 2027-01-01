GaonEvent.page("sound", {
  run(window, document) {
(function () {
  const u32 = (d, o) => d.getUint32(o);
  function parse(ab) {
    const d = new DataView(ab),
      B = new Uint8Array(ab),
      out = {};
    const walk = (s, e) => {
      while (s + 8 <= e) {
        let n = u32(d, s),
          h = 8;
        const t = String.fromCharCode(B[s + 4], B[s + 5], B[s + 6], B[s + 7]);
        if (n === 1) {
          n = u32(d, s + 8) * 4294967296 + u32(d, s + 12);
          h = 16;
        }
        if (n === 0) n = e - s;
        if (n < h) break;
        if (t === 'moov' || t === 'trak' || t === 'mdia' || t === 'minf' || t === 'stbl') walk(s + h, s + n);else if (!out[t]) out[t] = [s + h, s + n];
        s += n;
      }
    };
    walk(0, ab.byteLength);
    if (!out.stsd || !out.stsz || !out.stsc || !out.stco || !out.mdhd) throw new Error('m4a: missing table');
    const sd = out.stsd[0];
    if (String.fromCharCode(B[sd + 12], B[sd + 13], B[sd + 14], B[sd + 15]) !== 'mp4a') throw new Error('m4a: not AAC');
    const ch = d.getUint16(sd + 8 + 8 + 16),
      sr = d.getUint16(sd + 8 + 8 + 24);
    let asc = null;
    for (let p = sd + 8 + 36; p < out.stsd[1] - 8; p++) {
      if (B[p] === 0x65 && B[p + 1] === 0x73 && B[p + 2] === 0x64 && B[p + 3] === 0x73) {
        let q = p + 8;
        const len = () => {
          let n = 0,
            b;
          do {
            b = B[q++];
            n = n << 7 | b & 127;
          } while (b & 128);
          return n;
        };
        if (B[q++] !== 3) break;
        len();
        q += 3;
        if (B[q++] !== 4) break;
        len();
        q += 13;
        if (B[q++] !== 5) break;
        const n = len();
        asc = B.slice(q, q + n);
        break;
      }
    }
    if (!asc) throw new Error('m4a: no decoder setup');
    const z = out.stsz[0],
      fixed = u32(d, z + 4),
      count = u32(d, z + 8),
      size = i => fixed || u32(d, z + 12 + i * 4);
    const c = out.stsc[0],
      nc = u32(d, c + 4),
      runs = [];
    for (let i = 0; i < nc; i++) runs.push([u32(d, c + 8 + i * 12), u32(d, c + 12 + i * 12)]);
    const o = out.stco[0],
      no = u32(d, o + 4),
      packets = [];
    let k = 0;
    for (let chunk = 1, r = 0; chunk <= no && k < count; chunk++) {
      while (r + 1 < runs.length && runs[r + 1][0] <= chunk) r++;
      let at = u32(d, o + 8 + (chunk - 1) * 4);
      for (let j = 0; j < runs[r][1] && k < count; j++, k++) {
        const n = size(k);
        packets.push([at, n]);
        at += n;
      }
    }
    let lead = 2112,
      valid = count * 1024 - 2112;
    const m = /iTunSMPB[\s\S]{0,40}? 0{8} ([0-9A-F]{8}) ([0-9A-F]{8}) ([0-9A-F]{16})/i.exec(new TextDecoder('latin1').decode(B.subarray(0, Math.min(B.length, out.mdat ? Math.max(out.mdat[0], 4096) : B.length)))) || /iTunSMPB[\s\S]{0,40}? 0{8} ([0-9A-F]{8}) ([0-9A-F]{8}) ([0-9A-F]{16})/i.exec(new TextDecoder('latin1').decode(B.subarray(Math.max(0, B.length - 4096))));
    if (m) {
      lead = parseInt(m[1], 16);
      valid = parseInt(m[3], 16);
    }
    return {
      ch,
      sr: sr || 48000,
      asc,
      packets,
      lead,
      valid,
      B
    };
  }
  let okP = null;
  const able = () => okP || (okP = (async () => {
    if (typeof AudioDecoder === 'undefined' || typeof EncodedAudioChunk === 'undefined') return false;
    try {
      return !!(await AudioDecoder.isConfigSupported({
        codec: 'mp4a.40.2',
        sampleRate: 48000,
        numberOfChannels: 2
      })).supported;
    } catch (e) {
      return false;
    }
  })());
  let chain = Promise.resolve();
  function feed(f, ch, adts) {
    let got = 0;
    const fi = (f.asc[0] & 7) << 1 | f.asc[1] >> 7,
      cc = f.asc[1] >> 3 & 15,
      pr = Math.max(0, (f.asc[0] >> 3) - 1);
    return new Promise((res, rej) => {
      const dec = new AudioDecoder({
        output(a) {
          try {
            const n = a.numberOfFrames;
            if (got + n > ch[0].length) {
              for (let c = 0; c < f.ch; c++) {
                const g = new Float32Array(got + n + 4096);
                g.set(ch[c]);
                ch[c] = g;
              }
            }
            for (let c = 0; c < f.ch; c++) a.copyTo(ch[c].subarray(got, got + n), {
              planeIndex: Math.min(c, a.numberOfChannels - 1),
              format: 'f32-planar'
            });
            got += n;
          } catch (e) {
            rej(e);
          } finally {
            a.close();
          }
        },
        error: rej
      });
      dec.configure({
        codec: 'mp4a.40.2',
        sampleRate: f.sr,
        numberOfChannels: f.ch,
        description: f.asc
      });
      f.packets.forEach(([at, n], i) => {
        let data = f.B.subarray(at, at + n);
        if (adts) {
          const L = n + 7,
            d = new Uint8Array(L);
          d[0] = 0xFF;
          d[1] = 0xF1;
          d[2] = pr << 6 | fi << 2 | cc >> 2;
          d[3] = (cc & 3) << 6 | L >> 11;
          d[4] = L >> 3 & 255;
          d[5] = (L & 7) << 5 | 0x1F;
          d[6] = 0xFC;
          d.set(data, 7);
          data = d;
        }
        dec.decode(new EncodedAudioChunk({
          type: 'key',
          timestamp: Math.round(i * 1024 * 1e6 / f.sr),
          duration: Math.round(1024 * 1e6 / f.sr),
          data
        }));
      });
      dec.flush().then(() => {
        try {
          dec.close();
        } catch (e) {}
        res(got);
      }, rej);
    });
  }
  let wrap = true;
  async function run(ab, raw) {
    if (!(await able())) throw new Error('no AAC decoder');
    const f = parse(ab),
      total = f.packets.length * 1024,
      ch = [];
    for (let c = 0; c < f.ch; c++) ch.push(new Float32Array(total + 2048));
    let got = 0;
    try {
      got = await feed(f, ch, wrap);
    } catch (e) {
      wrap = !wrap;
      got = await feed(f, ch, wrap);
    }
    if (raw) return {
      ch,
      got,
      f
    };
    const cut = Math.max(0, f.lead - Math.max(0, total - got)),
      len = Math.max(1, Math.min(f.valid, got - cut));
    const buf = new AudioBuffer({
      length: len,
      numberOfChannels: f.ch,
      sampleRate: f.sr
    });
    for (let c = 0; c < f.ch; c++) buf.copyToChannel(ch[c].subarray(cut, cut + len), c);
    return buf;
  }
  window.BL_AAC = (ab, raw) => {
    const p = chain.then(() => run(ab, raw));
    chain = p.catch(() => {});
    return p;
  };
  let native = null;
  window.BL_DECODE = (ctx, ab) => {
    if (native === false) return window.BL_AAC(ab);
    const keep = native ? null : ab.slice(0);
    return new Promise((res, rej) => {
      const p = ctx.decodeAudioData(ab, res, rej);
      if (p && p.catch) p.catch(rej);
    }).then(b => {
      native = true;
      return b;
    }, e => {
      if (!keep) throw e;
      return window.BL_AAC(keep).then(b => {
        native = false;
        return b;
      });
    });
  };
})();
(function () {
  const Q = new URLSearchParams(window.location.search);
  const AC = window.AudioContext || window.webkitAudioContext;
  const mkAC = () => {
    if (window.__blTier === 'lite') {
      let c = null;
      try {
        c = new AC({
          latencyHint: 'playback'
        });
      } catch (e) {
        c = new AC();
      }
      liteRev(c);
      return c;
    }
    return new AC();
  };
  function liteRev(c) {
    try {
      const mk = c.createConvolver.bind(c),
        D = Object.getOwnPropertyDescriptor(window.ConvolverNode.prototype, 'buffer');
      if (!D || !D.set) return;
      c.createConvolver = function () {
        const n = mk();
        Object.defineProperty(n, 'buffer', {
          configurable: true,
          get() {
            return D.get.call(n);
          },
          set(b) {
            if (b && b.duration > .75) {
              const L = Math.round(b.sampleRate * .7),
                f = Math.round(b.sampleRate * .15),
                t = c.createBuffer(b.numberOfChannels, L, b.sampleRate);
              for (let ch = 0; ch < b.numberOfChannels; ch++) {
                const src = b.getChannelData(ch),
                  dst = t.getChannelData(ch);
                dst.set(src.subarray(0, L));
                for (let i = 0; i < f; i++) dst[L - 1 - i] *= i / f;
              }
              b = t;
            }
            D.set.call(n, b);
          }
        });
        return n;
      };
    } catch (e) {}
  }
  const START = Q.get('seg');
  const KEY = 'blSoundMode';
  function saved() {
    try {
      return window.sessionStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }
  function choose(m) {
    mode = m;
    try {
      window.sessionStorage.setItem(KEY, m);
    } catch (e) {}
  }
  let mode = START && START !== 'L' ? saved() || (Q.has('sounddebug') ? 'sound' : null) : null;
  let seg = START || 'L',
    entered = mode === 'sound';
  let bedDone = false,
    bedAn = null,
    bedBuf = null,
    bedT0 = 0,
    preIn = null,
    ctx = null,
    master = null,
    duck = null,
    lp = null,
    lp2 = null,
    res = null,
    input = null,
    fg = null,
    eng = null,
    an = null,
    td = null,
    primed = false;
  let resT = 0,
    lastCut = -1,
    lastDuck = -1,
    fc = 0,
    phone = false,
    resOff = false,
    video = false,
    vq = null;
  const V = 34,
    PRE = function () {
      const cache = {};
      let stop = false;
      const m = window.fetch("@@/sound/bank/manifest.json?v=" + V).then(r => r.ok ? r.json() : null).catch(() => null);
      const url = n => "@@/sound/bank/" + n + '.m4a?v=' + V,
        get = n => cache[n] || (cache[n] = window.fetch(url(n)).then(r => {
          if (!r.ok) throw new Error('sound ' + n);
          return r.arrayBuffer();
        }));
      m.then(async man => {
        if (!man) return;
        await new Promise(r => window.setTimeout(r, 1500));
        const order = [];
        if (lite()) {
          for (let i = 0; i < 7; i++) {
            order.push('tr' + i + '_fw');
            order.push('tr' + i + '_bw');
          }
          for (const n of order) {
            if (stop) return;
            try {
              await get(n);
            } catch (e) {}
          }
          return;
        }
        ['O', 'T'].forEach(f => (man.banks[f] || []).forEach(x => order.push(x)));
        ['tr0', 'tr1'].forEach(t => {
          order.push(t + '_fw');
          order.push(t + '_bw');
        });
        ['I', 'E', 'D'].forEach(f => (man.banks[f] || []).forEach(x => order.push(x)));
        for (let i = 2; i < 7; i++) {
          order.push('tr' + i + '_fw');
          order.push('tr' + i + '_bw');
        }
        for (const n of order) {
          if (stop) return;
          try {
            await get(n);
          } catch (e) {}
        }
      });
      const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext,
        fine = !(window.matchMedia && window.matchMedia('(pointer:coarse)').matches),
        dc = {};
      let oc = null;
      const dec = n => dc[n] || (dc[n] = get(n).then(ab => {
        oc = oc || new OC(2, 1, 48000);
        return window.BL_DECODE(oc, ab.slice(0));
      }));
      const bd = {},
        bed = i => bd[i] || (bd[i] = window.fetch("@@/sound/lite/act" + i + '.m4a?v=1').then(r => {
          if (!r.ok) throw new Error('bed');
          return r.arrayBuffer();
        }).then(ab => {
          oc = oc || new OC(2, 1, 48000);
          return window.BL_DECODE(oc, ab);
        }).catch(() => {
          delete bd[i];
          return null;
        }));
      const lite = () => window.__blTier === 'lite';
      m.then(async man => {
        if (!man) return;
        await new Promise(r => window.setTimeout(r, 1500));
        if (lite()) {
          for (const n of ['tr0_fw', 'tr0_bw']) {
            if (stop) return;
            try {
              await dec(n);
            } catch (e) {
              delete dc[n];
            }
          }
          if (!stop) await bed(0);
          if (!stop) await bed(1);
          for (const n of ['tr1_fw', 'tr1_bw']) {
            if (stop) return;
            try {
              await dec(n);
            } catch (e) {
              delete dc[n];
            }
          }
          return;
        }
        const list = fine ? Object.keys(man.files) : [...(man.banks.O || []), ...(man.banks.T || []), 'tr0_fw', 'tr0_bw', 'tr1_fw', 'tr1_bw'];
        for (const n of list) {
          if (stop) return;
          try {
            await dec(n);
          } catch (e) {
            delete dc[n];
          }
        }
      });
      return {
        manifest: m,
        get: n => get(n),
        dec: fine ? dec : n => dc[n] || null,
        bed,
        stop() {
          stop = true;
        }
      };
    }();
  function session(t) {
    try {
      if (navigator.audioSession) navigator.audioSession.type = t;
    } catch (e) {}
  }
  let preCtx = null;
  if (AC && !(window.matchMedia && window.matchMedia('(pointer:coarse)').matches)) window.setTimeout(() => {
    if (!ctx && !preCtx && mode !== 'quiet') try {
      preCtx = mkAC();
    } catch (e) {}
  }, 1500);
  function build() {
    if (ctx || !AC || mode === 'quiet') return;
    session('playback');
    ctx = preCtx || mkAC();
    preCtx = null;
    master = ctx.createGain();
    master.gain.value = 0;
    duck = ctx.createGain();
    duck.gain.value = 1;
    lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 20000;
    lp.Q.value = .7;
    lp2 = ctx.createBiquadFilter();
    lp2.type = 'lowpass';
    lp2.frequency.value = 20000;
    lp2.Q.value = .7;
    res = ctx.createGain();
    res.gain.value = 1;
    input = ctx.createGain();
    fg = ctx.createGain();
    fg.connect(res);
    input.connect(lp);
    lp.connect(lp2);
    lp2.connect(duck);
    duck.connect(res);
    vq = ctx.createGain();
    vq.gain.value = video ? 0 : 1;
    res.connect(vq);
    vq.connect(master);
    if (Q.has('sounddebug')) window.__vq = vq;
    {
      const lpF = ctx.createBiquadFilter();
      lpF.type = 'lowpass';
      lpF.frequency.value = 18000;
      lpF.Q.value = .5;
      const lim = ctx.createDynamicsCompressor();
      lim.threshold.value = -3;
      lim.knee.value = 2;
      lim.ratio.value = 20;
      lim.attack.value = .002;
      lim.release.value = .18;
      const trim = ctx.createGain();
      trim.gain.value = .92;
      master.connect(lpF);
      lpF.connect(lim);
      lim.connect(trim);
      trim.connect(ctx.destination);
    }
    if (Q.has('sounddebug')) {
      an = ctx.createAnalyser();
      an.fftSize = 1024;
      td = new Uint8Array(an.fftSize);
      master.connect(an);
    }
    loadEngine();
  }
  window.setTimeout(() => {
    if (!Q.has('tune') && !window.BS_ENGINE && !document.getElementById('bsEng')) {
      const sc = document.createElement('script');
      sc.id = 'bsEng';
      sc.src = window.__u('sound/engine.js?v=') + V;
      document.head.appendChild(sc);
    }
  }, 2500);
  function loadEngine() {
    const tune = Q.has('tune');
    const go = () => {
      if (!ctx || eng || !window.BS_ENGINE) return;
      eng = window.BS_ENGINE;
      preIn = ctx.createGain();
      preIn.connect(input);
      eng.start(ctx, preIn, {
        fg,
        phone: !!(window.matchMedia && window.matchMedia('(pointer:coarse)').matches),
        debug: Q.has('sounddebug'),
        tune,
        pre: PRE
      });
      if (eng.prep) eng.prep(0);
      if (input && !bedDone) {
        input.gain.value = 0;
        bedAn = ctx.createAnalyser();
        bedAn.fftSize = 512;
        bedBuf = new Float32Array(512);
        preIn.connect(bedAn);
        bedT0 = window.performance.now();
      }
      if (entered) fadeIn();
      if (tune) {
        const t = document.createElement('script');
        t.src = window.__u('sound/tune.js?v=') + V;
        document.head.appendChild(t);
      }
      const ck = document.createElement('script');
      ck.src = window.__u('sound/cook.js?v=') + V;
      document.head.appendChild(ck);
    };
    if (window.BS_ENGINE) return go();
    const had = document.getElementById('bsEng');
    if (had) {
      had.addEventListener('load', go, {
        once: true
      });
      return;
    }
    const sc = document.createElement('script');
    sc.src = window.__u('sound/engine.js?v=') + V;
    sc.onload = go;
    sc.onerror = () => console.warn('sound engine failed to load');
    document.head.appendChild(sc);
  }
  function wake() {
    if (!ctx) return;
    if (ctx.state !== 'running') {
      const p = ctx.resume();
      if (p && p.catch) p.catch(() => {});
    }
    if (!primed) {
      primed = true;
      const b = ctx.createBufferSource();
      b.buffer = ctx.createBuffer(1, 1, ctx.sampleRate);
      b.connect(ctx.destination);
      b.start(0);
    }
  }
  function goQuiet() {
    PRE.stop();
    choose('quiet');
    session('auto');
    if (ctx) {
      const c = ctx;
      ctx = master = duck = lp = lp2 = res = input = fg = eng = an = null;
      try {
        c.close();
      } catch (e) {}
    }
    window.setTimeout(() => {
      const b = document.querySelector('#bl-ui .bl-res');
      if (b && !b.classList.contains('off')) b.click();
    }, 0);
  }
  function bedFade() {
    if (bedDone || !input) return;
    bedDone = true;
    if (bedAn) {
      try {
        preIn.disconnect(bedAn);
      } catch (e) {}
      bedAn = null;
    }
    const t = ctx.currentTime + .01,
      n = 96,
      c = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1),
        v = Math.sin(u * Math.PI / 2);
      c[i] = v * v * (.25 + .75 * u) + .75 * (1 - u) * u * u;
    }
    c[n - 1] = 1;
    input.gain.cancelScheduledValues(t);
    input.gain.setValueAtTime(0, t);
    input.gain.setValueCurveAtTime(c, t, 4);
  }
  function fadeIn() {
    if (mode !== 'sound' || !ctx) return;
    const t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setTargetAtTime(1, t, .25);
  }
  function onGesture(e) {
    const t = e.target,
      el = t && t.closest ? t : t && t.parentElement;
    if (seg === 'L' && el && el.closest) {
      const quiet = el.closest('#enterQuiet'),
        sound = el.closest('#enterSound');
      if (quiet && e.type === 'click') {
        goQuiet();
        return;
      }
      if (sound && mode !== 'quiet') {
        if (e.type === 'click') choose('sound');
        if (e.type !== 'pointerdown') {
          build();
          wake();
        }
        return;
      }
    }
    if (entered && eng && eng.event && e.type === 'click' && el && el.closest) {
      const f = fEl(el);
      if (f) {
        eng.event('foley', {
          el: f.id,
          click: true,
          px: px(e)
        });
        const bs = el.closest('.bl-bus');
        if (bs && bs.dataset.i === '4' && !hotShown) {
          hotShown = true;
          eng.event('hotpot', 'open');
        }
      }
    }
    if (mode === 'quiet' && entered && el && el.closest && el.closest('.bl-res') && e.type === 'click') {
      choose('sound');
      session('playback');
      build();
      wake();
      fadeIn();
      return;
    }
    if (mode === 'sound') {
      build();
      wake();
      if (entered) fadeIn();
    }
  }
  let hotShown = false,
    lastOver = null,
    lastView = null,
    lastG = -1,
    lastGc = -1;
  const FSEL = 'button,a,[role=button],.bl-bus,.bl-r,.bl-prompt,.bl-res,.bl-logo,.bl-spec,.bl-ask,.bl-lang,.vw,.dv,.pill,.chip,.bl-vlink,.bl-vplay,[data-w],[data-e],.mi,.rk,.ti';
  const hashS = t => {
    let h = 0;
    for (let i = 0; i < t.length; i++) h = h * 31 + t.charCodeAt(i) | 0;
    return Math.abs(h);
  };
  function fEl(el) {
    let f = el.closest(FSEL);
    if (!f) {
      try {
        const v = el.ownerDocument.defaultView;
        let c = el;
        for (let i = 0; i < 4 && c && c.nodeType === 1; i++, c = c.parentElement) {
          if (v.getComputedStyle(c).cursor === 'pointer') {
            f = c;
            break;
          }
        }
      } catch (e) {}
    }
    if (!f) return null;
    return {
      node: f,
      id: hashS(String(f.className || '') + (f.id || '') + (f.dataset && f.dataset.i || '') + (f.textContent || '').slice(0, 20)) % 7
    };
  }
  function px(e) {
    const v = e.view || window;
    return v.innerWidth ? ((e.clientX || 0) / v.innerWidth * 2 - 1) * .6 : 0;
  }
  function onOver(e) {
    if (!entered || mode !== 'sound' || !eng || !eng.event || e.pointerType === 'touch') return;
    const t = e.target,
      el = t && t.closest ? t : t && t.parentElement;
    if (!el || !el.closest) return;
    const f = fEl(el),
      n = f ? f.node : null;
    if (n === lastOver) return;
    const was = lastOver;
    lastOver = n;
    if (was && was.classList && was.classList.contains('bl-bus') && was.dataset.i === '4') eng.event('hotpot', 'leave');
    if (!f) return;
    eng.event('foley', {
      el: f.id,
      click: false,
      px: px(e)
    });
    if (n.classList && n.classList.contains('bl-bus') && n.dataset.i === '4') eng.event('hotpot', 'hover');
  }
  function playerOn(w) {
    try {
      if (w.document && w.document.querySelector('#player.on iframe,#player.on video,.bl-vmedia iframe,.bl-vmedia video')) return true;
      for (let i = 0; i < w.frames.length; i++) if (playerOn(w.frames[i])) return true;
    } catch (e) {}
    return false;
  }
  let playChk = 0;
  function playerCheck() {
    if (++playChk % 15) return;
    video = playerOn(window);
  }
  function watchAsk() {
    const log = document.querySelector('#ask .log');
    if (!log || log.__bsW) return;
    log.__bsW = 1;
    let first = true;
    new MutationObserver(ms => {
      ms.forEach(m => m.addedNodes.forEach(n => {
        if (!n.classList || !n.classList.contains('a')) return;
        if (first) {
          first = false;
          return;
        }
        window.setTimeout(() => {
          if (eng && eng.event) eng.event('ask-say', (n.textContent || '').length);
        }, 260);
      }));
    }).observe(log, {
      childList: true
    });
  }
  let ty = null,
    lastMv = 0;
  function live() {
    return entered && mode === 'sound' && eng && eng.push;
  }
  function onWheel(e) {
    if (!live()) return;
    eng.push((e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY) * .0016);
  }
  function onTouch(e) {
    if (!live() || !e.touches || !e.touches[0]) return;
    const y = e.touches[0].clientY;
    if (ty != null) eng.push((ty - y) * .006);
    ty = y;
  }
  function onMove(e) {
    if (!live() || e.pointerType === 'touch') return;
    const n = window.performance.now();
    if (n - lastMv < 40) return;
    lastMv = n;
    const v = e.view || window;
    if (!v.innerWidth) return;
    eng.pointer(e.clientX / v.innerWidth * 2 - 1);
  }
  const KINDS = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'];
  function hook(win) {
    try {
      if (!win.__bsHook) {
        win.__bsHook = 1;
        KINDS.forEach(k => win.addEventListener(k, onGesture, {
          capture: true,
          passive: true
        }));
        win.addEventListener('pointerover', onOver, {
          capture: true,
          passive: true
        });
        win.addEventListener('wheel', onWheel, {
          capture: true,
          passive: true
        });
        win.addEventListener('touchmove', onTouch, {
          capture: true,
          passive: true
        });
        win.addEventListener('touchend', () => {
          ty = null;
        }, {
          capture: true,
          passive: true
        });
        win.addEventListener('pointermove', onMove, {
          capture: true,
          passive: true
        });
      }
      for (let i = 0; i < win.frames.length; i++) hook(win.frames[i]);
    } catch (e) {}
  }
  hook(window);
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend();else if (mode === 'sound') ctx.resume();
  });
  let dbg = null,
    last = '';
  if (Q.has('sounddebug')) {
    dbg = document.createElement('pre');
    dbg.style.cssText = 'position:fixed;left:8px;top:8px;z-index:99999;margin:0;padding:8px 10px;background:rgba(0,0,0,.75);color:#9fe;font:11px/1.45 ui-monospace,monospace;pointer-events:none;white-space:pre';
    window.addEventListener('DOMContentLoaded', () => document.body.appendChild(dbg));
  }
  function peak() {
    if (!an) return 0;
    an.getByteTimeDomainData(td);
    let m = 0;
    for (let i = 0; i < td.length; i++) {
      const v = Math.abs(td[i] - 128);
      if (v > m) m = v;
    }
    return m / 128;
  }
  function audioLine() {
    const st = eng && eng.status ? eng.status() : null;
    return `sound ${mode || "s1"}  audio ${ctx ? ctx.state : ''}  peak ${peak().toFixed(3)}  session ${navigator.audioSession ? navigator.audioSession.type : ''}` + (st ? `\n ${st.banks || "s2"}   ${st.tr || "s2"}   ${st.worker ? '' : ''}   ${st.on}${st.err ? "s3" + st.err : ''}` : '');
  }
  if (dbg) window.__bsDebug = () => ({
    mode,
    state: ctx ? ctx.state : null,
    peak: peak(),
    hasCtx: !!ctx,
    gain: master ? master.gain.value : null
  });
  window.BoliSound = {
    soundOn() {
      return !!(eng && entered && mode === 'sound' && !resOff);
    },
    frame(s) {
      seg = s.seg;
      phone = s.phone;
      if (++fc % 20 === 0 || seg === 'L') hook(window);
      if (fc % 40 === 0) {
        watchAsk();
        if (eng && eng.quake && mode === 'sound') {
          const LQ = window.__blTier === 'lite',
            sz = document.querySelector('#bl-ui .bl-inputs .sz.' + (LQ ? 'hit' : 'quake'));
          if (sz && !sz.__bsQ) {
            sz.__bsQ = 1;
            window.setTimeout(() => {
              sz.__bsQ = 0;
            }, 3000);
            eng.quake(LQ ? ((parseFloat(sz.textContent) || 12) - 6) / 3.1 : +sz.dataset.m || 2);
          }
        }
      }
      if (dbg) {
        const t = `seg ${s.seg}  x ${s.x.toFixed(3)}  rp ${s.rp == null ? '-' : s.rp.toFixed(3)}  home ${s.home == null ? '-' : s.home.toFixed(3)}\nfilm ${s.film ? s.film.i + '/' + s.film.n + (s.film.busy ? ' busy' : '') : '-'}  view ${+s.view} menu ${+s.menu} signal ${+s.signal} ask ${+s.ask} busy ${+s.busy}  ${s.lang}${s.phone ? ' phone' : ''}\nevent ${last}\n${audioLine()}`;
        if (dbg.textContent !== t) dbg.textContent = t;
      }
      if (mode !== 'sound' || !ctx) return;
      if (ctx.state !== 'running' && !resOff && !document.hidden && fc % 60 === 0) {
        const p = ctx.resume();
        if (p && p.catch) p.catch(() => {});
      }
      if (eng && entered && s.seg !== 'L') {
        eng.apply((s.x % 7 + 7) % 7);
        if (bedAn && ctx.state === 'running') {
          bedAn.getFloatTimeDomainData(bedBuf);
          let pk = 0;
          for (let i = 0; i < 512; i++) {
            const v = bedBuf[i];
            if (v > pk) pk = v;else if (-v > pk) pk = -v;
          }
          if (pk > .0003 || window.performance.now() - bedT0 > 12000) bedFade();
        }
      }
      const uiEl = document.querySelector('#bl-ui'),
        pg = !!(uiEl && uiEl.classList.contains('pg'));
      playerCheck(s);
      if (lastView != null && s.view !== lastView && eng && eng.event) eng.event('foley', {
        el: s.view ? 3 : 1,
        click: true,
        px: 0,
        soft: 1
      });
      lastView = s.view;
      if (s.seg === 'G' && eng && eng.event) {
        let g = null;
        try {
          const f = document.querySelector('#stage iframe.on');
          g = f && f.contentWindow.__g;
        } catch (e) {}
        if (g) {
          if (g.hov !== lastG) {
            if (g.hov >= 0) eng.event('foley', {
              el: g.hov,
              click: false,
              px: 0
            });
            lastG = g.hov;
          }
          if (g.ck !== lastGc) {
            if (g.ck >= 0) eng.event('foley', {
              el: g.ck,
              click: true,
              px: 0
            });else if (lastGc >= 0) eng.event('foley', {
              el: 1,
              click: true,
              px: 0
            });
            lastGc = g.ck;
          }
        }
      }
      const moldView = s.view && s.seg === 'A' && (s.home == null || s.home < 1.5);
      const open = s.menu ? pg ? [130, -7] : [350, -4] : s.ask ? [180, -5] : s.signal ? [500, -3] : moldView ? [20000, -4] : [20000, 0];
      if (hotShown && !(s.menu && pg)) {
        hotShown = false;
        if (eng && eng.event) eng.event('hotpot', 'close');
      }
      const b = document.querySelector('#bl-ui .bl-res'),
        off = !!(b && b.classList.contains('off'));
      const key = open[0] + '|' + open[1] + '|' + video + '|' + off,
        t = ctx.currentTime;
      if (key !== lastCut) {
        lastCut = key;
        const tc = open[0] < 20000 ? .18 : .7,
          fr = off ? 60 : open[0];
        lp.frequency.setTargetAtTime(fr, t, off ? .3 : tc);
        lp2.frequency.setTargetAtTime(fr, t, off ? .3 : tc);
        duck.gain.setTargetAtTime(video ? 0 : Math.pow(10, open[1] / 20), t, video ? .5 : tc);
        if (vq) vq.gain.setTargetAtTime(video ? 0 : 1, t, video ? .5 : .7);
        res.gain.setTargetAtTime(off ? 0 : 1, t, off ? .3 : .25);
        if (off !== resOff) {
          resOff = off;
          window.clearTimeout(resT);
          if (off) resT = window.setTimeout(() => {
            if (ctx && resOff && ctx.state === 'running') ctx.suspend();
          }, 1600);else wake();
        }
      }
    },
    event(k, d) {
      last = k + ' ' + JSON.stringify(d);
      if (eng && eng.event && entered && mode === 'sound') eng.event(k, d);
      if (k === 'enter') {
        entered = true;
        if (mode === 'sound') {
          build();
          wake();
          fadeIn();
        }
      }
    }
  };
})();
  },
});
