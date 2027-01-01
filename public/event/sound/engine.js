GaonEvent.page("sound/engine", {
  run(window, document) {
function BL_LITE() {
  try {
    return (window.__blTier || window.top.__blTier) === 'lite';
  } catch (e) {
    return false;
  }
}
function BL_AHEAD() {
  try {
    return (window.__blTier || window.top.__blTier) === 'lite' ? 4 : 1.2;
  } catch (e) {
    return 1.2;
  }
}
window.BS_ENGINE = function () {
  'use strict';

  const D2 = 73.416,
    rnd = (a, b) => a + Math.random() * (b - a),
    exp = (a, b, u) => a * Math.pow(b / a, u),
    IRC = {},
    MIXK = {
      rice: 1,
      dish: 1
    };
  let ctx = null,
    sum = null,
    bankQ = Promise.resolve();
  const W = (f, e) => {
    f.__env = e;
    return f;
  };
  let fw = null,
    fwId = 0,
    fwBad = true /* 원본의 일꾼 스레드는 코드 글자를 실행해 PC 앱의 보안 정책에 걸립니다. 주 스레드에서 5ms씩 나눠 계산하는 원본의 다른 길을 씁니다. */;
  const fwWait = {};
  function fwEnv(e) {
    const o = {};
    for (const k in e || {}) {
      const v = e[k];
      if (typeof v === 'function') o[k] = {
        __fn: v.toString()
      };else if (v && typeof v === 'object' && !ArrayBuffer.isView(v) && !Array.isArray(v)) {
        const c = {};
        for (const j in v) if (typeof v[j] === 'number') c[j] = v[j];
        o[k] = c;
      } else o[k] = v;
    }
    return o;
  }
  function fftW0() {
    try {
      if (!fw) {
        fw = new window.Worker("@@/sound/fft-worker.js?v=5");
        fw.onmessage = m => {
          const w = fwWait[m.data.id];
          delete fwWait[m.data.id];
          if (m.data.err) {
            console.warn('sound fft', m.data.err);
            STAT.err = m.data.err;
            w(null);
          } else w(m.data.out);
        };
        fw.onerror = e => {
          console.warn('sound fft worker', e.message);
          STAT.err = e.message;
          fwBad = true;
          Object.keys(fwWait).forEach(k => {
            fwWait[k](null);
            delete fwWait[k];
          });
        };
      }
    } catch (e) {
      fwBad = true;
    }
  }
  function fftW(sr, sec, fn) {
    if (fwBad) return Promise.resolve(null);
    fftW0();
    if (fwBad) return Promise.resolve(null);
    const id = ++fwId;
    return new Promise(r => {
      fwWait[id] = r;
      fw.postMessage({
        id,
        sr,
        sec,
        src: fn.toString(),
        env: fwEnv(fn.__env)
      });
    });
  }
  const STAT = {
    err: null
  };
  function fftIR(sr, a, src0, srcT) {
    if (fwBad) return Promise.resolve(null);
    fftW0();
    if (fwBad) return Promise.resolve(null);
    const id = ++fwId;
    return new Promise(r => {
      fwWait[id] = r;
      fw.postMessage({
        id,
        type: 'ir',
        sr,
        a,
        src0,
        srcT
      });
    });
  }
  const MK = {
    O: () => {
      const BSF = 'O';
      const D2 = 73.416,
        D1 = D2 / 2;
      const D7 = Math.pow(10, -7 / 20);
      const H2 = Math.pow(10, -2 / 20);
      const E = [['strings', "s4", 'gEpic', 1, 'epic'], ['brass', "s5", 'gEpic', 1, 'epic'], ['horn', "s6", 'gEpic', 1, 'epic'], ['choir', "s7", 'gEpic', 1, 'epic'], ['timp', "s8", 'gEpic', 1, 'epic'], ['trem', "s9", 'gEpic', 1, 'epic'], ['horizon', "s10", 'gLow', 1.6, 'layer'], ['breath', "s11", 'gLow', 1, 'layer'], ['deep', "s12", 'gLow', 0.6, 'layer'], ['pulsar', "s13", 'gLow', 1, 'layer'], ['signal', "s14", 'gLow', 1 * H2, 'event'], ['answer', "s15", 'gLow', 0.5, 'event'], ['sparkle', "s16", 'gTex', 1 * H2, 'event'], ['probe', "s17", 'gTex', 1 * H2, 'event'], ['aurora', "s18", 'gTex', 0.2, 'event'], ['revC', "s19", 'gTex', 0.6 * H2, 'event'], ['crystal', "s20", 'gCry', .6 * H2, 'star'], ['refract', "s21", 'gCry', .6 * H2, 'star'], ['prism', "s22", 'gCry', .45 * H2, 'star'], ['shard', "s23", 'gCry', .9 * H2, 'star'], ['stut', "s24", 'gCry', .7 * H2, 'star'], ['tick2', "s25", 'gCry', 1 * H2, 'star'], ['ringc', "s26", 'gCry', .6 * H2, 'star'], ['tick', "s27", 'gUi', 2.5 * H2, 'ui'], ['relay', "s28", 'gUi', 1.6 * H2, 'ui'], ['smear', "s29", 'gFft', 1 * H2, 'event'], ['fourier', "s30", 'gFft', 1, 'dyn'], ['turn', "s31", 'gDyn', 1, 'dyn'], ['hfollow', "s32", 'gDyn', 1, 'dyn'], ['chain', "s33", 'gDyn', 1 * H2, 'event'], ['arc', "s34", 'gDyn', 1, 'dyn'], ['shimmer', "s35", 'gDyn', 1, 'dyn'], ['exciter', "s36", 'gDyn', 1, 'dyn'], ['duck', "s37", 'gDyn', 1, 'dyn'], ['tunedV', "s38", 'gDyn', 1, 'dyn'], ['twink', "s39", 'gDyn', 1, 'dyn'], ['wander', "s40", 'gDyn', 1, 'dyn'], ['doppler', "s41", 'gDyn', 1, 'dyn'], ['fallD', "s42", 'gDown', 1, 'down'], ['stair', "s43", 'gDown', 1, 'down'], ['last', "s44", 'gDown', 1, 'down'], ['dive', "s45", 'gDown', 1, 'down'], ['fftOut', "s46", 'gDown', 1, 'down'], ['close', "s47", 'gDown', 1, 'dyn'], ['thin', "s48", 'gDown', 1, 'dyn'], ['lowLast', "s49", 'gDown', 1, 'dyn'], ['lowSink', "s50", 'gDown', 1, 'dyn']];
      const FADEA = 3;
      const P = {
        quick: 0,
        inten: .4,
        sparse: 0,
        ver: 'A',
        grand: .6,
        depth: 9,
        down: 0,
        downFn: null,
        low: .6,
        tex: .6,
        dens: .5,
        soft: .6,
        bus: 1,
        dopP: .5,
        on: Object.fromEntries(E.map(e => [e[0], 1])),
        solo: null
      };
      const rnd = (a, b) => a + Math.random() * (b - a),
        pick = a => a[Math.floor(Math.random() * a.length)];
      const enabled = id => P.on && P.on[id] && (!P.solo || P.solo === id || (E.find(e => e[0] === id) || [])[4] === 'dyn');
      const BASE = 32;
      const CK = [16, 18, 22, 24, 32, 36, 44, 48, 54, 64];
      function makeIR(ctx, sec, bright, pre) {
        const K = BSF + 'n' + sec + '|' + bright + '|' + pre;
        if (IRC[K]) return IRC[K];
        const R = makeIR0(ctx, sec, bright, pre);
        IRC[K] = R;
        return R;
      }
      function makeIR0(ctx, sec, bright, pre) {
        const sr = ctx.sampleRate,
          len = sr * sec | 0,
          b = ctx.createBuffer(2, len, sr),
          preN = sr * pre | 0;
        for (let ch = 0; ch < 2; ch++) {
          const d = b.getChannelData(ch);
          let y = 0;
          for (let i = preN; i < len; i++) {
            const u = (i - preN) / (len - preN),
              a = bright * (1 - u * .8) + .04;
            y += a * (Math.random() * 2 - 1 - y);
            d[i] = y * Math.pow(1 - u, 1.6) * Math.exp(-4.2 * u);
          }
        }
        return b;
      }
      function makeTunedIR(ctx, sec) {
        const K = BSF + 't' + sec;
        if (IRC[K]) return IRC[K];
        const R = makeTunedIR0(ctx, sec);
        IRC[K] = R;
        return R;
      }
      function makeTunedIR0(ctx, sec) {
        const sr = ctx.sampleRate,
          len = sr * sec | 0,
          b = ctx.createBuffer(2, len, sr),
          base = makeIR(ctx, sec, .4, .03),
          PART = [4, 6, 8, 9, 12, 16, 18, 24, 27, 32, 36, 48, 54, 64, 72];
        for (let ch = 0; ch < 2; ch++) {
          const d = b.getChannelData(ch),
            n = base.getChannelData(ch);
          for (let i = 0; i < len; i++) d[i] = n[i] * .3;
          PART.forEach(k => {
            const w = 2 * Math.PI * D2 * k / sr,
              ph = Math.random() * 6.28,
              tau = rnd(.8, 1.6),
              pre = sr * .03 | 0;
            let c1 = Math.sin(ph),
              c2 = Math.sin(ph - w),
              e = .05;
            const co = 2 * Math.cos(w),
              dc = Math.exp(-1 / (tau * sr));
            for (let i = pre; i < len; i++) {
              const v = co * c1 - c2;
              c2 = c1;
              c1 = v;
              e *= dc;
              d[i] += v * e;
            }
          });
        }
        return b;
      }
      function fft(re, im, inv) {
        const n = re.length;
        for (let i = 1, j = 0; i < n; i++) {
          let b = n >> 1;
          for (; j & b; b >>= 1) j ^= b;
          j ^= b;
          if (i < j) {
            [re[i], re[j]] = [re[j], re[i]];
            [im[i], im[j]] = [im[j], im[i]];
          }
        }
        for (let l = 2; l <= n; l <<= 1) {
          const a = (inv ? 2 : -2) * Math.PI / l,
            wr = Math.cos(a),
            wi = Math.sin(a);
          for (let i = 0; i < n; i += l) {
            let cr = 1,
              ci = 0;
            for (let j = 0; j < l / 2; j++) {
              const u = i + j,
                v = u + l / 2,
                tr = re[v] * cr - im[v] * ci,
                ti = re[v] * ci + im[v] * cr;
              re[v] = re[u] - tr;
              im[v] = im[u] - ti;
              re[u] += tr;
              im[u] += ti;
              const t = cr * wr - ci * wi;
              ci = cr * wi + ci * wr;
              cr = t;
            }
          }
        }
        if (inv) for (let i = 0; i < n; i++) {
          re[i] /= n;
          im[i] /= n;
        }
      }
      const N = 4096,
        HOP = 1024,
        HANN = (() => {
          const w = new Float32Array(N);
          for (let i = 0; i < N; i++) w[i] = .5 - .5 * Math.cos(2 * Math.PI * i / N);
          return w;
        })();
      async function specSynth(sr, sec, magAt) {
        const W0 = await fftW(sr, sec, magAt);
        if (W0) return W0;
        const len = sr * sec | 0,
          out = new Float32Array(len + N),
          frames = len / HOP | 0,
          re = new Float64Array(N),
          im = new Float64Array(N);
        let last = window.performance.now();
        for (let f = 0; f < frames; f++) {
          if (window.performance.now() - last > 5) {
            await new Promise(r => window.setTimeout(r, 0));
            last = window.performance.now();
          }
          re.fill(0);
          im.fill(0);
          for (let k = 1; k < N / 2; k++) {
            const m = magAt(f, k, k * sr / N, frames);
            if (m <= 0) continue;
            const ph = Math.random() * 6.283;
            re[k] = m * Math.cos(ph);
            im[k] = m * Math.sin(ph);
            re[N - k] = re[k];
            im[N - k] = -im[k];
          }
          fft(re, im, true);
          const o = f * HOP;
          for (let i = 0; i < N; i++) out[o + i] += re[i] * HANN[i];
        }
        return out.subarray(0, len);
      }
      function normalize(a, peak = .9) {
        let p = 0;
        for (let i = 0; i < a.length; i++) p = Math.max(p, Math.abs(a[i]));
        const g = p ? peak / p : 1;
        for (let i = 0; i < a.length; i++) a[i] *= g;
        return a;
      }
      function toBuf(sr, a, b) {
        const buf = new AudioBuffer({
          numberOfChannels: 2,
          length: a.length,
          sampleRate: sr
        });
        buf.copyToChannel(Float32Array.from(a), 0);
        buf.copyToChannel(Float32Array.from(b || a), 1);
        return buf;
      }
      function loopFade(a, fade) {
        const n = a.length,
          o = new Float32Array(n - fade);
        for (let i = 0; i < n - fade; i++) o[i] = a[i];
        for (let i = 0; i < fade; i++) {
          const u = i / fade;
          o[i] = o[i] * Math.sqrt(u) + a[n - fade + i] * Math.sqrt(1 - u);
        }
        return o;
      }
      const tick = () => new Promise(r => window.setTimeout(r, 0));
      function periodic(ctx, amps) {
        const re = new Float32Array(amps.length + 1),
          im = new Float32Array(amps.length + 1);
        amps.forEach((a, i) => im[i + 1] = a);
        return ctx.createPeriodicWave(re, im);
      }
      function hitC(ctx, dest, t, f, amp, dec) {
        const c = ctx.createOscillator(),
          env = ctx.createGain(),
          m = ctx.createOscillator(),
          mg = ctx.createGain(),
          o2 = ctx.createOscillator(),
          g2 = ctx.createGain();
        c.frequency.value = f;
        m.frequency.value = f * 3;
        mg.gain.setValueAtTime(f * 1.1, t);
        mg.gain.setTargetAtTime(0, t, .008 + dec * .02);
        m.connect(mg);
        mg.connect(c.frequency);
        o2.frequency.value = f * 2.76;
        g2.gain.setValueAtTime(.22, t);
        g2.gain.setTargetAtTime(.0001, t, dec * .3);
        o2.connect(g2);
        g2.connect(env);
        c.connect(env);
        env.gain.setValueAtTime(.00001, t);
        env.gain.exponentialRampToValueAtTime(Math.max(.0001, amp), t + .001);
        env.gain.setTargetAtTime(.00001, t + .0012, dec);
        env.connect(dest);
        const end = t + dec * 7 + .01;
        [c, m, o2].forEach(o => {
          o.start(t);
          o.stop(end);
        });
      }
      function hitM(ctx, dest, t, f, amp, dec) {
        [[1, 1, 1], [2.76, .5, .72], [5.4, .26, .5], [8.93, .12, .32], [13.3, .06, .2]].forEach(([r, a, d]) => {
          const o = ctx.createOscillator(),
            g = ctx.createGain();
          o.frequency.value = f * r;
          g.gain.setValueAtTime(.00001, t);
          g.gain.exponentialRampToValueAtTime(Math.max(.0001, amp * a), t + .0012);
          g.gain.setTargetAtTime(.00001, t + .0015, dec * d);
          o.connect(g);
          g.connect(dest);
          o.start(t);
          o.stop(t + dec * d * 7 + .01);
        });
      }
      async function renderBank(sr, report) {
        const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext,
          bank = {},
          pairS = async (sec, fn, loop) => {
            const a = normalize(await specSynth(sr, sec, fn)),
              b = normalize(await specSynth(sr, sec, fn));
            await tick();
            return loop ? toBuf(sr, loopFade(a, sr), loopFade(b, sr)) : toBuf(sr, a, b);
          };
        const dry = new OC(2, sr * 2, sr);
        hitC(dry, dry.destination, .002, D2 * BASE, .9, .3);
        bank.dry = await dry.startRendering();
        const w = new OC(2, sr * 6, sr),
          cv = w.createConvolver();
        cv.buffer = makeIR(w, 5.5, .8, .02);
        const wg = w.createGain();
        wg.gain.value = 1.8;
        cv.connect(wg);
        wg.connect(w.destination);
        const dg = w.createGain();
        dg.gain.value = .3;
        dg.connect(w.destination);
        hitC(w, cv, .002, D2 * BASE, .9, .35);
        hitC(w, dg, .002, D2 * BASE, .9, .35);
        bank.wet = await w.startRendering();
        const rev = new AudioBuffer({
          numberOfChannels: 2,
          length: bank.wet.length,
          sampleRate: sr
        });
        for (let ch = 0; ch < 2; ch++) {
          const s = bank.wet.getChannelData(ch),
            d = rev.getChannelData(ch),
            n = s.length;
          for (let i = 0; i < n; i++) d[i] = s[n - 1 - i];
          const f = sr * .004 | 0;
          for (let i = 0; i < f; i++) d[n - 1 - i] *= i / f;
        }
        bank.rev = rev;
        const shC = new OC(2, sr * 6, sr),
          sc = shC.createConvolver();
        sc.buffer = makeIR(shC, 5, .85, .02);
        const up = shC.createBufferSource(),
          up2 = shC.createBufferSource(),
          ug = shC.createGain(),
          sg = shC.createGain();
        up.buffer = bank.wet;
        up.playbackRate.value = 2;
        up2.buffer = bank.wet;
        up2.playbackRate.value = 4;
        ug.gain.value = .22;
        up.connect(sc);
        up2.connect(ug);
        ug.connect(sc);
        sg.gain.setValueAtTime(0, 0);
        sg.gain.linearRampToValueAtTime(1.7, .6);
        sc.connect(sg);
        sg.connect(shC.destination);
        up.start(0);
        up2.start(0);
        bank.shim = await shC.startRendering();
        await tick();
        report("s51");
        const ref = bank.wet.getChannelData(0),
          re = new Float64Array(N),
          im = new Float64Array(N);
        for (let i = 0; i < N; i++) re[i] = (ref[i + (sr * .01 | 0)] || 0) * HANN[i];
        fft(re, im, false);
        const spec = new Float32Array(N / 2);
        for (let k = 0; k < N / 2; k++) spec[k] = Math.hypot(re[k], im[k]);
        bank.freeze = await pairS(5, W((f, k) => spec[k] * (1 + .35 * Math.sin(f * .07 + k * .21)), {
          spec
        }));
        report("s52");
        const on = new Uint8Array(N / 2);
        bank.scatter = await pairS(5, W((f, k) => {
          if (k === 1) for (let j = 0; j < N / 2; j++) on[j] = Math.random() < .14 ? 1 : on[j] && Math.random() < .6 ? 1 : 0;
          return on[k] ? spec[k] : 0;
        }, {
          on,
          spec
        }));
        report("s53");
        bank.smear = await pairS(5, W((f, k, hz, fr) => {
          const u = f / fr;
          return spec[k] * Math.exp(-u * 3) * Math.exp(-hz / (5200 * (1 - u * .8) + 200));
        }, {
          spec
        }));
        const hz2 = sr / N,
          sv = new Float32Array(N / 2);
        [4, 6, 8, 9, 12, 16, 18, 24, 27, 32, 36, 48, 54, 64, 72].forEach(n => {
          const c = D2 * n / hz2 | 0,
            a = Math.pow(n, -.55);
          for (let d = -1; d <= 1; d++) if (c + d > 0 && c + d < N / 2) sv[c + d] = Math.max(sv[c + d], a * (d ? .4 : 1));
        });
        bank.sieve = await pairS(6, W((f, k) => sv[k] * (.65 + .35 * Math.sin(f * .1 + k * .17)), {
          sv
        }));
        report("s54");
        bank.fftOut = await pairS(9, W((f, k, hz, fr) => {
          const u = f / fr;
          return sv[k] * Math.exp(-u * (.8 + hz / 260));
        }, {
          sv
        }));
        bank.deep = await pairS(13, W((f, k, hz) => hz < 22 || hz > 260 ? 0 : Math.pow(46 / (hz + 20), 1.3), {}), true);
        bank.air = await pairS(12, W((f, k, hz) => hz < 1400 || hz > 11000 ? 0 : Math.pow(2600 / (hz + 800), 1.1) * (1 + .5 * Math.sin(f * .024 + hz * .002)), {}), true);
        report("s55");
        return bank;
      }
      function masterBus(ctx, input, output) {
        const mk = (type, f, q) => {
          const b = ctx.createBiquadFilter();
          b.type = type;
          b.frequency.value = f;
          if (q != null) b.Q.value = q;
          return b;
        };
        const hp = mk('highpass', 30, .7);
        input.connect(hp);
        const X = 2600,
          lo1 = mk('lowpass', X, .7071),
          lo2 = mk('lowpass', X, .7071),
          hi1 = mk('highpass', X, .7071),
          hi2 = mk('highpass', X, .7071);
        const harsh = ctx.createDynamicsCompressor(),
          trim = ctx.createGain(),
          sum = ctx.createGain();
        harsh.knee.value = 8;
        harsh.attack.value = .001;
        harsh.release.value = .07;
        hp.connect(lo1);
        lo1.connect(lo2);
        lo2.connect(sum);
        hp.connect(hi1);
        hi1.connect(hi2);
        hi2.connect(harsh);
        harsh.connect(trim);
        trim.connect(sum);
        const b1 = mk('peaking', 3300, 1),
          b2 = mk('peaking', 5600, 1.2),
          sh = mk('highshelf', 9000);
        sum.connect(b1);
        b1.connect(b2);
        b2.connect(sh);
        const lim = ctx.createDynamicsCompressor();
        lim.threshold.value = -8;
        lim.knee.value = 2;
        lim.ratio.value = 20;
        lim.attack.value = .001;
        lim.release.value = .12;
        sh.connect(lim);
        const clip = ctx.createWaveShaper(),
          c = new Float32Array(2049);
        for (let i = 0; i < 2049; i++) {
          const x = i / 1024 - 1,
            a = Math.abs(x),
            o = a < .7 ? a : .7 + .276 * Math.tanh((a - .7) / .276);
          c[i] = Math.sign(x) * o;
        }
        clip.curve = c;
        clip.oversample = '2x';
        lim.connect(clip);
        clip.connect(output);
        function apply() {
          const on = P.bus ? 1 : 0,
            s = P.soft * on,
            thr = -22 - 16 * s,
            ratio = on ? 1 + 5 * s : 1,
            mu = -(thr - thr / ratio) * .6;
          harsh.threshold.value = thr;
          harsh.ratio.value = ratio;
          trim.gain.value = Math.pow(10, -mu / 20);
          b1.gain.value = -5 * s;
          b2.gain.value = -4 * s;
          sh.gain.value = -4 * s;
        }
        apply();
        return {
          apply
        };
      }
      function engine(ctx, output, bankIn, onChain, onArc) {
        let bank = bankIn;
        const master = ctx.createGain();
        master.gain.value = .539;
        const bus = masterBus(ctx, master, output);
        const scene = ctx.createGain(),
          sceneL = ctx.createGain(),
          closeLp = ctx.createBiquadFilter(),
          sky = ctx.createGain(),
          lowBus = ctx.createGain(),
          intenG = ctx.createGain();
        scene.gain.value = 0;
        sceneL.gain.value = 0;
        closeLp.type = 'lowpass';
        closeLp.frequency.value = 20000;
        closeLp.Q.value = .5;
        scene.connect(closeLp);
        closeLp.connect(sky);
        sky.connect(intenG);
        lowBus.connect(sceneL);
        sceneL.connect(intenG);
        intenG.connect(master);
        const downAt = t => P.downFn ? P.downFn(t) : P.down;
        const hall = ctx.createGain(),
          hN = ctx.createConvolver(),
          hT = ctx.createConvolver();
        hN.buffer = makeIR(ctx, 5.5, .7, .03);
        hT.buffer = makeTunedIR(ctx, 5.5);
        const nG = ctx.createGain(),
          tG = ctx.createGain();
        hall.connect(nG);
        hall.connect(tG);
        nG.connect(hN);
        tG.connect(hT);
        const wet = ctx.createGain(),
          duck = ctx.createGain();
        wet.gain.value = 1;
        const revG = ctx.createGain();
        P.revG = revG;
        hN.connect(revG);
        hT.connect(revG);
        revG.connect(wet);
        wet.connect(duck);
        const spl = ctx.createChannelSplitter(2),
          mrg = ctx.createChannelMerger(2),
          twL = ctx.createGain(),
          twR = ctx.createGain(),
          lL = ctx.createOscillator(),
          lR = ctx.createOscillator(),
          dL = ctx.createGain(),
          dR = ctx.createGain();
        lL.frequency.value = 9.1;
        lR.frequency.value = 12.7;
        lL.connect(dL);
        lR.connect(dR);
        dL.connect(twL.gain);
        dR.connect(twR.gain);
        lL.start();
        lR.start();
        duck.connect(spl);
        spl.connect(twL, 0);
        spl.connect(twR, 1);
        twL.connect(mrg, 0, 0);
        twR.connect(mrg, 0, 1);
        mrg.connect(scene);
        const texBus = ctx.createGain();
        texBus.connect(scene);
        const exIn = ctx.createGain(),
          ex1 = ctx.createBiquadFilter(),
          ex2 = ctx.createBiquadFilter(),
          exD = ctx.createGain(),
          exS = ctx.createWaveShaper(),
          exO = ctx.createGain();
        ex1.type = 'highpass';
        ex1.frequency.value = 2800;
        ex1.Q.value = -3;
        ex2.type = 'highpass';
        ex2.frequency.value = 4200;
        ex2.Q.value = -3;
        exD.gain.value = 7;
        {
          const c = new Float32Array(1024);
          for (let i = 0; i < 1024; i++) {
            const v = i / 511.5 - 1;
            c[i] = Math.tanh(2.5 * v);
          }
          exS.curve = c;
          exS.oversample = '2x';
        }
        exO.gain.value = 0;
        texBus.connect(exIn);
        exIn.connect(ex1);
        ex1.connect(exD);
        exD.connect(exS);
        exS.connect(ex2);
        ex2.connect(exO);
        exO.connect(scene);
        const chainC = ctx.createDynamicsCompressor(),
          chainT = ctx.createGain();
        chainC.threshold.value = -26;
        chainC.knee.value = 6;
        chainC.ratio.value = 8;
        chainC.attack.value = .003;
        chainC.release.value = .15;
        chainT.gain.value = Math.pow(10, -(-(-26 + 26 / 8) * .6) / 20) * 1.3 * D7;
        chainC.connect(chainT);
        chainT.connect(texBus);
        const chS = ctx.createGain();
        chS.gain.value = .6;
        chainT.connect(chS);
        chS.connect(hall);
        const lay = {},
          layerGain = (id, dest) => {
            const g = ctx.createGain();
            g.gain.value = 0;
            g.connect(dest);
            lay[id] = g;
            return g;
          };
        const humOut = layerGain('horizon', texBus),
          humEnv = ctx.createGain();
        humEnv.gain.value = 0;
        const humLp = ctx.createBiquadFilter();
        humLp.type = 'lowpass';
        humLp.frequency.value = 900;
        const shelfH = ctx.createBiquadFilter(),
          peakH = ctx.createBiquadFilter();
        shelfH.type = 'lowshelf';
        shelfH.frequency.value = 240;
        shelfH.gain.value = 0;
        peakH.type = 'peaking';
        peakH.frequency.value = 420;
        peakH.Q.value = .6;
        peakH.gain.value = 0;
        humLp.connect(shelfH);
        shelfH.connect(peakH);
        peakH.connect(humOut);
        const hS = ctx.createGain();
        hS.gain.value = .42;
        humOut.connect(hS);
        hS.connect(hall);
        const pwM = periodic(ctx, [1, .25, .5, .1, .3, .08, .18]),
          humO = [[4, 1, -2], [6, .75, 2], [8, .6, -1.5], [9, .42, 1], [12, .3, -1]].map(([k, a, det]) => {
            const o = ctx.createOscillator(),
              g = ctx.createGain();
            o.frequency.value = D2 * k;
            o.detune.value = det;
            g.gain.value = a;
            o.connect(g);
            g.connect(humEnv);
            o.start();
            return o;
          });
        const useWave = on => humO.forEach(o => {
          if (on) o.setPeriodicWave(pwM);else o.type = 'sine';
        });
        useWave(P.on.fourier);
        const deepOut = layerGain('deep', lowBus),
          deepLp = ctx.createBiquadFilter();
        deepLp.type = 'lowpass';
        deepLp.frequency.value = 140;
        const pulOut = layerGain('pulsar', texBus),
          pulEnv = ctx.createGain();
        pulEnv.gain.value = 0;
        const pulO = ctx.createOscillator();
        pulO.frequency.value = D2 * 2;
        pulO.connect(pulEnv);
        pulO.start();
        const airOut = layerGain('solar', hall),
          airB = ctx.createBiquadFilter();
        airB.type = 'bandpass';
        airB.Q.value = 1.1;
        airB.frequency.value = 3200;
        const airD = ctx.createGain();
        airD.gain.value = .5;
        airOut.connect(airD);
        airD.connect(texBus);
        const LD = [];
        const layDop = (inp, out, mono, a, b, s1, s2, pa) => {
          const d = ctx.createDelay(.5);
          d.delayTime.value = .36;
          inp.connect(d);
          let last = d,
            pn = null;
          if (ctx.createStereoPanner) {
            pn = ctx.createStereoPanner();
            d.connect(pn);
            last = pn;
            if (mono) {
              const m = ctx.createGain();
              m.gain.value = Math.SQRT2;
              pn.connect(m);
              last = m;
            }
          }
          last.connect(out);
          LD.push({
            d,
            pn,
            a,
            b,
            s1,
            s2,
            pa,
            next: 0
          });
        };
        layDop(humEnv, humLp, true, 8, 16, .008, .025, .45);
        layDop(deepLp, deepOut, false, 6, 14, .02, .05, .15);
        layDop(pulEnv, pulOut, true, 5, 12, .02, .06, .6);
        layDop(airB, airOut, false, 6, 14, .02, .06, .7);
        const breathOut = layerGain('breath', lowBus),
          lowG = ctx.createGain();
        lowG.gain.value = 0;
        const lowLp = ctx.createBiquadFilter();
        lowLp.type = 'lowpass';
        lowLp.frequency.value = 320;
        lowLp.Q.value = .5;
        lowG.connect(lowLp);
        lowLp.connect(breathOut);
        const lowDet = ctx.createConstantSource ? ctx.createConstantSource() : null;
        if (lowDet) {
          lowDet.offset.value = 0;
          lowDet.start();
        }
        [[1, .9, -1.5], [2, .55, 1.2], [3, .2, -.8], [4, .07, .6]].forEach(([k, a, det]) => {
          const o = ctx.createOscillator(),
            g = ctx.createGain();
          o.frequency.value = D2 * k;
          o.detune.value = det;
          if (lowDet) lowDet.connect(o.detune);
          g.gain.value = a;
          o.connect(g);
          g.connect(lowG);
          o.start();
        });
        let started = false;
        const startBeds = () => {
          if (started || !bank) return;
          started = true;
          const s = ctx.createBufferSource();
          s.buffer = bank.air;
          s.loop = true;
          s.connect(airB);
          s.start();
          const d = ctx.createBufferSource();
          d.buffer = bank.deep;
          d.loop = true;
          d.connect(deepLp);
          d.start();
        };
        const st = {};
        function reset(t) {
          const q = P.quick;
          P.quick = 0;
          [humEnv].forEach(g => {
            g.gain.cancelScheduledValues(t);
            g.gain.setValueAtTime(0, t);
          });
          Object.assign(st, {
            t0: t,
            nextCtl: t,
            nextHum: t + rnd(3, 6),
            quickA: q ? 2 : P.sparse ? 0 : 1,
            nextPul: t + (q ? 1 : P.first ? 1.2 : 3),
            nextEv: t + (q ? rnd(4, 6) : P.sparse ? rnd(16, 20) : rnd(6, 8)),
            nextUi: t + (q ? rnd(5, 7) : rnd(7, 9)),
            nextStar: t + (q ? rnd(5, 7) : rnd(7, 9)),
            nextBreath: t + .2,
            nextDown: t + 2,
            chordI: 0,
            chord: null,
            chordHome: true,
            chordR: 4,
            nextLane: t + (q ? .02 : .3),
            laneLast: null,
            laneBag: [],
            laneN: 3,
            humEnd: 0,
            puEnd: 0,
            pu: null,
            brs: [],
            nextHorn: t + rnd(14, 22),
            nextE: {
              strings: t + rnd(1, 3),
              choir: t + rnd(14, 24),
              brass: t + rnd(10, 22),
              timp: t + rnd(18, 30),
              trem: t + rnd(25, 40)
            },
            lastDone: false,
            arcFrom: .35,
            arcTo: .85,
            arcT0: t,
            arcT1: t + rnd(30, 55),
            flip: 1
          });
          LD.forEach(l => {
            l.d.delayTime.cancelScheduledValues(t);
            l.d.delayTime.setValueAtTime(.36, t);
            if (l.pn) {
              l.pn.pan.cancelScheduledValues(t);
              l.pn.pan.setValueAtTime(0, t);
            }
            l.next = t + rnd(4, 20);
          });
          [scene, sceneL].forEach(n => {
            n.gain.cancelScheduledValues(t);
            n.gain.setValueAtTime(.0001, t);
            n.gain.exponentialRampToValueAtTime(1, t + (q ? 1.2 : P.sparse ? P.fadeT || 12 : P.fadeT || FADEA));
          });
          lowG.gain.cancelScheduledValues(t);
          lowG.gain.setValueAtTime(0, t);
        }
        function leave(t, len = 8) {
          [scene, sceneL].forEach(n => {
            n.gain.cancelScheduledValues(t);
            n.gain.setTargetAtTime(.0001, t, len / 4);
          });
        }
        function arc(t) {
          if (!P.on.arc) return .6;
          while (t > st.arcT1) {
            const up = st.arcTo < .55;
            st.arcFrom = st.arcTo;
            st.arcTo = up ? rnd(.7, 1) : rnd(.2, .45);
            st.arcT0 = st.arcT1;
            st.arcT1 = st.arcT0 + rnd(28, 60);
          }
          const u = Math.max(0, Math.min(1, (t - st.arcT0) / (st.arcT1 - st.arcT0)));
          return st.arcFrom + (st.arcTo - st.arcFrom) * (.5 - .5 * Math.cos(Math.PI * u));
        }
        const panNext = () => {
          if (Math.random() < .75) st.flip = -st.flip;
          return st.flip * rnd(.25, .95);
        };
        const curve = (g, t, rise, hold, fall, peak) => {
          const len = rise + hold + fall,
            c = new Float32Array(96);
          for (let i = 0; i < 96; i++) {
            const x = i / 95 * len,
              v = x < rise ? x / rise : x < rise + hold ? 1 : 1 - (x - rise - hold) / fall;
            c[i] = peak * Math.pow(.5 - .5 * Math.cos(Math.PI * Math.max(0, v)), 1.2);
          }
          g.gain.setValueCurveAtTime(c, t, len);
          return len;
        };
        const pan = (src, p, dests) => {
          let out = src;
          if (ctx.createStereoPanner) {
            const n = ctx.createStereoPanner();
            n.pan.value = p;
            if (P.on.wander && st.t != null) {
              const fast = Math.random() < .35;
              n.pan.setValueAtTime(p, st.t);
              n.pan.linearRampToValueAtTime(fast ? -p * rnd(.5, 1) : Math.max(-1, Math.min(1, p * rnd(-.6, .6))), st.t + (fast ? rnd(.15, .9) : rnd(3, 7)));
            }
            src.connect(n);
            out = n;
          }
          dests.forEach(([d, g]) => {
            const a = ctx.createGain();
            a.gain.value = g;
            out.connect(a);
            a.connect(st.dop && (d === texBus || d === hall || d === chainC) ? st.dop(d) : d);
          });
        };
        function play(t, buf, rate, off, dur, amp, p, dests, fi, fo) {
          const s = ctx.createBufferSource(),
            g = ctx.createGain();
          s.buffer = buf;
          s.playbackRate.value = rate;
          if (fi || fo) {
            g.gain.setValueAtTime(fi ? .0001 : amp, t);
            if (fi) g.gain.linearRampToValueAtTime(amp, t + fi);
            g.gain.setValueAtTime(amp, t + Math.max(fi || 0, dur - (fo || 0)));
            if (fo) g.gain.linearRampToValueAtTime(.0001, t + dur);
          } else g.gain.value = amp;
          s.connect(g);
          pan(g, p, dests);
          s.start(t, off);
          s.stop(t + dur + .02);
          return s;
        }
        const SHORT = new Set(['crystal', 'refract', 'prism', 'shard', 'stut', 'tick2', 'ringc', 'stair', 'last', 'signal', 'answer', 'sparkle', 'probe', 'rustle', 'tick', 'sand', 'blip', 'key', 'relay', 'stutter', 'chirp']);
        function makeDop(t, id) {
          const sh = SHORT.has(id),
            span = sh ? rnd(.5, 2.2) : rnd(2.5, 7),
            str = sh ? rnd(.03, .1) : rnd(.02, .08),
            m = Math.random(),
            cf = m < .6 ? rnd(.25, .65) : m < .8 ? rnd(1.05, 1.4) : rnd(-.4, -.05),
            dir = Math.random() < .5 ? 1 : -1,
            b = span * rnd(.05, .2),
            n = 256,
            dl = new Float32Array(n),
            gn = new Float32Array(n),
            lf = new Float32Array(n),
            pn = new Float32Array(n);
          let mx = 0;
          for (let i = 0; i < n; i++) {
            const x = (i / (n - 1) - cf) * span,
              r = Math.hypot(x, b),
              near = 1 / (1 + Math.pow(x / (span * .32), 2));
            dl[i] = .004 + str * r;
            mx = Math.max(mx, dl[i]);
            gn[i] = .5 + .5 * near;
            lf[i] = 3500 + 15000 * near;
            pn[i] = dir * .85 * x / r;
          }
          const units = new Map();
          return dest => {
            if (units.has(dest)) return units.get(dest);
            const inp = ctx.createGain(),
              d = ctx.createDelay(mx + .02),
              lp = ctx.createBiquadFilter(),
              g = ctx.createGain();
            d.delayTime.value = dl[0];
            d.delayTime.setValueCurveAtTime(dl, t, span);
            lp.type = 'lowpass';
            lp.frequency.value = lf[0];
            lp.frequency.setValueCurveAtTime(lf, t, span);
            g.gain.value = gn[0];
            g.gain.setValueCurveAtTime(gn, t, span);
            inp.connect(d);
            d.connect(lp);
            lp.connect(g);
            if (ctx.createStereoPanner) {
              const p = ctx.createStereoPanner();
              p.pan.value = pn[0];
              p.pan.setValueCurveAtTime(pn, t, span);
              g.connect(p);
              p.connect(dest);
            } else g.connect(dest);
            units.set(dest, inp);
            return inp;
          };
        }
        function fire(id, t) {
          st.t = t;
          st.dop = P.on.doppler && Math.random() < P.dopP ? makeDop(t, id) : null;
          DO[id](t);
          st.dop = null;
        }
        function layerSweep(l, t) {
          const span = rnd(l.a, l.b),
            n = 256,
            xe = span / 2,
            b = span * rnd(.08, .2),
            re = Math.hypot(xe, b),
            str = Math.min(rnd(l.s1, l.s2), .34 / re),
            dir = Math.random() < .5 ? 1 : -1,
            dl = new Float32Array(n),
            pn = new Float32Array(n);
          for (let i = 0; i < n; i++) {
            const u = i / (n - 1),
              x = (u - .5) * span,
              w = Math.pow(Math.sin(Math.PI * u), 2);
            dl[i] = .36 - str * (re - Math.hypot(x, b)) * w;
            pn[i] = dir * l.pa * Math.sin(2 * Math.PI * u) * Math.sin(Math.PI * u);
          }
          dl[0] = dl[n - 1] = .36;
          pn[0] = pn[n - 1] = 0;
          l.d.delayTime.setValueCurveAtTime(dl, t, span);
          if (l.pn) l.pn.pan.setValueCurveAtTime(pn, t, span);
          return span;
        }
        const T = () => P.tex / .6,
          S = () => P.low / .6,
          SPK = new Set(['event', 'ui', 'star']),
          lvlB = id => {
            const e = E.find(x => x[0] === id) || [0, 0, 0, 0];
            return e[3] * (P.sparse && SPK.has(e[4]) ? .708 : 1);
          };
        const lvl = id => {
          const e = E.find(x => x[0] === id);
          return lvlB(id) * (e && (e[4] === 'layer' || e[4] === 'epic') ? MIXK.rice : MIXK.dish);
        };
        const duckAt = t => {
          if (P.on.duck) {
            duck.gain.setTargetAtTime(.62, t, .07);
            duck.gain.setTargetAtTime(1, t + .2, .7);
          }
        };
        const shim = (t, k, p) => {
          if (P.on.shimmer && Math.random() < .4) play(t + .1, bank.shim, Math.min(2, k / BASE), 0, 4, .1 * D7 * S(), -p * .6, [[texBus, .7], [hall, .2]], .5, 1.4);
        };
        const gOut = (p, d, h) => {
          const g = ctx.createGain();
          pan(g, p, [[texBus, d], [hall, h]]);
          return g;
        };
        const MODS = {
          "s56": (t, d) => {
            const f = ctx.createBiquadFilter();
            f.type = 'lowpass';
            f.Q.value = rnd(2, 7);
            f.frequency.setValueAtTime(rnd(90, 500), t);
            f.frequency.exponentialRampToValueAtTime(rnd(700, 2400), t + d * .5);
            f.frequency.exponentialRampToValueAtTime(rnd(90, 400), t + d);
            return [f, f];
          },
          "s57": (t, d) => {
            const f = ctx.createBiquadFilter();
            f.type = 'bandpass';
            f.Q.value = rnd(3, 10);
            f.frequency.setValueAtTime(D2 * pick([3, 4, 6, 8]), t);
            f.frequency.exponentialRampToValueAtTime(D2 * pick([12, 16, 19, 24]), t + d);
            return [f, f];
          },
          "s58": () => {
            const a = ctx.createGain(),
              s = ctx.createWaveShaper(),
              b = ctx.createGain(),
              c = new Float32Array(512);
            for (let i = 0; i < 512; i++) {
              const v = i / 255.5 - 1;
              c[i] = Math.tanh(2.6 * v);
            }
            s.curve = c;
            a.gain.value = rnd(2, 5);
            b.gain.value = .5;
            a.connect(s);
            s.connect(b);
            return [a, b];
          },
          "s26": (t, d) => {
            const g = ctx.createGain(),
              o = ctx.createOscillator();
            g.gain.value = 0;
            o.frequency.value = D2 * pick([2, 3, 4, 6, 8]);
            o.connect(g.gain);
            o.start(t);
            o.stop(t + d + 1);
            return [g, g];
          },
          "s59": (t, d) => {
            const g = ctx.createGain(),
              o = ctx.createOscillator(),
              a = ctx.createGain();
            g.gain.value = .6;
            a.gain.value = .5;
            o.frequency.setValueAtTime(rnd(1.5, 5), t);
            o.frequency.linearRampToValueAtTime(rnd(5, 16), t + d);
            o.connect(a);
            a.connect(g.gain);
            o.start(t);
            o.stop(t + d + 1);
            return [g, g];
          },
          "s60": (t, d) => {
            const i = ctx.createGain(),
              x = ctx.createDelay(1),
              fb = ctx.createGain(),
              lp = ctx.createBiquadFilter(),
              o = ctx.createGain();
            x.delayTime.value = pick([.14, .21, .31, .42]);
            fb.gain.setValueAtTime(rnd(.35, .6), t);
            fb.gain.setValueAtTime(0, t + .75);
            lp.type = 'lowpass';
            lp.frequency.value = 1600;
            i.connect(o);
            {
              const sd = ctx.createGain();
              sd.gain.setValueAtTime(1, t);
              sd.gain.setValueAtTime(0, t + .75);
              i.connect(sd);
              sd.connect(x);
            }
            x.connect(lp);
            lp.connect(fb);
            fb.connect(x);
            lp.connect(o);
            return [i, o];
          },
          "s61": (t, d) => {
            const g = ctx.createGain();
            g.gain.setValueAtTime(1, t);
            let x = t;
            while (x < t + d) {
              x += rnd(.08, .32);
              g.gain.setTargetAtTime(Math.random() < .45 ? .04 : 1, x, .006);
            }
            return [g, g];
          },
          "s62": (t, d) => {
            if (!ctx.createStereoPanner) {
              const g = ctx.createGain();
              return [g, g];
            }
            const p = ctx.createStereoPanner(),
              s = Math.random() < .5 ? 1 : -1;
            p.pan.setValueAtTime(-s * .8, t);
            p.pan.linearRampToValueAtTime(s * .8, t + d);
            return [p, p];
          }
        };
        const DO = {
          signal(t) {
            const k = pick([24, 32, 36, 48]),
              n = pick([1, 2, 3, 3, 5]),
              p = panNext();
            let tt = t;
            for (let i = 0; i < n; i++) {
              hitC(ctx, gOut(p, .7, .7), tt, D2 * k, .075 * lvl('signal') * S(), rnd(.05, .12));
              tt += pick([.14, .14, .28]);
            }
            duckAt(t);
            shim(t, k, p);
            return tt - t;
          },
          rise(t) {
            const pair = pick([[7, 9], [6, 8], [8, 12], [9, 12], [12, 16], [16, 24]]),
              d = rnd(1.6, 3.4),
              o = ctx.createOscillator(),
              g = ctx.createGain();
            o.setPeriodicWave(pwM);
            o.frequency.setValueAtTime(D2 * pair[0], t);
            o.frequency.exponentialRampToValueAtTime(D2 * pair[1], t + d);
            curve(g, t, d * .4, d * .2, d * .4, .05 * lvl('rise') * S());
            o.connect(g);
            pan(g, panNext() * .6, [[texBus, .7], [hall, .8]]);
            o.start(t);
            o.stop(t + d + .05);
            return d;
          },
          answer(t) {
            const p = panNext();
            const k = pick([16, 18, 24]);
            hitC(ctx, gOut(p, .5, .9), t, D2 * k, .07 * lvl('answer') * S(), .25);
            hitC(ctx, gOut(-p, .15, 1.2), t + rnd(1, 1.9), D2 * k * 1.5, .05 * lvl('answer') * S(), .5);
            return 2.2;
          },
          ascent(t) {
            const seq = pick([[4, 6, 8, 9, 12], [6, 8, 9, 12, 16], [8, 9, 12, 16, 18], [4, 5, 6, 8, 10, 12]]),
              out = gOut(0, .7, .8);
            let tt = t;
            seq.forEach((k, i) => {
              const o = ctx.createOscillator(),
                g = ctx.createGain(),
                d = rnd(.9, 1.6),
                a = .055 * lvl('ascent') * S() * (.7 + .3 * i / seq.length);
              o.setPeriodicWave(pwM);
              o.frequency.value = D2 * k;
              curve(g, tt, .25, .15, d, a);
              o.connect(g);
              pan(g, -.7 + 1.4 * i / (seq.length - 1), [[out, 1]]);
              o.start(tt);
              o.stop(tt + d + .5);
              tt += rnd(.34, .6);
            });
            return tt - t + 1;
          },
          hope(t) {
            const seq = pick([[5, 6], [4, 6], [6, 8], [8, 9]]);
            seq.forEach((k, i) => {
              const tt = t + i * rnd(.8, 1.2),
                f = D2 * k,
                o = [-3, 3].map(det => {
                  const x = ctx.createOscillator();
                  x.type = 'triangle';
                  x.frequency.value = f;
                  x.detune.value = det;
                  return x;
                }),
                lp = ctx.createBiquadFilter(),
                g = ctx.createGain(),
                d = rnd(1.8, 3);
              lp.type = 'lowpass';
              lp.frequency.value = Math.min(3200, f * 4);
              curve(g, tt, .3, .3, d, .085 * lvl('hope') * T());
              o.forEach(x => {
                x.connect(lp);
                x.start(tt);
                x.stop(tt + d + .8);
              });
              lp.connect(g);
              pan(g, panNext() * .5, [[texBus, .8], [hall, .6]]);
            });
            return 3;
          },
          sparkle(t) {
            const n = 1 + Math.floor(Math.random() * 3);
            for (let i = 0; i < n; i++) hitC(ctx, gOut(panNext(), .35, 1), t + i * rnd(.1, .4), D2 * pick([48, 54, 60, 64, 72, 80, 96]), .05 * lvl('sparkle') * S(), rnd(.1, .35));
            return 0;
          },
          probe(t) {
            const n = 5 + Math.floor(Math.random() * 14);
            let tt = t;
            const set = pick([[32, 48, 64], [36, 54, 72], [48, 64, 96]]),
              p = panNext();
            for (let i = 0; i < n; i++) {
              const o = ctx.createOscillator(),
                g = ctx.createGain(),
                d = rnd(.018, .05);
              o.frequency.value = D2 * pick(set);
              g.gain.setValueAtTime(.022 * lvl('probe') * T(), tt);
              g.gain.setValueAtTime(0, tt + d);
              o.connect(g);
              pan(g, p, [[texBus, .7], [hall, .3]]);
              o.start(tt);
              o.stop(tt + d + .01);
              tt += d + pick([.02, .04, .09]);
            }
            return tt - t;
          },
          scan(t) {
            const d = rnd(3, 6),
              s = ctx.createBufferSource(),
              f = ctx.createBiquadFilter(),
              g = ctx.createGain(),
              a = pick([900, 1400]),
              b = pick([3000, 4200]);
            s.buffer = bank.air;
            s.loop = true;
            f.type = 'bandpass';
            f.Q.value = rnd(10, 22);
            f.frequency.setValueAtTime(a, t);
            f.frequency.exponentialRampToValueAtTime(b, t + d * .5);
            f.frequency.exponentialRampToValueAtTime(a, t + d);
            curve(g, t, d * .25, d * .5, d * .25, .65 * lvl('scan') * T());
            s.connect(f);
            f.connect(g);
            pan(g, panNext() * .7, [[texBus, .6], [hall, .7]]);
            s.start(t, rnd(0, 8));
            s.stop(t + d + .1);
            return d * .7;
          },
          aurora(t) {
            const d = rnd(5, 9),
              f = D2 * pick([8, 9, 12]),
              c = ctx.createOscillator(),
              m = ctx.createOscillator(),
              mg = ctx.createGain(),
              g = ctx.createGain();
            c.frequency.value = f;
            m.frequency.value = f * 1.5;
            mg.gain.setValueAtTime(f * .05, t);
            mg.gain.linearRampToValueAtTime(f * .8, t + d * .5);
            mg.gain.linearRampToValueAtTime(f * .05, t + d);
            m.connect(mg);
            mg.connect(c.frequency);
            curve(g, t, d * .45, d * .1, d * .45, .05 * lvl('aurora') * T());
            c.connect(g);
            pan(g, panNext() * .7, [[texBus, .5], [hall, 1]]);
            c.start(t);
            m.start(t);
            c.stop(t + d + .05);
            m.stop(t + d + .05);
            return d * .6;
          },
          revC(t) {
            const k = pick([16, 24, 32, 48]),
              rate = k / BASE,
              sw = rnd(1.2, 3),
              off = bank.rev.duration - sw * rate;
            play(t, bank.rev, rate, Math.max(0, off), sw, .08 * lvl('revC') * T(), panNext(), [[texBus, .9], [hall, .25]]);
            return sw;
          },
          freeze(t) {
            const d = rnd(2.5, 4);
            play(t, bank.freeze, pick([1, .75, .5, 1.5]), rnd(0, 1), d, .1 * lvl('freeze') * T(), panNext() * .7, [[texBus, .8], [hall, .5]], 1, 1.4);
            return d * .6;
          },
          scatter(t) {
            const d = rnd(2, 4);
            play(t, bank.scatter, pick([1, .75, .5]), rnd(0, 1), d, .11 * lvl('scatter') * T(), panNext() * .7, [[texBus, .8], [hall, .5]], .8, 1.2);
            return d * .6;
          },
          sieve(t) {
            const d = rnd(3, 5);
            play(t, bank.sieve, 1, rnd(0, .5), d, .1 * lvl('sieve') * T(), panNext() * .6, [[texBus, .8], [hall, .5]], 1.2, 1.8);
            return d * .6;
          },
          smear(t) {
            play(t, bank.smear, pick([1, .75, .5]), 0, 4.6, .12 * lvl('smear') * T(), panNext() * .5, [[texBus, .8], [hall, .4]], .03, 1.4);
            return 3;
          },
          chain(t) {
            const src = pick([["s14", bank.wet], ["s63", bank.rev], ["s64", bank.freeze], ["s65", bank.scatter], ["s66", bank.sieve], ["s67", bank.smear]]),
              d = rnd(2, 4.5),
              names = Object.keys(MODS).sort(() => Math.random() - .5).slice(0, 2 + Math.floor(Math.random() * 3)),
              s = ctx.createBufferSource(),
              g = ctx.createGain();
            s.buffer = src[1];
            s.playbackRate.value = pick([.5, .75, 1, 1, 1.5, 2]);
            curve(g, t, .08 + d * .25, d * .2, d * .55, .24 * lvl('chain') * T());
            s.connect(g);
            let last = g;
            names.forEach(n => {
              const [a, b] = MODS[n](t, d);
              last.connect(a);
              last = b;
            });
            pan(last, panNext() * .5, [[chainC, 1]]);
            s.start(t, src[1] === bank.rev ? Math.max(0, src[1].duration - d * s.playbackRate.value) : rnd(0, .6));
            s.stop(t + d + .1);
            if (onChain) onChain(t, src[0] + ' → ' + names.join(' → ') + "s68");
            return d;
          }
        };
        const gr = (t, f, q, d, a, p, wet) => {
          const s = ctx.createBufferSource(),
            bp = ctx.createBiquadFilter(),
            g = ctx.createGain();
          s.buffer = bank.air;
          bp.type = 'bandpass';
          bp.frequency.value = f;
          bp.Q.value = q;
          g.gain.setValueAtTime(.00001, t);
          g.gain.linearRampToValueAtTime(a, t + Math.max(.0008, d * .15));
          g.gain.exponentialRampToValueAtTime(.00001, t + d);
          s.connect(bp);
          bp.connect(g);
          pan(g, p, wet ? [[texBus, 1], [hall, wet]] : [[texBus, 1]]);
          s.start(t, rnd(0, 10));
          s.stop(t + d + .01);
        };
        const tone = (t, f, f2, d, a, p, wet, type) => {
          const o = ctx.createOscillator(),
            g = ctx.createGain();
          o.type = type || 'sine';
          o.frequency.setValueAtTime(f, t);
          if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d * .6);
          g.gain.setValueAtTime(.00001, t);
          g.gain.linearRampToValueAtTime(a, t + .002);
          g.gain.exponentialRampToValueAtTime(.00001, t + d);
          o.connect(g);
          pan(g, p, wet ? [[texBus, 1], [hall, wet]] : [[texBus, 1]]);
          o.start(t);
          o.stop(t + d + .01);
        };
        const wetPick = () => pick([0, 0, 0, .2, .6]);
        Object.assign(DO, {
          rustle(t) {
            const d = rnd(.4, 1.6),
              n = 8 + Math.floor(Math.random() * 24),
              c = panNext() * .7,
              wet = wetPick(),
              fc = rnd(2600, 5200);
            for (let i = 0; i < n; i++) {
              const u = Math.random(),
                e = Math.pow(Math.sin(Math.PI * u), 1.5);
              gr(t + u * d, fc * rnd(.7, 1.5), rnd(1.5, 4), rnd(.012, .05), .05 * lvl('rustle') * T() * e * rnd(.4, 1), c + rnd(-.25, .25), wet);
            }
          },
          tick(t) {
            const n = 2 + Math.floor(Math.random() * 8),
              p = panNext(),
              wet = wetPick();
            let tt = t;
            for (let i = 0; i < n; i++) {
              gr(tt, rnd(3800, 8000), 6, rnd(.002, .006), .2 * lvl('tick') * T() * rnd(.4, 1), p, wet);
              tt += pick([.02, .035, .06, .11]);
            }
          },
          sand(t) {
            const d = rnd(.3, 1.1),
              s = ctx.createBufferSource(),
              bp = ctx.createBiquadFilter(),
              g = ctx.createGain(),
              a = .05 * lvl('sand') * T();
            s.buffer = bank.air;
            s.loop = true;
            bp.type = 'bandpass';
            bp.frequency.value = rnd(3800, 6500);
            bp.Q.value = 1.6;
            let tt = t;
            g.gain.setValueAtTime(0, t);
            while (tt < t + d) {
              const u = (tt - t) / d,
                v = Math.random() < .6 ? a * Math.sin(Math.PI * u) * rnd(.4, 1) : 0;
              g.gain.setTargetAtTime(v, tt, .002);
              tt += rnd(.012, .035);
            }
            g.gain.setTargetAtTime(0, t + d, .004);
            s.connect(bp);
            bp.connect(g);
            pan(g, panNext() * .8, [[texBus, 1]]);
            s.start(t, rnd(0, 8));
            s.stop(t + d + .05);
          },
          blip(t) {
            const p = panNext(),
              wet = wetPick(),
              k = pick([48, 54, 64, 72, 81, 96]),
              a = .022 * lvl('blip') * T();
            tone(t, D2 * k, 0, rnd(.05, .09), a, p, wet);
            if (Math.random() < .45) tone(t + rnd(.07, .13), D2 * k * pick([4 / 3, 3 / 2, 9 / 8, 3 / 4]), 0, rnd(.05, .1), a * .7, p, wet);
          },
          key(t) {
            const n = 2 + Math.floor(Math.random() * 5),
              p = panNext();
            let tt = t;
            for (let i = 0; i < n; i++) {
              const f = rnd(1100, 1700);
              tone(tt, f, f * .55, rnd(.018, .03), .035 * lvl('key') * T() * rnd(.6, 1), p + rnd(-.1, .1), 0);
              tt += pick([.07, .09, .13, .2, .31]);
            }
          },
          relay(t) {
            const p = panNext(),
              f = rnd(900, 1800),
              a = .28 * lvl('relay') * T();
            gr(t, f, 9, .008, a, p, 0);
            gr(t + rnd(.02, .06), f * rnd(1.1, 1.4), 9, .006, a * .55, p, wetPick());
          },
          stutter(t) {
            const src = pick([bank.scatter, bank.freeze, bank.sieve]),
              off = rnd(.3, 3),
              len = rnd(.008, .025),
              n = 3 + Math.floor(Math.random() * 7),
              rate = pick([.75, 1, 1.5, 2]),
              p = panNext();
            let tt = t;
            for (let i = 0; i < n; i++) {
              const s = ctx.createBufferSource(),
                g = ctx.createGain(),
                a = .09 * lvl('stutter') * T() * (1 - i / n * .7);
              s.buffer = src;
              s.playbackRate.value = rate;
              g.gain.setValueAtTime(.00001, tt);
              g.gain.linearRampToValueAtTime(a, tt + .0015);
              g.gain.setValueAtTime(a, tt + len - .002);
              g.gain.linearRampToValueAtTime(.00001, tt + len);
              s.connect(g);
              pan(g, p, [[texBus, 1]]);
              s.start(tt, off);
              s.stop(tt + len + .002);
              tt += len * pick([1.2, 1.6, 2.4]);
            }
          },
          chirp(t) {
            const p = panNext(),
              wet = wetPick(),
              up = Math.random() < .5,
              lo = rnd(1800, 3200),
              hi = rnd(4200, 7000),
              a = .016 * lvl('chirp') * T();
            tone(t, up ? lo : hi, up ? hi : lo, rnd(.03, .09), a, p, wet);
            if (Math.random() < .35) tone(t + rnd(.08, .16), up ? hi : lo, up ? lo : hi, rnd(.03, .07), a * .6, -p, wet);
          }
        });
        Object.assign(DO, {
          crystal(t) {
            const k = pick(CK),
              p = panNext();
            hitC(ctx, gOut(p, .9, .55), t, D2 * k, .13 * lvl('crystal') * S(), rnd(.18, .5));
            duckAt(t);
            shim(t, k, p);
            return 0;
          },
          refract(t) {
            const k = pick(CK);
            let tt = t,
              a = .11 * lvl('refract') * S(),
              p = panNext();
            const n = 3 + Math.floor(Math.random() * 4);
            for (let i = 0; i < n; i++) {
              hitC(ctx, gOut(p, .8, .5 + i * .08), tt, D2 * (i % 2 && k * 1.5 <= 64 ? k * 1.5 : k), a, rnd(.12, .3));
              tt += rnd(.16, .38);
              a *= .68;
              p = -p * .85;
            }
            duckAt(t);
            return tt - t;
          },
          prism(t) {
            const start = Math.floor(rnd(0, 5)),
              n = 4 + Math.floor(Math.random() * 5),
              dir = Math.random() < .5 ? 1 : -1;
            let tt = t;
            for (let i = 0; i < n; i++) {
              const k = CK[Math.min(CK.length - 1, start + i)];
              hitC(ctx, gOut(dir * (-.85 + 1.7 * i / (n - 1)), .8, .5), tt, D2 * k, .085 * lvl('prism') * S() * (1 - .3 * i / n), rnd(.15, .35));
              tt += rnd(.05, .1);
            }
            return tt - t;
          },
          shard(t) {
            const d = rnd(.8, 2.4),
              n = d * rnd(10, 22) | 0,
              out = ctx.createGain();
            curve(out, t, d * .2, d * .2, d * .6, 1);
            const p = panNext();
            pan(out, p, [[texBus, .8], [hall, .45]]);
            for (let i = 0; i < n; i++) hitC(ctx, out, t + rnd(0, d), D2 * pick([48, 54, 64, 72, 80, 96]), .03 * lvl('shard') * S(), rnd(.015, .05));
            return d;
          },
          stut(t) {
            const k = pick([16, 24, 32, 48]),
              gr = rnd(.04, .09),
              n = 4 + Math.floor(Math.random() * 7),
              p = panNext();
            let tt = t,
              step = gr * rnd(1.1, 2);
            for (let i = 0; i < n; i++) {
              const s = ctx.createBufferSource(),
                g = ctx.createGain();
              s.buffer = bank.dry;
              s.playbackRate.value = k / BASE;
              g.gain.setValueAtTime(.09 * lvl('stut') * T() * (1 - .5 * i / n), tt);
              g.gain.setValueAtTime(0, tt + gr);
              s.connect(g);
              pan(g, p * (i % 2 ? 1 : -.6), [[texBus, .8], [hall, .2]]);
              s.start(tt);
              s.stop(tt + gr + .01);
              tt += step;
              step *= .86;
            }
            return tt - t;
          },
          tick2(t) {
            const n = 2 + Math.floor(Math.random() * 7);
            let tt = t;
            for (let i = 0; i < n; i++) {
              const o = ctx.createOscillator(),
                g = ctx.createGain();
              o.type = 'square';
              o.frequency.value = D2 * pick([32, 48, 64, 96]);
              g.gain.setValueAtTime(.012 * lvl('tick2') * T(), tt);
              g.gain.setValueAtTime(0, tt + .004);
              o.connect(g);
              pan(g, panNext(), [[texBus, .9], [hall, .15]]);
              o.start(tt);
              o.stop(tt + .01);
              tt += pick([.06, .09, .12, .18]);
            }
            return 1;
          },
          ringc(t) {
            const k = pick(CK),
              o = ctx.createGain(),
              m = ctx.createOscillator();
            o.gain.value = 0;
            m.frequency.value = D2 * pick([3, 5, 7, 11]);
            m.connect(o.gain);
            m.start(t);
            m.stop(t + 3);
            hitC(ctx, o, t, D2 * k, .18 * lvl('ringc') * T(), rnd(.25, .6));
            pan(o, panNext(), [[texBus, .8], [hall, .6]]);
            return 1;
          },
          fallD(t) {
            const pair = pick([[96, 48], [72, 36], [64, 32], [48, 24], [36, 18], [54, 27]]),
              len = rnd(2, 4.2),
              s = ctx.createBufferSource(),
              g = ctx.createGain(),
              a = .07 * T();
            s.buffer = bank.wet;
            s.playbackRate.setValueAtTime(pair[0] / BASE, t);
            s.playbackRate.exponentialRampToValueAtTime(pair[1] / BASE, t + len);
            g.gain.setValueAtTime(a, t);
            g.gain.setTargetAtTime(.0001, t + len * .7, len * .5);
            s.connect(g);
            pan(g, panNext() * .7, [[texBus, .6], [hall, .7]]);
            s.start(t);
            s.stop(t + len + 3);
            return len;
          },
          stair(t) {
            const n = 5 + Math.floor(Math.random() * 4),
              top = Math.floor(rnd(n, CK.length)),
              dir = Math.random() < .5 ? 1 : -1;
            let tt = t,
              gap = rnd(.1, .16);
            for (let i = 0; i < n; i++) {
              hitC(ctx, gOut(dir * (.8 - 1.3 * i / (n - 1)), .7, .7), tt, D2 * CK[Math.max(0, top - i)], .05 * S() * (1 - i / n * .55), rnd(.2, .5));
              tt += gap;
              gap *= 1.28;
            }
            return tt - t;
          },
          last(t) {
            play(t, bank.wet, 1, 0, bank.wet.duration, .16 * S(), 0, [[sceneL, 1]], 0, 1.5);
            return 5;
          },
          dive(t) {
            const len = rnd(5, 8),
              o = ctx.createOscillator(),
              g = ctx.createGain(),
              a = .03 * S(),
              n = 64,
              c = new Float32Array(n);
            o.frequency.setValueAtTime(D2 * 2, t);
            o.frequency.exponentialRampToValueAtTime(D2 * .5, t + len);
            for (let i = 0; i < n; i++) {
              const u = i / (n - 1);
              c[i] = a * Math.pow(Math.sin(Math.PI * Math.pow(u, .6)), 1.4);
            }
            g.gain.setValueCurveAtTime(c, t, len);
            o.connect(g);
            g.connect(lowBus);
            o.start(t);
            o.stop(t + len + .05);
            return len;
          },
          fftOut(t) {
            const b = bank.fftOut;
            play(t, b, 1, 0, b.duration, .07 * T(), panNext() * .5, [[texBus, .7], [hall, .5]], .8, 2);
            return 6;
          }
        });
        const SW = {
          crystal: 2.4,
          refract: 1,
          prism: .7,
          shard: .8,
          stut: .6,
          tick2: .6,
          ringc: .6
        };
        const D3 = D2 * 2,
          G = () => Math.max(.001, P.grand / .6),
          CA = [[1, 1.5, 2, 3, 4], [.8, 1, 1.2, 1.6, 2, 2.4], [.6, 1.5, 1.8, 2.4, 3], [.9, 4 / 3, 1.8, 2.25, 8 / 3]],
          CC = [[.8, 1, 1.2, 1.6, 2, 2.4], [.6, 1.5, 1.8, 2.4, 3], [.9, 4 / 3, 1.8, 2.25, 8 / 3], [.5, 1, 1.5, 2, 2.5, 3]],
          EPC = [['strings', 16, 26], ['choir', 28, 48], ['brass', 30, 55], ['timp', 30, 60], ['trem', 45, 80]];
        const epOut = (p, dry, wa) => {
          const g = ctx.createGain();
          let o = g;
          if (ctx.createStereoPanner) {
            const n = ctx.createStereoPanner();
            n.pan.value = p;
            g.connect(n);
            o = n;
          }
          const a = ctx.createGain(),
            b = ctx.createGain();
          a.gain.value = dry;
          b.gain.value = wa;
          o.connect(a);
          o.connect(b);
          a.connect(scene);
          b.connect(hall);
          return g;
        };
        const LANE = ['strings', 'horizon', 'choir'],
          PUNCT = ['brass', 'trem'],
          HR = {
            ca: [4, 3.2, 4.8, 3.6],
            cc: [3.2, 4.8, 3.6, 4]
          },
          VO = [1, 1.5, 2, 2.25, 3];
        const shelfP = ctx.createBiquadFilter(),
          peakP = ctx.createBiquadFilter(),
          padD = ctx.createGain(),
          padW = ctx.createGain();
        shelfP.type = 'lowshelf';
        shelfP.frequency.value = 240;
        shelfP.gain.value = 0;
        peakP.type = 'peaking';
        peakP.frequency.value = 420;
        peakP.Q.value = .6;
        peakP.gain.value = 0;
        shelfP.connect(peakP);
        peakP.connect(padD);
        peakP.connect(padW);
        padD.gain.value = .55;
        padW.gain.value = .9;
        padD.connect(scene);
        padW.connect(hall);
        const setHum = (t, r) => humO.forEach((o, i) => o.frequency.setValueAtTime(D2 * r * VO[i], t));
        const nextChord = () => {
          const coda = P.inten >= .55,
            list = coda ? CC : CA,
            ix = st.chordI++ % list.length;
          st.chord = list[ix];
          st.chordHome = !coda && ix === 0 || coda && ix === 3;
          st.chordR = (coda ? HR.cc : HR.ca)[ix];
        };
        const lanePick = () => {
          const live = LANE.filter(enabled);
          if (!live.length) return null;
          if (live.length === 1) return live[0];
          st.laneBag = st.laneBag.filter(x => live.includes(x));
          if (!st.laneBag.length) st.laneBag = live.slice().sort(() => Math.random() - .5);
          let i = st.laneBag.findIndex(x => x !== st.laneLast);
          if (i < 0) i = 0;
          return st.laneBag.splice(i, 1)[0];
        };
        const ease = u => .5 - .5 * Math.cos(Math.PI * Math.max(0, Math.min(1, u)));
        const brAmt = t => {
          let v = 0;
          for (const b of st.brs) {
            if (t < b.t || t > b.t + b.len) continue;
            const x = t - b.t;
            v = Math.max(v, x < b.rise ? ease(x / b.rise) : ease(1 - (x - b.rise) / (b.len - b.rise)));
          }
          return v;
        };
        const puAmt = t => {
          const p = st.pu;
          if (!p || t < p.t) return 0;
          const x = t - p.t;
          return x < p.rise ? ease(x / p.rise) : x < p.len ? 1 : ease(1 - (x - p.len) / 6);
        };
        const markPu = (t, rise, len) => {
          st.pu = {
            t,
            rise,
            len
          };
          st.puEnd = t + len + 2;
        };
        const vibL = (t, end, hz, dep, dl) => {
          const l = ctx.createOscillator(),
            g = ctx.createGain();
          l.frequency.value = hz;
          g.gain.setValueAtTime(0, t);
          g.gain.linearRampToValueAtTime(dep, t + dl);
          l.connect(g);
          l.start(t);
          l.stop(end);
          return g;
        };
        const saws = (t, f, n, sp, end, dest, vib) => {
          for (let i = 0; i < n; i++) {
            const o = ctx.createOscillator();
            o.type = 'sawtooth';
            o.frequency.value = f;
            o.detune.value = (n > 1 ? i / (n - 1) * 2 - 1 : 0) * sp + rnd(-1.5, 1.5);
            if (vib) vib.connect(o.detune);
            o.connect(dest);
            o.start(t);
            o.stop(end);
          }
        };
        Object.assign(DO, {
          horizon(t, ra, ho, fa) {
            if (t < st.humEnd) return 0;
            if (ra == null) nextChord();
            const a = ra || rnd(6, 10),
              h = ho || rnd(1, 4),
              b = fa || rnd(8, 13);
            setHum(t, P.on.hfollow ? st.chordR : 4);
            curve(humEnv, t, a, h, b, .014);
            st.humEnd = t + a + h + b;
            return a;
          },
          strings(t, ra, ho, fa) {
            if (ra == null) nextChord();
            const ch = st.chord || CA[0],
              A = arc(t),
              rise = ra || rnd(5, 8),
              hold = ho || rnd(2, 4),
              fall = fa || rnd(7, 10),
              len = rise + hold + fall,
              end = t + len + .1;
            const lp = ctx.createBiquadFilter(),
              hp = ctx.createBiquadFilter(),
              g = ctx.createGain();
            lp.type = 'lowpass';
            lp.Q.value = .5;
            lp.frequency.setValueAtTime(380, t);
            lp.frequency.exponentialRampToValueAtTime(700 + 900 * A, t + rise);
            lp.frequency.exponentialRampToValueAtTime(360, t + len);
            hp.type = 'highpass';
            hp.frequency.value = 85;
            curve(g, t, rise, hold, fall, .0055 * lvl('strings') * G());
            lp.connect(hp);
            hp.connect(g);
            g.connect(shelfP);
            ch.forEach((r, i) => {
              const pn = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain();
              if (pn.pan) pn.pan.value = -.65 + 1.3 * i / (ch.length - 1);
              pn.connect(lp);
              saws(t, D3 * r, 3, 8, end, pn, vibL(t, end, rnd(4.4, 5.4), 5, rise));
            });
            return rise;
          },
          brass(t) {
            const r = (st.chord || CA[0])[0],
              f = D3 * r,
              rise = rnd(1.4, 2.4),
              hold = rnd(1, 2.5),
              fall = rnd(5, 7),
              len = rise + hold + fall,
              end = t + len + .1,
              lp = ctx.createBiquadFilter(),
              sat = ctx.createWaveShaper(),
              g = ctx.createGain(),
              c = new Float32Array(512);
            for (let i = 0; i < 512; i++) {
              const v = i / 255.5 - 1;
              c[i] = Math.tanh(1.8 * v);
            }
            sat.curve = c;
            lp.type = 'lowpass';
            lp.Q.value = .8;
            lp.frequency.setValueAtTime(150, t);
            lp.frequency.exponentialRampToValueAtTime(rnd(800, 1250), t + rise);
            lp.frequency.setValueAtTime(rnd(650, 800), t + rise + hold);
            lp.frequency.exponentialRampToValueAtTime(170, t + len);
            curve(g, t, rise, hold, fall, .011 * lvl('brass') * G());
            markPu(t, rise, rise + hold);
            sat.connect(lp);
            lp.connect(g);
            g.connect(epOut(panNext() * .25, .55, 1.1));
            [f / 2, f, f * 1.5, f * 2].forEach(x => {
              const m = ctx.createGain();
              m.gain.value = .6;
              m.connect(sat);
              saws(t, x, 3, 5, end, m);
            });
            const s = ctx.createOscillator(),
              sg = ctx.createGain();
            s.frequency.value = Math.max(f / 2, 36.7);
            curve(sg, t, rise, hold, fall, .015 * lvl('brass') * G());
            s.connect(sg);
            sg.connect(epOut(0, .8, .5));
            s.start(t);
            s.stop(end);
            return rise;
          },
          horn(t) {
            const seq = P.inten >= .55 ? [7, 6, 5, 4] : [4, 5, 6, 7],
              f0 = D2 * 2 / 4,
              ds = seq.map(() => rnd(2, 3)),
              tot = ds.reduce((a, b) => a + b, 0),
              fall = rnd(4, 5.5),
              end = t + tot + fall + .1,
              g = ctx.createGain(),
              lp = ctx.createBiquadFilter(),
              det = ctx.createConstantSource ? ctx.createConstantSource() : null;
            lp.type = 'lowpass';
            lp.Q.value = .7;
            lp.frequency.setValueAtTime(300, t);
            lp.frequency.linearRampToValueAtTime(760, t + 1);
            lp.frequency.setValueAtTime(760, t + tot);
            lp.frequency.exponentialRampToValueAtTime(240, t + tot + fall);
            curve(g, t, .8, tot - .8, fall, .017 * lvl('horn') * G());
            markPu(t, 2.5, tot);
            lp.connect(g);
            g.connect(epOut(panNext() * .2, .35, 1.1));
            const vib = vibL(t, end, 4.6, 6, 1.2);
            [[-4, 1], [4, .8], [0, .4, 2]].forEach(([dt, a, oc]) => {
              const o = ctx.createOscillator(),
                m = ctx.createGain();
              o.type = 'sawtooth';
              o.detune.value = dt;
              vib.connect(o.detune);
              m.gain.value = a;
              let x = t;
              seq.forEach((k, i) => {
                const fr = f0 * k * (oc || 1);
                if (i === 0) o.frequency.setValueAtTime(fr, x);else o.frequency.setTargetAtTime(fr, x, .07);
                x += ds[i];
              });
              o.connect(m);
              m.connect(lp);
              o.start(t);
              o.stop(end);
            });
            return tot;
          },
          choir(t, ra, ho, fa) {
            if (ra == null && !st.chord) nextChord();
            const ch = st.chord || CA[0],
              top = ch.slice(-3).map(r => {
                let f = D3 * r;
                while (f < 280) f *= 2;
                return f;
              }),
              rise = ra || rnd(6, 9),
              hold = ho || rnd(2, 3),
              fall = fa || rnd(8, 11),
              len = rise + hold + fall,
              end = t + len + .1,
              sum = ctx.createGain(),
              g = ctx.createGain();
            curve(g, t, rise, hold, fall, .009 * lvl('choir') * G());
            {
              const pc = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain();
              if (pc.pan) pc.pan.value = panNext() * .4;
              g.connect(pc);
              pc.connect(shelfP);
            }
            [[730, 570, 1, 7], [1090, 840, .55, 9], [2440, 2410, .14, 11]].forEach(([a, b, w, q]) => {
              const bp = ctx.createBiquadFilter(),
                m = ctx.createGain();
              bp.type = 'bandpass';
              bp.Q.value = q;
              bp.frequency.setValueAtTime(a, t);
              bp.frequency.linearRampToValueAtTime(b, t + len);
              m.gain.value = w;
              sum.connect(bp);
              bp.connect(m);
              m.connect(g);
            });
            top.forEach(f => saws(t, f, 3, 9, end, sum, vibL(t, end, rnd(4.5, 5.3), 8, rise * .7)));
            if (bank && bank.air) {
              const s = ctx.createBufferSource(),
                m = ctx.createGain();
              s.buffer = bank.air;
              s.loop = true;
              m.gain.value = .05;
              s.connect(m);
              m.connect(sum);
              s.start(t, rnd(0, 8));
              s.stop(end);
            }
            return rise;
          },
          timp(t) {
            const n = pick([1, 1, 2, 3]),
              f = pick([D2, D2, D2 * 1.5]),
              p = rnd(-.3, .3);
            let tt = t;
            for (let i = 0; i < n; i++) {
              const a = .1 * lvl('timp') * G() * (i === n - 1 ? 1 : .6),
                out = epOut(p, .55, 1.1);
              [[1, 1, .5], [1.5, .3, .28], [2.02, .2, .16]].forEach(([r, w, tc]) => {
                const o = ctx.createOscillator(),
                  g = ctx.createGain();
                o.frequency.setValueAtTime(f * r * 1.28, tt);
                o.frequency.exponentialRampToValueAtTime(f * r, tt + .08);
                g.gain.setValueAtTime(.00001, tt);
                g.gain.exponentialRampToValueAtTime(a * w, tt + .004);
                g.gain.setTargetAtTime(.00001, tt + .006, tc);
                o.connect(g);
                g.connect(out);
                o.start(tt);
                o.stop(tt + tc * 8);
              });
              tt += rnd(.42, .68);
            }
            return tt - t;
          },
          trem(t) {
            const rise = rnd(4, 7),
              hold = rnd(.5, 1.5),
              fall = rnd(3, 5),
              len = rise + hold + fall,
              end = t + len + .1,
              lp = ctx.createBiquadFilter(),
              tg = ctx.createGain(),
              g = ctx.createGain(),
              l = ctx.createOscillator(),
              ld = ctx.createGain(),
              r = (st.chord || CA[0])[0];
            lp.type = 'lowpass';
            lp.Q.value = .5;
            lp.frequency.setValueAtTime(300, t);
            lp.frequency.linearRampToValueAtTime(640, t + rise);
            lp.frequency.linearRampToValueAtTime(260, t + len);
            tg.gain.value = .55;
            ld.gain.value = .42;
            l.type = 'triangle';
            l.frequency.setValueAtTime(rnd(6.5, 7.5), t);
            l.frequency.linearRampToValueAtTime(rnd(8, 9.5), t + rise);
            l.connect(ld);
            ld.connect(tg.gain);
            l.start(t);
            l.stop(end);
            curve(g, t, rise, hold, fall, .022 * lvl('trem') * G());
            markPu(t, rise, rise + hold);
            lp.connect(tg);
            tg.connect(g);
            g.connect(epOut(panNext() * .3, .6, .9));
            [D3 * r / 2, D3 * r].forEach(f => saws(t, f, 3, 7, end, lp));
            return rise;
          }
        });
        const VA = {};
        ['strings', 'brass', 'horn', 'choir', 'timp', 'trem'].forEach(k => VA[k] = DO[k]);
        const orgW = periodic(ctx, [1, .7, .25, .45, .08, .28, .04, .18]);
        const oscs = (t, f, n, sp, end, dest, vib, w) => {
          for (let i = 0; i < n; i++) {
            const o = ctx.createOscillator();
            if (w) o.setPeriodicWave(w);else o.type = 'sawtooth';
            o.frequency.value = f;
            o.detune.value = (n > 1 ? i / (n - 1) * 2 - 1 : 0) * sp;
            if (vib) vib.connect(o.detune);
            o.connect(dest);
            o.start(t);
            o.stop(end);
          }
        };
        const tanhS = k => {
          const s = ctx.createWaveShaper(),
            c = new Float32Array(512);
          for (let i = 0; i < 512; i++) {
            const v = i / 255.5 - 1;
            c[i] = Math.tanh(k * v);
          }
          s.curve = c;
          return s;
        };
        const padT = (ra, ho, fa) => {
          const r = ra || rnd(5, 8),
            h = ho || rnd(2, 4),
            f = fa || rnd(7, 10);
          return [r, h, f, r + h + f];
        };
        const VB = {
          strings(t, ra, ho, fa) {
            if (ra == null) nextChord();
            const ch = st.chord || CA[0],
              [rise, hold, fall, len] = padT(ra, ho, fa),
              end = t + len + .1,
              lp = ctx.createBiquadFilter(),
              g = ctx.createGain();
            lp.type = 'lowpass';
            lp.Q.value = .4;
            lp.frequency.setValueAtTime(700, t);
            lp.frequency.linearRampToValueAtTime(1500 + 700 * arc(t), t + rise);
            lp.frequency.linearRampToValueAtTime(800, t + len);
            curve(g, t, rise, hold, fall, .0035 * lvl('strings') * G());
            lp.connect(g);
            g.connect(shelfP);
            const rot = vibL(t, end, .7, 4, 1);
            [ch[0] / 2].concat(ch).forEach((r, i, a) => {
              const pn = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain();
              if (pn.pan) pn.pan.value = -.5 + i / (a.length - 1);
              pn.connect(lp);
              oscs(t, D3 * r, 2, 2.4, end, pn, rot, orgW);
            });
            return rise;
          },
          brass(t) {
            const r = (st.chord || CA[0])[0],
              f = D3 * r / 2,
              rise = rnd(2, 3),
              hold = rnd(2, 3),
              fall = rnd(5, 7),
              len = rise + hold + fall,
              end = t + len + .1,
              lp = ctx.createBiquadFilter(),
              g = ctx.createGain();
            lp.type = 'lowpass';
            lp.frequency.value = 420;
            lp.Q.value = .4;
            curve(g, t, rise, hold, fall, .018 * lvl('brass') * G());
            markPu(t, rise, rise + hold);
            lp.connect(g);
            g.connect(epOut(0, .6, .9));
            oscs(t, f, 2, 2, end, lp, null, orgW);
            oscs(t, f / 2, 1, 0, end, lp, null, orgW);
            return rise;
          },
          horn(t) {
            const seq = P.inten >= .55 ? [7, 6, 5, 4] : [4, 5, 6, 7],
              f0 = D2,
              ds = seq.map(() => rnd(2, 3)),
              tot = ds.reduce((a, b) => a + b, 0),
              fall = rnd(4, 5.5),
              end = t + tot + fall + .1,
              g = ctx.createGain(),
              lp = ctx.createBiquadFilter(),
              o = ctx.createOscillator();
            lp.type = 'lowpass';
            lp.frequency.value = 2200;
            o.type = 'triangle';
            let x = t;
            seq.forEach((k, i) => {
              if (i === 0) o.frequency.setValueAtTime(f0 * k, x);else o.frequency.setTargetAtTime(f0 * k, x, .05);
              x += ds[i];
            });
            vibL(t, end, 5, 9, 1.5).connect(o.detune);
            curve(g, t, .8, tot - .8, fall, .0065 * lvl('horn') * G());
            markPu(t, 2.5, tot);
            o.connect(lp);
            lp.connect(g);
            g.connect(epOut(panNext() * .3, .3, 1.3));
            o.start(t);
            o.stop(end);
            return tot;
          },
          choir(t, ra, ho, fa) {
            if (ra == null && !st.chord) nextChord();
            const ch = st.chord || CA[0],
              top = ch.slice(-3).map(r => {
                let f = D3 * r * 2;
                while (f < 500) f *= 2;
                return f;
              }),
              rise = ra || rnd(6, 9),
              hold = ho || rnd(2, 3),
              fall = fa || rnd(8, 11),
              len = rise + hold + fall,
              end = t + len + .1,
              sum = ctx.createGain(),
              g = ctx.createGain();
            curve(g, t, rise, hold, fall, .023 * lvl('choir') * G());
            {
              const pc = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain();
              if (pc.pan) pc.pan.value = panNext() * .4;
              g.connect(pc);
              pc.connect(shelfP);
            }
            [[300, 1, 6], [870, .5, 9], [2240, .12, 11]].forEach(([a, w, q]) => {
              const bp = ctx.createBiquadFilter(),
                m = ctx.createGain();
              bp.type = 'bandpass';
              bp.Q.value = q;
              bp.frequency.value = a;
              m.gain.value = w;
              sum.connect(bp);
              bp.connect(m);
              m.connect(g);
            });
            top.forEach(f => saws(t, f, 3, 7, end, sum, vibL(t, end, rnd(4.5, 5.3), 6, rise * .7)));
            return rise;
          },
          timp(t) {
            const f = D2 * pick([2, 3, 4]),
              n = pick([1, 1, 2]);
            for (let i = 0; i < n; i++) hitM(ctx, epOut(rnd(-.4, .4), .4, 1.4), t + i * rnd(1.2, 1.8), f, .09 * lvl('timp') * G(), 1.5);
            return 2;
          },
          trem(t) {
            const rise = rnd(4, 7),
              hold = rnd(.5, 1.5),
              fall = rnd(3, 5),
              len = rise + hold + fall,
              end = t + len + .1,
              lp = ctx.createBiquadFilter(),
              tg = ctx.createGain(),
              g = ctx.createGain(),
              l = ctx.createOscillator(),
              ld = ctx.createGain(),
              r = (st.chord || CA[0])[0];
            lp.type = 'lowpass';
            lp.frequency.value = 700;
            tg.gain.value = .7;
            ld.gain.value = .26;
            l.frequency.setValueAtTime(3.5, t);
            l.frequency.linearRampToValueAtTime(5.8, t + rise);
            l.connect(ld);
            ld.connect(tg.gain);
            l.start(t);
            l.stop(end);
            curve(g, t, rise, hold, fall, .02 * lvl('trem') * G());
            markPu(t, rise, rise + hold);
            lp.connect(tg);
            tg.connect(g);
            g.connect(epOut(panNext() * .3, .5, 1));
            [D3 * r, D3 * r * 1.5].forEach(f => oscs(t, f, 2, 3, end, lp, null, orgW));
            return rise;
          }
        };
        const VC = {
          strings(t, ra, ho, fa) {
            if (ra == null) nextChord();
            const ch = st.chord || CA[0],
              [rise, hold, fall, len] = padT(ra, ho, fa),
              end = t + len + .1,
              lp = ctx.createBiquadFilter(),
              sat = tanhS(1.6),
              g = ctx.createGain();
            lp.type = 'lowpass';
            lp.Q.value = .7;
            lp.frequency.setValueAtTime(150, t);
            lp.frequency.exponentialRampToValueAtTime(620 + 420 * arc(t), t + rise);
            lp.frequency.exponentialRampToValueAtTime(150, t + len);
            curve(g, t, rise, hold, fall, .011 * lvl('strings') * G());
            sat.connect(lp);
            lp.connect(g);
            g.connect(shelfP);
            [ch[0] / 2].concat(ch.slice(0, 4)).forEach(r => {
              const m = ctx.createGain();
              m.gain.value = .5;
              m.connect(sat);
              oscs(t, D3 * r / (r > 2 ? 2 : 1), 3, 6, end, m);
            });
            return rise;
          },
          brass(t) {
            const r = (st.chord || CA[0])[0],
              f = D3 * r / 2,
              n = pick([4, 6, 8]),
              step = rnd(.38, .46),
              acc = [1, .55, .72, .55];
            markPu(t, .4, n * step);
            const out = epOut(0, .7, .7);
            for (let i = 0; i < n; i++) {
              const tt = t + i * step,
                lp = ctx.createBiquadFilter(),
                sat = tanhS(2),
                g = ctx.createGain(),
                a = .06 * lvl('brass') * G() * acc[i % 4],
                end = tt + .5;
              lp.type = 'lowpass';
              lp.Q.value = 1;
              lp.frequency.setValueAtTime(900, tt);
              lp.frequency.exponentialRampToValueAtTime(170, tt + .3);
              g.gain.setValueAtTime(.00001, tt);
              g.gain.exponentialRampToValueAtTime(a, tt + .018);
              g.gain.setTargetAtTime(.00001, tt + .03, .11);
              sat.connect(lp);
              lp.connect(g);
              g.connect(out);
              oscs(tt, f, 2, 6, end, sat);
              oscs(tt, f * 2, 1, 0, end, sat);
            }
            return n * step;
          },
          horn(t) {
            const seq = P.inten >= .55 ? [7, 6, 5, 4] : [4, 5, 6, 7],
              f0 = D2 / 2,
              ds = seq.map(() => rnd(2, 3)),
              tot = ds.reduce((a, b) => a + b, 0),
              fall = rnd(4, 5.5),
              end = t + tot + fall + .1,
              g = ctx.createGain(),
              lp = ctx.createBiquadFilter();
            lp.type = 'lowpass';
            lp.Q.value = .8;
            lp.frequency.setValueAtTime(240, t);
            lp.frequency.linearRampToValueAtTime(680, t + 1.2);
            lp.frequency.setValueAtTime(680, t + tot);
            lp.frequency.exponentialRampToValueAtTime(200, t + tot + fall);
            curve(g, t, .8, tot - .8, fall, .026 * lvl('horn') * G());
            markPu(t, 2.5, tot);
            lp.connect(g);
            g.connect(epOut(panNext() * .2, .4, 1));
            [-5, 5].forEach(dt => {
              const o = ctx.createOscillator();
              o.type = 'sawtooth';
              o.detune.value = dt;
              let x = t;
              seq.forEach((k, i) => {
                if (i === 0) o.frequency.setValueAtTime(f0 * k, x);else o.frequency.setTargetAtTime(f0 * k, x, .08);
                x += ds[i];
              });
              o.connect(lp);
              o.start(t);
              o.stop(end);
            });
            return tot;
          },
          choir(t, ra, ho, fa) {
            if (ra == null && !st.chord) nextChord();
            const ch = st.chord || CA[0],
              top = ch.slice(0, 3).map(r => {
                let f = D3 * r;
                while (f < 140) f *= 2;
                while (f > 300) f /= 2;
                return f;
              }),
              rise = ra || rnd(6, 9),
              hold = ho || rnd(2, 3),
              fall = fa || rnd(8, 11),
              len = rise + hold + fall,
              end = t + len + .1,
              sum = ctx.createGain(),
              g = ctx.createGain();
            curve(g, t, rise, hold, fall, .016 * lvl('choir') * G());
            {
              const pc = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain();
              if (pc.pan) pc.pan.value = panNext() * .3;
              g.connect(pc);
              pc.connect(shelfP);
            }
            [[450, 1, 6], [800, .6, 8], [2830, .08, 10]].forEach(([a, w, q]) => {
              const bp = ctx.createBiquadFilter(),
                m = ctx.createGain();
              bp.type = 'bandpass';
              bp.Q.value = q;
              bp.frequency.value = a;
              m.gain.value = w;
              sum.connect(bp);
              bp.connect(m);
              m.connect(g);
            });
            top.forEach(f => saws(t, f, 3, 8, end, sum, vibL(t, end, rnd(4.2, 5), 6, rise * .7)));
            return rise;
          },
          timp(t) {
            const n = pick([2, 3, 4]),
              f = D2 * .75,
              p = rnd(-.2, .2);
            let tt = t;
            for (let i = 0; i < n; i++) {
              const a = .13 * lvl('timp') * G() * (i === n - 1 ? 1 : .65),
                out = epOut(p, .6, 1);
              [[1, 1, .34], [1.6, .25, .16]].forEach(([r, w, tc]) => {
                const o = ctx.createOscillator(),
                  g = ctx.createGain();
                o.frequency.setValueAtTime(f * r * 1.5, tt);
                o.frequency.exponentialRampToValueAtTime(f * r, tt + .06);
                g.gain.setValueAtTime(.00001, tt);
                g.gain.exponentialRampToValueAtTime(a * w, tt + .003);
                g.gain.setTargetAtTime(.00001, tt + .005, tc);
                o.connect(g);
                g.connect(out);
                o.start(tt);
                o.stop(tt + tc * 8);
              });
              tt += pick([.34, .34, .68]);
            }
            return tt - t;
          },
          trem(t) {
            const rise = rnd(3, 5),
              hold = rnd(.5, 1.5),
              fall = rnd(2, 4),
              len = rise + hold + fall,
              end = t + len + .1,
              lp = ctx.createBiquadFilter(),
              tg = ctx.createGain(),
              g = ctx.createGain(),
              l = ctx.createOscillator(),
              ld = ctx.createGain(),
              r = (st.chord || CA[0])[0];
            lp.type = 'lowpass';
            lp.Q.value = .6;
            lp.frequency.value = 720;
            tg.gain.value = .5;
            ld.gain.value = .5;
            l.type = 'square';
            l.frequency.value = rnd(9, 11.5);
            l.connect(ld);
            ld.connect(tg.gain);
            l.start(t);
            l.stop(end);
            curve(g, t, rise, hold, fall, .024 * lvl('trem') * G());
            markPu(t, rise, rise + hold);
            lp.connect(tg);
            tg.connect(g);
            g.connect(epOut(panNext() * .3, .7, .7));
            [D3 * r / 2, D3 * r].forEach(f => saws(t, f, 3, 6, end, lp));
            return rise;
          }
        };
        const VS = {
          A: VA,
          B: VB,
          C: VC
        };
        ['strings', 'brass', 'horn', 'choir', 'timp', 'trem'].forEach(k => {
          DO[k] = (...a) => (VS[P.ver] || VA)[k](...a);
        });
        const UW = {
          rustle: 2,
          tick: 1.6,
          sand: 1,
          blip: 1.2,
          key: .8,
          relay: .8,
          stutter: .8,
          chirp: .8
        };
        const W = {
          signal: 1.6,
          rise: .6,
          answer: 1,
          ascent: .35,
          hope: .3,
          sparkle: 1.6,
          probe: .7,
          scan: .6,
          aurora: .7,
          revC: .6,
          freeze: .5,
          scatter: .6,
          sieve: .5,
          smear: .5,
          chain: .9
        };
        function ctl(t) {
          const I = P.inten,
            d = downAt(t),
            A = Math.min(arc(t), .35 + .65 * I),
            on = id => enabled(id) ? 1 : 0,
            tt = t - st.t0;
          if (onArc) onArc(t, A);
          intenG.gain.setTargetAtTime(P.sparse ? 1 : Math.pow(10, (I - .4) * 10 / 20), t, .5);
          sky.gain.setTargetAtTime(Math.pow(1 - d, 1.2), t, .3);
          lowBus.gain.setTargetAtTime(P.on.lowLast ? Math.min(1, (1 - d) / .2) * (1 + .25 * Math.sin(Math.PI * d)) : Math.pow(1 - d, 1.2), t, .3);
          closeLp.frequency.setTargetAtTime(P.on.close ? 20000 * Math.pow(500 / 20000, d) : 20000, t, .4);
          if (lowDet) lowDet.offset.setTargetAtTime(P.on.lowSink ? -1200 * d : 0, t, .4);
          {
            const bx = brAmt(t),
              px = puAmt(t),
              dd = P.on.turn ? P.depth : 0,
              sh = -dd * bx,
              pk = -dd * px;
            [shelfP, shelfH].forEach(f => f.gain.setTargetAtTime(sh, t, .9));
            [peakP, peakH].forEach(f => f.gain.setTargetAtTime(pk, t, .9));
            lay.breath.gain.setTargetAtTime(on('breath') * S() * 1.4 * MIXK.rice * (1 - (P.on.turn ? .45 : 0) * px), t, .9);
          }
          lay.horizon.gain.setTargetAtTime(on('horizon') * lvl('horizon') * .55 * (.5 + .5 * A) * T(), t, .4);
          humLp.frequency.setTargetAtTime(380 + 1100 * A, t, .8);
          lay.solar.gain.setTargetAtTime(on('solar') * lvl('solar') * .04 * (.6 + .4 * A) * T(), t, .5);
          airB.frequency.setTargetAtTime(2200 + 2200 * A + 700 * Math.sin(tt * .17), t, .5);
          lay.deep.gain.setTargetAtTime(on('deep') * lvl('deep') * .12 * (.8 + .2 * Math.sin(tt * .11)) * S(), t, .6);
          lay.pulsar.gain.setTargetAtTime(on('pulsar') * lvl('pulsar') * T(), t, .3);
          wet.gain.setTargetAtTime(.7 + .6 * A, t, .8);
          nG.gain.setTargetAtTime(P.on.tunedV ? 0 : 1, t, .1);
          tG.gain.setTargetAtTime(P.on.tunedV ? .3 : 0, t, .1);
          const tw = P.on.twink ? .18 : 0;
          dL.gain.setTargetAtTime(tw, t, .3);
          dR.gain.setTargetAtTime(tw, t, .3);
          exO.gain.setTargetAtTime(P.on.exciter ? .07 * D7 * H2 : 0, t, .1);
          if (!P.on.duck) duck.gain.setTargetAtTime(1, t, .05);
        }
        const thin = t => {
          const d = downAt(t);
          return 1 / (P.on.thin ? Math.max(.15, 1 - .85 * d) : 1);
        };
        const gap = t => {
          const d = downAt(t);
          return (1.5 - .8 * P.inten) / Math.max(.2, P.dens / .5) / (P.on.thin ? Math.max(.15, 1 - .85 * d) : 1);
        };
        function advance(until) {
          while (st.nextCtl < until) {
            ctl(st.nextCtl);
            st.nextCtl += .25;
          }
          while (st.nextBreath < until) {
            const t = st.nextBreath,
              rise = rnd(7, 12),
              fall = rnd(10, 17),
              gap = rnd(4, 11),
              peak = rnd(.6, 1) * .03,
              len = rise + fall,
              c = new Float32Array(64);
            for (let i = 0; i < 64; i++) {
              const u = i / 63,
                x = u < rise / len ? u / (rise / len) : 1 - (u - rise / len) / (fall / len);
              c[i] = peak * Math.pow(.5 - .5 * Math.cos(Math.PI * x), 1.3);
            }
            lowG.gain.setValueCurveAtTime(c, t, len);
            st.brs.push({
              t,
              rise,
              len
            });
            if (st.brs.length > 4) st.brs.shift();
            st.nextBreath = t + len + gap;
          }
          while (st.nextHum < until) {
            if (P.on.turn || st.nextHum < st.humEnd) {
              st.nextHum += 1;
              continue;
            }
            const t = st.nextHum;
            setHum(t, 4);
            const len = curve(humEnv, t, rnd(6, 10), rnd(1, 4), rnd(8, 13), .014);
            st.humEnd = t + len;
            st.nextHum = t + len + rnd(4, 14);
          }
          while (st.nextPul < until) {
            const t = st.nextPul;
            pulEnv.gain.setValueAtTime(.0001, t);
            pulEnv.gain.linearRampToValueAtTime(.03, t + .012);
            pulEnv.gain.setTargetAtTime(.0001, t + .02, .09);
            st.nextPul = t + .83;
          }
          if (bank) startBeds();
          while (st.nextLane < until) {
            const t = st.nextLane;
            if (!P.on.turn) {
              st.nextLane += 1;
              continue;
            }
            const id = lanePick();
            st.t = t;
            if (!id || !bank || downAt(t) >= .97) {
              st.nextLane = t + 1;
              continue;
            }
            nextChord();
            const qa = st.quickA;
            st.quickA = 0;
            const a = qa === 2 ? rnd(2, 3) : qa === 1 ? P.first ? .8 : rnd(2.5, 3.5) : rnd(5, 8),
              h = rnd(10, 16),
              b = rnd(8, 11);
            DO[id](t, a, h, b);
            if (window.__lane) window.__lane(t, id, a, h, b, st.chordR);
            st.laneLast = id;
            st.laneN = E.filter(e => LANE.includes(e[0]) && enabled(e[0])).length;
            st.nextLane = st.laneN > 1 ? t + a + h : t + a + h + b + rnd(2, 6);
          }
          EPC.forEach(([id, a, b]) => {
            while (st.nextE[id] < until) {
              const t = st.nextE[id];
              st.t = t;
              const pu = PUNCT.includes(id),
                lane = P.on.turn && LANE.includes(id);
              if (lane) {
                st.nextE[id] = t + 1;
                continue;
              }
              if (pu && P.on.turn && t < st.puEnd) {
                st.nextE[id] = t + 3;
                continue;
              }
              if (bank && enabled(id) && downAt(t) < .97) DO[id](t);
              st.nextE[id] = t + rnd(a, b) * thin(t);
            }
          });
          while (st.nextHorn < until) {
            const t = st.nextHorn;
            if (bank && enabled('horn') && downAt(t) < .6 && (st.chordHome || P.solo === 'horn') && !(P.on.turn && t < st.puEnd)) {
              DO.horn(t);
              st.nextHorn = t + (P.solo === 'horn' ? rnd(16, 22) : rnd(60, 100));
            } else st.nextHorn = t + 2;
          }
          if (P.sparse && st.nextEv > until + 8) st.nextEv = until + rnd(.5, 3);
          while (st.nextEv < until) {
            const t = st.nextEv,
              pool = E.filter(e => (P.sparse ? SPK.has(e[4]) : e[4] === 'event') && enabled(e[0])),
              wt = id => W[id] || UW[id] || SW[id] || 1;
            st.t = t;
            if (bank && pool.length) {
              let sum = pool.reduce((a, e) => a + wt(e[0]), 0),
                r = Math.random() * sum,
                c = pool[0];
              for (const e of pool) {
                r -= wt(e[0]);
                if (r <= 0) {
                  c = e;
                  break;
                }
              }
              fire(c[0], t);
            }
            if (window.__hf && P.sparse) window.__hf(t);
            st.nextEv = t + (P.sparse ? rnd(7, 8) * thin(t) : rnd(8, 15) * gap(t));
          }
          while (st.nextUi < until) {
            if (P.sparse) {
              st.nextUi += 1;
              continue;
            }
            const t = st.nextUi,
              pool = E.filter(e => e[4] === 'ui' && enabled(e[0]));
            if (bank && pool.length) {
              let sum = pool.reduce((a, e) => a + UW[e[0]], 0),
                r = Math.random() * sum,
                c = pool[0];
              for (const e of pool) {
                r -= UW[e[0]];
                if (r <= 0) {
                  c = e;
                  break;
                }
              }
              fire(c[0], t);
            }
            st.nextUi = t + rnd(3, 7) * gap(t);
          }
          while (st.nextStar < until) {
            if (P.sparse) {
              st.nextStar += 1;
              continue;
            }
            const t = st.nextStar,
              pool = E.filter(e => e[4] === 'star' && enabled(e[0]));
            if (bank && pool.length) {
              let sum = pool.reduce((a, e) => a + SW[e[0]], 0),
                r = Math.random() * sum,
                c = pool[0];
              for (const e of pool) {
                r -= SW[e[0]];
                if (r <= 0) {
                  c = e;
                  break;
                }
              }
              fire(c[0], t);
            }
            st.nextStar = t + rnd(3, 7) * gap(t);
          }
          while (st.nextDown < until) {
            const t = st.nextDown,
              d = downAt(t);
            if (d < .7) st.lastDone = false;
            if (bank && d >= .9 && !st.lastDone && P.on.last) {
              st.lastDone = true;
              fire('last', t);
            }
            if (bank && d > .05 && d < .97) {
              const on = ['fallD', 'stair', 'dive', 'fftOut'].filter(k => P.on[k] && (!P.solo || P.solo === k));
              if (on.length) fire(pick(on), t);
              st.nextDown = t + rnd(4, 8) / (.6 + .6 * d);
            } else st.nextDown = t + 1;
          }
          LD.forEach(l => {
            while (l.next < until) {
              const t = l.next;
              let span = l.a;
              if (P.on.doppler) span = layerSweep(l, t);
              l.next = t + span + rnd(8, 26);
            }
          });
        }
        function one(id, t) {
          st.t = t;
          if (DO[id] && bank) fire(id, t);
          if (id === 'fourier') useWave(P.on.fourier);
        }
        return {
          master,
          bus,
          advance,
          reset,
          one,
          arc,
          leave,
          setBank: b => {
            bank = b;
          },
          useWave
        };
      }
      return {
        E,
        P,
        engine,
        renderBank,
        masterBus,
        specSynth,
        normalize,
        makeIR0,
        makeTunedIR0,
        irs: [["n", 5.5, 0.7, 0.03], ["t", 5.5]]
      };
    },
    T: () => {
      const BSF = 'T';
      const D2 = 73.416,
        D1 = D2 / 2;
      const H2 = Math.pow(10, -2 / 20);
      const E = [['drone', "s69", 'gLow', 0.35, 'layer'], ['body', "s70", 'gLow', 1.2, 'layer'], ['pulse', "s71", 'gLow', 0.6, 'event', 3.2], ['boomR', "s72", 'gLow', 0.28, 'event', 17], ['sag', "s73", 'gLow', 0.2, 'event', 14], ['call', "s74", 'gLow', 0.28, 'event', 15], ['rumble', "s75", 'gLow', 0.55, 'layer'], ['pitchSag', "s76", 'gLow', 1, 'dyn'], ['grain', "s77", 'gTex', 0.35, 'event', 16], ['bow', "s78", 'gTex', 0.5, 'event', 18], ['shep', "s79", 'gTex', 1, 'layer'], ['echo', "s80", 'gTex', 0.25, 'event', 19], ['res', "s81", 'gTex', 2 * H2, 'event', 13], ['dark', "s82", 'gTex', 0.6 * H2, 'event', 6], ['shimD', "s83", 'gTex', 0.18, 'event', 20], ['sat', "s84", 'gTex', 1, 'dyn'], ['freeze', "s85", 'gFft', 0.45, 'event', 17], ['whisper', "s86", 'gFft', 1 * H2, 'event', 15], ['sieve', "s87", 'gFft', 1 * H2, 'event', 18], ['morph', "s88", 'gFft', 0.5, 'event', 24], ['smear', "s29", 'gFft', 0.35, 'event', 20], ['fourier', "s30", 'gFft', 1, 'dyn'], ['chain', "s33", 'gDyn', 1.6, 'event', 9], ['arc', "s89", 'gDyn', 1, 'dyn'], ['pump', "s90", 'gDyn', 1, 'dyn'], ['tunedV', "s38", 'gDyn', 1, 'dyn'], ['twink', "s91", 'gDyn', 1, 'dyn'], ['wander', "s40", 'gDyn', 1, 'dyn']];
      const P = {
        low: .6,
        tex: .6,
        dens: .5,
        soft: .6,
        bus: 1,
        on: Object.fromEntries(E.map(e => [e[0], 1])),
        solo: null
      };
      const rnd = (a, b) => a + Math.random() * (b - a),
        pick = a => a[Math.floor(Math.random() * a.length)];
      const enabled = id => P.on && P.on[id] && (!P.solo || P.solo === id || (E.find(e => e[0] === id) || [])[4] === 'dyn');
      function makeIR(ctx, sec, bright, pre) {
        const K = BSF + 'n' + sec + '|' + bright + '|' + pre;
        if (IRC[K]) return IRC[K];
        const R = makeIR0(ctx, sec, bright, pre);
        IRC[K] = R;
        return R;
      }
      function makeIR0(ctx, sec, bright, pre) {
        const sr = ctx.sampleRate,
          len = sr * sec | 0,
          b = ctx.createBuffer(2, len, sr),
          preN = sr * pre | 0;
        for (let ch = 0; ch < 2; ch++) {
          const d = b.getChannelData(ch);
          let y = 0;
          for (let i = preN; i < len; i++) {
            const u = (i - preN) / (len - preN),
              a = bright * (1 - u * .8) + .04;
            y += a * (Math.random() * 2 - 1 - y);
            d[i] = y * Math.pow(1 - u, 1.6) * Math.exp(-4.2 * u);
          }
        }
        return b;
      }
      function makeTunedIR(ctx, sec) {
        const K = BSF + 't' + sec;
        if (IRC[K]) return IRC[K];
        const R = makeTunedIR0(ctx, sec);
        IRC[K] = R;
        return R;
      }
      function makeTunedIR0(ctx, sec) {
        const sr = ctx.sampleRate,
          len = sr * sec | 0,
          b = ctx.createBuffer(2, len, sr),
          base = makeIR(ctx, sec, .4, .03),
          PART = [2, 3, 4, 6, 8, 9, 12, 16, 19, 24, 32, 38];
        for (let ch = 0; ch < 2; ch++) {
          const d = b.getChannelData(ch),
            n = base.getChannelData(ch);
          for (let i = 0; i < len; i++) d[i] = n[i] * .3;
          PART.forEach(k => {
            const w = 2 * Math.PI * D2 * k / sr,
              ph = Math.random() * 6.28,
              tau = rnd(.8, 1.6),
              pre = sr * .03 | 0;
            let c1 = Math.sin(ph),
              c2 = Math.sin(ph - w),
              e = .05;
            const co = 2 * Math.cos(w),
              dc = Math.exp(-1 / (tau * sr));
            for (let i = pre; i < len; i++) {
              const v = co * c1 - c2;
              c2 = c1;
              c1 = v;
              e *= dc;
              d[i] += v * e;
            }
          });
        }
        return b;
      }
      function fft(re, im, inv) {
        const n = re.length;
        for (let i = 1, j = 0; i < n; i++) {
          let b = n >> 1;
          for (; j & b; b >>= 1) j ^= b;
          j ^= b;
          if (i < j) {
            [re[i], re[j]] = [re[j], re[i]];
            [im[i], im[j]] = [im[j], im[i]];
          }
        }
        for (let l = 2; l <= n; l <<= 1) {
          const a = (inv ? 2 : -2) * Math.PI / l,
            wr = Math.cos(a),
            wi = Math.sin(a);
          for (let i = 0; i < n; i += l) {
            let cr = 1,
              ci = 0;
            for (let j = 0; j < l / 2; j++) {
              const u = i + j,
                v = u + l / 2,
                tr = re[v] * cr - im[v] * ci,
                ti = re[v] * ci + im[v] * cr;
              re[v] = re[u] - tr;
              im[v] = im[u] - ti;
              re[u] += tr;
              im[u] += ti;
              const t = cr * wr - ci * wi;
              ci = cr * wi + ci * wr;
              cr = t;
            }
          }
        }
        if (inv) for (let i = 0; i < n; i++) {
          re[i] /= n;
          im[i] /= n;
        }
      }
      const N = 4096,
        HOP = 1024,
        HANN = (() => {
          const w = new Float32Array(N);
          for (let i = 0; i < N; i++) w[i] = .5 - .5 * Math.cos(2 * Math.PI * i / N);
          return w;
        })();
      async function specSynth(sr, sec, magAt) {
        const W0 = await fftW(sr, sec, magAt);
        if (W0) return W0;
        const len = sr * sec | 0,
          out = new Float32Array(len + N),
          frames = len / HOP | 0,
          re = new Float64Array(N),
          im = new Float64Array(N);
        let last = window.performance.now();
        for (let f = 0; f < frames; f++) {
          if (window.performance.now() - last > 5) {
            await new Promise(r => window.setTimeout(r, 0));
            last = window.performance.now();
          }
          re.fill(0);
          im.fill(0);
          for (let k = 1; k < N / 2; k++) {
            const m = magAt(f, k, k * sr / N, frames);
            if (m <= 0) continue;
            const ph = Math.random() * 6.283;
            re[k] = m * Math.cos(ph);
            im[k] = m * Math.sin(ph);
            re[N - k] = re[k];
            im[N - k] = -im[k];
          }
          fft(re, im, true);
          const o = f * HOP;
          for (let i = 0; i < N; i++) out[o + i] += re[i] * HANN[i];
        }
        return out.subarray(0, len);
      }
      function normalize(a, peak = .9) {
        let p = 0;
        for (let i = 0; i < a.length; i++) p = Math.max(p, Math.abs(a[i]));
        const g = p ? peak / p : 1;
        for (let i = 0; i < a.length; i++) a[i] *= g;
        return a;
      }
      function toBuf(sr, a, b) {
        const buf = new AudioBuffer({
          numberOfChannels: 2,
          length: a.length,
          sampleRate: sr
        });
        buf.copyToChannel(Float32Array.from(a), 0);
        buf.copyToChannel(Float32Array.from(b || a), 1);
        return buf;
      }
      function loopFade(a, fade) {
        const n = a.length,
          o = new Float32Array(n - fade);
        for (let i = 0; i < n - fade; i++) o[i] = a[i];
        for (let i = 0; i < fade; i++) {
          const u = i / fade;
          o[i] = o[i] * Math.sqrt(u) + a[n - fade + i] * Math.sqrt(1 - u);
        }
        return o;
      }
      const tick = () => new Promise(r => window.setTimeout(r, 0));
      function periodic(ctx, amps) {
        const re = new Float32Array(amps.length + 1),
          im = new Float32Array(amps.length + 1);
        amps.forEach((a, i) => im[i + 1] = a);
        return ctx.createPeriodicWave(re, im);
      }
      async function renderBank(sr, report) {
        const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext,
          bank = {};
        const hit = (ctx, dest, t) => {
          const o = ctx.createOscillator(),
            g = ctx.createGain(),
            o2 = ctx.createOscillator(),
            g2 = ctx.createGain();
          o.frequency.setValueAtTime(D2 * 2, t);
          o.frequency.exponentialRampToValueAtTime(D2, t + .12);
          g.gain.setValueAtTime(.0001, t);
          g.gain.linearRampToValueAtTime(.8, t + .006);
          g.gain.setTargetAtTime(.0001, t + .01, .45);
          o2.frequency.setValueAtTime(D2 * 4, t);
          g2.gain.setValueAtTime(.3, t);
          g2.gain.setTargetAtTime(.0001, t, .09);
          o.connect(g);
          o2.connect(g2);
          g.connect(dest);
          g2.connect(dest);
          o.start(t);
          o2.start(t);
          o.stop(t + 4);
          o2.stop(t + 1);
        };
        const a = new OC(2, sr * 3, sr);
        hit(a, a.destination, .002);
        bank.boom = await a.startRendering();
        const b = new OC(2, sr * 6, sr),
          cv = b.createConvolver();
        cv.buffer = makeIR(b, 5, .35, .02);
        const wg = b.createGain();
        wg.gain.value = 1.6;
        cv.connect(wg);
        wg.connect(b.destination);
        const dg = b.createGain();
        dg.gain.value = .4;
        dg.connect(b.destination);
        hit(b, cv, .002);
        hit(b, dg, .002);
        bank.boomWet = await b.startRendering();
        const rev = new AudioBuffer({
          numberOfChannels: 2,
          length: bank.boomWet.length,
          sampleRate: sr
        });
        for (let ch = 0; ch < 2; ch++) {
          const s = bank.boomWet.getChannelData(ch),
            d = rev.getChannelData(ch),
            n = s.length;
          for (let i = 0; i < n; i++) d[i] = s[n - 1 - i];
          const f = sr * .01 | 0;
          for (let i = 0; i < f; i++) d[n - 1 - i] *= i / f;
        }
        bank.boomRev = rev;
        const sh = new OC(2, sr * 6, sr),
          sc = sh.createConvolver();
        sc.buffer = makeIR(sh, 4.6, .4, .02);
        const s1 = sh.createBufferSource();
        s1.buffer = bank.boomWet;
        s1.playbackRate.value = .5;
        s1.connect(sc);
        const g1 = sh.createGain();
        g1.gain.setValueAtTime(0, 0);
        g1.gain.linearRampToValueAtTime(1.8, .7);
        sc.connect(g1);
        g1.connect(sh.destination);
        s1.start(0);
        bank.shimD = await sh.startRendering();
        await tick();
        report("s92");
        const ref = bank.boom.getChannelData(0),
          re = new Float64Array(N),
          im = new Float64Array(N);
        for (let i = 0; i < N; i++) {
          re[i] = (ref[i + sr * .01 | 0] || 0) * HANN[i];
        }
        fft(re, im, false);
        const spec = new Float32Array(N / 2);
        for (let k = 0; k < N / 2; k++) spec[k] = Math.hypot(re[k], im[k]);
        const fz = async ch => normalize(await specSynth(sr, 5, W((f, k, hz, fr) => spec[k] * (1 + .25 * Math.sin(f * .05 + k * .2)), {
          spec
        })));
        bank.freeze = toBuf(sr, await fz(), await fz());
        await tick();
        report("s93");
        const sm = async () => normalize(await specSynth(sr, 5, W((f, k, hz, fr) => {
          const u = f / fr;
          return spec[k] * Math.exp(-u * 3) * Math.exp(-hz / (1400 * (1 - u * .8) + 60));
        }, {
          spec
        })));
        bank.smear = toBuf(sr, await sm(), await sm());
        await tick();
        report("s94");
        const ws = async () => {
          const p = [rnd(0, 6), rnd(0, 6), rnd(0, 6)];
          return normalize(await specSynth(sr, 6, W((f, k, hz, fr) => {
            const a = (c, w) => Math.exp(-Math.pow((hz - c) / w, 2)),
              f1 = 420 + 180 * Math.sin(f * .045 + p[0]),
              f2 = 1150 + 420 * Math.sin(f * .031 + p[1]),
              f3 = 2400 + 500 * Math.sin(f * .022 + p[2]);
            return a(f1, 110) + .6 * a(f2, 170) + .25 * a(f3, 260);
          }, {
            p
          })));
        };
        bank.whisper = toBuf(sr, await ws(), await ws());
        await tick();
        report("s95");
        const hz2 = sr / N,
          sv = new Float32Array(N / 2);
        for (let n = 1; n <= 48; n++) {
          const c = D2 * n / hz2 | 0,
            a = Math.pow(n, -.7) * (n === 19 || n === 38 ? 1.6 : 1);
          for (let d = -1; d <= 1; d++) if (c + d > 0 && c + d < N / 2) sv[c + d] = Math.max(sv[c + d], a * (d ? .4 : 1));
        }
        const si = async () => normalize(await specSynth(sr, 6, W((f, k) => sv[k] * (.7 + .3 * Math.sin(f * .09 + k * .13)), {
          sv
        })));
        bank.sieve = toBuf(sr, await si(), await si());
        await tick();
        report("s96");
        const dark = hz => hz < 25 ? 0 : Math.pow(60 / (hz + 20), 1.6);
        const mo = async () => normalize(await specSynth(sr, 8, W((f, k, hz, fr) => {
          const u = f / fr;
          return (1 - u) * dark(hz) + u * sv[k] * 1.4;
        }, {
          dark,
          sv
        })));
        bank.morph = toBuf(sr, await mo(), await mo());
        const ru = async () => loopFade(normalize(await specSynth(sr, 13, W((f, k, hz) => hz < 20 || hz > 400 ? 0 : Math.pow(45 / (hz + 15), 1.5), {}))), sr);
        bank.rumble = toBuf(sr, await ru(), await ru());
        report("s55");
        return bank;
      }
      function masterBus(ctx, input, output) {
        const mk = (type, f, q) => {
          const b = ctx.createBiquadFilter();
          b.type = type;
          b.frequency.value = f;
          if (q != null) b.Q.value = q;
          return b;
        };
        const hp = mk('highpass', 30, .7);
        input.connect(hp);
        const X = 2600,
          lo1 = mk('lowpass', X, .7071),
          lo2 = mk('lowpass', X, .7071),
          hi1 = mk('highpass', X, .7071),
          hi2 = mk('highpass', X, .7071);
        const harsh = ctx.createDynamicsCompressor(),
          trim = ctx.createGain(),
          sum = ctx.createGain();
        harsh.knee.value = 8;
        harsh.attack.value = .001;
        harsh.release.value = .07;
        hp.connect(lo1);
        lo1.connect(lo2);
        lo2.connect(sum);
        hp.connect(hi1);
        hi1.connect(hi2);
        hi2.connect(harsh);
        harsh.connect(trim);
        trim.connect(sum);
        const b1 = mk('peaking', 3300, 1),
          b2 = mk('peaking', 5600, 1.2),
          sh = mk('highshelf', 9000);
        sum.connect(b1);
        b1.connect(b2);
        b2.connect(sh);
        const lim = ctx.createDynamicsCompressor();
        lim.threshold.value = -8;
        lim.knee.value = 2;
        lim.ratio.value = 20;
        lim.attack.value = .001;
        lim.release.value = .12;
        sh.connect(lim);
        const clip = ctx.createWaveShaper(),
          c = new Float32Array(2049);
        for (let i = 0; i < 2049; i++) {
          const x = i / 1024 - 1,
            a = Math.abs(x),
            o = a < .7 ? a : .7 + .276 * Math.tanh((a - .7) / .276);
          c[i] = Math.sign(x) * o;
        }
        clip.curve = c;
        clip.oversample = '2x';
        lim.connect(clip);
        clip.connect(output);
        function apply() {
          const on = P.bus ? 1 : 0,
            s = P.soft * on,
            thr = -22 - 16 * s,
            ratio = on ? 1 + 5 * s : 1,
            mu = -(thr - thr / ratio) * .6;
          harsh.threshold.value = thr;
          harsh.ratio.value = ratio;
          trim.gain.value = Math.pow(10, -mu / 20);
          b1.gain.value = -5 * s;
          b2.gain.value = -4 * s;
          sh.gain.value = -4 * s;
        }
        apply();
        return {
          apply
        };
      }
      function engine(ctx, output, bankIn, onChain, onArc) {
        let bank = bankIn;
        const master = ctx.createGain();
        master.gain.value = .928;
        const bus = masterBus(ctx, master, output);
        const hall = ctx.createGain(),
          hN = ctx.createConvolver(),
          hT = ctx.createConvolver();
        hN.buffer = makeIR(ctx, 4.2, .42, .03);
        hT.buffer = makeTunedIR(ctx, 4.2);
        const nG = ctx.createGain(),
          tG = ctx.createGain();
        hall.connect(nG);
        hall.connect(tG);
        nG.connect(hN);
        tG.connect(hT);
        const wet = ctx.createGain();
        wet.gain.value = .9;
        const revG = ctx.createGain();
        P.revG = revG;
        hN.connect(revG);
        hT.connect(revG);
        revG.connect(wet);
        const spl = ctx.createChannelSplitter(2),
          mrg = ctx.createChannelMerger(2),
          twL = ctx.createGain(),
          twR = ctx.createGain(),
          lL = ctx.createOscillator(),
          lR = ctx.createOscillator(),
          dL = ctx.createGain(),
          dR = ctx.createGain();
        lL.frequency.value = 5.3;
        lR.frequency.value = 7.1;
        lL.connect(dL);
        lR.connect(dR);
        dL.connect(twL.gain);
        dR.connect(twR.gain);
        lL.start();
        lR.start();
        wet.connect(spl);
        spl.connect(twL, 0);
        spl.connect(twR, 1);
        twL.connect(mrg, 0, 0);
        twR.connect(mrg, 0, 1);
        mrg.connect(master);
        const lowBus = ctx.createGain(),
          pump = ctx.createGain(),
          satDrive = ctx.createGain(),
          satSh = ctx.createWaveShaper(),
          satLp = ctx.createBiquadFilter(),
          satOut = ctx.createGain(),
          lowTrim = ctx.createGain();
        {
          const c = new Float32Array(1024);
          for (let i = 0; i < 1024; i++) {
            const v = i / 511.5 - 1;
            c[i] = Math.tanh(3 * v);
          }
          satSh.curve = c;
          satSh.oversample = '2x';
        }
        satDrive.gain.value = 5;
        satLp.type = 'lowpass';
        satLp.frequency.value = 1400;
        lowBus.connect(pump);
        pump.connect(lowTrim);
        lowTrim.connect(master);
        pump.connect(satDrive);
        satDrive.connect(satSh);
        satSh.connect(satLp);
        satLp.connect(satOut);
        satOut.connect(master);
        const lowSend = ctx.createGain();
        lowSend.gain.value = .18;
        pump.connect(lowSend);
        lowSend.connect(hall);
        const texBus = ctx.createGain();
        texBus.connect(master);
        const chainC = ctx.createDynamicsCompressor(),
          chainT = ctx.createGain();
        chainC.threshold.value = -26;
        chainC.knee.value = 6;
        chainC.ratio.value = 8;
        chainC.attack.value = .003;
        chainC.release.value = .15;
        chainT.gain.value = Math.pow(10, -(-(-26 + 26 / 8) * .6) / 20) * 1.6;
        chainC.connect(chainT);
        chainT.connect(texBus);
        const chS = ctx.createGain();
        chS.gain.value = .6;
        chainT.connect(chS);
        chS.connect(hall);
        const bend = ctx.createConstantSource();
        bend.offset.value = 0;
        bend.start();
        const lay = {};
        function layerGain(id, dest) {
          const g = ctx.createGain();
          g.gain.value = 0;
          g.connect(dest);
          lay[id] = g;
          return g;
        }
        const droneOut = layerGain('drone', lowBus),
          droneEnv = ctx.createGain();
        droneEnv.gain.value = 0;
        const droneLp = ctx.createBiquadFilter();
        droneLp.type = 'lowpass';
        droneLp.frequency.value = 180;
        droneLp.Q.value = .6;
        droneEnv.connect(droneLp);
        droneLp.connect(droneOut);
        [[.5, .55, -1.5], [1, .9, 1], [1, .0, -2], [2, .5, 1.5], [3, .14, -1], [2.375, .1, .5]].filter(a => a[1] > 0).forEach(([k, a, det]) => {
          const o = ctx.createOscillator(),
            g = ctx.createGain();
          o.frequency.value = D2 * k;
          o.detune.value = det;
          bend.connect(o.detune);
          g.gain.value = a;
          o.connect(g);
          g.connect(droneEnv);
          o.start();
        });
        const bodyOut = layerGain('body', lowBus),
          bodyEnv = ctx.createGain();
        bodyEnv.gain.value = 0;
        const bodyLp = ctx.createBiquadFilter();
        bodyLp.type = 'lowpass';
        bodyLp.frequency.value = 160;
        bodyLp.Q.value = 4;
        bodyEnv.connect(bodyLp);
        bodyLp.connect(bodyOut);
        const pwRich = periodic(ctx, [1, .6, .42, .3, .24, .18, .22, .12, .1, .08, .1, .06, .05, .05, .04, .03]),
          bodyO = [-3, 3].map(det => {
            const o = ctx.createOscillator();
            o.frequency.value = D2;
            o.detune.value = det;
            bend.connect(o.detune);
            o.connect(bodyEnv);
            o.start();
            return o;
          });
        const useWave = on => bodyO.forEach(o => {
          if (on) o.setPeriodicWave(pwRich);else o.type = 'sawtooth';
        });
        useWave(P.on.fourier);
        let rumSrc = null;
        const rumOut = layerGain('rumble', lowBus),
          rumLp = ctx.createBiquadFilter();
        rumLp.type = 'lowpass';
        rumLp.frequency.value = 160;
        rumLp.connect(rumOut);
        function startRumble() {
          if (rumSrc || !bank) return;
          rumSrc = ctx.createBufferSource();
          rumSrc.buffer = bank.rumble;
          rumSrc.loop = true;
          rumSrc.connect(rumLp);
          rumSrc.start();
        }
        const shepOut = layerGain('shep', texBus);
        const shS = ctx.createGain();
        shS.gain.value = .5;
        shepOut.connect(shS);
        shS.connect(hall);
        const st = {};
        function reset(t) {
          [droneEnv, bodyEnv].forEach(g => {
            g.gain.cancelScheduledValues(t);
            g.gain.setValueAtTime(0, t);
          });
          Object.assign(st, {
            t0: t,
            nextCtl: t,
            nextEnv: t + .1,
            nextEnv2: t + rnd(2, 6),
            nextShep: t + .5,
            arcFrom: .1,
            arcTo: .8,
            arcT0: t,
            arcT1: t + rnd(35, 60),
            next: {},
            flip: 1,
            sag: 0,
            nextSag: t + rnd(20, 40)
          });
          E.forEach(e => {
            if (e[4] === 'event') st.next[e[0]] = t + rnd(e[5] * .5, e[5] * 1.2) + (e[0] === 'pulse' ? 4 : 6);
          });
        }
        function arc(t) {
          if (!P.on.arc) return .55;
          while (t > st.arcT1) {
            const up = st.arcTo < .5;
            st.arcFrom = st.arcTo;
            st.arcTo = up ? rnd(.75, 1) : rnd(.08, .3);
            st.arcT0 = st.arcT1;
            st.arcT1 = st.arcT0 + (up ? rnd(35, 65) : rnd(14, 26));
          }
          const u = Math.max(0, Math.min(1, (t - st.arcT0) / (st.arcT1 - st.arcT0)));
          return st.arcFrom + (st.arcTo - st.arcFrom) * (.5 - .5 * Math.cos(Math.PI * u));
        }
        const panNext = () => {
          if (Math.random() < .7) st.flip = -st.flip;
          return st.flip * rnd(.25, .85);
        };
        const curve = (g, t, rise, hold, fall, peak) => {
          const len = rise + hold + fall,
            c = new Float32Array(96);
          for (let i = 0; i < 96; i++) {
            const x = i / 95 * len,
              v = x < rise ? x / rise : x < rise + hold ? 1 : 1 - (x - rise - hold) / fall;
            c[i] = peak * Math.pow(.5 - .5 * Math.cos(Math.PI * Math.max(0, v)), 1.2);
          }
          g.gain.setValueCurveAtTime(c, t, len);
          return len;
        };
        const pan = (src, p, dests) => {
          let out = src;
          if (ctx.createStereoPanner) {
            const n = ctx.createStereoPanner();
            n.pan.value = p;
            if (P.on.wander && st.t != null) {
              n.pan.setValueAtTime(p, st.t);
              n.pan.linearRampToValueAtTime(Math.max(-1, Math.min(1, p * rnd(-.7, .7))), st.t + rnd(3, 7));
            }
            src.connect(n);
            out = n;
          }
          dests.forEach(([d, g]) => {
            const a = ctx.createGain();
            a.gain.value = g;
            out.connect(a);
            a.connect(d);
          });
        };
        function play(t, buf, rate, off, dur, amp, p, dests, fi, fo) {
          const s = ctx.createBufferSource(),
            g = ctx.createGain();
          s.buffer = buf;
          s.playbackRate.value = rate;
          bend.connect(s.detune);
          if (fi || fo) {
            g.gain.setValueAtTime(fi ? .0001 : amp, t);
            if (fi) g.gain.linearRampToValueAtTime(amp, t + fi);
            g.gain.setValueAtTime(amp, t + Math.max(fi || 0, dur - (fo || 0)));
            if (fo) g.gain.linearRampToValueAtTime(.0001, t + dur);
          } else g.gain.value = amp;
          s.connect(g);
          pan(g, p, dests);
          s.start(t, off);
          s.stop(t + dur + .02);
          return s;
        }
        const L = () => P.low / .6,
          T = () => P.tex / .6;
        const lvlB = id => E.find(e => e[0] === id)[3];
        const lvl = id => {
          const e = E.find(x => x[0] === id);
          return lvlB(id) * (e && (e[4] === 'layer' || e[4] === 'epic') ? MIXK.rice : MIXK.dish);
        };
        const MODS = {
          "s56": (t, d) => {
            const f = ctx.createBiquadFilter();
            f.type = 'lowpass';
            f.Q.value = rnd(2, 7);
            f.frequency.setValueAtTime(rnd(90, 500), t);
            f.frequency.exponentialRampToValueAtTime(rnd(700, 2400), t + d * .5);
            f.frequency.exponentialRampToValueAtTime(rnd(90, 400), t + d);
            return [f, f];
          },
          "s57": (t, d) => {
            const f = ctx.createBiquadFilter();
            f.type = 'bandpass';
            f.Q.value = rnd(3, 10);
            f.frequency.setValueAtTime(D2 * pick([3, 4, 6, 8]), t);
            f.frequency.exponentialRampToValueAtTime(D2 * pick([12, 16, 19, 24]), t + d);
            return [f, f];
          },
          "s58": () => {
            const a = ctx.createGain(),
              s = ctx.createWaveShaper(),
              b = ctx.createGain(),
              c = new Float32Array(512);
            for (let i = 0; i < 512; i++) {
              const v = i / 255.5 - 1;
              c[i] = Math.tanh(2.6 * v);
            }
            s.curve = c;
            a.gain.value = rnd(2, 5);
            b.gain.value = .5;
            a.connect(s);
            s.connect(b);
            return [a, b];
          },
          "s26": (t, d) => {
            const g = ctx.createGain(),
              o = ctx.createOscillator();
            g.gain.value = 0;
            o.frequency.value = D2 * pick([2, 3, 4, 6, 8]);
            o.connect(g.gain);
            o.start(t);
            o.stop(t + d + 1);
            return [g, g];
          },
          "s59": (t, d) => {
            const g = ctx.createGain(),
              o = ctx.createOscillator(),
              a = ctx.createGain();
            g.gain.value = .6;
            a.gain.value = .5;
            o.frequency.setValueAtTime(rnd(1.5, 5), t);
            o.frequency.linearRampToValueAtTime(rnd(5, 16), t + d);
            o.connect(a);
            a.connect(g.gain);
            o.start(t);
            o.stop(t + d + 1);
            return [g, g];
          },
          "s60": (t, d) => {
            const i = ctx.createGain(),
              x = ctx.createDelay(1),
              fb = ctx.createGain(),
              lp = ctx.createBiquadFilter(),
              o = ctx.createGain();
            x.delayTime.value = pick([.14, .21, .31, .42]);
            fb.gain.setValueAtTime(rnd(.35, .6), t);
            fb.gain.setValueAtTime(0, t + .75);
            lp.type = 'lowpass';
            lp.frequency.value = 1600;
            i.connect(o);
            {
              const sd = ctx.createGain();
              sd.gain.setValueAtTime(1, t);
              sd.gain.setValueAtTime(0, t + .75);
              i.connect(sd);
              sd.connect(x);
            }
            x.connect(lp);
            lp.connect(fb);
            fb.connect(x);
            lp.connect(o);
            return [i, o];
          },
          "s61": (t, d) => {
            const g = ctx.createGain();
            g.gain.setValueAtTime(1, t);
            let x = t;
            while (x < t + d) {
              x += rnd(.08, .32);
              g.gain.setTargetAtTime(Math.random() < .45 ? .04 : 1, x, .006);
            }
            return [g, g];
          },
          "s62": (t, d) => {
            if (!ctx.createStereoPanner) {
              const g = ctx.createGain();
              return [g, g];
            }
            const p = ctx.createStereoPanner(),
              s = Math.random() < .5 ? 1 : -1;
            p.pan.setValueAtTime(-s * .8, t);
            p.pan.linearRampToValueAtTime(s * .8, t + d);
            return [p, p];
          }
        };
        const DO = {
          pulse(t) {
            const a = (.12 + .1 * arc(t)) * lvl('pulse') * L();
            [0, rnd(.26, .34)].forEach((dt, i) => {
              const o = ctx.createOscillator(),
                g = ctx.createGain();
              o.frequency.setValueAtTime(D2 * 1.5, t + dt);
              o.frequency.exponentialRampToValueAtTime(D1 * 1.5, t + dt + .09);
              g.gain.setValueAtTime(.0001, t + dt);
              g.gain.linearRampToValueAtTime(a * (i ? .62 : 1), t + dt + .012);
              g.gain.setTargetAtTime(.0001, t + dt + .02, .13);
              o.connect(g);
              g.connect(lowBus);
              bend.connect(o.detune);
              o.start(t + dt);
              o.stop(t + dt + 1);
            });
            if (P.on.pump) {
              pump.gain.setTargetAtTime(.5, t, .012);
              pump.gain.setTargetAtTime(1, t + .12, .42);
            }
            return 0;
          },
          boomR(t) {
            const k = pick([1, 1, .75, .5]),
              sw = rnd(2.2, 4.5),
              o = bank.boomRev.duration - sw * k;
            play(t, bank.boomRev, k, Math.max(0, o), sw, .22 * lvl('boomR') * L(), panNext() * .4, [[lowBus, 1]]);
            return sw;
          },
          sag(t) {
            const s = ctx.createBufferSource(),
              g = ctx.createGain(),
              len = rnd(1.8, 3.6),
              a = .28 * lvl('sag') * L();
            s.buffer = bank.boomWet;
            s.playbackRate.setValueAtTime(pick([1.5, 1.33, 1]), t);
            s.playbackRate.exponentialRampToValueAtTime(pick([.5, .67]), t + len);
            bend.connect(s.detune);
            g.gain.setValueAtTime(a, t);
            g.gain.setTargetAtTime(.0001, t + len * .7, len * .4);
            s.connect(g);
            pan(g, panNext() * .5, [[lowBus, 1]]);
            s.start(t);
            s.stop(t + len + 3);
            return len;
          },
          call(t) {
            const p = panNext(),
              one = (tt, k, a, pp) => {
                const o = ctx.createOscillator(),
                  l = ctx.createBiquadFilter(),
                  g = ctx.createGain();
                o.setPeriodicWave(pwRich);
                o.frequency.value = D2 * k;
                bend.connect(o.detune);
                l.type = 'lowpass';
                l.frequency.setValueAtTime(240, tt);
                l.frequency.linearRampToValueAtTime(620, tt + .9);
                l.frequency.linearRampToValueAtTime(220, tt + 2);
                curve(g, tt, .8, .25, 1.3, a);
                o.connect(l);
                l.connect(g);
                pan(g, pp, [[lowBus, 1], [hall, .35]]);
                o.start(tt);
                o.stop(tt + 2.6);
              };
            const a = .16 * lvl('call') * L();
            one(t, pick([1, 1.5]), a, p);
            one(t + rnd(1.4, 2.3), pick([2, 2.375, 3]), a * .6, -p);
            return 3;
          },
          grain(t) {
            const k = pick([.5, .75, 1]),
              dur = rnd(3, 6),
              step = .08,
              n = dur / step | 0,
              p = panNext() * .7;
            let pos = rnd(.05, .3);
            for (let i = 0; i < n; i++) {
              const tt = t + i * step + rnd(0, .03),
                u = i / (n - 1 || 1),
                en = Math.pow(Math.sin(Math.PI * u), 1.4),
                gr = rnd(.14, .26),
                s = ctx.createBufferSource(),
                g = ctx.createGain(),
                a = .32 * en * lvl('grain') * T();
              s.buffer = bank.boomWet;
              s.playbackRate.value = k;
              bend.connect(s.detune);
              g.gain.setValueAtTime(.0001, tt);
              g.gain.linearRampToValueAtTime(a, tt + gr / 2);
              g.gain.linearRampToValueAtTime(.0001, tt + gr);
              s.connect(g);
              pan(g, p + rnd(-.25, .25), [[texBus, .6], [hall, .5]]);
              s.start(tt, pos);
              s.stop(tt + gr + .01);
              pos += rnd(.01, .03);
            }
            return dur;
          },
          bow(t) {
            const dur = rnd(3, 7),
              s = ctx.createBufferSource(),
              len = ctx.sampleRate * 2 | 0,
              b = ctx.createBuffer(1, len, ctx.sampleRate),
              d = b.getChannelData(0);
            for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
            s.buffer = b;
            s.loop = true;
            const g = ctx.createGain();
            curve(g, t, dur * .45, dur * .1, dur * .45, .5 * lvl('bow') * T());
            const p = panNext();
            [8, 12, 16, 19].forEach(k => {
              const f = ctx.createBiquadFilter();
              f.type = 'bandpass';
              f.frequency.value = D2 * k * rnd(.998, 1.002);
              f.Q.value = 70;
              const a = ctx.createGain();
              a.gain.value = (k === 19 ? 1.2 : .9) * Math.sqrt(70) / 2;
              s.connect(f);
              f.connect(a);
              a.connect(g);
            });
            pan(g, p, [[texBus, .5], [hall, .7]]);
            s.start(t);
            s.stop(t + dur + .1);
            return dur;
          },
          echo(t) {
            const x = ctx.createDelay(1.5),
              fb = ctx.createGain(),
              lp = ctx.createBiquadFilter(),
              i = ctx.createGain(),
              p = panNext();
            x.delayTime.value = pick([.31, .42, .5]);
            fb.gain.setValueAtTime(.55, t);
            fb.gain.setValueAtTime(0, t + .7);
            lp.type = 'lowpass';
            lp.frequency.value = 900;
            i.connect(x);
            x.connect(lp);
            lp.connect(fb);
            fb.connect(x);
            pan(lp, p, [[lowBus, .7], [hall, .4]]);
            play(t, bank.boom, pick([1, 1.5, 2]), 0, 1.6, .2 * lvl('echo') * L(), -p, [[i, 1], [lowBus, .6]]);
            return 2;
          },
          res(t) {
            const s = ctx.createBufferSource(),
              g = ctx.createGain(),
              b = ctx.createBuffer(1, ctx.sampleRate * .05 | 0, ctx.sampleRate),
              d = b.getChannelData(0);
            for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
            s.buffer = b;
            g.gain.value = 4.2 * lvl('res') * T();
            const p = panNext();
            const set = [2, 3, 4, 6, 8, 9, 12, 16, 19, 24].sort(() => Math.random() - .5).slice(0, 3);
            set.forEach(k => {
              const f = ctx.createBiquadFilter(),
                hz = D2 * k;
              f.type = 'bandpass';
              f.frequency.value = hz;
              f.Q.value = Math.PI * hz * .4;
              s.connect(f);
              f.connect(g);
            });
            pan(g, p, [[texBus, .7], [hall, .6]]);
            s.start(t);
            return 1;
          },
          dark(t) {
            const k = pick([12, 16, 18, 19, 24, 32]),
              o = ctx.createOscillator(),
              g = ctx.createGain(),
              m = ctx.createOscillator(),
              mg = ctx.createGain(),
              f = D2 * k,
              a = .055 * lvl('dark') * T();
            o.frequency.value = f;
            m.frequency.value = f * 3;
            mg.gain.setValueAtTime(f * .6, t);
            mg.gain.setTargetAtTime(0, t, .02);
            m.connect(mg);
            mg.connect(o.frequency);
            g.gain.setValueAtTime(.00001, t);
            g.gain.exponentialRampToValueAtTime(a, t + .004);
            g.gain.setTargetAtTime(.00001, t + .004, rnd(.2, .5));
            o.connect(g);
            pan(g, panNext(), [[texBus, .5], [hall, 1]]);
            o.start(t);
            m.start(t);
            o.stop(t + 3);
            m.stop(t + 3);
            return 0;
          },
          shimD(t) {
            const k = pick([1, .75, .5]),
              len = Math.min(bank.shimD.duration / k, 6);
            play(t, bank.shimD, k, 0, len, .36 * lvl('shimD') * T(), panNext() * .6, [[texBus, .8], [hall, .2]], .6, 1.8);
            return 3;
          },
          freeze(t) {
            const d = rnd(4, 8);
            play(t, bank.freeze, pick([1, .75, .5, 1.5]), rnd(0, 1), Math.min(d, 4), .26 * lvl('freeze') * T(), panNext() * .6, [[lowBus, .7], [hall, .35]], 1.2, 1.8);
            return d * .5;
          },
          whisper(t) {
            const d = rnd(3, 5.5);
            play(t, bank.whisper, 1, rnd(0, .5), d, .1 * lvl('whisper') * T(), panNext(), [[texBus, .6], [hall, .6]], 1, 1.6);
            return d * .6;
          },
          sieve(t) {
            const d = rnd(3, 5.5);
            play(t, bank.sieve, 1, rnd(0, .5), d, .16 * lvl('sieve') * T(), panNext() * .6, [[texBus, .7], [hall, .5]], 1.4, 1.8);
            return d * .6;
          },
          morph(t) {
            const dur = bank.morph.duration;
            play(t, bank.morph, 1, 0, dur, .22 * lvl('morph') * T(), panNext() * .4, [[lowBus, .5], [texBus, .3], [hall, .4]], 1.2, 1.8);
            return dur * .6;
          },
          smear(t) {
            play(t, bank.smear, pick([1, .75, .5]), 0, 4.8, .3 * lvl('smear') * T(), panNext() * .5, [[lowBus, .7], [hall, .4]], .04, 1.5);
            return 3;
          },
          chain(t) {
            const src = pick([["s97", bank.boomWet], ["s63", bank.boomRev], ["s64", bank.freeze], ["s98", bank.whisper], ["s87", bank.sieve], ["s99", bank.morph], ["s67", bank.smear]]),
              d = rnd(2.2, 4.8),
              names = Object.keys(MODS).sort(() => Math.random() - .5).slice(0, 2 + Math.floor(Math.random() * 3));
            const s = ctx.createBufferSource(),
              g = ctx.createGain();
            s.buffer = src[1];
            s.playbackRate.value = pick([.5, .67, .75, 1, 1, 1.5]);
            bend.connect(s.detune);
            curve(g, t, .08 + d * .25, d * .2, d * .55, .3 * lvl('chain') * T());
            s.connect(g);
            let last = g;
            names.forEach(n => {
              const [a, b] = MODS[n](t, d);
              last.connect(a);
              last = b;
            });
            pan(last, panNext() * .5, [[chainC, 1]]);
            s.start(t, src[1] === bank.boomRev ? Math.max(0, src[1].duration - d) : rnd(0, .6));
            s.stop(t + d + .1);
            if (onChain) onChain(t, src[0] + ' → ' + names.join(' → ') + "s68");
            return d;
          }
        };
        const NEED = {
          boomR: 1,
          sag: 1,
          grain: 1,
          echo: 1,
          shimD: 1,
          freeze: 1,
          whisper: 1,
          sieve: 1,
          morph: 1,
          smear: 1,
          chain: 1
        };
        function ctl(t) {
          const A = arc(t);
          if (onArc) onArc(t, A);
          const on = id => enabled(id) ? 1 : 0;
          lay.drone.gain.setTargetAtTime(on('drone') * lvl('drone') * (.45 + .55 * A) * L(), t, .5);
          droneLp.frequency.setTargetAtTime(110 + 230 * A, t, .5);
          lay.body.gain.setTargetAtTime(on('body') * lvl('body') * (.25 + .75 * A) * L(), t, .5);
          bodyLp.frequency.setTargetAtTime(95 + 300 * A + 55 * Math.sin((t - st.t0) * .43), t, .3);
          bodyLp.Q.setTargetAtTime(2 + 5 * A, t, .5);
          lay.rumble.gain.setTargetAtTime(on('rumble') * lvl('rumble') * (.05 + .13 * A) * (.75 + .25 * Math.sin((t - st.t0) * .17)) * L(), t, .6);
          rumLp.frequency.setTargetAtTime(90 + 220 * A, t, .6);
          lay.shep.gain.setTargetAtTime(on('shep') * lvl('shep') * .8 * (.03 + .09 * A) * T(), t, .6);
          satOut.gain.setTargetAtTime(P.on.sat ? .03 + .06 * A : 0, t, .3);
          lowTrim.gain.setTargetAtTime(.55, t, .3);
          nG.gain.setTargetAtTime(P.on.tunedV ? 0 : 1, t, .1);
          tG.gain.setTargetAtTime(P.on.tunedV ? .3 : 0, t, .1);
          const tw = P.on.twink ? .12 + .18 * A : 0;
          dL.gain.setTargetAtTime(tw, t, .3);
          dR.gain.setTargetAtTime(tw, t, .3);
          if (!P.on.pump) pump.gain.setTargetAtTime(1, t, .1);
          if (P.on.pitchSag && t > st.nextSag) {
            const dep = -rnd(25, 70),
              len = rnd(5, 9);
            bend.offset.setTargetAtTime(dep, t, len * .35);
            bend.offset.setTargetAtTime(0, t + len, len * .5);
            st.nextSag = t + len * 2 + rnd(14, 34);
          }
          if (!P.on.pitchSag) bend.offset.setTargetAtTime(0, t, .5);
        }
        function shepVoice(t) {
          const T1 = 90,
            g = ctx.createGain(),
            o = ctx.createOscillator(),
            c = new Float32Array(128);
          for (let i = 0; i < 128; i++) {
            const u = i / 127;
            c[i] = .5 * Math.pow(Math.sin(Math.PI * u), 2);
          }
          o.setPeriodicWave(periodic(ctx, [1, .25, .1]));
          o.frequency.setValueAtTime(D2 / 2, t);
          o.frequency.exponentialRampToValueAtTime(D2 * 2, t + T1);
          bend.connect(o.detune);
          g.gain.setValueCurveAtTime(c, t, T1);
          o.connect(g);
          g.connect(lay.shep);
          o.start(t);
          o.stop(t + T1 + .1);
        }
        function advance(until) {
          while (st.nextCtl < until) {
            ctl(st.nextCtl);
            st.nextCtl += .25;
          }
          while (st.nextEnv < until) {
            const t = st.nextEnv,
              A = arc(t),
              rise = rnd(5, 10),
              hold = rnd(1, 5),
              fall = rnd(8, 15),
              len = curve(droneEnv, t, rise, hold, fall, .09 * (.7 + .3 * A));
            st.nextEnv = t + len + rnd(1, 6) / (.4 + A);
          }
          while (st.nextEnv2 < until) {
            const t = st.nextEnv2,
              A = arc(t),
              rise = rnd(4, 9),
              hold = rnd(.5, 3),
              fall = rnd(6, 12),
              len = curve(bodyEnv, t, rise, hold, fall, .05 * (.6 + .4 * A));
            st.nextEnv2 = t + len + rnd(2, 9) / (.4 + A);
          }
          while (st.nextShep < until) {
            shepVoice(st.nextShep);
            st.nextShep += 30;
          }
          if (bank) startRumble();
          E.forEach(e => {
            if (e[4] !== 'event') return;
            const id = e[0];
            while (st.next[id] < until) {
              const t = st.next[id],
                A = arc(t);
              let used = 0;
              st.t = t;
              if (t >= st.t0 + 8 && enabled(id) && (bank || !NEED[id])) used = DO[id](t) || 0;
              const dens = P.dens / .5 * (.45 + .9 * A);
              st.next[id] = t + used * .4 + rnd(e[5] * .6, e[5] * 1.4) / Math.max(.2, dens);
            }
          });
        }
        function one(id, t) {
          st.t = t;
          if (DO[id] && (bank || !NEED[id])) DO[id](t);
          if (id === 'fourier') useWave(P.on.fourier);
        }
        return {
          master,
          bus,
          advance,
          reset,
          one,
          arc,
          setBank: b => {
            bank = b;
          },
          useWave
        };
      }
      return {
        E,
        P,
        engine,
        renderBank,
        masterBus,
        specSynth,
        normalize,
        makeIR0,
        makeTunedIR0,
        irs: [["n", 4.2, 0.42, 0.03], ["t", 4.2]]
      };
    },
    I: () => {
      const BSF = 'I';
      const D2 = 73.416,
        D1 = D2 / 2;
      const H2 = Math.pow(10, -2 / 20);
      const E = [['fizz', "s100", 'gLow', 2.68 * H2, 'event', 9], ['glint', "s101", 'gLow', 0.67 * H2, 'event', 5], ['water', "s102", 'gTex', 0.5, 'layer'], ['current', "s103", 'gTex', 1, 'layer'], ['sonar', "s104", 'gTex', 0.67 * H2, 'event', 30], ['thunder', "s105", 'gTex', 1, 'layer'], ['arc', "s106", 'gDyn', 1, 'dyn'], ['breach', "s107", 'gDyn', 1, 'dyn'], ['sway', "s108", 'gDyn', 1, 'dyn'], ['tunedV', "s38", 'gDyn', 1, 'dyn'], ['twink', "s91", 'gDyn', 1, 'dyn'], ['wander', "s40", 'gDyn', 1, 'dyn']];
      const P = {
        air: .3,
        low: .6,
        tex: .6,
        dens: .5,
        depth: .7,
        soft: .6,
        bus: 1,
        on: Object.fromEntries(E.map(e => [e[0], 1])),
        solo: null
      };
      const rnd = (a, b) => a + Math.random() * (b - a),
        pick = a => a[Math.floor(Math.random() * a.length)];
      const enabled = id => P.on && P.on[id] && (!P.solo || P.solo === id || (E.find(e => e[0] === id) || [])[4] === 'dyn');
      function makeIR(ctx, sec, bright, pre) {
        const K = BSF + 'n' + sec + '|' + bright + '|' + pre;
        if (IRC[K]) return IRC[K];
        const R = makeIR0(ctx, sec, bright, pre);
        IRC[K] = R;
        return R;
      }
      function makeIR0(ctx, sec, bright, pre) {
        const sr = ctx.sampleRate,
          len = sr * sec | 0,
          b = ctx.createBuffer(2, len, sr),
          preN = sr * pre | 0;
        for (let ch = 0; ch < 2; ch++) {
          const d = b.getChannelData(ch);
          let y = 0;
          for (let i = preN; i < len; i++) {
            const u = (i - preN) / (len - preN),
              a = bright * (1 - u * .8) + .04;
            y += a * (Math.random() * 2 - 1 - y);
            d[i] = y * Math.pow(1 - u, 1.6) * Math.exp(-4.2 * u);
          }
        }
        return b;
      }
      function makeTunedIR(ctx, sec) {
        const K = BSF + 't' + sec;
        if (IRC[K]) return IRC[K];
        const R = makeTunedIR0(ctx, sec);
        IRC[K] = R;
        return R;
      }
      function makeTunedIR0(ctx, sec) {
        const sr = ctx.sampleRate,
          len = sr * sec | 0,
          b = ctx.createBuffer(2, len, sr),
          base = makeIR(ctx, sec, .4, .03),
          PART = [2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 20, 24, 32];
        for (let ch = 0; ch < 2; ch++) {
          const d = b.getChannelData(ch),
            n = base.getChannelData(ch);
          for (let i = 0; i < len; i++) d[i] = n[i] * .3;
          PART.forEach(k => {
            const w = 2 * Math.PI * D2 * k / sr,
              ph = Math.random() * 6.28,
              tau = rnd(.8, 1.6),
              pre = sr * .03 | 0;
            let c1 = Math.sin(ph),
              c2 = Math.sin(ph - w),
              e = .05;
            const co = 2 * Math.cos(w),
              dc = Math.exp(-1 / (tau * sr));
            for (let i = pre; i < len; i++) {
              const v = co * c1 - c2;
              c2 = c1;
              c1 = v;
              e *= dc;
              d[i] += v * e;
            }
          });
        }
        return b;
      }
      function fft(re, im, inv) {
        const n = re.length;
        for (let i = 1, j = 0; i < n; i++) {
          let b = n >> 1;
          for (; j & b; b >>= 1) j ^= b;
          j ^= b;
          if (i < j) {
            [re[i], re[j]] = [re[j], re[i]];
            [im[i], im[j]] = [im[j], im[i]];
          }
        }
        for (let l = 2; l <= n; l <<= 1) {
          const a = (inv ? 2 : -2) * Math.PI / l,
            wr = Math.cos(a),
            wi = Math.sin(a);
          for (let i = 0; i < n; i += l) {
            let cr = 1,
              ci = 0;
            for (let j = 0; j < l / 2; j++) {
              const u = i + j,
                v = u + l / 2,
                tr = re[v] * cr - im[v] * ci,
                ti = re[v] * ci + im[v] * cr;
              re[v] = re[u] - tr;
              im[v] = im[u] - ti;
              re[u] += tr;
              im[u] += ti;
              const t = cr * wr - ci * wi;
              ci = cr * wi + ci * wr;
              cr = t;
            }
          }
        }
        if (inv) for (let i = 0; i < n; i++) {
          re[i] /= n;
          im[i] /= n;
        }
      }
      const N = 4096,
        HOP = 1024,
        HANN = (() => {
          const w = new Float32Array(N);
          for (let i = 0; i < N; i++) w[i] = .5 - .5 * Math.cos(2 * Math.PI * i / N);
          return w;
        })();
      async function specSynth(sr, sec, magAt) {
        const W0 = await fftW(sr, sec, magAt);
        if (W0) return W0;
        const len = sr * sec | 0,
          out = new Float32Array(len + N),
          frames = len / HOP | 0,
          re = new Float64Array(N),
          im = new Float64Array(N);
        let last = window.performance.now();
        for (let f = 0; f < frames; f++) {
          if (window.performance.now() - last > 5) {
            await new Promise(r => window.setTimeout(r, 0));
            last = window.performance.now();
          }
          re.fill(0);
          im.fill(0);
          for (let k = 1; k < N / 2; k++) {
            const m = magAt(f, k, k * sr / N, frames);
            if (m <= 0) continue;
            const ph = Math.random() * 6.283;
            re[k] = m * Math.cos(ph);
            im[k] = m * Math.sin(ph);
            re[N - k] = re[k];
            im[N - k] = -im[k];
          }
          fft(re, im, true);
          const o = f * HOP;
          for (let i = 0; i < N; i++) out[o + i] += re[i] * HANN[i];
        }
        return out.subarray(0, len);
      }
      function normalize(a, peak = .9) {
        let p = 0;
        for (let i = 0; i < a.length; i++) p = Math.max(p, Math.abs(a[i]));
        const g = p ? peak / p : 1;
        for (let i = 0; i < a.length; i++) a[i] *= g;
        return a;
      }
      function toBuf(sr, a, b) {
        const buf = new AudioBuffer({
          numberOfChannels: 2,
          length: a.length,
          sampleRate: sr
        });
        buf.copyToChannel(Float32Array.from(a), 0);
        buf.copyToChannel(Float32Array.from(b || a), 1);
        return buf;
      }
      function loopFade(a, fade) {
        const n = a.length,
          o = new Float32Array(n - fade);
        for (let i = 0; i < n - fade; i++) o[i] = a[i];
        for (let i = 0; i < fade; i++) {
          const u = i / fade;
          o[i] = o[i] * Math.sqrt(u) + a[n - fade + i] * Math.sqrt(1 - u);
        }
        return o;
      }
      const tick = () => new Promise(r => window.setTimeout(r, 0));
      function periodic(ctx, amps) {
        const re = new Float32Array(amps.length + 1),
          im = new Float32Array(amps.length + 1);
        amps.forEach((a, i) => im[i + 1] = a);
        return ctx.createPeriodicWave(re, im);
      }
      function bub(ctx, dest, t, f, amp, dec, up) {
        const o = ctx.createOscillator(),
          g = ctx.createGain();
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(f * up, t + dec * 2.2);
        g.gain.setValueAtTime(.0001, t);
        g.gain.linearRampToValueAtTime(amp, t + .009);
        g.gain.setTargetAtTime(.0001, t + .005, dec);
        o.connect(g);
        g.connect(dest);
        o.start(t);
        o.stop(t + dec * 7 + .02);
        return o;
      }
      async function renderBank(sr, report) {
        const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext,
          bank = {};
        await tick();
        report("s92");
        const wt = async () => loopFade(normalize(await specSynth(sr, 13, W((f, k, hz) => hz < 30 || hz > 1400 ? 0 : Math.pow(110 / (hz + 40), 1.25) * (1 + .35 * Math.sin(f * .03 + hz * .011)), {}))), sr);
        bank.water = toBuf(sr, await wt(), await wt());
        await tick();
        const cu = async () => loopFade(normalize(await specSynth(sr, 13, W((f, k, hz) => hz < 80 || hz > 2600 ? 0 : Math.pow(320 / (hz + 120), 1) * (1 + .4 * Math.sin(f * .021 + hz * .004)), {}))), sr);
        bank.current = toBuf(sr, await cu(), await cu());
        report("s55");
        return bank;
      }
      function masterBus(ctx, input, output) {
        const mk = (type, f, q) => {
          const b = ctx.createBiquadFilter();
          b.type = type;
          b.frequency.value = f;
          if (q != null) b.Q.value = q;
          return b;
        };
        const hp = mk('highpass', 30, .7);
        input.connect(hp);
        const X = 2600,
          lo1 = mk('lowpass', X, .7071),
          lo2 = mk('lowpass', X, .7071),
          hi1 = mk('highpass', X, .7071),
          hi2 = mk('highpass', X, .7071);
        const harsh = ctx.createDynamicsCompressor(),
          trim = ctx.createGain(),
          sum = ctx.createGain();
        harsh.knee.value = 8;
        harsh.attack.value = .001;
        harsh.release.value = .07;
        hp.connect(lo1);
        lo1.connect(lo2);
        lo2.connect(sum);
        hp.connect(hi1);
        hi1.connect(hi2);
        hi2.connect(harsh);
        harsh.connect(trim);
        trim.connect(sum);
        const b1 = mk('peaking', 3300, 1),
          b2 = mk('peaking', 5600, 1.2),
          sh = mk('highshelf', 9000);
        sum.connect(b1);
        b1.connect(b2);
        b2.connect(sh);
        const lim = ctx.createDynamicsCompressor();
        lim.threshold.value = -8;
        lim.knee.value = 2;
        lim.ratio.value = 20;
        lim.attack.value = .001;
        lim.release.value = .12;
        sh.connect(lim);
        const clip = ctx.createWaveShaper(),
          c = new Float32Array(2049);
        for (let i = 0; i < 2049; i++) {
          const x = i / 1024 - 1,
            a = Math.abs(x),
            o = a < .7 ? a : .7 + .276 * Math.tanh((a - .7) / .276);
          c[i] = Math.sign(x) * o;
        }
        clip.curve = c;
        clip.oversample = '2x';
        lim.connect(clip);
        clip.connect(output);
        function apply() {
          const on = P.bus ? 1 : 0,
            s = P.soft * on,
            thr = -22 - 16 * s,
            ratio = on ? 1 + 5 * s : 1,
            mu = -(thr - thr / ratio) * .6;
          harsh.threshold.value = thr;
          harsh.ratio.value = ratio;
          trim.gain.value = Math.pow(10, -mu / 20);
          b1.gain.value = -5 * s;
          b2.gain.value = -4 * s;
          sh.gain.value = -4 * s;
        }
        apply();
        return {
          apply
        };
      }
      function engine(ctx, output, bankIn, onChain, onArc) {
        let bank = bankIn;
        const master = ctx.createGain();
        master.gain.value = .778;
        const bus = masterBus(ctx, master, output);
        const hall = ctx.createGain(),
          hN = ctx.createConvolver(),
          hT = ctx.createConvolver();
        hN.buffer = makeIR(ctx, 4.6, .4, .03);
        hT.buffer = makeTunedIR(ctx, 4.6);
        const nG = ctx.createGain(),
          tG = ctx.createGain();
        hall.connect(nG);
        hall.connect(tG);
        nG.connect(hN);
        tG.connect(hT);
        const wet = ctx.createGain();
        wet.gain.value = .9;
        const revG = ctx.createGain();
        P.revG = revG;
        hN.connect(revG);
        hT.connect(revG);
        revG.connect(wet);
        const spl = ctx.createChannelSplitter(2),
          mrg = ctx.createChannelMerger(2),
          twL = ctx.createGain(),
          twR = ctx.createGain(),
          lL = ctx.createOscillator(),
          lR = ctx.createOscillator(),
          dL = ctx.createGain(),
          dR = ctx.createGain();
        lL.frequency.value = 4.3;
        lR.frequency.value = 6.1;
        lL.connect(dL);
        lR.connect(dR);
        dL.connect(twL.gain);
        dR.connect(twR.gain);
        lL.start();
        lR.start();
        wet.connect(spl);
        spl.connect(twL, 0);
        spl.connect(twR, 1);
        twL.connect(mrg, 0, 0);
        twR.connect(mrg, 0, 1);
        const LP2 = q => {
          const a = ctx.createBiquadFilter(),
            b = ctx.createBiquadFilter();
          [a, b].forEach(f => {
            f.type = 'lowpass';
            f.frequency.value = 400;
            f.Q.value = q;
          });
          a.connect(b);
          return {
            in: a,
            out: b,
            set: (v, t, c) => {
              a.frequency.setTargetAtTime(v, t, c);
              b.frequency.setTargetAtTime(v, t, c);
            }
          };
        };
        const deep = LP2(.5),
          bubL = LP2(.5);
        const swayIn = ctx.createGain(),
          sway = ctx.createDelay(.05),
          swayOut = ctx.createGain(),
          sLfo = ctx.createOscillator(),
          sD = ctx.createGain();
        sway.delayTime.value = .012;
        sLfo.frequency.value = .31;
        sD.gain.value = 0;
        sLfo.connect(sD);
        sD.connect(sway.delayTime);
        sLfo.start();
        deep.out.connect(swayIn);
        bubL.out.connect(swayIn);
        mrg.connect(deep.in);
        swayIn.connect(sway);
        sway.connect(swayOut);
        const air = LP2(.6);
        swayOut.connect(air.in);
        air.out.connect(master);
        const lowBus = ctx.createGain(),
          pump = ctx.createGain(),
          lowTrim = ctx.createGain();
        lowTrim.gain.value = .7;
        lowBus.connect(pump);
        pump.connect(lowTrim);
        lowTrim.connect(deep.in);
        const lowSend = ctx.createGain();
        lowSend.gain.value = .15;
        pump.connect(lowSend);
        lowSend.connect(hall);
        const texBus = ctx.createGain();
        texBus.connect(bubL.in);
        const bright = ctx.createGain();
        bright.connect(air.in);
        const chainC = ctx.createDynamicsCompressor(),
          chainT = ctx.createGain();
        chainC.threshold.value = -26;
        chainC.knee.value = 6;
        chainC.ratio.value = 8;
        chainC.attack.value = .003;
        chainC.release.value = .15;
        chainT.gain.value = Math.pow(10, -(-(-26 + 26 / 8) * .6) / 20) * 1.4;
        chainC.connect(chainT);
        chainT.connect(texBus);
        const chS = ctx.createGain();
        chS.gain.value = .6;
        chainT.connect(chS);
        chS.connect(hall);
        const lay = {};
        const layerGain = (id, dest) => {
          const g = ctx.createGain();
          g.gain.value = 0;
          g.connect(dest);
          lay[id] = g;
          return g;
        };
        const pwWarm = periodic(ctx, [1, .45, .22, .12, .06, .04]);
        const useWave = () => {};
        let wSrc = null,
          cSrc = null;
        const pn = dest => {
          if (!ctx.createStereoPanner) return {
            node: dest,
            p: null
          };
          const n = ctx.createStereoPanner();
          n.connect(dest);
          return {
            node: n,
            p: n.pan
          };
        };
        const pTh = pn(lowBus),
          pWa = pn(deep.in),
          pCu = pn(deep.in);
        const thunderOut = layerGain('thunder', pTh.node),
          thLp = ctx.createBiquadFilter();
        thLp.type = 'lowpass';
        thLp.frequency.value = 130;
        thLp.Q.value = .5;
        thLp.connect(thunderOut);
        let thSrc = null;
        const waterOut = layerGain('water', pWa.node),
          currentOut = layerGain('current', pCu.node),
          curLp = ctx.createBiquadFilter();
        curLp.type = 'bandpass';
        curLp.frequency.value = 280;
        curLp.Q.value = .8;
        curLp.connect(currentOut);
        const startBeds = () => {
          if (wSrc || !bank) return;
          wSrc = ctx.createBufferSource();
          wSrc.buffer = bank.water;
          wSrc.loop = true;
          wSrc.connect(waterOut);
          wSrc.start();
          cSrc = ctx.createBufferSource();
          cSrc.buffer = bank.current;
          cSrc.loop = true;
          cSrc.connect(curLp);
          cSrc.start();
          thSrc = ctx.createBufferSource();
          thSrc.buffer = bank.water;
          thSrc.loop = true;
          thSrc.playbackRate.value = .6;
          thSrc.connect(thLp);
          thSrc.start();
        };
        const st = {};
        function reset(t) {
          Object.assign(st, {
            t0: t,
            nextCtl: t,
            nextEnv: t + .1,
            arcFrom: .7,
            arcTo: .95,
            arcT0: t,
            arcT1: t + rnd(30, 50),
            dive: .2,
            next: {},
            nextEv: t + 2.5,
            count: 0,
            flip: 1,
            open: 0,
            nextBreach: t + rnd(45, 80),
            breachEnd: 0
          });
          E.forEach(e => {
            if (e[4] === 'event') st.next[e[0]] = t + rnd(e[5] * .4, e[5] * 1.1) + 1.5;
          });
        }
        function arc(t) {
          if (!P.on.arc) return .7;
          while (t > st.arcT1) {
            const up = st.arcTo < .6;
            st.arcFrom = st.arcTo;
            st.arcTo = up ? rnd(.75, 1) : rnd(.25, .5);
            st.arcT0 = st.arcT1;
            st.arcT1 = st.arcT0 + rnd(28, 60);
          }
          const u = Math.max(0, Math.min(1, (t - st.arcT0) / (st.arcT1 - st.arcT0)));
          return st.arcFrom + (st.arcTo - st.arcFrom) * (.5 - .5 * Math.cos(Math.PI * u));
        }
        const panNext = () => {
          if (Math.random() < .7) st.flip = -st.flip;
          return st.flip * rnd(.2, .85);
        };
        const curve = (g, t, rise, hold, fall, peak) => {
          const len = rise + hold + fall,
            c = new Float32Array(96);
          for (let i = 0; i < 96; i++) {
            const x = i / 95 * len,
              v = x < rise ? x / rise : x < rise + hold ? 1 : 1 - (x - rise - hold) / fall;
            c[i] = peak * Math.pow(.5 - .5 * Math.cos(Math.PI * Math.max(0, v)), 1.2);
          }
          g.gain.setValueCurveAtTime(c, t, len);
          return len;
        };
        const pan = (src, p, dests) => {
          let out = src;
          if (ctx.createStereoPanner) {
            const n = ctx.createStereoPanner();
            n.pan.value = p;
            if (P.on.wander && st.t != null) {
              n.pan.setValueAtTime(p, st.t);
              const fast = Math.random() < .35;
              n.pan.linearRampToValueAtTime(fast ? -p * rnd(.5, 1) : Math.max(-1, Math.min(1, p * rnd(-.6, .6))), st.t + (fast ? rnd(.15, .9) : rnd(3, 7)));
            }
            src.connect(n);
            out = n;
          }
          dests.forEach(([d, g]) => {
            const a = ctx.createGain();
            a.gain.value = g;
            out.connect(a);
            a.connect(d);
          });
        };
        function play(t, buf, rate, off, dur, amp, p, dests, fi, fo) {
          const s = ctx.createBufferSource(),
            g = ctx.createGain();
          s.buffer = buf;
          s.playbackRate.value = rate;
          if (fi || fo) {
            g.gain.setValueAtTime(fi ? .0001 : amp, t);
            if (fi) g.gain.linearRampToValueAtTime(amp, t + fi);
            g.gain.setValueAtTime(amp, t + Math.max(fi || 0, dur - (fo || 0)));
            if (fo) g.gain.linearRampToValueAtTime(.0001, t + dur);
          } else g.gain.value = amp;
          s.connect(g);
          pan(g, p, dests);
          s.start(t, off);
          s.stop(t + dur + .02);
          return s;
        }
        const L = () => P.low / .6,
          T = () => P.tex / .6,
          lvlB = id => E.find(e => e[0] === id)[3];
        const lvl = id => {
          const e = E.find(x => x[0] === id);
          return lvlB(id) * (e && (e[4] === 'layer' || e[4] === 'epic') ? MIXK.rice : MIXK.dish);
        };
        const duck = (t, d) => {
          if (P.on.pump) {
            pump.gain.setTargetAtTime(d, t, .02);
            pump.gain.setTargetAtTime(1, t + .1, .5);
          }
        };
        const bodyHit = (t, a) => {
          if (!P.on.link) return;
          const o = ctx.createOscillator(),
            g = ctx.createGain();
          if (P.on.fourier) o.setPeriodicWave(pwWarm);
          o.frequency.value = D2 * pick([1, 1, 1.5, 2]);
          g.gain.setValueAtTime(.0001, t);
          g.gain.linearRampToValueAtTime(a * L(), t + .14);
          g.gain.setTargetAtTime(.0001, t + .18, .5);
          o.connect(g);
          g.connect(lowBus);
          o.start(t);
          o.stop(t + 2.6);
        };
        const MODS = {
          "s56": (t, d) => {
            const f = ctx.createBiquadFilter();
            f.type = 'lowpass';
            f.Q.value = rnd(2, 7);
            f.frequency.setValueAtTime(rnd(90, 500), t);
            f.frequency.exponentialRampToValueAtTime(rnd(700, 2400), t + d * .5);
            f.frequency.exponentialRampToValueAtTime(rnd(90, 400), t + d);
            return [f, f];
          },
          "s57": (t, d) => {
            const f = ctx.createBiquadFilter();
            f.type = 'bandpass';
            f.Q.value = rnd(3, 10);
            f.frequency.setValueAtTime(D2 * pick([3, 4, 6, 8]), t);
            f.frequency.exponentialRampToValueAtTime(D2 * pick([12, 16, 19, 24]), t + d);
            return [f, f];
          },
          "s58": () => {
            const a = ctx.createGain(),
              s = ctx.createWaveShaper(),
              b = ctx.createGain(),
              c = new Float32Array(512);
            for (let i = 0; i < 512; i++) {
              const v = i / 255.5 - 1;
              c[i] = Math.tanh(2.6 * v);
            }
            s.curve = c;
            a.gain.value = rnd(2, 5);
            b.gain.value = .5;
            a.connect(s);
            s.connect(b);
            return [a, b];
          },
          "s26": (t, d) => {
            const g = ctx.createGain(),
              o = ctx.createOscillator();
            g.gain.value = 0;
            o.frequency.value = D2 * pick([2, 3, 4, 6, 8]);
            o.connect(g.gain);
            o.start(t);
            o.stop(t + d + 1);
            return [g, g];
          },
          "s59": (t, d) => {
            const g = ctx.createGain(),
              o = ctx.createOscillator(),
              a = ctx.createGain();
            g.gain.value = .6;
            a.gain.value = .5;
            o.frequency.setValueAtTime(rnd(1.5, 5), t);
            o.frequency.linearRampToValueAtTime(rnd(5, 16), t + d);
            o.connect(a);
            a.connect(g.gain);
            o.start(t);
            o.stop(t + d + 1);
            return [g, g];
          },
          "s60": (t, d) => {
            const i = ctx.createGain(),
              x = ctx.createDelay(1),
              fb = ctx.createGain(),
              lp = ctx.createBiquadFilter(),
              o = ctx.createGain();
            x.delayTime.value = pick([.14, .21, .31, .42]);
            fb.gain.setValueAtTime(rnd(.35, .6), t);
            fb.gain.setValueAtTime(0, t + .75);
            lp.type = 'lowpass';
            lp.frequency.value = 1600;
            i.connect(o);
            {
              const sd = ctx.createGain();
              sd.gain.setValueAtTime(1, t);
              sd.gain.setValueAtTime(0, t + .75);
              i.connect(sd);
              sd.connect(x);
            }
            x.connect(lp);
            lp.connect(fb);
            fb.connect(x);
            lp.connect(o);
            return [i, o];
          },
          "s61": (t, d) => {
            const g = ctx.createGain();
            g.gain.setValueAtTime(1, t);
            let x = t;
            while (x < t + d) {
              x += rnd(.08, .32);
              g.gain.setTargetAtTime(Math.random() < .45 ? .04 : 1, x, .006);
            }
            return [g, g];
          },
          "s62": (t, d) => {
            if (!ctx.createStereoPanner) {
              const g = ctx.createGain();
              return [g, g];
            }
            const p = ctx.createStereoPanner(),
              s = Math.random() < .5 ? 1 : -1;
            p.pan.setValueAtTime(-s * .8, t);
            p.pan.linearRampToValueAtTime(s * .8, t + d);
            return [p, p];
          }
        };
        const B = [3, 4, 5, 6, 8, 9, 10, 12, 15, 16];
        const bubLvl = t => {
          const u = Math.max(0, Math.min(1, (t - st.t0 - 40) / 50));
          return Math.pow(10, -4.5 * (.5 - .5 * Math.cos(Math.PI * u)) / 20);
        };
        const DO = {
          fizz(t) {
            const d = rnd(1.2, 3.2),
              n = d * rnd(16, 30) | 0,
              p = panNext();
            const out = ctx.createGain();
            curve(out, t, d * .3, d * .2, d * .5, 1);
            pan(out, p, [[texBus, 1.1], [hall, .2]]);
            for (let i = 0; i < n; i++) bub(ctx, out, t + rnd(0, d), D2 * pick([12, 15, 16, 18, 20, 24]), .03 * bubLvl(t) * lvl('fizz') * T(), rnd(.008, .022), rnd(1.1, 1.3));
            return d;
          },
          glint(t) {
            const k = pick([12, 15, 16, 18, 20, 24]),
              f = D2 * k,
              o = ctx.createOscillator(),
              m = ctx.createOscillator(),
              mg = ctx.createGain(),
              g = ctx.createGain(),
              a = .05 * lvl('glint') * T();
            o.frequency.value = f;
            m.frequency.value = f * 3;
            mg.gain.setValueAtTime(f * .6, t);
            mg.gain.setTargetAtTime(0, t, .015);
            m.connect(mg);
            mg.connect(o.frequency);
            g.gain.setValueAtTime(.00001, t);
            g.gain.exponentialRampToValueAtTime(a, t + .003);
            g.gain.setTargetAtTime(.00001, t + .004, rnd(.2, .6));
            o.connect(g);
            pan(g, panNext(), [[bright, .4], [hall, .8]]);
            o.start(t);
            m.start(t);
            o.stop(t + 3);
            m.stop(t + 3);
            return 0;
          },
          sonar(t) {
            const g = ctx.createGain(),
              o = ctx.createOscillator(),
              f = D2 * 16;
            o.frequency.value = f;
            g.gain.setValueAtTime(.00001, t);
            g.gain.exponentialRampToValueAtTime(.11 * lvl('sonar') * T(), t + .005);
            g.gain.setTargetAtTime(.00001, t + .006, .11);
            o.connect(g);
            const x = ctx.createDelay(1.5),
              fb = ctx.createGain(),
              lp = ctx.createBiquadFilter();
            x.delayTime.value = rnd(.34, .5);
            fb.gain.setValueAtTime(.46, t);
            fb.gain.setValueAtTime(0, t + .7);
            lp.type = 'lowpass';
            lp.frequency.value = 1500;
            g.connect(x);
            x.connect(lp);
            lp.connect(fb);
            fb.connect(x);
            const p = panNext();
            pan(g, p, [[bright, .55], [hall, .7]]);
            pan(lp, -p * .7, [[bright, .3], [hall, .9]]);
            o.start(t);
            o.stop(t + 1.2);
            return 3;
          }
        };
        const NEED = {};
        function ctl(t) {
          const A = arc(t);
          if (onArc) onArc(t, A);
          const on = id => enabled(id) ? 1 : 0;
          const dp = Math.max(0, Math.min(1, P.depth * .6 + A * .4)),
            base = 1500 * Math.pow(150 / 1500, dp);
          let cut = base;
          if (P.on.breach && t > st.nextBreach) {
            st.breachEnd = t + rnd(4, 7);
            st.nextBreach = st.breachEnd + rnd(50, 90);
          }
          if (t < st.breachEnd) {
            cut = Math.max(cut, 1100);
          }
          const airT = 300 * Math.pow(10, P.air);
          const dv = Math.min(1, (t - st.t0) / st.dive),
            airNow = dv < 1 ? 9000 * Math.pow(airT / 9000, .5 - .5 * Math.cos(Math.PI * dv)) : t < st.breachEnd ? Math.max(1500, airT) : airT;
          air.set(airNow, t, dv < 1 ? .08 : t < st.breachEnd ? .8 : .15);
          deep.set(cut * (1 + .1 * Math.sin((t - st.t0) * .37)), t, t < st.breachEnd ? .8 : 1.2);
          bubL.set(Math.min(1800, cut * 1.8), t, t < st.breachEnd ? .8 : 1.2);
          lay.water.gain.setTargetAtTime(on('water') * lvl('water') * .16 * (.7 + .3 * Math.sin((t - st.t0) * .11)) * T(), t, .5);
          const fin = Math.pow(Math.min(1, (t - st.t0) / 14), 1.6);
          const sl = (p, a, b, d) => {
            if (p && P.on.wander) p.setTargetAtTime(d * Math.sin((t - st.t0) * a + b), t, .5);else if (p) p.setTargetAtTime(0, t, .5);
          };
          sl(pTh.p, .06, 0, .35);
          sl(pWa.p, .09, 2, .6);
          sl(pCu.p, .13, 4, .75);
          const breathe = (a, b) => 1 + .14 * Math.sin((t - st.t0) * a) + .08 * Math.sin((t - st.t0) * b);
          lay.current.gain.setTargetAtTime(on('current') * lvl('current') * .12 * fin * breathe(.13, .37) * L(), t, .6);
          lay.thunder.gain.setTargetAtTime(on('thunder') * lvl('thunder') * .15 * fin * breathe(.09, .29) * L(), t, .6);
          curLp.frequency.setTargetAtTime(240 + 60 * Math.sin((t - st.t0) * .09), t, .5);
          sD.gain.setTargetAtTime(P.on.sway ? .0032 : 0, t, .3);
          nG.gain.setTargetAtTime(P.on.tunedV ? 0 : 1, t, .1);
          tG.gain.setTargetAtTime(P.on.tunedV ? .3 : 0, t, .1);
          const tw = P.on.twink ? .14 : 0;
          dL.gain.setTargetAtTime(tw, t, .3);
          dR.gain.setTargetAtTime(tw, t, .3);
          if (!P.on.pump) pump.gain.setTargetAtTime(1, t, .1);
        }
        function advance(until) {
          while (st.nextCtl < until) {
            ctl(st.nextCtl);
            st.nextCtl += .25;
          }
          if (bank) startBeds();
          const W = {
            fizz: 1.4,
            glint: 1.4,
            sonar: .4
          };
          while (st.nextEv < until) {
            const t = st.nextEv,
              pool = E.filter(e => e[4] === 'event' && t >= st.t0 + 8 && enabled(e[0]) && (bank || !NEED[e[0]]));
            st.t = t;
            if (pool.length) {
              let sum = pool.reduce((a, e) => a + (W[e[0]] || 1), 0),
                r = Math.random() * sum,
                c = pool[0];
              for (const e of pool) {
                r -= W[e[0]] || 1;
                if (r <= 0) {
                  c = e;
                  break;
                }
              }
              DO[c[0]](t);
              st.count = (st.count || 0) + 1;
            }
            st.nextEv = t + rnd(3, 6) / Math.max(.2, P.dens / .5);
          }
        }
        function one(id, t) {
          st.t = t;
          if (DO[id] && (bank || !NEED[id])) DO[id](t);
          if (id === 'fourier') useWave(P.on.fourier);
        }
        return {
          master,
          bus,
          advance,
          reset,
          one,
          arc,
          setBank: b => {
            bank = b;
          },
          useWave
        };
      }
      return {
        E,
        P,
        engine,
        renderBank,
        masterBus,
        specSynth,
        normalize,
        makeIR0,
        makeTunedIR0,
        irs: [["n", 4.6, 0.4, 0.03], ["t", 4.6]]
      };
    },
    E: () => {
      const BSF = 'E';
      const D2 = 73.416,
        D1 = D2 / 2;
      const H2 = Math.pow(10, -2 / 20);
      const E = [['foam', "s109", 'gLow', 0.335 * H2, 'wave'], ['wind', "s110", 'gLow', 1, 'wave'], ['foamRv', "s111", 'gLow', 1, 'dyn'], ['shore', "s112", 'gLow', 1.4, 'layer'], ['thunder', "s113", 'gLow', .4, 'event'], ['gull', "s114", 'gTex', 1 * H2, 'event'], ['bird', "s115", 'gTex', 1 * H2, 'event'], ['memory', "s116", 'gTex', .5, 'event'], ['glint', "s117", 'gTex', 1 * H2, 'event']];
      const P = {
        low: .6,
        tex: .6,
        dens: .5,
        soft: .6,
        bus: 1,
        on: Object.fromEntries(E.map(e => [e[0], 1])),
        solo: null
      };
      const rnd = (a, b) => a + Math.random() * (b - a),
        pick = a => a[Math.floor(Math.random() * a.length)];
      const enabled = id => P.on && P.on[id] && (!P.solo || P.solo === id || (E.find(e => e[0] === id) || [])[4] === 'dyn');
      function makeIR(ctx, sec, bright, pre) {
        const K = BSF + 'n' + sec + '|' + bright + '|' + pre;
        if (IRC[K]) return IRC[K];
        const R = makeIR0(ctx, sec, bright, pre);
        IRC[K] = R;
        return R;
      }
      function makeIR0(ctx, sec, bright, pre) {
        const sr = ctx.sampleRate,
          len = sr * sec | 0,
          b = ctx.createBuffer(2, len, sr),
          preN = sr * pre | 0;
        for (let ch = 0; ch < 2; ch++) {
          const d = b.getChannelData(ch);
          let y = 0;
          for (let i = preN; i < len; i++) {
            const u = (i - preN) / (len - preN),
              a = bright * (1 - u * .8) + .04;
            y += a * (Math.random() * 2 - 1 - y);
            d[i] = y * Math.pow(1 - u, 1.6) * Math.exp(-4.2 * u);
          }
        }
        return b;
      }
      function makeTunedIR(ctx, sec) {
        const K = BSF + 't' + sec;
        if (IRC[K]) return IRC[K];
        const R = makeTunedIR0(ctx, sec);
        IRC[K] = R;
        return R;
      }
      function makeTunedIR0(ctx, sec) {
        const sr = ctx.sampleRate,
          len = sr * sec | 0,
          b = ctx.createBuffer(2, len, sr),
          base = makeIR(ctx, sec, .4, .03),
          PART = [2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 20, 24, 30, 32];
        for (let ch = 0; ch < 2; ch++) {
          const d = b.getChannelData(ch),
            n = base.getChannelData(ch);
          for (let i = 0; i < len; i++) d[i] = n[i] * .3;
          PART.forEach(k => {
            const w = 2 * Math.PI * D2 * k / sr,
              ph = Math.random() * 6.28,
              tau = rnd(.8, 1.6),
              pre = sr * .03 | 0;
            let c1 = Math.sin(ph),
              c2 = Math.sin(ph - w),
              e = .05;
            const co = 2 * Math.cos(w),
              dc = Math.exp(-1 / (tau * sr));
            for (let i = pre; i < len; i++) {
              const v = co * c1 - c2;
              c2 = c1;
              c1 = v;
              e *= dc;
              d[i] += v * e;
            }
          });
        }
        return b;
      }
      function fft(re, im, inv) {
        const n = re.length;
        for (let i = 1, j = 0; i < n; i++) {
          let b = n >> 1;
          for (; j & b; b >>= 1) j ^= b;
          j ^= b;
          if (i < j) {
            [re[i], re[j]] = [re[j], re[i]];
            [im[i], im[j]] = [im[j], im[i]];
          }
        }
        for (let l = 2; l <= n; l <<= 1) {
          const a = (inv ? 2 : -2) * Math.PI / l,
            wr = Math.cos(a),
            wi = Math.sin(a);
          for (let i = 0; i < n; i += l) {
            let cr = 1,
              ci = 0;
            for (let j = 0; j < l / 2; j++) {
              const u = i + j,
                v = u + l / 2,
                tr = re[v] * cr - im[v] * ci,
                ti = re[v] * ci + im[v] * cr;
              re[v] = re[u] - tr;
              im[v] = im[u] - ti;
              re[u] += tr;
              im[u] += ti;
              const t = cr * wr - ci * wi;
              ci = cr * wi + ci * wr;
              cr = t;
            }
          }
        }
        if (inv) for (let i = 0; i < n; i++) {
          re[i] /= n;
          im[i] /= n;
        }
      }
      const N = 4096,
        HOP = 1024,
        HANN = (() => {
          const w = new Float32Array(N);
          for (let i = 0; i < N; i++) w[i] = .5 - .5 * Math.cos(2 * Math.PI * i / N);
          return w;
        })();
      async function specSynth(sr, sec, magAt) {
        const W0 = await fftW(sr, sec, magAt);
        if (W0) return W0;
        const len = sr * sec | 0,
          out = new Float32Array(len + N),
          frames = len / HOP | 0,
          re = new Float64Array(N),
          im = new Float64Array(N);
        let last = window.performance.now();
        for (let f = 0; f < frames; f++) {
          if (window.performance.now() - last > 5) {
            await new Promise(r => window.setTimeout(r, 0));
            last = window.performance.now();
          }
          re.fill(0);
          im.fill(0);
          for (let k = 1; k < N / 2; k++) {
            const m = magAt(f, k, k * sr / N, frames);
            if (m <= 0) continue;
            const ph = Math.random() * 6.283;
            re[k] = m * Math.cos(ph);
            im[k] = m * Math.sin(ph);
            re[N - k] = re[k];
            im[N - k] = -im[k];
          }
          fft(re, im, true);
          const o = f * HOP;
          for (let i = 0; i < N; i++) out[o + i] += re[i] * HANN[i];
        }
        return out.subarray(0, len);
      }
      function normalize(a, peak = .9) {
        let p = 0;
        for (let i = 0; i < a.length; i++) p = Math.max(p, Math.abs(a[i]));
        const g = p ? peak / p : 1;
        for (let i = 0; i < a.length; i++) a[i] *= g;
        return a;
      }
      function toBuf(sr, a, b) {
        const buf = new AudioBuffer({
          numberOfChannels: 2,
          length: a.length,
          sampleRate: sr
        });
        buf.copyToChannel(Float32Array.from(a), 0);
        buf.copyToChannel(Float32Array.from(b || a), 1);
        return buf;
      }
      function loopFade(a, fade) {
        const n = a.length,
          o = new Float32Array(n - fade);
        for (let i = 0; i < n - fade; i++) o[i] = a[i];
        for (let i = 0; i < fade; i++) {
          const u = i / fade;
          o[i] = o[i] * Math.sqrt(u) + a[n - fade + i] * Math.sqrt(1 - u);
        }
        return o;
      }
      const tick = () => new Promise(r => window.setTimeout(r, 0));
      function periodic(ctx, amps) {
        const re = new Float32Array(amps.length + 1),
          im = new Float32Array(amps.length + 1);
        amps.forEach((a, i) => im[i + 1] = a);
        return ctx.createPeriodicWave(re, im);
      }
      async function renderBank(sr, report) {
        const bank = {},
          pairS = async (sec, fn, loop) => {
            const a = normalize(await specSynth(sr, sec, fn)),
              b = normalize(await specSynth(sr, sec, fn));
            await tick();
            return loop ? toBuf(sr, loopFade(a, sr), loopFade(b, sr)) : toBuf(sr, a, b);
          };
        const surfMag = (f, k, hz) => hz < 55 || hz > 9500 ? 0 : Math.pow(520 / (hz + 300), .85) * (1 + .3 * Math.sin(f * .04 + hz * .006));
        bank.surf = await pairS(14, surfMag, true);
        report("s92");
        bank.wind = await pairS(13, W((f, k, hz) => hz < 90 || hz > 950 ? 0 : Math.pow(260 / (hz + 160), 1.2) * (1 + .3 * Math.sin(f * .021 + hz * .011) + .2 * Math.sin(f * .009 - hz * .004)), {}), true);
        bank.low = await pairS(13, W((f, k, hz) => hz < 25 || hz > 320 ? 0 : Math.pow(55 / (hz + 22), 1.35), {}), true);
        report("s94");
        report("s55");
        return bank;
      }
      function masterBus(ctx, input, output) {
        const mk = (type, f, q) => {
          const b = ctx.createBiquadFilter();
          b.type = type;
          b.frequency.value = f;
          if (q != null) b.Q.value = q;
          return b;
        };
        const hp = mk('highpass', 30, .7);
        input.connect(hp);
        const X = 2600,
          lo1 = mk('lowpass', X, .7071),
          lo2 = mk('lowpass', X, .7071),
          hi1 = mk('highpass', X, .7071),
          hi2 = mk('highpass', X, .7071);
        const harsh = ctx.createDynamicsCompressor(),
          trim = ctx.createGain(),
          sum = ctx.createGain();
        harsh.knee.value = 8;
        harsh.attack.value = .001;
        harsh.release.value = .07;
        hp.connect(lo1);
        lo1.connect(lo2);
        lo2.connect(sum);
        hp.connect(hi1);
        hi1.connect(hi2);
        hi2.connect(harsh);
        harsh.connect(trim);
        trim.connect(sum);
        const b1 = mk('peaking', 3300, 1),
          b2 = mk('peaking', 5600, 1.2),
          sh = mk('highshelf', 9000);
        sum.connect(b1);
        b1.connect(b2);
        b2.connect(sh);
        const lim = ctx.createDynamicsCompressor();
        lim.threshold.value = -8;
        lim.knee.value = 2;
        lim.ratio.value = 20;
        lim.attack.value = .001;
        lim.release.value = .12;
        sh.connect(lim);
        const clip = ctx.createWaveShaper(),
          c = new Float32Array(2049);
        for (let i = 0; i < 2049; i++) {
          const x = i / 1024 - 1,
            a = Math.abs(x),
            o = a < .7 ? a : .7 + .276 * Math.tanh((a - .7) / .276);
          c[i] = Math.sign(x) * o;
        }
        clip.curve = c;
        clip.oversample = '2x';
        lim.connect(clip);
        clip.connect(output);
        function apply() {
          const on = P.bus ? 1 : 0,
            s = P.soft * on,
            thr = -22 - 16 * s,
            ratio = on ? 1 + 5 * s : 1,
            mu = -(thr - thr / ratio) * .6;
          harsh.threshold.value = thr;
          harsh.ratio.value = ratio;
          trim.gain.value = Math.pow(10, -mu / 20);
          b1.gain.value = -5 * s;
          b2.gain.value = -4 * s;
          sh.gain.value = -4 * s;
        }
        apply();
        return {
          apply
        };
      }
      function engine(ctx, output, bankIn, onChain, onArc) {
        let bank = bankIn;
        const master = ctx.createGain();
        master.gain.value = .628;
        const bus = masterBus(ctx, master, output);
        const scene = ctx.createGain();
        scene.gain.value = 0;
        scene.connect(master);
        const hall = ctx.createGain(),
          hN = ctx.createConvolver(),
          hT = ctx.createConvolver();
        hN.buffer = makeIR(ctx, 3.6, .5, .025);
        hT.buffer = makeTunedIR(ctx, 3.6);
        const nG = ctx.createGain(),
          tG = ctx.createGain();
        hall.connect(nG);
        hall.connect(tG);
        nG.connect(hN);
        tG.connect(hT);
        const wet = ctx.createGain();
        wet.gain.value = .8;
        const revG = ctx.createGain();
        P.revG = revG;
        hN.connect(revG);
        hT.connect(revG);
        revG.connect(wet);
        const spl = ctx.createChannelSplitter(2),
          mrg = ctx.createChannelMerger(2),
          twL = ctx.createGain(),
          twR = ctx.createGain(),
          lL = ctx.createOscillator(),
          lR = ctx.createOscillator(),
          dL = ctx.createGain(),
          dR = ctx.createGain();
        lL.frequency.value = 3.7;
        lR.frequency.value = 5.3;
        lL.connect(dL);
        lR.connect(dR);
        dL.connect(twL.gain);
        dR.connect(twR.gain);
        lL.start();
        lR.start();
        wet.connect(spl);
        spl.connect(twL, 0);
        spl.connect(twR, 1);
        twL.connect(mrg, 0, 0);
        twR.connect(mrg, 0, 1);
        mrg.connect(scene);
        const warmIn = ctx.createGain(),
          warmS = ctx.createWaveShaper(),
          warmSh = ctx.createBiquadFilter(),
          warmDry = ctx.createGain(),
          warmWet = ctx.createGain();
        {
          const c = new Float32Array(1024);
          for (let i = 0; i < 1024; i++) {
            const v = i / 511.5 - 1;
            c[i] = Math.tanh(1.6 * v) / Math.tanh(1.6);
          }
          warmS.curve = c;
          warmS.oversample = '2x';
        }
        warmSh.type = 'highshelf';
        warmSh.frequency.value = 3200;
        warmSh.gain.value = 0;
        warmIn.connect(warmDry);
        warmIn.connect(warmS);
        warmS.connect(warmWet);
        warmDry.connect(warmSh);
        warmWet.connect(warmSh);
        warmSh.connect(scene);
        const coast = ctx.createGain();
        coast.connect(warmIn);
        const fRv = ctx.createConvolver(),
          fIn = ctx.createGain(),
          fWet = ctx.createGain();
        fRv.buffer = makeIR(ctx, 2.2, .55, .02);
        fIn.connect(fRv);
        fRv.connect(fWet);
        fWet.connect(warmIn);
        fWet.gain.value = 1;
        const cS = ctx.createGain();
        cS.gain.value = .12;
        coast.connect(cS);
        cS.connect(hall);
        const texBus = ctx.createGain();
        texBus.connect(warmIn);
        const wowC = ctx.createConstantSource();
        wowC.offset.value = 0;
        wowC.start();
        const chainC = ctx.createDynamicsCompressor(),
          chainT = ctx.createGain();
        chainC.threshold.value = -26;
        chainC.knee.value = 6;
        chainC.ratio.value = 8;
        chainC.attack.value = .003;
        chainC.release.value = .15;
        chainT.gain.value = Math.pow(10, -(-(-26 + 26 / 8) * .6) / 20) * 1.3;
        chainC.connect(chainT);
        chainT.connect(texBus);
        const chS = ctx.createGain();
        chS.gain.value = .5;
        chainT.connect(chS);
        chS.connect(hall);
        const lay = {},
          layerGain = (id, dest) => {
            const g = ctx.createGain();
            g.gain.value = 0;
            g.connect(dest);
            lay[id] = g;
            return g;
          };
        const pn = dest => {
          if (!ctx.createStereoPanner) return {
            node: dest,
            p: null
          };
          const n = ctx.createStereoPanner();
          n.connect(dest);
          return {
            node: n,
            p: n.pan
          };
        };
        const pW = pn(coast),
          pS = pn(coast);
        const windOut = layerGain('wind', pW.node),
          windBp = ctx.createBiquadFilter();
        windBp.type = 'bandpass';
        windBp.frequency.value = 600;
        windBp.Q.value = .7;
        windBp.connect(windOut);
        const wS = ctx.createGain();
        wS.gain.value = .2;
        windOut.connect(wS);
        wS.connect(hall);
        const shoreOut = layerGain('shore', pS.node),
          shoreLp = ctx.createBiquadFilter();
        shoreLp.type = 'lowpass';
        shoreLp.frequency.value = 150;
        shoreLp.connect(shoreOut);
        const crOut = layerGain('crackle', texBus),
          prOut = layerGain('proj', texBus),
          prLp = ctx.createBiquadFilter();
        prLp.type = 'bandpass';
        prLp.frequency.value = 1100;
        prLp.Q.value = 1.2;
        prLp.connect(prOut);
        const harmOut = layerGain('harm', texBus),
          harmEnv = ctx.createGain();
        harmEnv.gain.value = 0;
        const harmLp = ctx.createBiquadFilter();
        harmLp.type = 'lowpass';
        harmLp.frequency.value = 1100;
        harmEnv.connect(harmLp);
        harmLp.connect(harmOut);
        const hS = ctx.createGain();
        hS.gain.value = .4;
        harmLp.connect(hS);
        hS.connect(hall);
        const pwWarm = periodic(ctx, [1, .42, .2, .1, .05]),
          harmO = [[2, .35, -2], [4, 1, 2], [5, .8, -2.5], [6, .65, 1.5]].map(([k, a, det]) => {
            const o = ctx.createOscillator(),
              g = ctx.createGain();
            o.frequency.value = D2 * k;
            o.detune.value = det;
            wowC.connect(o.detune);
            g.gain.value = a;
            o.connect(g);
            g.connect(harmEnv);
            o.start();
            return o;
          });
        const useWave = on => harmO.forEach(o => {
          if (on) o.setPeriodicWave(pwWarm);else o.type = 'sine';
        });
        useWave(P.on.fourier);
        let started = false;
        const loopStart = (buf, dest, rate) => {
          const s = ctx.createBufferSource();
          s.buffer = buf;
          s.loop = true;
          s.playbackRate.value = rate || 1;
          s.connect(dest);
          s.start(ctx.currentTime || 0, rnd(0, 5));
          return s;
        };
        const startBeds = () => {
          if (started || !bank) return;
          started = true;
          loopStart(bank.low, shoreLp);
        };
        const st = {};
        function reset(t) {
          [harmEnv].forEach(g => {
            g.gain.cancelScheduledValues(t);
            g.gain.setValueAtTime(0, t);
          });
          Object.assign(st, {
            t0: t,
            nextCtl: t,
            nextHarm: t + .2,
            nextEv: t + rnd(10, 12),
            nextWind: t + rnd(6, 14),
            nextWave: t + rnd(10, 13),
            nextGust: t + rnd(6, 14),
            gust: 0,
            arcFrom: .4,
            arcTo: .8,
            arcT0: t,
            arcT1: t + rnd(35, 60),
            flip: 1
          });
          scene.gain.cancelScheduledValues(t);
          scene.gain.setValueAtTime(.0001, t);
          scene.gain.exponentialRampToValueAtTime(1, t + (P.fadeT || 9));
        }
        function leave(t, len = 6) {
          scene.gain.cancelScheduledValues(t);
          scene.gain.setTargetAtTime(.0001, t, len / 4);
        }
        function arc(t) {
          if (!P.on.arc) return .6;
          while (t > st.arcT1) {
            const up = st.arcTo < .55;
            st.arcFrom = st.arcTo;
            st.arcTo = up ? rnd(.7, 1) : rnd(.2, .45);
            st.arcT0 = st.arcT1;
            st.arcT1 = st.arcT0 + rnd(30, 60);
          }
          const u = Math.max(0, Math.min(1, (t - st.arcT0) / (st.arcT1 - st.arcT0)));
          return st.arcFrom + (st.arcTo - st.arcFrom) * (.5 - .5 * Math.cos(Math.PI * u));
        }
        const panNext = () => {
          if (Math.random() < .7) st.flip = -st.flip;
          return st.flip * rnd(.2, .8);
        };
        const curve = (g, t, rise, hold, fall, peak) => {
          const len = rise + hold + fall,
            c = new Float32Array(96);
          for (let i = 0; i < 96; i++) {
            const x = i / 95 * len,
              v = x < rise ? x / rise : x < rise + hold ? 1 : 1 - (x - rise - hold) / fall;
            c[i] = peak * Math.pow(.5 - .5 * Math.cos(Math.PI * Math.max(0, v)), 1.2);
          }
          g.gain.setValueCurveAtTime(c, t, len);
          return len;
        };
        const pan = (src, p, dests) => {
          let out = src;
          if (ctx.createStereoPanner) {
            const n = ctx.createStereoPanner();
            n.pan.value = p;
            if (P.on.wander && st.t != null) {
              n.pan.setValueAtTime(p, st.t);
              n.pan.linearRampToValueAtTime(Math.max(-1, Math.min(1, p * rnd(-.6, .6))), st.t + rnd(3, 8));
            }
            src.connect(n);
            out = n;
          }
          dests.forEach(([d, g]) => {
            const a = ctx.createGain();
            a.gain.value = g;
            out.connect(a);
            a.connect(d);
          });
        };
        function play(t, buf, rate, off, dur, amp, p, dests, fi, fo) {
          const s = ctx.createBufferSource(),
            g = ctx.createGain();
          s.buffer = buf;
          s.playbackRate.value = rate;
          if (fi || fo) {
            g.gain.setValueAtTime(fi ? .0001 : amp, t);
            if (fi) g.gain.linearRampToValueAtTime(amp, t + fi);
            g.gain.setValueAtTime(amp, t + Math.max(fi || 0, dur - (fo || 0)));
            if (fo) g.gain.linearRampToValueAtTime(.0001, t + dur);
          } else g.gain.value = amp;
          s.connect(g);
          pan(g, p, dests);
          s.start(t, off);
          s.stop(t + dur + .02);
          return s;
        }
        const L = () => P.low / .6,
          T = () => P.tex / .6,
          lvlB = id => (E.find(e => e[0] === id) || [0, 0, 0, 0])[3];
        const lvl = id => {
          const e = E.find(x => x[0] === id);
          return lvlB(id) * (e && (e[4] === 'layer' || e[4] === 'epic') ? MIXK.rice : MIXK.dish);
        };
        const MODS = {
          "s56": (t, d) => {
            const f = ctx.createBiquadFilter();
            f.type = 'lowpass';
            f.Q.value = rnd(2, 7);
            f.frequency.setValueAtTime(rnd(90, 500), t);
            f.frequency.exponentialRampToValueAtTime(rnd(700, 2400), t + d * .5);
            f.frequency.exponentialRampToValueAtTime(rnd(90, 400), t + d);
            return [f, f];
          },
          "s57": (t, d) => {
            const f = ctx.createBiquadFilter();
            f.type = 'bandpass';
            f.Q.value = rnd(3, 10);
            f.frequency.setValueAtTime(D2 * pick([3, 4, 6, 8]), t);
            f.frequency.exponentialRampToValueAtTime(D2 * pick([12, 16, 19, 24]), t + d);
            return [f, f];
          },
          "s58": () => {
            const a = ctx.createGain(),
              s = ctx.createWaveShaper(),
              b = ctx.createGain(),
              c = new Float32Array(512);
            for (let i = 0; i < 512; i++) {
              const v = i / 255.5 - 1;
              c[i] = Math.tanh(2.6 * v);
            }
            s.curve = c;
            a.gain.value = rnd(2, 5);
            b.gain.value = .5;
            a.connect(s);
            s.connect(b);
            return [a, b];
          },
          "s26": (t, d) => {
            const g = ctx.createGain(),
              o = ctx.createOscillator();
            g.gain.value = 0;
            o.frequency.value = D2 * pick([2, 3, 4, 6, 8]);
            o.connect(g.gain);
            o.start(t);
            o.stop(t + d + 1);
            return [g, g];
          },
          "s59": (t, d) => {
            const g = ctx.createGain(),
              o = ctx.createOscillator(),
              a = ctx.createGain();
            g.gain.value = .6;
            a.gain.value = .5;
            o.frequency.setValueAtTime(rnd(1.5, 5), t);
            o.frequency.linearRampToValueAtTime(rnd(5, 16), t + d);
            o.connect(a);
            a.connect(g.gain);
            o.start(t);
            o.stop(t + d + 1);
            return [g, g];
          },
          "s60": (t, d) => {
            const i = ctx.createGain(),
              x = ctx.createDelay(1),
              fb = ctx.createGain(),
              lp = ctx.createBiquadFilter(),
              o = ctx.createGain();
            x.delayTime.value = pick([.14, .21, .31, .42]);
            fb.gain.setValueAtTime(rnd(.35, .6), t);
            fb.gain.setValueAtTime(0, t + .75);
            lp.type = 'lowpass';
            lp.frequency.value = 1600;
            i.connect(o);
            {
              const sd = ctx.createGain();
              sd.gain.setValueAtTime(1, t);
              sd.gain.setValueAtTime(0, t + .75);
              i.connect(sd);
              sd.connect(x);
            }
            x.connect(lp);
            lp.connect(fb);
            fb.connect(x);
            lp.connect(o);
            return [i, o];
          },
          "s61": (t, d) => {
            const g = ctx.createGain();
            g.gain.setValueAtTime(1, t);
            let x = t;
            while (x < t + d) {
              x += rnd(.08, .32);
              g.gain.setTargetAtTime(Math.random() < .45 ? .04 : 1, x, .006);
            }
            return [g, g];
          },
          "s62": (t, d) => {
            if (!ctx.createStereoPanner) {
              const g = ctx.createGain();
              return [g, g];
            }
            const p = ctx.createStereoPanner(),
              s = Math.random() < .5 ? 1 : -1;
            p.pan.setValueAtTime(-s * .8, t);
            p.pan.linearRampToValueAtTime(s * .8, t + d);
            return [p, p];
          }
        };
        const DO = {
          wind(t) {
            const T = rnd(10, 17),
              rtl = Math.random() < .82,
              s = ctx.createBufferSource(),
              sp = ctx.createChannelSplitter(2),
              mg = ctx.createChannelMerger(2),
              lpA = ctx.createBiquadFilter(),
              lpB = ctx.createBiquadFilter(),
              hp = ctx.createBiquadFilter(),
              gA = ctx.createGain(),
              gB = ctx.createGain(),
              n = 128,
              cA = new Float32Array(n),
              cB = new Float32Array(n),
              amp = .011 * lvl('wind') * L(),
              ph = rnd(0, 6.28),
              rest = rnd(.3, .42);
            for (let i = 0; i < n; i++) {
              const u = i / (n - 1),
                fl = .93 + .07 * Math.sin(u * T * .9 + ph),
                out = u < .62 ? 1 : Math.pow(.5 + .5 * Math.cos(Math.PI * (u - .62) / .38), 1.2),
                inA = Math.pow(.5 - .5 * Math.cos(Math.PI * Math.min(1, u / .26)), 1.2),
                aHold = u < .26 ? 1 : rest + (1 - rest) * (.5 + .5 * Math.cos(Math.PI * Math.min(1, (u - .26) / .3))),
                inB = u < .16 ? 0 : Math.pow(.5 - .5 * Math.cos(Math.PI * Math.min(1, (u - .16) / .36)), 1.2);
              cA[i] = amp * fl * inA * aHold * out;
              cB[i] = amp * .92 * fl * inB * out;
            }
            cA[0] = cB[0] = cA[n - 1] = cB[n - 1] = 0;
            [lpA, lpB].forEach((f, i) => {
              f.type = 'lowpass';
              f.Q.value = .4;
              const d = i ? .14 : 0;
              f.frequency.setValueAtTime(300, t);
              f.frequency.exponentialRampToValueAtTime(rnd(620, 850), t + T * (.34 + d));
              f.frequency.exponentialRampToValueAtTime(260, t + T);
            });
            hp.type = 'highpass';
            hp.frequency.value = 100;
            gA.gain.setValueCurveAtTime(cA, t, T);
            gB.gain.setValueCurveAtTime(cB, t, T);
            s.buffer = bank.wind;
            s.loop = true;
            s.connect(hp);
            hp.connect(sp);
            sp.connect(lpA, 0);
            sp.connect(lpB, 1);
            lpA.connect(gA);
            lpB.connect(gB);
            const A = rtl ? 1 : 0,
              B = rtl ? 0 : 1;
            gA.connect(mg, 0, A);
            gB.connect(mg, 0, B);
            const d = ctx.createGain(),
              w = ctx.createGain();
            d.gain.value = 1;
            w.gain.value = .18;
            mg.connect(d);
            mg.connect(w);
            d.connect(coast);
            w.connect(fIn);
            s.start(t, rnd(0, 10));
            s.stop(t + T + .05);
            return T;
          },
          foam(t) {
            const size = arc(t),
              p = panNext() * .7,
              fd = rnd(2.5, 3.5),
              rise = rnd(.5, 1),
              s2 = ctx.createBufferSource(),
              hp = ctx.createBiquadFilter(),
              lp = ctx.createBiquadFilter(),
              g2 = ctx.createGain();
            s2.buffer = bank.surf;
            s2.loop = true;
            hp.type = 'highpass';
            hp.frequency.setValueAtTime(1100, t);
            hp.frequency.linearRampToValueAtTime(2800, t + rise + fd);
            lp.type = 'lowpass';
            lp.frequency.value = 7000;
            curve(g2, t, rise, .2, fd, .17 * (.5 + .5 * size) * lvl('foam') * L());
            s2.connect(hp);
            hp.connect(lp);
            lp.connect(g2);
            pan(g2, p, [[coast, 1], [fIn, .5]]);
            s2.start(t, rnd(0, 12));
            s2.stop(t + rise + fd + .4);
            return rise + .2 + fd;
          },
          thunder(t) {
            const d = rnd(5, 10),
              n = 2 + Math.floor(Math.random() * 4),
              p = panNext() * .7;
            for (let i = 0; i < n; i++) {
              const tt = t + rnd(0, d * .55),
                s = ctx.createBufferSource(),
                lp = ctx.createBiquadFilter(),
                g = ctx.createGain(),
                dd = rnd(1.6, 4);
              s.buffer = bank.low;
              s.playbackRate.value = rnd(.6, 1.1);
              lp.type = 'lowpass';
              lp.frequency.setValueAtTime(rnd(170, 300), tt);
              lp.frequency.exponentialRampToValueAtTime(60, tt + dd);
              curve(g, tt, .08 + dd * .08, dd * .1, dd * .82, .5 * (1 - .4 * i / n) * lvl('thunder') * L());
              s.connect(lp);
              lp.connect(g);
              pan(g, p + rnd(-.25, .25), [[coast, .6], [hall, .7]]);
              s.start(tt, rnd(0, 6));
              s.stop(tt + dd + .1);
            }
            return d * .6;
          },
          gull(t) {
            const n = 2 + Math.floor(Math.random() * 3),
              p = panNext();
            let tt = t;
            for (let i = 0; i < n; i++) {
              const d = rnd(.22, .46),
                f0 = rnd(1650, 2200),
                f1 = f0 * rnd(.7, .86),
                o = ctx.createOscillator(),
                m = ctx.createOscillator(),
                mg = ctx.createGain(),
                g = ctx.createGain();
              o.frequency.setValueAtTime(f0 * .86, tt);
              o.frequency.linearRampToValueAtTime(f0, tt + d * .25);
              o.frequency.exponentialRampToValueAtTime(f1, tt + d);
              m.frequency.value = rnd(48, 72);
              mg.gain.value = f0 * .05;
              m.connect(mg);
              mg.connect(o.frequency);
              curve(g, tt, d * .2, d * .25, d * .55, .05 * lvl('gull') * T());
              o.connect(g);
              pan(g, p, [[texBus, .4], [hall, .8]]);
              o.start(tt);
              m.start(tt);
              o.stop(tt + d + .02);
              m.stop(tt + d + .02);
              tt += d + rnd(.06, .2);
            }
            return tt - t;
          },
          bird(t) {
            const n = 2 + Math.floor(Math.random() * 4),
              p = panNext();
            let tt = t;
            const base = rnd(2600, 3700);
            for (let i = 0; i < n; i++) {
              const d = rnd(.05, .13),
                o = ctx.createOscillator(),
                g = ctx.createGain(),
                fa = base * rnd(.92, 1.1),
                fb = fa * rnd(1.12, 1.4);
              o.frequency.setValueAtTime(fa, tt);
              o.frequency.exponentialRampToValueAtTime(fb, tt + d);
              curve(g, tt, d * .2, d * .2, d * .6, .03 * lvl('bird') * T());
              o.connect(g);
              pan(g, p, [[texBus, .35], [hall, .8]]);
              o.start(tt);
              o.stop(tt + d + .02);
              tt += d + rnd(.03, .1);
            }
            return tt - t;
          },
          memory(t) {
            const seq = pick([[5, 6], [4, 5], [6, 5], [4, 6]]);
            seq.forEach((k, i) => {
              const tt = t + i * rnd(.9, 1.3),
                d = rnd(1.8, 3),
                o = [-4, 4].map(det => {
                  const x = ctx.createOscillator();
                  x.type = 'triangle';
                  x.frequency.value = D2 * k / 2;
                  x.detune.value = det;
                  wowC.connect(x.detune);
                  return x;
                }),
                lp = ctx.createBiquadFilter(),
                g = ctx.createGain();
              lp.type = 'lowpass';
              lp.frequency.value = 950;
              curve(g, tt, .4, .3, d, .12 * lvl('memory') * T());
              o.forEach(x => {
                x.connect(lp);
                x.start(tt);
                x.stop(tt + d + .8);
              });
              lp.connect(g);
              pan(g, panNext() * .5, [[texBus, .8], [hall, .6]]);
            });
            return 3;
          },
          glint(t) {
            const k = pick([20, 24, 27, 30, 32, 36]),
              f = D2 * k,
              o = ctx.createOscillator(),
              g = ctx.createGain(),
              a = .03 * lvl('glint') * T();
            o.frequency.value = f;
            g.gain.setValueAtTime(.00001, t);
            g.gain.exponentialRampToValueAtTime(a, t + .004);
            g.gain.setTargetAtTime(.00001, t + .005, rnd(.15, .45));
            o.connect(g);
            pan(g, panNext(), [[texBus, .5], [hall, .9]]);
            o.start(t);
            o.stop(t + 3);
            return 0;
          }
        };
        const W = {
          thunder: .5,
          gull: .8,
          bird: .8,
          memory: 1,
          glint: 1.3
        };
        function ctl(t) {
          const A = arc(t),
            on = id => enabled(id) ? 1 : 0;
          if (onArc) onArc(t, A);
          const tt = t - st.t0;
          if (P.on.gust && t > st.nextGust) {
            st.gustT = t;
            st.gustLen = rnd(3, 8);
            st.gustAmp = rnd(.4, 1);
            st.nextGust = t + st.gustLen + rnd(6, 20);
          }
          const gu = st.gustT != null && t < st.gustT + st.gustLen ? st.gustAmp * Math.sin(Math.PI * (t - st.gustT) / st.gustLen) : 0;
          lay.wind.gain.setTargetAtTime(on('wind') * lvl('wind') * .16 * (.55 + .25 * A + .8 * gu) * T(), t, .5);
          windBp.frequency.setTargetAtTime(430 + 420 * A + 800 * gu + 90 * Math.sin(tt * .21), t, .5);
          if (pW.p) pW.p.setTargetAtTime(P.on.wander ? .7 * Math.sin(tt * .07) : 0, t, .5);
          fIn.gain.setTargetAtTime(P.on.foamRv ? 1 : 0, t, .1);
          lay.shore.gain.setTargetAtTime(on('shore') * lvl('shore') * .1 * (.8 + .2 * Math.sin(tt * .11)) * L(), t, .6);
          if (pS.p) pS.p.setTargetAtTime(P.on.wander ? .3 * Math.sin(tt * .05 + 1) : 0, t, .6);
          lay.crackle.gain.setTargetAtTime(on('crackle') * lvl('crackle') * .05 * T(), t, .4);
          lay.proj.gain.setTargetAtTime(on('proj') * lvl('proj') * .012 * T(), t, .4);
          lay.harm.gain.setTargetAtTime(on('harm') * lvl('harm') * T(), t, .4);
          warmWet.gain.setTargetAtTime(P.on.warm ? .5 : 0, t, .2);
          warmDry.gain.setTargetAtTime(P.on.warm ? .55 : 1, t, .2);
          warmSh.gain.setTargetAtTime(P.on.warm ? -5 : 0, t, .2);
          wowC.offset.setTargetAtTime(P.on.wow ? 4 * Math.sin(tt * 2.2) + 7 * Math.sin(tt * .31) : 0, t, .08);
          nG.gain.setTargetAtTime(P.on.tunedV ? 0 : 1, t, .1);
          tG.gain.setTargetAtTime(P.on.tunedV ? .3 : 0, t, .1);
          const tw = P.on.twink ? .1 : 0;
          dL.gain.setTargetAtTime(tw, t, .3);
          dR.gain.setTargetAtTime(tw, t, .3);
        }
        function advance(until) {
          while (st.nextCtl < until) {
            ctl(st.nextCtl);
            st.nextCtl += .25;
          }
          while (st.nextHarm < until) {
            const t = st.nextHarm,
              len = curve(harmEnv, t, rnd(6, 10), rnd(1, 4), rnd(8, 13), .028);
            st.nextHarm = t + len + rnd(4, 14);
          }
          if (bank) startBeds();
          if (st.nextWave < ctx.currentTime) st.nextWave = ctx.currentTime + rnd(.5, 2);
          if (st.nextEv < ctx.currentTime) st.nextEv = ctx.currentTime + rnd(.5, 2);
          if (bank) while (st.nextWave < until) {
            const t = st.nextWave;
            st.t = t;
            if (enabled('foam')) {
              DO.foam(t);
              if (window.__ev) window.__ev(t, 'foam');
            }
            let g = rnd(9, 13);
            while (Math.abs(g - (st.lastGap || 0)) < 1.2) g = rnd(9, 13);
            st.lastGap = g;
            st.nextWave = t + g;
          }
          if (bank) while (st.nextWind < until) {
            const t = st.nextWind;
            st.t = t;
            let T = 0;
            if (enabled('wind')) {
              T = DO.wind(t);
              if (window.__ev) window.__ev(t, 'wind');
            }
            st.nextWind = t + T + rnd(5, 22);
          }
          while (st.nextEv < until) {
            const t = st.nextEv,
              pool = E.filter(e => e[4] === 'event' && enabled(e[0]));
            st.t = t;
            if (bank && pool.length) {
              let sum = pool.reduce((a, e) => a + (W[e[0]] || 1), 0),
                r = Math.random() * sum,
                c = pool[0];
              for (const e of pool) {
                r -= W[e[0]] || 1;
                if (r <= 0) {
                  c = e;
                  break;
                }
              }
              DO[c[0]](t);
              if (window.__ev) window.__ev(t, c[0]);
            }
            st.nextEv = t + rnd(3, 6) / Math.max(.2, P.dens / .5);
          }
        }
        function one(id, t) {
          st.t = t;
          if (DO[id] && bank) DO[id](t);
          if (id === 'fourier') useWave(P.on.fourier);
        }
        return {
          master,
          bus,
          advance,
          reset,
          one,
          arc,
          leave,
          setBank: b => {
            bank = b;
          },
          useWave
        };
      }
      return {
        E,
        P,
        engine,
        renderBank,
        masterBus,
        specSynth,
        normalize,
        makeIR0,
        makeTunedIR0,
        irs: [["n", 3.6, 0.5, 0.025], ["n", 2.2, 0.55, 0.02], ["t", 3.6]]
      };
    },
    D: () => {
      const BSF = 'D';
      const D2 = 73.416,
        D1 = D2 / 2;
      const B2 = Math.pow(10, -2 / 20);
      const H2 = Math.pow(10, -2 / 20);
      const E = [['crystal', "s20", 'gLow', 1 * B2 * H2, 'event'], ['metal', "s118", 'gLow', 0.55 * B2 * H2, 'event'], ['refract', "s21", 'gLow', 1 * B2 * H2, 'event'], ['prism', "s22", 'gLow', 0.7 * B2 * H2, 'event'], ['shard', "s23", 'gLow', 1.5 * B2 * H2, 'event'], ['gong', "s119", 'gLow', 0.2, 'event'], ['rub', "s120", 'gLow', 0.6, 'event'], ['wire', "s121", 'gLow', 2.5, 'event'], ['hum', "s122", 'gTex', 1, 'layer'], ['orbit', "s123", 'gTex', 0.2 * B2 * H2, 'event'], ['beam', "s124", 'gTex', 1 * H2, 'event'], ['ringc', "s26", 'gTex', 1 * H2, 'event'], ['fm', "s125", 'gTex', 0.6 * H2, 'event'], ['revC', "s126", 'gTex', 1 * B2 * H2, 'event'], ['fall', "s127", 'gTex', 1 * H2, 'event'], ['stut', "s24", 'gTex', 1 * B2 * H2, 'event'], ['tick', "s25", 'gTex', 1 * B2 * H2, 'event'], ['freeze', "s128", 'gFft', 1 * H2, 'event'], ['scatter', "s129", 'gFft', 1 * B2 * H2, 'event'], ['sieve', "s87", 'gFft', 1 * H2, 'event'], ['morph', "s130", 'gFft', 1 * H2, 'event'], ['smear', "s29", 'gFft', 1, 'event'], ['fourier', "s30", 'gFft', 1, 'dyn'], ['chain', "s33", 'gDyn', 1 * H2, 'event'], ['arc', "s131", 'gDyn', 1, 'dyn'], ['shimmer', "s35", 'gDyn', 1, 'dyn'], ['exciter', "s36", 'gDyn', 1, 'dyn'], ['duck', "s37", 'gDyn', 1, 'dyn'], ['tunedV', "s38", 'gDyn', 1, 'dyn'], ['twink', "s39", 'gDyn', 1, 'dyn'], ['wander', "s40", 'gDyn', 1, 'dyn']];
      const P = {
        low: .6,
        tex: .6,
        dens: .5,
        soft: .6,
        bus: 1,
        on: Object.fromEntries(E.map(e => [e[0], 1])),
        solo: null
      };
      const rnd = (a, b) => a + Math.random() * (b - a),
        pick = a => a[Math.floor(Math.random() * a.length)];
      const enabled = id => P.on && P.on[id] && (!P.solo || P.solo === id || (E.find(e => e[0] === id) || [])[4] === 'dyn');
      const BASE = 32,
        CK = [16, 18, 22, 24, 32, 36, 44, 48, 54, 64];
      function makeIR(ctx, sec, bright, pre) {
        const K = BSF + 'n' + sec + '|' + bright + '|' + pre;
        if (IRC[K]) return IRC[K];
        const R = makeIR0(ctx, sec, bright, pre);
        IRC[K] = R;
        return R;
      }
      function makeIR0(ctx, sec, bright, pre) {
        const sr = ctx.sampleRate,
          len = sr * sec | 0,
          b = ctx.createBuffer(2, len, sr),
          preN = sr * pre | 0;
        for (let ch = 0; ch < 2; ch++) {
          const d = b.getChannelData(ch);
          let y = 0;
          for (let i = preN; i < len; i++) {
            const u = (i - preN) / (len - preN),
              a = bright * (1 - u * .8) + .04;
            y += a * (Math.random() * 2 - 1 - y);
            d[i] = y * Math.pow(1 - u, 1.6) * Math.exp(-4.2 * u);
          }
        }
        return b;
      }
      function makeTunedIR(ctx, sec) {
        const K = BSF + 't' + sec;
        if (IRC[K]) return IRC[K];
        const R = makeTunedIR0(ctx, sec);
        IRC[K] = R;
        return R;
      }
      function makeTunedIR0(ctx, sec) {
        const sr = ctx.sampleRate,
          len = sr * sec | 0,
          b = ctx.createBuffer(2, len, sr),
          base = makeIR(ctx, sec, .4, .03),
          PART = [4, 8, 9, 11, 12, 16, 18, 22, 24, 32, 36, 44, 48, 54, 64];
        for (let ch = 0; ch < 2; ch++) {
          const d = b.getChannelData(ch),
            n = base.getChannelData(ch);
          for (let i = 0; i < len; i++) d[i] = n[i] * .3;
          PART.forEach(k => {
            const w = 2 * Math.PI * D2 * k / sr,
              ph = Math.random() * 6.28,
              tau = rnd(.8, 1.6),
              pre = sr * .03 | 0;
            let c1 = Math.sin(ph),
              c2 = Math.sin(ph - w),
              e = .05;
            const co = 2 * Math.cos(w),
              dc = Math.exp(-1 / (tau * sr));
            for (let i = pre; i < len; i++) {
              const v = co * c1 - c2;
              c2 = c1;
              c1 = v;
              e *= dc;
              d[i] += v * e;
            }
          });
        }
        return b;
      }
      function fft(re, im, inv) {
        const n = re.length;
        for (let i = 1, j = 0; i < n; i++) {
          let b = n >> 1;
          for (; j & b; b >>= 1) j ^= b;
          j ^= b;
          if (i < j) {
            [re[i], re[j]] = [re[j], re[i]];
            [im[i], im[j]] = [im[j], im[i]];
          }
        }
        for (let l = 2; l <= n; l <<= 1) {
          const a = (inv ? 2 : -2) * Math.PI / l,
            wr = Math.cos(a),
            wi = Math.sin(a);
          for (let i = 0; i < n; i += l) {
            let cr = 1,
              ci = 0;
            for (let j = 0; j < l / 2; j++) {
              const u = i + j,
                v = u + l / 2,
                tr = re[v] * cr - im[v] * ci,
                ti = re[v] * ci + im[v] * cr;
              re[v] = re[u] - tr;
              im[v] = im[u] - ti;
              re[u] += tr;
              im[u] += ti;
              const t = cr * wr - ci * wi;
              ci = cr * wi + ci * wr;
              cr = t;
            }
          }
        }
        if (inv) for (let i = 0; i < n; i++) {
          re[i] /= n;
          im[i] /= n;
        }
      }
      const N = 4096,
        HOP = 1024,
        HANN = (() => {
          const w = new Float32Array(N);
          for (let i = 0; i < N; i++) w[i] = .5 - .5 * Math.cos(2 * Math.PI * i / N);
          return w;
        })();
      async function specSynth(sr, sec, magAt) {
        const W0 = await fftW(sr, sec, magAt);
        if (W0) return W0;
        const len = sr * sec | 0,
          out = new Float32Array(len + N),
          frames = len / HOP | 0,
          re = new Float64Array(N),
          im = new Float64Array(N);
        let last = window.performance.now();
        for (let f = 0; f < frames; f++) {
          if (window.performance.now() - last > 5) {
            await new Promise(r => window.setTimeout(r, 0));
            last = window.performance.now();
          }
          re.fill(0);
          im.fill(0);
          for (let k = 1; k < N / 2; k++) {
            const m = magAt(f, k, k * sr / N, frames);
            if (m <= 0) continue;
            const ph = Math.random() * 6.283;
            re[k] = m * Math.cos(ph);
            im[k] = m * Math.sin(ph);
            re[N - k] = re[k];
            im[N - k] = -im[k];
          }
          fft(re, im, true);
          const o = f * HOP;
          for (let i = 0; i < N; i++) out[o + i] += re[i] * HANN[i];
        }
        return out.subarray(0, len);
      }
      function normalize(a, peak = .9) {
        let p = 0;
        for (let i = 0; i < a.length; i++) p = Math.max(p, Math.abs(a[i]));
        const g = p ? peak / p : 1;
        for (let i = 0; i < a.length; i++) a[i] *= g;
        return a;
      }
      function toBuf(sr, a, b) {
        const buf = new AudioBuffer({
          numberOfChannels: 2,
          length: a.length,
          sampleRate: sr
        });
        buf.copyToChannel(Float32Array.from(a), 0);
        buf.copyToChannel(Float32Array.from(b || a), 1);
        return buf;
      }
      function loopFade(a, fade) {
        const n = a.length,
          o = new Float32Array(n - fade);
        for (let i = 0; i < n - fade; i++) o[i] = a[i];
        for (let i = 0; i < fade; i++) {
          const u = i / fade;
          o[i] = o[i] * Math.sqrt(u) + a[n - fade + i] * Math.sqrt(1 - u);
        }
        return o;
      }
      const tick = () => new Promise(r => window.setTimeout(r, 0));
      function periodic(ctx, amps) {
        const re = new Float32Array(amps.length + 1),
          im = new Float32Array(amps.length + 1);
        amps.forEach((a, i) => im[i + 1] = a);
        return ctx.createPeriodicWave(re, im);
      }
      function hitC(ctx, dest, t, f, amp, dec) {
        const c = ctx.createOscillator(),
          env = ctx.createGain(),
          m = ctx.createOscillator(),
          mg = ctx.createGain(),
          o2 = ctx.createOscillator(),
          g2 = ctx.createGain();
        c.frequency.value = f;
        m.frequency.value = f * 3;
        mg.gain.setValueAtTime(f * 1.1, t);
        mg.gain.setTargetAtTime(0, t, .008 + dec * .02);
        m.connect(mg);
        mg.connect(c.frequency);
        o2.frequency.value = f * 2.76;
        g2.gain.setValueAtTime(.22, t);
        g2.gain.setTargetAtTime(.0001, t, dec * .3);
        o2.connect(g2);
        g2.connect(env);
        c.connect(env);
        env.gain.setValueAtTime(.00001, t);
        env.gain.exponentialRampToValueAtTime(Math.max(.0001, amp), t + .001);
        env.gain.setTargetAtTime(.00001, t + .0012, dec);
        env.connect(dest);
        const end = t + dec * 7 + .01;
        [c, m, o2].forEach(o => {
          o.start(t);
          o.stop(end);
        });
      }
      function hitM(ctx, dest, t, f, amp, dec) {
        [[1, 1, 1], [2.76, .5, .72], [5.4, .26, .5], [8.93, .12, .32], [13.3, .06, .2]].forEach(([r, a, d]) => {
          const o = ctx.createOscillator(),
            g = ctx.createGain();
          o.frequency.value = f * r;
          g.gain.setValueAtTime(.00001, t);
          g.gain.exponentialRampToValueAtTime(Math.max(.0001, amp * a), t + .0012);
          g.gain.setTargetAtTime(.00001, t + .0015, dec * d);
          o.connect(g);
          g.connect(dest);
          o.start(t);
          o.stop(t + dec * d * 7 + .01);
        });
      }
      async function renderBank(sr, report) {
        const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext,
          bank = {},
          pairS = async (sec, fn, loop) => {
            const a = normalize(await specSynth(sr, sec, fn)),
              b = normalize(await specSynth(sr, sec, fn));
            await tick();
            return loop ? toBuf(sr, loopFade(a, sr), loopFade(b, sr)) : toBuf(sr, a, b);
          };
        const dry = new OC(2, sr * 2, sr);
        hitC(dry, dry.destination, .002, D2 * BASE, .9, .3);
        bank.dry = await dry.startRendering();
        const w = new OC(2, sr * 6, sr),
          cv = w.createConvolver();
        cv.buffer = makeIR(w, 5.5, .8, .02);
        const wg = w.createGain();
        wg.gain.value = 1.8;
        cv.connect(wg);
        wg.connect(w.destination);
        const dg = w.createGain();
        dg.gain.value = .3;
        dg.connect(w.destination);
        hitC(w, cv, .002, D2 * BASE, .9, .35);
        hitC(w, dg, .002, D2 * BASE, .9, .35);
        bank.wet = await w.startRendering();
        const mb = new OC(2, sr * 6, sr),
          cm = mb.createConvolver();
        cm.buffer = makeIR(mb, 5.5, .7, .02);
        const mg = mb.createGain();
        mg.gain.value = 1.6;
        cm.connect(mg);
        mg.connect(mb.destination);
        hitM(mb, cm, .002, D2 * BASE / 2, .8, .8);
        hitM(mb, mb.destination, .002, D2 * BASE / 2, .3, .8);
        bank.metal = await mb.startRendering();
        const rev = new AudioBuffer({
          numberOfChannels: 2,
          length: bank.wet.length,
          sampleRate: sr
        });
        for (let ch = 0; ch < 2; ch++) {
          const s = bank.wet.getChannelData(ch),
            d = rev.getChannelData(ch),
            n = s.length;
          for (let i = 0; i < n; i++) d[i] = s[n - 1 - i];
          const f = sr * .004 | 0;
          for (let i = 0; i < f; i++) d[n - 1 - i] *= i / f;
        }
        bank.rev = rev;
        const shC = new OC(2, sr * 6, sr),
          sc = shC.createConvolver();
        sc.buffer = makeIR(shC, 5, .85, .02);
        const up = shC.createBufferSource(),
          up2 = shC.createBufferSource(),
          ug = shC.createGain(),
          sg = shC.createGain();
        up.buffer = bank.wet;
        up.playbackRate.value = 2;
        up2.buffer = bank.wet;
        up2.playbackRate.value = 4;
        ug.gain.value = .22;
        up.connect(sc);
        up2.connect(ug);
        ug.connect(sc);
        sg.gain.setValueAtTime(0, 0);
        sg.gain.linearRampToValueAtTime(1.7, .6);
        sc.connect(sg);
        sg.connect(shC.destination);
        up.start(0);
        up2.start(0);
        bank.shim = await shC.startRendering();
        await tick();
        report("s51");
        const ref = bank.wet.getChannelData(0),
          re = new Float64Array(N),
          im = new Float64Array(N);
        for (let i = 0; i < N; i++) re[i] = (ref[i + (sr * .01 | 0)] || 0) * HANN[i];
        fft(re, im, false);
        const spec = new Float32Array(N / 2);
        for (let k = 0; k < N / 2; k++) spec[k] = Math.hypot(re[k], im[k]);
        bank.freeze = await pairS(5, W((f, k) => spec[k] * (1 + .35 * Math.sin(f * .07 + k * .21)), {
          spec
        }));
        report("s52");
        const on = new Uint8Array(N / 2);
        bank.scatter = await pairS(5, W((f, k) => {
          if (k === 1) for (let j = 0; j < N / 2; j++) on[j] = Math.random() < .14 ? 1 : on[j] && Math.random() < .6 ? 1 : 0;
          return on[k] ? spec[k] : 0;
        }, {
          on,
          spec
        }));
        report("s53");
        bank.smear = await pairS(5, W((f, k, hz, fr) => {
          const u = f / fr;
          return spec[k] * Math.exp(-u * 3) * Math.exp(-hz / (5200 * (1 - u * .8) + 200));
        }, {
          spec
        }));
        const hz2 = sr / N,
          sv = new Float32Array(N / 2);
        [4, 8, 9, 11, 12, 16, 18, 22, 24, 32, 36, 44, 48, 54, 64].forEach(n => {
          const c = D2 * n / hz2 | 0,
            a = Math.pow(n, -.55);
          for (let d = -1; d <= 1; d++) if (c + d > 0 && c + d < N / 2) sv[c + d] = Math.max(sv[c + d], a * (d ? .4 : 1));
        });
        bank.sieve = await pairS(6, W((f, k) => sv[k] * (.65 + .35 * Math.sin(f * .1 + k * .17)), {
          sv
        }));
        report("s54");
        const mr = bank.metal.getChannelData(0),
          rm = new Float64Array(N),
          im2 = new Float64Array(N);
        for (let i = 0; i < N; i++) rm[i] = (mr[i + (sr * .01 | 0)] || 0) * HANN[i];
        fft(rm, im2, false);
        const ms = new Float32Array(N / 2);
        for (let k = 0; k < N / 2; k++) ms[k] = Math.hypot(rm[k], im2[k]);
        bank.morph = await pairS(8, W((f, k, hz, fr) => {
          const u = f / fr;
          return (1 - u) * ms[k] + u * sv[k] * Math.max(...[1]) * .9;
        }, {
          ms,
          sv
        }));
        bank.air = await pairS(12, W((f, k, hz) => hz < 1400 || hz > 11000 ? 0 : Math.pow(2600 / (hz + 800), 1.1) * (1 + .5 * Math.sin(f * .024 + hz * .002)), {}), true);
        report("s55");
        return bank;
      }
      function masterBus(ctx, input, output) {
        const mk = (type, f, q) => {
          const b = ctx.createBiquadFilter();
          b.type = type;
          b.frequency.value = f;
          if (q != null) b.Q.value = q;
          return b;
        };
        const hp = mk('highpass', 30, .7);
        input.connect(hp);
        const X = 2600,
          lo1 = mk('lowpass', X, .7071),
          lo2 = mk('lowpass', X, .7071),
          hi1 = mk('highpass', X, .7071),
          hi2 = mk('highpass', X, .7071);
        const harsh = ctx.createDynamicsCompressor(),
          trim = ctx.createGain(),
          sum = ctx.createGain();
        harsh.knee.value = 8;
        harsh.attack.value = .001;
        harsh.release.value = .07;
        hp.connect(lo1);
        lo1.connect(lo2);
        lo2.connect(sum);
        hp.connect(hi1);
        hi1.connect(hi2);
        hi2.connect(harsh);
        harsh.connect(trim);
        trim.connect(sum);
        const b1 = mk('peaking', 3300, 1),
          b2 = mk('peaking', 5600, 1.2),
          sh = mk('highshelf', 9000);
        sum.connect(b1);
        b1.connect(b2);
        b2.connect(sh);
        const lim = ctx.createDynamicsCompressor();
        lim.threshold.value = -8;
        lim.knee.value = 2;
        lim.ratio.value = 20;
        lim.attack.value = .001;
        lim.release.value = .12;
        sh.connect(lim);
        const clip = ctx.createWaveShaper(),
          c = new Float32Array(2049);
        for (let i = 0; i < 2049; i++) {
          const x = i / 1024 - 1,
            a = Math.abs(x),
            o = a < .7 ? a : .7 + .276 * Math.tanh((a - .7) / .276);
          c[i] = Math.sign(x) * o;
        }
        clip.curve = c;
        clip.oversample = '2x';
        lim.connect(clip);
        clip.connect(output);
        function apply() {
          const on = P.bus ? 1 : 0,
            s = P.soft * on,
            thr = -22 - 16 * s,
            ratio = on ? 1 + 5 * s : 1,
            mu = -(thr - thr / ratio) * .6;
          harsh.threshold.value = thr;
          harsh.ratio.value = ratio;
          trim.gain.value = Math.pow(10, -mu / 20);
          b1.gain.value = -5 * s;
          b2.gain.value = -4 * s;
          sh.gain.value = -4 * s;
        }
        apply();
        return {
          apply
        };
      }
      function engine(ctx, output, bankIn, onChain, onArc) {
        let bank = bankIn;
        const master = ctx.createGain();
        master.gain.value = .437;
        const bus = masterBus(ctx, master, output);
        const scene = ctx.createGain();
        scene.gain.value = 0;
        scene.connect(master);
        const hall = ctx.createGain(),
          hN = ctx.createConvolver(),
          hT = ctx.createConvolver(),
          hBig = ctx.createConvolver();
        hN.buffer = makeIR(ctx, 5.5, .7, .03);
        hT.buffer = makeTunedIR(ctx, 5.5);
        const nG = ctx.createGain(),
          tG = ctx.createGain();
        hall.connect(nG);
        hall.connect(tG);
        nG.connect(hN);
        tG.connect(hT);
        const wet = ctx.createGain(),
          duck = ctx.createGain();
        wet.gain.value = 1;
        const revG = ctx.createGain();
        P.revG = revG;
        hN.connect(revG);
        hT.connect(revG);
        revG.connect(wet);
        wet.connect(duck);
        const spl = ctx.createChannelSplitter(2),
          mrg = ctx.createChannelMerger(2),
          twL = ctx.createGain(),
          twR = ctx.createGain(),
          lL = ctx.createOscillator(),
          lR = ctx.createOscillator(),
          dL = ctx.createGain(),
          dR = ctx.createGain();
        lL.frequency.value = 9.1;
        lR.frequency.value = 12.7;
        lL.connect(dL);
        lR.connect(dR);
        dL.connect(twL.gain);
        dR.connect(twR.gain);
        lL.start();
        lR.start();
        duck.connect(spl);
        spl.connect(twL, 0);
        spl.connect(twR, 1);
        twL.connect(mrg, 0, 0);
        twR.connect(mrg, 0, 1);
        mrg.connect(scene);
        const texBus = ctx.createGain();
        texBus.connect(scene);
        const exIn = ctx.createGain(),
          ex1 = ctx.createBiquadFilter(),
          ex2 = ctx.createBiquadFilter(),
          exD = ctx.createGain(),
          exS = ctx.createWaveShaper(),
          exO = ctx.createGain();
        ex1.type = 'highpass';
        ex1.frequency.value = 2800;
        ex1.Q.value = -3;
        ex2.type = 'highpass';
        ex2.frequency.value = 4200;
        ex2.Q.value = -3;
        exD.gain.value = 7;
        {
          const c = new Float32Array(1024);
          for (let i = 0; i < 1024; i++) {
            const v = i / 511.5 - 1;
            c[i] = Math.tanh(2.5 * v);
          }
          exS.curve = c;
          exS.oversample = '2x';
        }
        exO.gain.value = 0;
        texBus.connect(exIn);
        exIn.connect(ex1);
        ex1.connect(exD);
        exD.connect(exS);
        exS.connect(ex2);
        ex2.connect(exO);
        exO.connect(scene);
        const chainC = ctx.createDynamicsCompressor(),
          chainT = ctx.createGain();
        chainC.threshold.value = -26;
        chainC.knee.value = 6;
        chainC.ratio.value = 8;
        chainC.attack.value = .003;
        chainC.release.value = .15;
        chainT.gain.value = Math.pow(10, -(-(-26 + 26 / 8) * .6) / 20) * 1.3 * B2;
        chainC.connect(chainT);
        chainT.connect(texBus);
        const chS = ctx.createGain();
        chS.gain.value = .6;
        chainT.connect(chS);
        chS.connect(hall);
        const lay = {},
          layerGain = (id, dest) => {
            const g = ctx.createGain();
            g.gain.value = 0;
            g.connect(dest);
            lay[id] = g;
            return g;
          };
        const humOut = layerGain('hum', texBus),
          humEnv = ctx.createGain();
        humEnv.gain.value = 0;
        const humLp = ctx.createBiquadFilter();
        humLp.type = 'lowpass';
        humLp.frequency.value = 1600;
        humEnv.connect(humLp);
        humLp.connect(humOut);
        const hS = ctx.createGain();
        hS.gain.value = .5;
        humLp.connect(hS);
        hS.connect(hall);
        const pwM = periodic(ctx, [1, .25, .5, .1, .3, .08, .18]),
          humO = [[4, 1, -2], [8, .7, 2], [9, .45, -1.5], [11, .35, 1], [12, .3, -1]].map(([k, a, det]) => {
            const o = ctx.createOscillator(),
              g = ctx.createGain();
            o.frequency.value = D2 * k;
            o.detune.value = det;
            g.gain.value = a;
            o.connect(g);
            g.connect(humEnv);
            o.start();
            return o;
          });
        const useWave = on => humO.forEach(o => {
          if (on) o.setPeriodicWave(pwM);else o.type = 'sine';
        });
        useWave(P.on.fourier);
        const airOut = layerGain('air', hall),
          airB = ctx.createBiquadFilter();
        airB.type = 'bandpass';
        airB.Q.value = 1.1;
        airB.frequency.value = 3200;
        airB.connect(airOut);
        const airD = ctx.createGain();
        airD.gain.value = .5;
        airOut.connect(airD);
        airD.connect(texBus);
        let started = false;
        const startBeds = () => {
          if (started || !bank) return;
          started = true;
          const s = ctx.createBufferSource();
          s.buffer = bank.air;
          s.loop = true;
          s.connect(airB);
          s.start();
        };
        const st = {};
        function reset(t) {
          [humEnv].forEach(g => {
            g.gain.cancelScheduledValues(t);
            g.gain.setValueAtTime(0, t);
          });
          Object.assign(st, {
            t0: t,
            nextCtl: t,
            h1: 0,
            nextHum: t + .2,
            nextEv: t + rnd(9, 11),
            arcFrom: .35,
            arcTo: .85,
            arcT0: t,
            arcT1: t + rnd(30, 55),
            flip: 1
          });
          scene.gain.cancelScheduledValues(t);
          scene.gain.setValueAtTime(.0001, t);
          scene.gain.exponentialRampToValueAtTime(1, t + (P.fadeT || 8));
        }
        function leave(t, len = 6) {
          scene.gain.cancelScheduledValues(t);
          scene.gain.setTargetAtTime(.0001, t, len / 4);
        }
        function arc(t) {
          if (!P.on.arc) return .6;
          while (t > st.arcT1) {
            const up = st.arcTo < .55;
            st.arcFrom = st.arcTo;
            st.arcTo = up ? rnd(.7, 1) : rnd(.2, .45);
            st.arcT0 = st.arcT1;
            st.arcT1 = st.arcT0 + rnd(28, 60);
          }
          const u = Math.max(0, Math.min(1, (t - st.arcT0) / (st.arcT1 - st.arcT0)));
          return st.arcFrom + (st.arcTo - st.arcFrom) * (.5 - .5 * Math.cos(Math.PI * u));
        }
        const panNext = () => {
          if (Math.random() < .75) st.flip = -st.flip;
          return st.flip * rnd(.25, .95);
        };
        const curve = (g, t, rise, hold, fall, peak) => {
          const len = rise + hold + fall,
            c = new Float32Array(96);
          for (let i = 0; i < 96; i++) {
            const x = i / 95 * len,
              v = x < rise ? x / rise : x < rise + hold ? 1 : 1 - (x - rise - hold) / fall;
            c[i] = peak * Math.pow(.5 - .5 * Math.cos(Math.PI * Math.max(0, v)), 1.2);
          }
          g.gain.setValueCurveAtTime(c, t, len);
          return len;
        };
        const pan = (src, p, dests) => {
          let out = src;
          if (ctx.createStereoPanner) {
            const n = ctx.createStereoPanner();
            n.pan.value = p;
            if (P.on.wander && st.t != null) {
              const fast = Math.random() < .35;
              n.pan.setValueAtTime(p, st.t);
              n.pan.linearRampToValueAtTime(fast ? -p * rnd(.5, 1) : Math.max(-1, Math.min(1, p * rnd(-.6, .6))), st.t + (fast ? rnd(.15, .9) : rnd(3, 7)));
            }
            src.connect(n);
            out = n;
          }
          dests.forEach(([d, g]) => {
            const a = ctx.createGain();
            a.gain.value = g;
            out.connect(a);
            a.connect(d);
          });
        };
        function play(t, buf, rate, off, dur, amp, p, dests, fi, fo) {
          const s = ctx.createBufferSource(),
            g = ctx.createGain();
          s.buffer = buf;
          s.playbackRate.value = rate;
          if (fi || fo) {
            g.gain.setValueAtTime(fi ? .0001 : amp, t);
            if (fi) g.gain.linearRampToValueAtTime(amp, t + fi);
            g.gain.setValueAtTime(amp, t + Math.max(fi || 0, dur - (fo || 0)));
            if (fo) g.gain.linearRampToValueAtTime(.0001, t + dur);
          } else g.gain.value = amp;
          s.connect(g);
          pan(g, p, dests);
          s.start(t, off);
          s.stop(t + dur + .02);
          return s;
        }
        const T = () => P.tex / .6,
          S = () => P.low / .6,
          lvlB = id => (E.find(e => e[0] === id) || [0, 0, 0, 0])[3];
        const lvl = id => {
          const e = E.find(x => x[0] === id);
          return lvlB(id) * (e && (e[4] === 'layer' || e[4] === 'epic') ? MIXK.rice : MIXK.dish);
        };
        const duckAt = t => {
          if (P.on.duck) {
            duck.gain.setTargetAtTime(.32, t, .005);
            duck.gain.setTargetAtTime(1, t + .03, .3);
          }
        };
        const shim = (t, k, p) => {
          if (P.on.shimmer && Math.random() < .4) play(t + .1, bank.shim, Math.min(2, k / BASE), 0, 4, .1 * S(), -p * .6, [[texBus, .7], [hall, .2]], .5, 1.4);
        };
        const gOut = (p, d, h) => {
          const g = ctx.createGain();
          pan(g, p, [[texBus, d], [hall, h]]);
          return g;
        };
        const MODS = {
          "s56": (t, d) => {
            const f = ctx.createBiquadFilter();
            f.type = 'lowpass';
            f.Q.value = rnd(2, 7);
            f.frequency.setValueAtTime(rnd(90, 500), t);
            f.frequency.exponentialRampToValueAtTime(rnd(700, 2400), t + d * .5);
            f.frequency.exponentialRampToValueAtTime(rnd(90, 400), t + d);
            return [f, f];
          },
          "s57": (t, d) => {
            const f = ctx.createBiquadFilter();
            f.type = 'bandpass';
            f.Q.value = rnd(3, 10);
            f.frequency.setValueAtTime(D2 * pick([3, 4, 6, 8]), t);
            f.frequency.exponentialRampToValueAtTime(D2 * pick([12, 16, 19, 24]), t + d);
            return [f, f];
          },
          "s58": () => {
            const a = ctx.createGain(),
              s = ctx.createWaveShaper(),
              b = ctx.createGain(),
              c = new Float32Array(512);
            for (let i = 0; i < 512; i++) {
              const v = i / 255.5 - 1;
              c[i] = Math.tanh(2.6 * v);
            }
            s.curve = c;
            a.gain.value = rnd(2, 5);
            b.gain.value = .5;
            a.connect(s);
            s.connect(b);
            return [a, b];
          },
          "s26": (t, d) => {
            const g = ctx.createGain(),
              o = ctx.createOscillator();
            g.gain.value = 0;
            o.frequency.value = D2 * pick([2, 3, 4, 6, 8]);
            o.connect(g.gain);
            o.start(t);
            o.stop(t + d + 1);
            return [g, g];
          },
          "s59": (t, d) => {
            const g = ctx.createGain(),
              o = ctx.createOscillator(),
              a = ctx.createGain();
            g.gain.value = .6;
            a.gain.value = .5;
            o.frequency.setValueAtTime(rnd(1.5, 5), t);
            o.frequency.linearRampToValueAtTime(rnd(5, 16), t + d);
            o.connect(a);
            a.connect(g.gain);
            o.start(t);
            o.stop(t + d + 1);
            return [g, g];
          },
          "s60": (t, d) => {
            const i = ctx.createGain(),
              x = ctx.createDelay(1),
              fb = ctx.createGain(),
              lp = ctx.createBiquadFilter(),
              o = ctx.createGain();
            x.delayTime.value = pick([.14, .21, .31, .42]);
            fb.gain.setValueAtTime(rnd(.35, .6), t);
            fb.gain.setValueAtTime(0, t + .75);
            lp.type = 'lowpass';
            lp.frequency.value = 1600;
            i.connect(o);
            {
              const sd = ctx.createGain();
              sd.gain.setValueAtTime(1, t);
              sd.gain.setValueAtTime(0, t + .75);
              i.connect(sd);
              sd.connect(x);
            }
            x.connect(lp);
            lp.connect(fb);
            fb.connect(x);
            lp.connect(o);
            return [i, o];
          },
          "s61": (t, d) => {
            const g = ctx.createGain();
            g.gain.setValueAtTime(1, t);
            let x = t;
            while (x < t + d) {
              x += rnd(.08, .32);
              g.gain.setTargetAtTime(Math.random() < .45 ? .04 : 1, x, .006);
            }
            return [g, g];
          },
          "s62": (t, d) => {
            if (!ctx.createStereoPanner) {
              const g = ctx.createGain();
              return [g, g];
            }
            const p = ctx.createStereoPanner(),
              s = Math.random() < .5 ? 1 : -1;
            p.pan.setValueAtTime(-s * .8, t);
            p.pan.linearRampToValueAtTime(s * .8, t + d);
            return [p, p];
          }
        };
        const DO = {
          crystal(t) {
            const k = pick(CK),
              p = panNext();
            hitC(ctx, gOut(p, .9, .55), t, D2 * k, .13 * lvl('crystal') * S(), rnd(.18, .5));
            duckAt(t);
            shim(t, k, p);
            return 0;
          },
          metal(t) {
            const k = pick([8, 9, 11, 12, 16, 18]),
              p = panNext();
            hitM(ctx, gOut(p, .8, .7), t, D2 * k, .12 * lvl('metal') * S(), rnd(.4, 1));
            duckAt(t);
            return 0;
          },
          refract(t) {
            const k = pick(CK);
            let tt = t,
              a = .11 * lvl('refract') * S(),
              p = panNext();
            const n = 3 + Math.floor(Math.random() * 4);
            for (let i = 0; i < n; i++) {
              hitC(ctx, gOut(p, .8, .5 + i * .08), tt, D2 * (i % 2 && k * 1.5 <= 64 ? k * 1.5 : k), a, rnd(.12, .3));
              tt += rnd(.16, .38);
              a *= .68;
              p = -p * .85;
            }
            duckAt(t);
            return tt - t;
          },
          prism(t) {
            const start = Math.floor(rnd(0, 5)),
              n = 4 + Math.floor(Math.random() * 5),
              dir = Math.random() < .5 ? 1 : -1;
            let tt = t;
            for (let i = 0; i < n; i++) {
              const k = CK[Math.min(CK.length - 1, start + i)];
              hitC(ctx, gOut(dir * (-.85 + 1.7 * i / (n - 1)), .8, .5), tt, D2 * k, .085 * lvl('prism') * S() * (1 - .3 * i / n), rnd(.15, .35));
              tt += rnd(.05, .1);
            }
            return tt - t;
          },
          shard(t) {
            const d = rnd(.8, 2.4),
              n = d * rnd(10, 22) | 0,
              out = ctx.createGain();
            curve(out, t, d * .2, d * .2, d * .6, 1);
            const p = panNext();
            pan(out, p, [[texBus, .8], [hall, .45]]);
            for (let i = 0; i < n; i++) hitC(ctx, out, t + rnd(0, d), D2 * pick([48, 54, 64, 72, 80, 96]), .03 * lvl('shard') * S(), rnd(.015, .05));
            return d;
          },
          gong(t) {
            const d = rnd(5, 9),
              g = ctx.createGain(),
              f = D2 * pick([2, 3, 4]);
            curve(g, t, d * .3, d * .1, d * .6, .1 * lvl('gong') * S());
            [[1, 1], [1.48, .6], [2.09, .45], [2.76, .35], [3.73, .2], [5.4, .1]].forEach(([r, a]) => {
              const o = ctx.createOscillator(),
                x = ctx.createGain();
              o.frequency.value = f * r;
              x.gain.value = a;
              o.connect(x);
              x.connect(g);
              o.start(t);
              o.stop(t + d + .05);
            });
            pan(g, panNext() * .5, [[texBus, .5], [hall, 1]]);
            return d * .6;
          },
          rub(t) {
            const d = rnd(3, 7),
              s = ctx.createBufferSource(),
              b = ctx.createBuffer(1, ctx.sampleRate * 2 | 0, ctx.sampleRate),
              x = b.getChannelData(0);
            for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
            s.buffer = b;
            s.loop = true;
            const g = ctx.createGain();
            curve(g, t, d * .45, d * .1, d * .45, .55 * lvl('rub') * S());
            pick([[16, 24, 32], [18, 27, 36], [22, 32, 44]]).forEach(k => {
              const f = ctx.createBiquadFilter();
              f.type = 'bandpass';
              f.frequency.value = D2 * k;
              f.Q.value = 160;
              const a = ctx.createGain();
              a.gain.value = 6;
              s.connect(f);
              f.connect(a);
              a.connect(g);
            });
            pan(g, panNext() * .7, [[texBus, .6], [hall, .8]]);
            s.start(t);
            s.stop(t + d + .1);
            return d * .6;
          },
          wire(t) {
            const s = ctx.createBufferSource(),
              b = ctx.createBuffer(1, ctx.sampleRate * .04 | 0, ctx.sampleRate),
              x = b.getChannelData(0);
            for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
            s.buffer = b;
            const g = ctx.createGain();
            g.gain.value = 2.6 * lvl('wire') * S();
            pick([[4, 8, 12, 16], [6, 9, 12, 18], [8, 11, 16, 22]]).forEach(k => {
              const f = ctx.createBiquadFilter(),
                hz = D2 * k;
              f.type = 'bandpass';
              f.frequency.value = hz;
              f.Q.value = Math.PI * hz * .5;
              s.connect(f);
              f.connect(g);
            });
            pan(g, panNext(), [[texBus, .8], [hall, .6]]);
            s.start(t);
            return 1;
          },
          orbit(t) {
            const d = rnd(4, 8),
              p = ctx.createPanner();
            p.panningModel = 'HRTF';
            p.distanceModel = 'linear';
            p.rolloffFactor = 0;
            const g = ctx.createGain();
            curve(g, t, d * .25, d * .45, d * .3, .1 * lvl('orbit') * T());
            const n = Math.ceil(d / .5);
            for (let i = 0; i <= n; i++) {
              const a = i / n * 6.283 * rnd(.9, 1.1),
                tt = t + i * d / n;
              if (p.positionX) {
                p.positionX.linearRampToValueAtTime(Math.sin(a) * 2, tt);
                p.positionZ.linearRampToValueAtTime(-Math.cos(a) * 2, tt);
              }
            }
            const k = pick([16, 24, 32, 36]),
              o = ctx.createOscillator(),
              o2 = ctx.createOscillator(),
              l = ctx.createGain();
            o.frequency.value = D2 * k;
            o2.frequency.value = D2 * k * 2.01;
            l.gain.value = .25;
            o2.connect(l);
            l.connect(g);
            o.connect(g);
            g.connect(p);
            p.connect(texBus);
            const hs = ctx.createGain();
            hs.gain.value = .5;
            p.connect(hs);
            hs.connect(hall);
            o.start(t);
            o2.start(t);
            o.stop(t + d + .05);
            o2.stop(t + d + .05);
            return d * .6;
          },
          beam(t) {
            const d = rnd(2.5, 6),
              o = ctx.createOscillator(),
              g = ctx.createGain(),
              a = D2 * pick([16, 24, 32, 48]),
              b = D2 * pick([24, 32, 48, 64]);
            o.frequency.setValueAtTime(a, t);
            o.frequency.exponentialRampToValueAtTime(b, t + d);
            curve(g, t, d * .45, d * .1, d * .45, .06 * lvl('beam') * T());
            o.connect(g);
            const sp = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
            if (sp) {
              const s = Math.random() < .5 ? 1 : -1;
              sp.pan.setValueAtTime(-s * .9, t);
              sp.pan.linearRampToValueAtTime(s * .9, t + d);
              g.connect(sp);
              const x = ctx.createGain(),
                y = ctx.createGain();
              x.gain.value = .7;
              y.gain.value = .8;
              sp.connect(x);
              sp.connect(y);
              x.connect(texBus);
              y.connect(hall);
            } else g.connect(texBus);
            o.start(t);
            o.stop(t + d + .05);
            return d * .6;
          },
          ringc(t) {
            const k = pick(CK),
              o = ctx.createGain(),
              m = ctx.createOscillator();
            o.gain.value = 0;
            m.frequency.value = D2 * pick([3, 5, 7, 11]);
            m.connect(o.gain);
            m.start(t);
            m.stop(t + 3);
            hitC(ctx, o, t, D2 * k, .18 * lvl('ringc') * T(), rnd(.25, .6));
            pan(o, panNext(), [[texBus, .8], [hall, .6]]);
            return 1;
          },
          fm(t) {
            const d = rnd(1.2, 3.2),
              f = D2 * pick([8, 12, 16, 24]),
              c = ctx.createOscillator(),
              m = ctx.createOscillator(),
              mg = ctx.createGain(),
              g = ctx.createGain();
            c.frequency.value = f;
            m.frequency.setValueAtTime(f * pick([1.5, 2, 3]), t);
            mg.gain.setValueAtTime(f * .1, t);
            mg.gain.exponentialRampToValueAtTime(f * rnd(1.5, 3.5), t + d * .5);
            mg.gain.exponentialRampToValueAtTime(f * .05, t + d);
            m.connect(mg);
            mg.connect(c.frequency);
            curve(g, t, d * .3, d * .2, d * .5, .05 * lvl('fm') * T());
            c.connect(g);
            pan(g, panNext() * .7, [[texBus, .7], [hall, .7]]);
            c.start(t);
            m.start(t);
            c.stop(t + d + .05);
            m.stop(t + d + .05);
            return d * .6;
          },
          revC(t) {
            const k = pick([16, 24, 32, 48]),
              rate = k / BASE,
              sw = rnd(1.2, 3),
              off = bank.rev.duration - sw * rate;
            play(t, bank.rev, rate, Math.max(0, off), sw, .09 * lvl('revC') * T(), panNext(), [[texBus, .9], [hall, .25]]);
            return sw;
          },
          fall(t) {
            const pair = pick([[64, 32], [48, 24], [54, 36], [32, 48], [36, 64]]),
              len = rnd(.7, 1.9),
              s = ctx.createBufferSource(),
              g = ctx.createGain(),
              a = .12 * lvl('fall') * T();
            s.buffer = bank.wet;
            s.playbackRate.setValueAtTime(pair[0] / BASE, t);
            s.playbackRate.exponentialRampToValueAtTime(pair[1] / BASE, t + len);
            g.gain.setValueAtTime(a, t);
            g.gain.setTargetAtTime(.0001, t + len * .8, len * .4);
            s.connect(g);
            pan(g, panNext(), [[texBus, .8], [hall, .4]]);
            s.start(t);
            s.stop(t + len + 3);
            return len;
          },
          stut(t) {
            const k = pick([16, 24, 32, 48]),
              gr = rnd(.04, .09),
              n = 4 + Math.floor(Math.random() * 7),
              p = panNext();
            let tt = t,
              step = gr * rnd(1.1, 2);
            for (let i = 0; i < n; i++) {
              const s = ctx.createBufferSource(),
                g = ctx.createGain();
              s.buffer = bank.dry;
              s.playbackRate.value = k / BASE;
              g.gain.setValueAtTime(.09 * lvl('stut') * T() * (1 - .5 * i / n), tt);
              g.gain.setValueAtTime(0, tt + gr);
              s.connect(g);
              pan(g, p * (i % 2 ? 1 : -.6), [[texBus, .8], [hall, .2]]);
              s.start(tt);
              s.stop(tt + gr + .01);
              tt += step;
              step *= .86;
            }
            return tt - t;
          },
          tick(t) {
            const n = 2 + Math.floor(Math.random() * 7);
            let tt = t;
            for (let i = 0; i < n; i++) {
              const o = ctx.createOscillator(),
                g = ctx.createGain();
              o.type = 'square';
              o.frequency.value = D2 * pick([32, 48, 64, 96]);
              g.gain.setValueAtTime(.012 * lvl('tick') * T(), tt);
              g.gain.setValueAtTime(0, tt + .004);
              o.connect(g);
              pan(g, panNext(), [[texBus, .9], [hall, .15]]);
              o.start(tt);
              o.stop(tt + .01);
              tt += pick([.06, .09, .12, .18]);
            }
            return 1;
          },
          freeze(t) {
            const d = rnd(2.5, 4);
            play(t, bank.freeze, pick([1, .75, .5, 1.5]), rnd(0, 1), d, .11 * lvl('freeze') * T(), panNext() * .7, [[texBus, .9], [hall, .4]], 1, 1.4);
            return d * .6;
          },
          scatter(t) {
            const d = rnd(2, 4);
            play(t, bank.scatter, pick([1, .75, .5]), rnd(0, 1), d, .13 * lvl('scatter') * T(), panNext() * .7, [[texBus, .9], [hall, .4]], .8, 1.2);
            return d * .6;
          },
          sieve(t) {
            const d = rnd(3, 5);
            play(t, bank.sieve, 1, rnd(0, .5), d, .1 * lvl('sieve') * T(), panNext() * .6, [[texBus, .8], [hall, .5]], 1.2, 1.8);
            return d * .6;
          },
          morph(t) {
            play(t, bank.morph, 1, 0, bank.morph.duration, .12 * lvl('morph') * T(), panNext() * .4, [[texBus, .8], [hall, .4]], 1, 1.8);
            return 5;
          },
          smear(t) {
            play(t, bank.smear, pick([1, .75, .5]), 0, 4.6, .13 * lvl('smear') * T(), panNext() * .5, [[texBus, .8], [hall, .4]], .03, 1.4);
            return 3;
          },
          chain(t) {
            const src = pick([["s132", bank.wet], ["s133", bank.metal], ["s63", bank.rev], ["s64", bank.freeze], ["s65", bank.scatter], ["s66", bank.sieve], ["s99", bank.morph], ["s67", bank.smear]]),
              d = rnd(2, 4.5),
              names = Object.keys(MODS).sort(() => Math.random() - .5).slice(0, 2 + Math.floor(Math.random() * 3)),
              s = ctx.createBufferSource(),
              g = ctx.createGain();
            s.buffer = src[1];
            s.playbackRate.value = pick([.5, .75, 1, 1, 1.5, 2]);
            curve(g, t, .08 + d * .25, d * .2, d * .55, .26 * lvl('chain') * T());
            s.connect(g);
            let last = g;
            names.forEach(n => {
              const [a, b] = MODS[n](t, d);
              last.connect(a);
              last = b;
            });
            pan(last, panNext() * .5, [[chainC, 1]]);
            s.start(t, src[1] === bank.rev ? Math.max(0, src[1].duration - d * s.playbackRate.value) : rnd(0, .6));
            s.stop(t + d + .1);
            if (onChain) onChain(t, src[0] + ' → ' + names.join(' → ') + "s68");
            return d;
          }
        };
        const W = {
          crystal: 2.4,
          metal: 1.2,
          refract: 1.2,
          prism: .8,
          shard: .8,
          gong: .5,
          rub: .8,
          wire: .8,
          orbit: .6,
          beam: .7,
          ringc: .6,
          fm: .5,
          revC: .7,
          fall: .7,
          stut: .6,
          tick: .5,
          freeze: .5,
          scatter: .6,
          sieve: .5,
          morph: .4,
          smear: .5,
          chain: .9
        };
        function ctl(t) {
          const A = arc(t),
            on = id => enabled(id) ? 1 : 0,
            tt = t - st.t0;
          if (onArc) onArc(t, A);
          lay.hum.gain.setTargetAtTime(on('hum') * lvl('hum') * T(), t, .4);
          lay.air.gain.setTargetAtTime(on('air') * lvl('air') * .04 * (.6 + .4 * A) * T(), t, .5);
          airB.frequency.setTargetAtTime(2200 + 2200 * A + 700 * Math.sin(tt * .17), t, .5);
          wet.gain.setTargetAtTime(.7 + .6 * A, t, .8);
          nG.gain.setTargetAtTime(P.on.tunedV ? 0 : 1, t, .1);
          tG.gain.setTargetAtTime(P.on.tunedV ? .3 : 0, t, .1);
          const tw = P.on.twink ? .18 : 0;
          dL.gain.setTargetAtTime(tw, t, .3);
          dR.gain.setTargetAtTime(tw, t, .3);
          exO.gain.setTargetAtTime(P.on.exciter ? .07 * B2 * H2 : 0, t, .1);
          if (!P.on.duck) duck.gain.setTargetAtTime(1, t, .05);
        }
        function advance(until) {
          while (st.nextCtl < until) {
            ctl(st.nextCtl);
            st.nextCtl += .25;
          }
          while (st.nextHum < until) {
            const t = st.nextHum,
              len = curve(humEnv, t, st.h1 ? rnd(6, 10) : (st.h1 = 1, rnd(2.5, 3.5)), rnd(1, 4), rnd(8, 13), .014);
            st.nextHum = t + len + rnd(4, 14);
          }
          if (bank) startBeds();
          while (st.nextEv < until) {
            const t = st.nextEv,
              pool = E.filter(e => e[4] === 'event' && enabled(e[0]));
            st.t = t;
            if (bank && pool.length) {
              let sum = pool.reduce((a, e) => a + (W[e[0]] || 1), 0),
                r = Math.random() * sum,
                c = pool[0];
              for (const e of pool) {
                r -= W[e[0]] || 1;
                if (r <= 0) {
                  c = e;
                  break;
                }
              }
              DO[c[0]](t);
            }
            st.nextEv = t + rnd(3, 6) / Math.max(.2, P.dens / .5);
          }
        }
        function one(id, t) {
          st.t = t;
          if (DO[id] && bank) DO[id](t);
          if (id === 'fourier') useWave(P.on.fourier);
        }
        return {
          master,
          bus,
          advance,
          reset,
          one,
          arc,
          leave,
          setBank: b => {
            bank = b;
          },
          useWave
        };
      }
      return {
        E,
        P,
        engine,
        renderBank,
        masterBus,
        specSynth,
        normalize,
        makeIR0,
        makeTunedIR0,
        irs: [["n", 5.5, 0.7, 0.03], ["t", 5.5]]
      };
    },
    C: () => {
      const BSF = 'C';
      const D2 = 73.416,
        D1 = D2 / 2;
      const D7 = Math.pow(10, -7 / 20);
      const H2 = Math.pow(10, -2 / 20);
      const E = [['strings', "s134", 'gEpic', 1, 'epic'], ['brass', "s135", 'gEpic', 1, 'epic'], ['horn', "s136", 'gEpic', 1, 'epic'], ['choir', "s137", 'gEpic', 1, 'epic'], ['timp', "s138", 'gEpic', 1, 'epic'], ['trem', "s139", 'gEpic', 1, 'epic'], ['horizon', "s10", 'gLow', 1.6, 'layer'], ['deep', "s12", 'gLow', 0.6, 'layer'], ['pulsar', "s13", 'gLow', 1, 'layer'], ['signal', "s14", 'gLow', 1 * H2, 'event'], ['answer', "s15", 'gLow', 0.5, 'event'], ['rise', "s140", 'gLow', 1, 'event'], ['hope', "s141", 'gTex', 0.6, 'event'], ['sparkle', "s16", 'gTex', 1 * H2, 'event'], ['probe', "s17", 'gTex', 1 * H2, 'event'], ['scan', "s142", 'gTex', 1 * H2, 'event'], ['aurora', "s18", 'gTex', 0.2, 'event'], ['revC', "s19", 'gTex', 0.6 * H2, 'event'], ['rustle', "s143", 'gUi', 2 * H2, 'ui'], ['tick', "s27", 'gUi', 2.5 * H2, 'ui'], ['sand', "s144", 'gUi', 2.5 * H2, 'ui'], ['blip', "s145", 'gUi', 2 * H2, 'ui'], ['key', "s146", 'gUi', 1, 'ui'], ['relay', "s28", 'gUi', 1.6, 'ui'], ['stutter', "s147", 'gUi', .8 * H2, 'ui'], ['chirp', "s148", 'gUi', 2 * H2, 'ui'], ['freeze', "s149", 'gFft', 1 * H2, 'event'], ['scatter', "s129", 'gFft', 1 * H2, 'event'], ['sieve', "s87", 'gFft', 1 * H2, 'event'], ['smear', "s29", 'gFft', 1, 'event'], ['fourier', "s30", 'gFft', 1, 'dyn'], ['turn', "s31", 'gDyn', 1, 'dyn'], ['hfollow', "s32", 'gDyn', 1, 'dyn'], ['chain', "s33", 'gDyn', 1 * H2, 'event'], ['arc', "s150", 'gDyn', 1, 'dyn'], ['shimmer', "s35", 'gDyn', 1, 'dyn'], ['exciter', "s36", 'gDyn', 1, 'dyn'], ['duck', "s37", 'gDyn', 1, 'dyn'], ['tunedV', "s38", 'gDyn', 1, 'dyn'], ['twink', "s39", 'gDyn', 1, 'dyn'], ['wander', "s40", 'gDyn', 1, 'dyn'], ['doppler', "s41", 'gDyn', 1, 'dyn']];
      const P = {
        grand: .6,
        depth: 9,
        low: .6,
        tex: .6,
        dens: .5,
        soft: .6,
        bus: 1,
        dopP: .5,
        on: Object.fromEntries(E.map(e => [e[0], 1])),
        solo: null
      };
      P.on.deep = 0;
      const rnd = (a, b) => a + Math.random() * (b - a),
        pick = a => a[Math.floor(Math.random() * a.length)];
      const enabled = id => P.on && P.on[id] && (!P.solo || P.solo === id || (E.find(e => e[0] === id) || [])[4] === 'dyn');
      const BASE = 32;
      function makeIR(ctx, sec, bright, pre) {
        const K = BSF + 'n' + sec + '|' + bright + '|' + pre;
        if (IRC[K]) return IRC[K];
        const R = makeIR0(ctx, sec, bright, pre);
        IRC[K] = R;
        return R;
      }
      function makeIR0(ctx, sec, bright, pre) {
        const sr = ctx.sampleRate,
          len = sr * sec | 0,
          b = ctx.createBuffer(2, len, sr),
          preN = sr * pre | 0;
        for (let ch = 0; ch < 2; ch++) {
          const d = b.getChannelData(ch);
          let y = 0;
          for (let i = preN; i < len; i++) {
            const u = (i - preN) / (len - preN),
              a = bright * (1 - u * .8) + .04;
            y += a * (Math.random() * 2 - 1 - y);
            d[i] = y * Math.pow(1 - u, 1.6) * Math.exp(-4.2 * u);
          }
        }
        return b;
      }
      function makeTunedIR(ctx, sec) {
        const K = BSF + 't' + sec;
        if (IRC[K]) return IRC[K];
        const R = makeTunedIR0(ctx, sec);
        IRC[K] = R;
        return R;
      }
      function makeTunedIR0(ctx, sec) {
        const sr = ctx.sampleRate,
          len = sr * sec | 0,
          b = ctx.createBuffer(2, len, sr),
          base = makeIR(ctx, sec, .4, .03),
          PART = [4, 6, 8, 9, 12, 16, 18, 24, 27, 32, 36, 48, 54, 64, 72];
        for (let ch = 0; ch < 2; ch++) {
          const d = b.getChannelData(ch),
            n = base.getChannelData(ch);
          for (let i = 0; i < len; i++) d[i] = n[i] * .3;
          PART.forEach(k => {
            const w = 2 * Math.PI * D2 * k / sr,
              ph = Math.random() * 6.28,
              tau = rnd(.8, 1.6),
              pre = sr * .03 | 0;
            let c1 = Math.sin(ph),
              c2 = Math.sin(ph - w),
              e = .05;
            const co = 2 * Math.cos(w),
              dc = Math.exp(-1 / (tau * sr));
            for (let i = pre; i < len; i++) {
              const v = co * c1 - c2;
              c2 = c1;
              c1 = v;
              e *= dc;
              d[i] += v * e;
            }
          });
        }
        return b;
      }
      function fft(re, im, inv) {
        const n = re.length;
        for (let i = 1, j = 0; i < n; i++) {
          let b = n >> 1;
          for (; j & b; b >>= 1) j ^= b;
          j ^= b;
          if (i < j) {
            [re[i], re[j]] = [re[j], re[i]];
            [im[i], im[j]] = [im[j], im[i]];
          }
        }
        for (let l = 2; l <= n; l <<= 1) {
          const a = (inv ? 2 : -2) * Math.PI / l,
            wr = Math.cos(a),
            wi = Math.sin(a);
          for (let i = 0; i < n; i += l) {
            let cr = 1,
              ci = 0;
            for (let j = 0; j < l / 2; j++) {
              const u = i + j,
                v = u + l / 2,
                tr = re[v] * cr - im[v] * ci,
                ti = re[v] * ci + im[v] * cr;
              re[v] = re[u] - tr;
              im[v] = im[u] - ti;
              re[u] += tr;
              im[u] += ti;
              const t = cr * wr - ci * wi;
              ci = cr * wi + ci * wr;
              cr = t;
            }
          }
        }
        if (inv) for (let i = 0; i < n; i++) {
          re[i] /= n;
          im[i] /= n;
        }
      }
      const N = 4096,
        HOP = 1024,
        HANN = (() => {
          const w = new Float32Array(N);
          for (let i = 0; i < N; i++) w[i] = .5 - .5 * Math.cos(2 * Math.PI * i / N);
          return w;
        })();
      async function specSynth(sr, sec, magAt) {
        const W0 = await fftW(sr, sec, magAt);
        if (W0) return W0;
        const len = sr * sec | 0,
          out = new Float32Array(len + N),
          frames = len / HOP | 0,
          re = new Float64Array(N),
          im = new Float64Array(N);
        let last = window.performance.now();
        for (let f = 0; f < frames; f++) {
          if (window.performance.now() - last > 5) {
            await new Promise(r => window.setTimeout(r, 0));
            last = window.performance.now();
          }
          re.fill(0);
          im.fill(0);
          for (let k = 1; k < N / 2; k++) {
            const m = magAt(f, k, k * sr / N, frames);
            if (m <= 0) continue;
            const ph = Math.random() * 6.283;
            re[k] = m * Math.cos(ph);
            im[k] = m * Math.sin(ph);
            re[N - k] = re[k];
            im[N - k] = -im[k];
          }
          fft(re, im, true);
          const o = f * HOP;
          for (let i = 0; i < N; i++) out[o + i] += re[i] * HANN[i];
        }
        return out.subarray(0, len);
      }
      function normalize(a, peak = .9) {
        let p = 0;
        for (let i = 0; i < a.length; i++) p = Math.max(p, Math.abs(a[i]));
        const g = p ? peak / p : 1;
        for (let i = 0; i < a.length; i++) a[i] *= g;
        return a;
      }
      function toBuf(sr, a, b) {
        const buf = new AudioBuffer({
          numberOfChannels: 2,
          length: a.length,
          sampleRate: sr
        });
        buf.copyToChannel(Float32Array.from(a), 0);
        buf.copyToChannel(Float32Array.from(b || a), 1);
        return buf;
      }
      function loopFade(a, fade) {
        const n = a.length,
          o = new Float32Array(n - fade);
        for (let i = 0; i < n - fade; i++) o[i] = a[i];
        for (let i = 0; i < fade; i++) {
          const u = i / fade;
          o[i] = o[i] * Math.sqrt(u) + a[n - fade + i] * Math.sqrt(1 - u);
        }
        return o;
      }
      const tick = () => new Promise(r => window.setTimeout(r, 0));
      function periodic(ctx, amps) {
        const re = new Float32Array(amps.length + 1),
          im = new Float32Array(amps.length + 1);
        amps.forEach((a, i) => im[i + 1] = a);
        return ctx.createPeriodicWave(re, im);
      }
      function hitC(ctx, dest, t, f, amp, dec) {
        const c = ctx.createOscillator(),
          env = ctx.createGain(),
          m = ctx.createOscillator(),
          mg = ctx.createGain(),
          o2 = ctx.createOscillator(),
          g2 = ctx.createGain();
        c.frequency.value = f;
        m.frequency.value = f * 3;
        mg.gain.setValueAtTime(f * 1.1, t);
        mg.gain.setTargetAtTime(0, t, .008 + dec * .02);
        m.connect(mg);
        mg.connect(c.frequency);
        o2.frequency.value = f * 2.76;
        g2.gain.setValueAtTime(.22, t);
        g2.gain.setTargetAtTime(.0001, t, dec * .3);
        o2.connect(g2);
        g2.connect(env);
        c.connect(env);
        env.gain.setValueAtTime(.00001, t);
        env.gain.exponentialRampToValueAtTime(Math.max(.0001, amp), t + .001);
        env.gain.setTargetAtTime(.00001, t + .0012, dec);
        env.connect(dest);
        const end = t + dec * 7 + .01;
        [c, m, o2].forEach(o => {
          o.start(t);
          o.stop(end);
        });
      }
      function hitM(ctx, dest, t, f, amp, dec) {
        [[1, 1, 1], [2.76, .5, .72], [5.4, .26, .5], [8.93, .12, .32], [13.3, .06, .2]].forEach(([r, a, d]) => {
          const o = ctx.createOscillator(),
            g = ctx.createGain();
          o.frequency.value = f * r;
          g.gain.setValueAtTime(.00001, t);
          g.gain.exponentialRampToValueAtTime(Math.max(.0001, amp * a), t + .0012);
          g.gain.setTargetAtTime(.00001, t + .0015, dec * d);
          o.connect(g);
          g.connect(dest);
          o.start(t);
          o.stop(t + dec * d * 7 + .01);
        });
      }
      async function renderBank(sr, report) {
        const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext,
          bank = {},
          pairS = async (sec, fn, loop) => {
            const a = normalize(await specSynth(sr, sec, fn)),
              b = normalize(await specSynth(sr, sec, fn));
            await tick();
            return loop ? toBuf(sr, loopFade(a, sr), loopFade(b, sr)) : toBuf(sr, a, b);
          };
        const dry = new OC(2, sr * 2, sr);
        hitC(dry, dry.destination, .002, D2 * BASE, .9, .3);
        bank.dry = await dry.startRendering();
        const w = new OC(2, sr * 6, sr),
          cv = w.createConvolver();
        cv.buffer = makeIR(w, 5.5, .8, .02);
        const wg = w.createGain();
        wg.gain.value = 1.8;
        cv.connect(wg);
        wg.connect(w.destination);
        const dg = w.createGain();
        dg.gain.value = .3;
        dg.connect(w.destination);
        hitC(w, cv, .002, D2 * BASE, .9, .35);
        hitC(w, dg, .002, D2 * BASE, .9, .35);
        bank.wet = await w.startRendering();
        const rev = new AudioBuffer({
          numberOfChannels: 2,
          length: bank.wet.length,
          sampleRate: sr
        });
        for (let ch = 0; ch < 2; ch++) {
          const s = bank.wet.getChannelData(ch),
            d = rev.getChannelData(ch),
            n = s.length;
          for (let i = 0; i < n; i++) d[i] = s[n - 1 - i];
          const f = sr * .004 | 0;
          for (let i = 0; i < f; i++) d[n - 1 - i] *= i / f;
        }
        bank.rev = rev;
        const shC = new OC(2, sr * 6, sr),
          sc = shC.createConvolver();
        sc.buffer = makeIR(shC, 5, .85, .02);
        const up = shC.createBufferSource(),
          up2 = shC.createBufferSource(),
          ug = shC.createGain(),
          sg = shC.createGain();
        up.buffer = bank.wet;
        up.playbackRate.value = 2;
        up2.buffer = bank.wet;
        up2.playbackRate.value = 4;
        ug.gain.value = .22;
        up.connect(sc);
        up2.connect(ug);
        ug.connect(sc);
        sg.gain.setValueAtTime(0, 0);
        sg.gain.linearRampToValueAtTime(1.7, .6);
        sc.connect(sg);
        sg.connect(shC.destination);
        up.start(0);
        up2.start(0);
        bank.shim = await shC.startRendering();
        await tick();
        report("s51");
        const ref = bank.wet.getChannelData(0),
          re = new Float64Array(N),
          im = new Float64Array(N);
        for (let i = 0; i < N; i++) re[i] = (ref[i + (sr * .01 | 0)] || 0) * HANN[i];
        fft(re, im, false);
        const spec = new Float32Array(N / 2);
        for (let k = 0; k < N / 2; k++) spec[k] = Math.hypot(re[k], im[k]);
        bank.freeze = await pairS(5, W((f, k) => spec[k] * (1 + .35 * Math.sin(f * .07 + k * .21)), {
          spec
        }));
        report("s52");
        const on = new Uint8Array(N / 2);
        bank.scatter = await pairS(5, W((f, k) => {
          if (k === 1) for (let j = 0; j < N / 2; j++) on[j] = Math.random() < .14 ? 1 : on[j] && Math.random() < .6 ? 1 : 0;
          return on[k] ? spec[k] : 0;
        }, {
          on,
          spec
        }));
        report("s53");
        bank.smear = await pairS(5, W((f, k, hz, fr) => {
          const u = f / fr;
          return spec[k] * Math.exp(-u * 3) * Math.exp(-hz / (5200 * (1 - u * .8) + 200));
        }, {
          spec
        }));
        const hz2 = sr / N,
          sv = new Float32Array(N / 2);
        [4, 6, 8, 9, 12, 16, 18, 24, 27, 32, 36, 48, 54, 64, 72].forEach(n => {
          const c = D2 * n / hz2 | 0,
            a = Math.pow(n, -.55);
          for (let d = -1; d <= 1; d++) if (c + d > 0 && c + d < N / 2) sv[c + d] = Math.max(sv[c + d], a * (d ? .4 : 1));
        });
        bank.sieve = await pairS(6, W((f, k) => sv[k] * (.65 + .35 * Math.sin(f * .1 + k * .17)), {
          sv
        }));
        report("s54");
        bank.deep = await pairS(13, W((f, k, hz) => hz < 22 || hz > 260 ? 0 : Math.pow(46 / (hz + 20), 1.3), {}), true);
        bank.air = await pairS(12, W((f, k, hz) => hz < 1400 || hz > 11000 ? 0 : Math.pow(2600 / (hz + 800), 1.1) * (1 + .5 * Math.sin(f * .024 + hz * .002)), {}), true);
        report("s55");
        return bank;
      }
      function masterBus(ctx, input, output) {
        const mk = (type, f, q) => {
          const b = ctx.createBiquadFilter();
          b.type = type;
          b.frequency.value = f;
          if (q != null) b.Q.value = q;
          return b;
        };
        const hp = mk('highpass', 30, .7);
        input.connect(hp);
        const X = 2600,
          lo1 = mk('lowpass', X, .7071),
          lo2 = mk('lowpass', X, .7071),
          hi1 = mk('highpass', X, .7071),
          hi2 = mk('highpass', X, .7071);
        const harsh = ctx.createDynamicsCompressor(),
          trim = ctx.createGain(),
          sum = ctx.createGain();
        harsh.knee.value = 8;
        harsh.attack.value = .001;
        harsh.release.value = .07;
        hp.connect(lo1);
        lo1.connect(lo2);
        lo2.connect(sum);
        hp.connect(hi1);
        hi1.connect(hi2);
        hi2.connect(harsh);
        harsh.connect(trim);
        trim.connect(sum);
        const b1 = mk('peaking', 3300, 1),
          b2 = mk('peaking', 5600, 1.2),
          sh = mk('highshelf', 9000);
        sum.connect(b1);
        b1.connect(b2);
        b2.connect(sh);
        const lim = ctx.createDynamicsCompressor();
        lim.threshold.value = -8;
        lim.knee.value = 2;
        lim.ratio.value = 20;
        lim.attack.value = .001;
        lim.release.value = .12;
        sh.connect(lim);
        const clip = ctx.createWaveShaper(),
          c = new Float32Array(2049);
        for (let i = 0; i < 2049; i++) {
          const x = i / 1024 - 1,
            a = Math.abs(x),
            o = a < .7 ? a : .7 + .276 * Math.tanh((a - .7) / .276);
          c[i] = Math.sign(x) * o;
        }
        clip.curve = c;
        clip.oversample = '2x';
        lim.connect(clip);
        clip.connect(output);
        function apply() {
          const on = P.bus ? 1 : 0,
            s = P.soft * on,
            thr = -22 - 16 * s,
            ratio = on ? 1 + 5 * s : 1,
            mu = -(thr - thr / ratio) * .6;
          harsh.threshold.value = thr;
          harsh.ratio.value = ratio;
          trim.gain.value = Math.pow(10, -mu / 20);
          b1.gain.value = -5 * s;
          b2.gain.value = -4 * s;
          sh.gain.value = -4 * s;
        }
        apply();
        return {
          apply
        };
      }
      function engine(ctx, output, bankIn, onChain, onArc) {
        let bank = bankIn;
        const master = ctx.createGain();
        master.gain.value = .523;
        const bus = masterBus(ctx, master, output);
        const scene = ctx.createGain();
        scene.gain.value = 0;
        scene.connect(master);
        const hall = ctx.createGain(),
          hN = ctx.createConvolver(),
          hT = ctx.createConvolver();
        hN.buffer = makeIR(ctx, 5.5, .7, .03);
        hT.buffer = makeTunedIR(ctx, 5.5);
        const nG = ctx.createGain(),
          tG = ctx.createGain();
        hall.connect(nG);
        hall.connect(tG);
        nG.connect(hN);
        tG.connect(hT);
        const wet = ctx.createGain(),
          duck = ctx.createGain();
        wet.gain.value = 1;
        const revG = ctx.createGain();
        P.revG = revG;
        hN.connect(revG);
        hT.connect(revG);
        revG.connect(wet);
        wet.connect(duck);
        const spl = ctx.createChannelSplitter(2),
          mrg = ctx.createChannelMerger(2),
          twL = ctx.createGain(),
          twR = ctx.createGain(),
          lL = ctx.createOscillator(),
          lR = ctx.createOscillator(),
          dL = ctx.createGain(),
          dR = ctx.createGain();
        lL.frequency.value = 9.1;
        lR.frequency.value = 12.7;
        lL.connect(dL);
        lR.connect(dR);
        dL.connect(twL.gain);
        dR.connect(twR.gain);
        lL.start();
        lR.start();
        duck.connect(spl);
        spl.connect(twL, 0);
        spl.connect(twR, 1);
        twL.connect(mrg, 0, 0);
        twR.connect(mrg, 0, 1);
        mrg.connect(scene);
        const texBus = ctx.createGain();
        texBus.connect(scene);
        const exIn = ctx.createGain(),
          ex1 = ctx.createBiquadFilter(),
          ex2 = ctx.createBiquadFilter(),
          exD = ctx.createGain(),
          exS = ctx.createWaveShaper(),
          exO = ctx.createGain();
        ex1.type = 'highpass';
        ex1.frequency.value = 2800;
        ex1.Q.value = -3;
        ex2.type = 'highpass';
        ex2.frequency.value = 4200;
        ex2.Q.value = -3;
        exD.gain.value = 7;
        {
          const c = new Float32Array(1024);
          for (let i = 0; i < 1024; i++) {
            const v = i / 511.5 - 1;
            c[i] = Math.tanh(2.5 * v);
          }
          exS.curve = c;
          exS.oversample = '2x';
        }
        exO.gain.value = 0;
        texBus.connect(exIn);
        exIn.connect(ex1);
        ex1.connect(exD);
        exD.connect(exS);
        exS.connect(ex2);
        ex2.connect(exO);
        exO.connect(scene);
        const chainC = ctx.createDynamicsCompressor(),
          chainT = ctx.createGain();
        chainC.threshold.value = -26;
        chainC.knee.value = 6;
        chainC.ratio.value = 8;
        chainC.attack.value = .003;
        chainC.release.value = .15;
        chainT.gain.value = Math.pow(10, -(-(-26 + 26 / 8) * .6) / 20) * 1.3 * D7;
        chainC.connect(chainT);
        chainT.connect(texBus);
        const chS = ctx.createGain();
        chS.gain.value = .6;
        chainT.connect(chS);
        chS.connect(hall);
        const lay = {},
          layerGain = (id, dest) => {
            const g = ctx.createGain();
            g.gain.value = 0;
            g.connect(dest);
            lay[id] = g;
            return g;
          };
        const humOut = layerGain('horizon', texBus),
          humEnv = ctx.createGain();
        humEnv.gain.value = 0;
        const humLp = ctx.createBiquadFilter();
        humLp.type = 'lowpass';
        humLp.frequency.value = 900;
        const peakH = ctx.createBiquadFilter();
        peakH.type = 'peaking';
        peakH.frequency.value = 420;
        peakH.Q.value = .6;
        peakH.gain.value = 0;
        humLp.connect(peakH);
        peakH.connect(humOut);
        const hS = ctx.createGain();
        hS.gain.value = .42;
        humOut.connect(hS);
        hS.connect(hall);
        const pwM = periodic(ctx, [1, .25, .5, .1, .3, .08, .18]),
          humO = [[4, 1, -2], [6, .75, 2], [8, .6, -1.5], [9, .42, 1], [12, .3, -1]].map(([k, a, det]) => {
            const o = ctx.createOscillator(),
              g = ctx.createGain();
            o.frequency.value = D2 * k;
            o.detune.value = det;
            g.gain.value = a;
            o.connect(g);
            g.connect(humEnv);
            o.start();
            return o;
          });
        const useWave = on => humO.forEach(o => {
          if (on) o.setPeriodicWave(pwM);else o.type = 'sine';
        });
        useWave(P.on.fourier);
        const deepOut = layerGain('deep', scene),
          deepLp = ctx.createBiquadFilter();
        deepLp.type = 'lowpass';
        deepLp.frequency.value = 140;
        const pulOut = layerGain('pulsar', texBus),
          pulEnv = ctx.createGain();
        pulEnv.gain.value = 0;
        const pulO = ctx.createOscillator();
        pulO.frequency.value = D2 * 2;
        pulO.connect(pulEnv);
        pulO.start();
        const airOut = layerGain('solar', hall),
          airB = ctx.createBiquadFilter();
        airB.type = 'bandpass';
        airB.Q.value = 1.1;
        airB.frequency.value = 3200;
        const airD = ctx.createGain();
        airD.gain.value = .5;
        airOut.connect(airD);
        airD.connect(texBus);
        const LD = [];
        const layDop = (inp, out, mono, a, b, s1, s2, pa) => {
          const d = ctx.createDelay(.5);
          d.delayTime.value = .36;
          inp.connect(d);
          let last = d,
            pn = null;
          if (ctx.createStereoPanner) {
            pn = ctx.createStereoPanner();
            d.connect(pn);
            last = pn;
            if (mono) {
              const m = ctx.createGain();
              m.gain.value = Math.SQRT2;
              pn.connect(m);
              last = m;
            }
          }
          last.connect(out);
          LD.push({
            d,
            pn,
            a,
            b,
            s1,
            s2,
            pa,
            next: 0
          });
        };
        layDop(humEnv, humLp, true, 8, 16, .008, .025, .45);
        layDop(deepLp, deepOut, false, 6, 14, .02, .05, .15);
        layDop(pulEnv, pulOut, true, 5, 12, .02, .06, .6);
        layDop(airB, airOut, false, 6, 14, .02, .06, .7);
        let started = false;
        const startBeds = () => {
          if (started || !bank) return;
          started = true;
          const s = ctx.createBufferSource();
          s.buffer = bank.air;
          s.loop = true;
          s.connect(airB);
          s.start();
          const d = ctx.createBufferSource();
          d.buffer = bank.deep;
          d.loop = true;
          d.connect(deepLp);
          d.start();
        };
        const st = {};
        function reset(t) {
          [humEnv].forEach(g => {
            g.gain.cancelScheduledValues(t);
            g.gain.setValueAtTime(0, t);
          });
          Object.assign(st, {
            t0: t,
            nextCtl: t,
            nextHum: t + .2,
            nextPul: t + 6,
            nextEv: t + rnd(9, 11),
            nextUi: t + rnd(10, 12),
            chordI: 0,
            chord: null,
            chordHome: true,
            chordR: 4,
            la: 0,
            nextLane: t + .2,
            laneLast: null,
            laneBag: [],
            laneN: 3,
            humEnd: 0,
            puEnd: 0,
            pu: null,
            nextHorn: t + rnd(20, 30),
            nextE: {
              brass: t + rnd(14, 26),
              timp: t + rnd(18, 30),
              trem: t + rnd(25, 40)
            },
            arcFrom: .35,
            arcTo: .85,
            arcT0: t,
            arcT1: t + rnd(30, 55),
            flip: 1
          });
          LD.forEach(l => {
            l.d.delayTime.cancelScheduledValues(t);
            l.d.delayTime.setValueAtTime(.36, t);
            if (l.pn) {
              l.pn.pan.cancelScheduledValues(t);
              l.pn.pan.setValueAtTime(0, t);
            }
            l.next = t + rnd(4, 20);
          });
          scene.gain.cancelScheduledValues(t);
          scene.gain.setValueAtTime(.0001, t);
          scene.gain.exponentialRampToValueAtTime(1, t + (P.fadeT || 8));
        }
        function leave(t, len = 6) {
          scene.gain.cancelScheduledValues(t);
          scene.gain.setTargetAtTime(.0001, t, len / 4);
        }
        function arc(t) {
          if (!P.on.arc) return .6;
          while (t > st.arcT1) {
            const up = st.arcTo < .55;
            st.arcFrom = st.arcTo;
            st.arcTo = up ? rnd(.7, 1) : rnd(.2, .45);
            st.arcT0 = st.arcT1;
            st.arcT1 = st.arcT0 + rnd(28, 60);
          }
          const u = Math.max(0, Math.min(1, (t - st.arcT0) / (st.arcT1 - st.arcT0)));
          return st.arcFrom + (st.arcTo - st.arcFrom) * (.5 - .5 * Math.cos(Math.PI * u));
        }
        const panNext = () => {
          if (Math.random() < .75) st.flip = -st.flip;
          return st.flip * rnd(.25, .95);
        };
        const curve = (g, t, rise, hold, fall, peak) => {
          const len = rise + hold + fall,
            c = new Float32Array(96);
          for (let i = 0; i < 96; i++) {
            const x = i / 95 * len,
              v = x < rise ? x / rise : x < rise + hold ? 1 : 1 - (x - rise - hold) / fall;
            c[i] = peak * Math.pow(.5 - .5 * Math.cos(Math.PI * Math.max(0, v)), 1.2);
          }
          g.gain.setValueCurveAtTime(c, t, len);
          return len;
        };
        const pan = (src, p, dests) => {
          let out = src;
          if (ctx.createStereoPanner) {
            const n = ctx.createStereoPanner();
            n.pan.value = p;
            if (P.on.wander && st.t != null) {
              const fast = Math.random() < .35;
              n.pan.setValueAtTime(p, st.t);
              n.pan.linearRampToValueAtTime(fast ? -p * rnd(.5, 1) : Math.max(-1, Math.min(1, p * rnd(-.6, .6))), st.t + (fast ? rnd(.15, .9) : rnd(3, 7)));
            }
            src.connect(n);
            out = n;
          }
          dests.forEach(([d, g]) => {
            const a = ctx.createGain();
            a.gain.value = g;
            out.connect(a);
            a.connect(st.dop && (d === texBus || d === hall || d === chainC) ? st.dop(d) : d);
          });
        };
        function play(t, buf, rate, off, dur, amp, p, dests, fi, fo) {
          const s = ctx.createBufferSource(),
            g = ctx.createGain();
          s.buffer = buf;
          s.playbackRate.value = rate;
          if (fi || fo) {
            g.gain.setValueAtTime(fi ? .0001 : amp, t);
            if (fi) g.gain.linearRampToValueAtTime(amp, t + fi);
            g.gain.setValueAtTime(amp, t + Math.max(fi || 0, dur - (fo || 0)));
            if (fo) g.gain.linearRampToValueAtTime(.0001, t + dur);
          } else g.gain.value = amp;
          s.connect(g);
          pan(g, p, dests);
          s.start(t, off);
          s.stop(t + dur + .02);
          return s;
        }
        const SHORT = new Set(['signal', 'answer', 'sparkle', 'probe', 'rustle', 'tick', 'sand', 'blip', 'key', 'relay', 'stutter', 'chirp']);
        function makeDop(t, id) {
          const sh = SHORT.has(id),
            span = sh ? rnd(.5, 2.2) : rnd(2.5, 7),
            str = sh ? rnd(.03, .1) : rnd(.02, .08),
            m = Math.random(),
            cf = m < .6 ? rnd(.25, .65) : m < .8 ? rnd(1.05, 1.4) : rnd(-.4, -.05),
            dir = Math.random() < .5 ? 1 : -1,
            b = span * rnd(.05, .2),
            n = 256,
            dl = new Float32Array(n),
            gn = new Float32Array(n),
            lf = new Float32Array(n),
            pn = new Float32Array(n);
          let mx = 0;
          for (let i = 0; i < n; i++) {
            const x = (i / (n - 1) - cf) * span,
              r = Math.hypot(x, b),
              near = 1 / (1 + Math.pow(x / (span * .32), 2));
            dl[i] = .004 + str * r;
            mx = Math.max(mx, dl[i]);
            gn[i] = .5 + .5 * near;
            lf[i] = 3500 + 15000 * near;
            pn[i] = dir * .85 * x / r;
          }
          const units = new Map();
          return dest => {
            if (units.has(dest)) return units.get(dest);
            const inp = ctx.createGain(),
              d = ctx.createDelay(mx + .02),
              lp = ctx.createBiquadFilter(),
              g = ctx.createGain();
            d.delayTime.value = dl[0];
            d.delayTime.setValueCurveAtTime(dl, t, span);
            lp.type = 'lowpass';
            lp.frequency.value = lf[0];
            lp.frequency.setValueCurveAtTime(lf, t, span);
            g.gain.value = gn[0];
            g.gain.setValueCurveAtTime(gn, t, span);
            inp.connect(d);
            d.connect(lp);
            lp.connect(g);
            if (ctx.createStereoPanner) {
              const p = ctx.createStereoPanner();
              p.pan.value = pn[0];
              p.pan.setValueCurveAtTime(pn, t, span);
              g.connect(p);
              p.connect(dest);
            } else g.connect(dest);
            units.set(dest, inp);
            return inp;
          };
        }
        function fire(id, t) {
          st.t = t;
          st.dop = P.on.doppler && Math.random() < P.dopP ? makeDop(t, id) : null;
          DO[id](t);
          st.dop = null;
        }
        function layerSweep(l, t) {
          const span = rnd(l.a, l.b),
            n = 256,
            xe = span / 2,
            b = span * rnd(.08, .2),
            re = Math.hypot(xe, b),
            str = Math.min(rnd(l.s1, l.s2), .34 / re),
            dir = Math.random() < .5 ? 1 : -1,
            dl = new Float32Array(n),
            pn = new Float32Array(n);
          for (let i = 0; i < n; i++) {
            const u = i / (n - 1),
              x = (u - .5) * span,
              w = Math.pow(Math.sin(Math.PI * u), 2);
            dl[i] = .36 - str * (re - Math.hypot(x, b)) * w;
            pn[i] = dir * l.pa * Math.sin(2 * Math.PI * u) * Math.sin(Math.PI * u);
          }
          dl[0] = dl[n - 1] = .36;
          pn[0] = pn[n - 1] = 0;
          l.d.delayTime.setValueCurveAtTime(dl, t, span);
          if (l.pn) l.pn.pan.setValueCurveAtTime(pn, t, span);
          return span;
        }
        const T = () => P.tex / .6,
          S = () => P.low / .6,
          lvlB = id => (E.find(e => e[0] === id) || [0, 0, 0, 0])[3];
        const lvl = id => {
          const e = E.find(x => x[0] === id);
          return lvlB(id) * (e && (e[4] === 'layer' || e[4] === 'epic') ? MIXK.rice : MIXK.dish);
        };
        const duckAt = t => {
          if (P.on.duck) {
            duck.gain.setTargetAtTime(.62, t, .07);
            duck.gain.setTargetAtTime(1, t + .2, .7);
          }
        };
        const shim = (t, k, p) => {
          if (P.on.shimmer && Math.random() < .4) play(t + .1, bank.shim, Math.min(2, k / BASE), 0, 4, .1 * D7 * S(), -p * .6, [[texBus, .7], [hall, .2]], .5, 1.4);
        };
        const gOut = (p, d, h) => {
          const g = ctx.createGain();
          pan(g, p, [[texBus, d], [hall, h]]);
          return g;
        };
        const MODS = {
          "s56": (t, d) => {
            const f = ctx.createBiquadFilter();
            f.type = 'lowpass';
            f.Q.value = rnd(2, 7);
            f.frequency.setValueAtTime(rnd(90, 500), t);
            f.frequency.exponentialRampToValueAtTime(rnd(700, 2400), t + d * .5);
            f.frequency.exponentialRampToValueAtTime(rnd(90, 400), t + d);
            return [f, f];
          },
          "s57": (t, d) => {
            const f = ctx.createBiquadFilter();
            f.type = 'bandpass';
            f.Q.value = rnd(3, 10);
            f.frequency.setValueAtTime(D2 * pick([3, 4, 6, 8]), t);
            f.frequency.exponentialRampToValueAtTime(D2 * pick([12, 16, 19, 24]), t + d);
            return [f, f];
          },
          "s58": () => {
            const a = ctx.createGain(),
              s = ctx.createWaveShaper(),
              b = ctx.createGain(),
              c = new Float32Array(512);
            for (let i = 0; i < 512; i++) {
              const v = i / 255.5 - 1;
              c[i] = Math.tanh(2.6 * v);
            }
            s.curve = c;
            a.gain.value = rnd(2, 5);
            b.gain.value = .5;
            a.connect(s);
            s.connect(b);
            return [a, b];
          },
          "s26": (t, d) => {
            const g = ctx.createGain(),
              o = ctx.createOscillator();
            g.gain.value = 0;
            o.frequency.value = D2 * pick([2, 3, 4, 6, 8]);
            o.connect(g.gain);
            o.start(t);
            o.stop(t + d + 1);
            return [g, g];
          },
          "s59": (t, d) => {
            const g = ctx.createGain(),
              o = ctx.createOscillator(),
              a = ctx.createGain();
            g.gain.value = .6;
            a.gain.value = .5;
            o.frequency.setValueAtTime(rnd(1.5, 5), t);
            o.frequency.linearRampToValueAtTime(rnd(5, 16), t + d);
            o.connect(a);
            a.connect(g.gain);
            o.start(t);
            o.stop(t + d + 1);
            return [g, g];
          },
          "s60": (t, d) => {
            const i = ctx.createGain(),
              x = ctx.createDelay(1),
              fb = ctx.createGain(),
              lp = ctx.createBiquadFilter(),
              o = ctx.createGain();
            x.delayTime.value = pick([.14, .21, .31, .42]);
            fb.gain.setValueAtTime(rnd(.35, .6), t);
            fb.gain.setValueAtTime(0, t + .75);
            lp.type = 'lowpass';
            lp.frequency.value = 1600;
            i.connect(o);
            {
              const sd = ctx.createGain();
              sd.gain.setValueAtTime(1, t);
              sd.gain.setValueAtTime(0, t + .75);
              i.connect(sd);
              sd.connect(x);
            }
            x.connect(lp);
            lp.connect(fb);
            fb.connect(x);
            lp.connect(o);
            return [i, o];
          },
          "s61": (t, d) => {
            const g = ctx.createGain();
            g.gain.setValueAtTime(1, t);
            let x = t;
            while (x < t + d) {
              x += rnd(.08, .32);
              g.gain.setTargetAtTime(Math.random() < .45 ? .04 : 1, x, .006);
            }
            return [g, g];
          },
          "s62": (t, d) => {
            if (!ctx.createStereoPanner) {
              const g = ctx.createGain();
              return [g, g];
            }
            const p = ctx.createStereoPanner(),
              s = Math.random() < .5 ? 1 : -1;
            p.pan.setValueAtTime(-s * .8, t);
            p.pan.linearRampToValueAtTime(s * .8, t + d);
            return [p, p];
          }
        };
        const DO = {
          signal(t) {
            const k = pick([24, 32, 36, 48]),
              n = pick([1, 2, 3, 3, 5]),
              p = panNext();
            let tt = t;
            for (let i = 0; i < n; i++) {
              hitC(ctx, gOut(p, .7, .7), tt, D2 * k, .075 * lvl('signal') * S(), rnd(.05, .12));
              tt += pick([.14, .14, .28]);
            }
            duckAt(t);
            shim(t, k, p);
            return tt - t;
          },
          rise(t) {
            const pair = pick([[7, 9], [6, 8], [8, 12], [9, 12], [12, 16], [16, 24]]),
              d = rnd(1.6, 3.4),
              o = ctx.createOscillator(),
              g = ctx.createGain();
            o.setPeriodicWave(pwM);
            o.frequency.setValueAtTime(D2 * pair[0], t);
            o.frequency.exponentialRampToValueAtTime(D2 * pair[1], t + d);
            curve(g, t, d * .4, d * .2, d * .4, .05 * lvl('rise') * S());
            o.connect(g);
            pan(g, panNext() * .6, [[texBus, .7], [hall, .8]]);
            o.start(t);
            o.stop(t + d + .05);
            return d;
          },
          answer(t) {
            const p = panNext();
            const k = pick([16, 18, 24]);
            hitC(ctx, gOut(p, .5, .9), t, D2 * k, .07 * lvl('answer') * S(), .25);
            hitC(ctx, gOut(-p, .15, 1.2), t + rnd(1, 1.9), D2 * k * 1.5, .05 * lvl('answer') * S(), .5);
            return 2.2;
          },
          ascent(t) {
            const seq = pick([[4, 6, 8, 9, 12], [6, 8, 9, 12, 16], [8, 9, 12, 16, 18], [4, 5, 6, 8, 10, 12]]),
              out = gOut(0, .7, .8);
            let tt = t;
            seq.forEach((k, i) => {
              const o = ctx.createOscillator(),
                g = ctx.createGain(),
                d = rnd(.9, 1.6),
                a = .055 * lvl('ascent') * S() * (.7 + .3 * i / seq.length);
              o.setPeriodicWave(pwM);
              o.frequency.value = D2 * k;
              curve(g, tt, .25, .15, d, a);
              o.connect(g);
              pan(g, -.7 + 1.4 * i / (seq.length - 1), [[out, 1]]);
              o.start(tt);
              o.stop(tt + d + .5);
              tt += rnd(.34, .6);
            });
            return tt - t + 1;
          },
          hope(t) {
            const seq = pick([[5, 6], [4, 6], [6, 8], [8, 9]]);
            seq.forEach((k, i) => {
              const tt = t + i * rnd(.8, 1.2),
                f = D2 * k,
                o = [-3, 3].map(det => {
                  const x = ctx.createOscillator();
                  x.type = 'triangle';
                  x.frequency.value = f;
                  x.detune.value = det;
                  return x;
                }),
                lp = ctx.createBiquadFilter(),
                g = ctx.createGain(),
                d = rnd(1.8, 3);
              lp.type = 'lowpass';
              lp.frequency.value = Math.min(3200, f * 4);
              curve(g, tt, .3, .3, d, .085 * lvl('hope') * T());
              o.forEach(x => {
                x.connect(lp);
                x.start(tt);
                x.stop(tt + d + .8);
              });
              lp.connect(g);
              pan(g, panNext() * .5, [[texBus, .8], [hall, .6]]);
            });
            return 3;
          },
          sparkle(t) {
            const n = 1 + Math.floor(Math.random() * 3);
            for (let i = 0; i < n; i++) hitC(ctx, gOut(panNext(), .35, 1), t + i * rnd(.1, .4), D2 * pick([48, 54, 60, 64, 72, 80, 96]), .05 * lvl('sparkle') * S(), rnd(.1, .35));
            return 0;
          },
          probe(t) {
            const n = 5 + Math.floor(Math.random() * 14);
            let tt = t;
            const set = pick([[32, 48, 64], [36, 54, 72], [48, 64, 96]]),
              p = panNext();
            for (let i = 0; i < n; i++) {
              const o = ctx.createOscillator(),
                g = ctx.createGain(),
                d = rnd(.018, .05);
              o.frequency.value = D2 * pick(set);
              g.gain.setValueAtTime(.022 * lvl('probe') * T(), tt);
              g.gain.setValueAtTime(0, tt + d);
              o.connect(g);
              pan(g, p, [[texBus, .7], [hall, .3]]);
              o.start(tt);
              o.stop(tt + d + .01);
              tt += d + pick([.02, .04, .09]);
            }
            return tt - t;
          },
          scan(t) {
            const d = rnd(3, 6),
              s = ctx.createBufferSource(),
              f = ctx.createBiquadFilter(),
              g = ctx.createGain(),
              a = pick([900, 1400]),
              b = pick([3000, 4200]);
            s.buffer = bank.air;
            s.loop = true;
            f.type = 'bandpass';
            f.Q.value = rnd(10, 22);
            f.frequency.setValueAtTime(a, t);
            f.frequency.exponentialRampToValueAtTime(b, t + d * .5);
            f.frequency.exponentialRampToValueAtTime(a, t + d);
            curve(g, t, d * .25, d * .5, d * .25, .65 * lvl('scan') * T());
            s.connect(f);
            f.connect(g);
            pan(g, panNext() * .7, [[texBus, .6], [hall, .7]]);
            s.start(t, rnd(0, 8));
            s.stop(t + d + .1);
            return d * .7;
          },
          aurora(t) {
            const d = rnd(5, 9),
              f = D2 * pick([8, 9, 12]),
              c = ctx.createOscillator(),
              m = ctx.createOscillator(),
              mg = ctx.createGain(),
              g = ctx.createGain();
            c.frequency.value = f;
            m.frequency.value = f * 1.5;
            mg.gain.setValueAtTime(f * .05, t);
            mg.gain.linearRampToValueAtTime(f * .8, t + d * .5);
            mg.gain.linearRampToValueAtTime(f * .05, t + d);
            m.connect(mg);
            mg.connect(c.frequency);
            curve(g, t, d * .45, d * .1, d * .45, .05 * lvl('aurora') * T());
            c.connect(g);
            pan(g, panNext() * .7, [[texBus, .5], [hall, 1]]);
            c.start(t);
            m.start(t);
            c.stop(t + d + .05);
            m.stop(t + d + .05);
            return d * .6;
          },
          revC(t) {
            const k = pick([16, 24, 32, 48]),
              rate = k / BASE,
              sw = rnd(1.2, 3),
              off = bank.rev.duration - sw * rate;
            play(t, bank.rev, rate, Math.max(0, off), sw, .08 * lvl('revC') * T(), panNext(), [[texBus, .9], [hall, .25]]);
            return sw;
          },
          freeze(t) {
            const d = rnd(2.5, 4);
            play(t, bank.freeze, pick([1, .75, .5, 1.5]), rnd(0, 1), d, .1 * lvl('freeze') * T(), panNext() * .7, [[texBus, .8], [hall, .5]], 1, 1.4);
            return d * .6;
          },
          scatter(t) {
            const d = rnd(2, 4);
            play(t, bank.scatter, pick([1, .75, .5]), rnd(0, 1), d, .11 * lvl('scatter') * T(), panNext() * .7, [[texBus, .8], [hall, .5]], .8, 1.2);
            return d * .6;
          },
          sieve(t) {
            const d = rnd(3, 5);
            play(t, bank.sieve, 1, rnd(0, .5), d, .1 * lvl('sieve') * T(), panNext() * .6, [[texBus, .8], [hall, .5]], 1.2, 1.8);
            return d * .6;
          },
          smear(t) {
            play(t, bank.smear, pick([1, .75, .5]), 0, 4.6, .12 * lvl('smear') * T(), panNext() * .5, [[texBus, .8], [hall, .4]], .03, 1.4);
            return 3;
          },
          chain(t) {
            const src = pick([["s14", bank.wet], ["s63", bank.rev], ["s64", bank.freeze], ["s65", bank.scatter], ["s66", bank.sieve], ["s67", bank.smear]]),
              d = rnd(2, 4.5),
              names = Object.keys(MODS).sort(() => Math.random() - .5).slice(0, 2 + Math.floor(Math.random() * 3)),
              s = ctx.createBufferSource(),
              g = ctx.createGain();
            s.buffer = src[1];
            s.playbackRate.value = pick([.5, .75, 1, 1, 1.5, 2]);
            curve(g, t, .08 + d * .25, d * .2, d * .55, .24 * lvl('chain') * T());
            s.connect(g);
            let last = g;
            names.forEach(n => {
              const [a, b] = MODS[n](t, d);
              last.connect(a);
              last = b;
            });
            pan(last, panNext() * .5, [[chainC, 1]]);
            s.start(t, src[1] === bank.rev ? Math.max(0, src[1].duration - d * s.playbackRate.value) : rnd(0, .6));
            s.stop(t + d + .1);
            if (onChain) onChain(t, src[0] + ' → ' + names.join(' → ') + "s68");
            return d;
          }
        };
        const gr = (t, f, q, d, a, p, wet) => {
          const s = ctx.createBufferSource(),
            bp = ctx.createBiquadFilter(),
            g = ctx.createGain();
          s.buffer = bank.air;
          bp.type = 'bandpass';
          bp.frequency.value = f;
          bp.Q.value = q;
          g.gain.setValueAtTime(.00001, t);
          g.gain.linearRampToValueAtTime(a, t + Math.max(.0008, d * .15));
          g.gain.exponentialRampToValueAtTime(.00001, t + d);
          s.connect(bp);
          bp.connect(g);
          pan(g, p, wet ? [[texBus, 1], [hall, wet]] : [[texBus, 1]]);
          s.start(t, rnd(0, 10));
          s.stop(t + d + .01);
        };
        const tone = (t, f, f2, d, a, p, wet, type) => {
          const o = ctx.createOscillator(),
            g = ctx.createGain();
          o.type = type || 'sine';
          o.frequency.setValueAtTime(f, t);
          if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d * .6);
          g.gain.setValueAtTime(.00001, t);
          g.gain.linearRampToValueAtTime(a, t + .002);
          g.gain.exponentialRampToValueAtTime(.00001, t + d);
          o.connect(g);
          pan(g, p, wet ? [[texBus, 1], [hall, wet]] : [[texBus, 1]]);
          o.start(t);
          o.stop(t + d + .01);
        };
        const wetPick = () => pick([0, 0, 0, .2, .6]);
        Object.assign(DO, {
          rustle(t) {
            const d = rnd(.4, 1.6),
              n = 8 + Math.floor(Math.random() * 24),
              c = panNext() * .7,
              wet = wetPick(),
              fc = rnd(2600, 5200);
            for (let i = 0; i < n; i++) {
              const u = Math.random(),
                e = Math.pow(Math.sin(Math.PI * u), 1.5);
              gr(t + u * d, fc * rnd(.7, 1.5), rnd(1.5, 4), rnd(.012, .05), .05 * lvl('rustle') * T() * e * rnd(.4, 1), c + rnd(-.25, .25), wet);
            }
          },
          tick(t) {
            const n = 2 + Math.floor(Math.random() * 8),
              p = panNext(),
              wet = wetPick();
            let tt = t;
            for (let i = 0; i < n; i++) {
              gr(tt, rnd(3800, 8000), 6, rnd(.002, .006), .2 * lvl('tick') * T() * rnd(.4, 1), p, wet);
              tt += pick([.02, .035, .06, .11]);
            }
          },
          sand(t) {
            const d = rnd(.3, 1.1),
              s = ctx.createBufferSource(),
              bp = ctx.createBiquadFilter(),
              g = ctx.createGain(),
              a = .05 * lvl('sand') * T();
            s.buffer = bank.air;
            s.loop = true;
            bp.type = 'bandpass';
            bp.frequency.value = rnd(3800, 6500);
            bp.Q.value = 1.6;
            let tt = t;
            g.gain.setValueAtTime(0, t);
            while (tt < t + d) {
              const u = (tt - t) / d,
                v = Math.random() < .6 ? a * Math.sin(Math.PI * u) * rnd(.4, 1) : 0;
              g.gain.setTargetAtTime(v, tt, .002);
              tt += rnd(.012, .035);
            }
            g.gain.setTargetAtTime(0, t + d, .004);
            s.connect(bp);
            bp.connect(g);
            pan(g, panNext() * .8, [[texBus, 1]]);
            s.start(t, rnd(0, 8));
            s.stop(t + d + .05);
          },
          blip(t) {
            const p = panNext(),
              wet = wetPick(),
              k = pick([48, 54, 64, 72, 81, 96]),
              a = .022 * lvl('blip') * T();
            tone(t, D2 * k, 0, rnd(.05, .09), a, p, wet);
            if (Math.random() < .45) tone(t + rnd(.07, .13), D2 * k * pick([4 / 3, 3 / 2, 9 / 8, 3 / 4]), 0, rnd(.05, .1), a * .7, p, wet);
          },
          key(t) {
            const n = 2 + Math.floor(Math.random() * 5),
              p = panNext();
            let tt = t;
            for (let i = 0; i < n; i++) {
              const f = rnd(1100, 1700);
              tone(tt, f, f * .55, rnd(.018, .03), .035 * lvl('key') * T() * rnd(.6, 1), p + rnd(-.1, .1), 0);
              tt += pick([.07, .09, .13, .2, .31]);
            }
          },
          relay(t) {
            const p = panNext(),
              f = rnd(900, 1800),
              a = .28 * lvl('relay') * T();
            gr(t, f, 9, .008, a, p, 0);
            gr(t + rnd(.02, .06), f * rnd(1.1, 1.4), 9, .006, a * .55, p, wetPick());
          },
          stutter(t) {
            const src = pick([bank.scatter, bank.freeze, bank.sieve]),
              off = rnd(.3, 3),
              len = rnd(.008, .025),
              n = 3 + Math.floor(Math.random() * 7),
              rate = pick([.75, 1, 1.5, 2]),
              p = panNext();
            let tt = t;
            for (let i = 0; i < n; i++) {
              const s = ctx.createBufferSource(),
                g = ctx.createGain(),
                a = .09 * lvl('stutter') * T() * (1 - i / n * .7);
              s.buffer = src;
              s.playbackRate.value = rate;
              g.gain.setValueAtTime(.00001, tt);
              g.gain.linearRampToValueAtTime(a, tt + .0015);
              g.gain.setValueAtTime(a, tt + len - .002);
              g.gain.linearRampToValueAtTime(.00001, tt + len);
              s.connect(g);
              pan(g, p, [[texBus, 1]]);
              s.start(tt, off);
              s.stop(tt + len + .002);
              tt += len * pick([1.2, 1.6, 2.4]);
            }
          },
          chirp(t) {
            const p = panNext(),
              wet = wetPick(),
              up = Math.random() < .5,
              lo = rnd(1800, 3200),
              hi = rnd(4200, 7000),
              a = .016 * lvl('chirp') * T();
            tone(t, up ? lo : hi, up ? hi : lo, rnd(.03, .09), a, p, wet);
            if (Math.random() < .35) tone(t + rnd(.08, .16), up ? hi : lo, up ? lo : hi, rnd(.03, .07), a * .6, -p, wet);
          }
        });
        const D3 = D2 * 2,
          G = () => Math.max(.001, P.grand / .6),
          CA = [[1, 1.5, 2, 2.5, 3], [2 / 3, 1, 4 / 3, 5 / 3, 2, 8 / 3], [5 / 6, 5 / 4, 5 / 3, 2, 5 / 2], [3 / 4, 9 / 8, 3 / 2, 15 / 8, 9 / 4]],
          HRC = [4, 5.333, 3.333, 3],
          VO = [1, 1.5, 2, 2.25, 3],
          LANE = ['strings', 'horizon', 'choir'],
          EPC = [['brass', 30, 55], ['timp', 30, 60], ['trem', 45, 80]];
        const peakP = ctx.createBiquadFilter(),
          padD = ctx.createGain(),
          padW = ctx.createGain();
        peakP.type = 'peaking';
        peakP.frequency.value = 420;
        peakP.Q.value = .6;
        peakP.gain.value = 0;
        peakP.connect(padD);
        peakP.connect(padW);
        padD.gain.value = .5;
        padW.gain.value = 1.05;
        padD.connect(scene);
        padW.connect(hall);
        const shelfP = peakP;
        const setHum = (t, r) => humO.forEach((o, i) => o.frequency.setValueAtTime(D2 * r * VO[i], t));
        const nextChord = () => {
          const ix = st.chordI++ % CA.length;
          st.chord = CA[ix];
          st.chordHome = ix === 0;
          st.chordR = HRC[ix];
        };
        const lanePick = () => {
          const live = LANE.filter(enabled);
          if (!live.length) return null;
          if (live.length === 1) return live[0];
          st.laneBag = st.laneBag.filter(x => live.includes(x));
          if (!st.laneBag.length) st.laneBag = live.slice().sort(() => Math.random() - .5);
          let i = st.laneBag.findIndex(x => x !== st.laneLast);
          if (i < 0) i = 0;
          return st.laneBag.splice(i, 1)[0];
        };
        const ease = u => .5 - .5 * Math.cos(Math.PI * Math.max(0, Math.min(1, u)));
        const puAmt = t => {
          const p = st.pu;
          if (!p || t < p.t) return 0;
          const x = t - p.t;
          return x < p.rise ? ease(x / p.rise) : x < p.len ? 1 : ease(1 - (x - p.len) / 6);
        };
        const markPu = (t, rise, len) => {
          st.pu = {
            t,
            rise,
            len
          };
          st.puEnd = t + len + 2;
        };
        const epOut = (p, dry, wa) => {
          const g = ctx.createGain();
          let o = g;
          if (ctx.createStereoPanner) {
            const n = ctx.createStereoPanner();
            n.pan.value = p;
            g.connect(n);
            o = n;
          }
          const a = ctx.createGain(),
            b = ctx.createGain();
          a.gain.value = dry;
          b.gain.value = wa;
          o.connect(a);
          o.connect(b);
          a.connect(scene);
          b.connect(hall);
          return g;
        };
        const vibL = (t, end, hz, dep, dl) => {
          const l = ctx.createOscillator(),
            g = ctx.createGain();
          l.frequency.value = hz;
          g.gain.setValueAtTime(0, t);
          g.gain.linearRampToValueAtTime(dep, t + dl);
          l.connect(g);
          l.start(t);
          l.stop(end);
          return g;
        };
        const saws = (t, f, n, sp, end, dest, vib) => {
          for (let i = 0; i < n; i++) {
            const o = ctx.createOscillator();
            o.type = 'sawtooth';
            o.frequency.value = f;
            o.detune.value = (n > 1 ? i / (n - 1) * 2 - 1 : 0) * sp + rnd(-1.5, 1.5);
            if (vib) vib.connect(o.detune);
            o.connect(dest);
            o.start(t);
            o.stop(end);
          }
        };
        const orgW = periodic(ctx, [1, .7, .25, .45, .08, .28, .04, .18]);
        const oscs = (t, f, n, sp, end, dest, vib, w) => {
          for (let i = 0; i < n; i++) {
            const o = ctx.createOscillator();
            if (w) o.setPeriodicWave(w);else o.type = 'sawtooth';
            o.frequency.value = f;
            o.detune.value = (n > 1 ? i / (n - 1) * 2 - 1 : 0) * sp;
            if (vib) vib.connect(o.detune);
            o.connect(dest);
            o.start(t);
            o.stop(end);
          }
        };
        const padT = (ra, ho, fa) => {
          const r = ra || rnd(5, 8),
            h = ho || rnd(2, 4),
            f = fa || rnd(7, 10);
          return [r, h, f, r + h + f];
        };
        const VB = {
          strings(t, ra, ho, fa) {
            if (ra == null) nextChord();
            const ch = st.chord || CA[0],
              [rise, hold, fall, len] = padT(ra, ho, fa),
              end = t + len + .1,
              lp = ctx.createBiquadFilter(),
              g = ctx.createGain();
            lp.type = 'lowpass';
            lp.Q.value = .4;
            lp.frequency.setValueAtTime(700, t);
            lp.frequency.linearRampToValueAtTime(1500 + 700 * arc(t), t + rise);
            lp.frequency.linearRampToValueAtTime(800, t + len);
            curve(g, t, rise, hold, fall, .0035 * lvl('strings') * G());
            lp.connect(g);
            g.connect(shelfP);
            const rot = vibL(t, end, .7, 4, 1);
            [ch[0] / 2].concat(ch).forEach((r, i, a) => {
              const pn = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain();
              if (pn.pan) pn.pan.value = -.5 + i / (a.length - 1);
              pn.connect(lp);
              oscs(t, D3 * r, 2, 2.4, end, pn, rot, orgW);
            });
            return rise;
          },
          brass(t) {
            const r = (st.chord || CA[0])[0],
              f = D3 * r / 2,
              rise = rnd(2, 3),
              hold = rnd(2, 3),
              fall = rnd(5, 7),
              len = rise + hold + fall,
              end = t + len + .1,
              lp = ctx.createBiquadFilter(),
              g = ctx.createGain();
            lp.type = 'lowpass';
            lp.frequency.value = 420;
            lp.Q.value = .4;
            curve(g, t, rise, hold, fall, .018 * lvl('brass') * G());
            markPu(t, rise, rise + hold);
            lp.connect(g);
            g.connect(epOut(0, .6, .9));
            oscs(t, f, 2, 2, end, lp, null, orgW);
            oscs(t, f / 2, 1, 0, end, lp, null, orgW);
            return rise;
          },
          horn(t) {
            const seq = P.inten >= .55 ? [7, 6, 5, 4] : [4, 5, 6, 7],
              f0 = D2,
              ds = seq.map(() => rnd(2, 3)),
              tot = ds.reduce((a, b) => a + b, 0),
              fall = rnd(4, 5.5),
              end = t + tot + fall + .1,
              g = ctx.createGain(),
              lp = ctx.createBiquadFilter(),
              o = ctx.createOscillator();
            lp.type = 'lowpass';
            lp.frequency.value = 2200;
            o.type = 'triangle';
            let x = t;
            seq.forEach((k, i) => {
              if (i === 0) o.frequency.setValueAtTime(f0 * k, x);else o.frequency.setTargetAtTime(f0 * k, x, .05);
              x += ds[i];
            });
            vibL(t, end, 5, 9, 1.5).connect(o.detune);
            curve(g, t, .8, tot - .8, fall, .0065 * lvl('horn') * G());
            markPu(t, 2.5, tot);
            o.connect(lp);
            lp.connect(g);
            g.connect(epOut(panNext() * .3, .3, 1.3));
            o.start(t);
            o.stop(end);
            return tot;
          },
          choir(t, ra, ho, fa) {
            if (ra == null && !st.chord) nextChord();
            const ch = st.chord || CA[0],
              top = ch.slice(-3).map(r => {
                let f = D3 * r * 2;
                while (f < 500) f *= 2;
                return f;
              }),
              rise = ra || rnd(6, 9),
              hold = ho || rnd(2, 3),
              fall = fa || rnd(8, 11),
              len = rise + hold + fall,
              end = t + len + .1,
              sum = ctx.createGain(),
              g = ctx.createGain();
            curve(g, t, rise, hold, fall, .035 * lvl('choir') * G());
            {
              const pc = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain();
              if (pc.pan) pc.pan.value = panNext() * .4;
              g.connect(pc);
              pc.connect(shelfP);
            }
            [[300, 1, 6], [870, .5, 9], [2240, .12, 11]].forEach(([a, w, q]) => {
              const bp = ctx.createBiquadFilter(),
                m = ctx.createGain();
              bp.type = 'bandpass';
              bp.Q.value = q;
              bp.frequency.value = a;
              m.gain.value = w;
              sum.connect(bp);
              bp.connect(m);
              m.connect(g);
            });
            top.forEach(f => saws(t, f, 3, 7, end, sum, vibL(t, end, rnd(4.5, 5.3), 6, rise * .7)));
            return rise;
          },
          timp(t) {
            const f = D2 * pick([2, 3, 4]),
              n = pick([1, 1, 2]);
            for (let i = 0; i < n; i++) hitM(ctx, epOut(rnd(-.4, .4), .4, 1.4), t + i * rnd(1.2, 1.8), f, .0068 * lvl('timp') * G(), 1.5);
            return 2;
          },
          trem(t) {
            const rise = rnd(4, 7),
              hold = rnd(.5, 1.5),
              fall = rnd(3, 5),
              len = rise + hold + fall,
              end = t + len + .1,
              lp = ctx.createBiquadFilter(),
              tg = ctx.createGain(),
              g = ctx.createGain(),
              l = ctx.createOscillator(),
              ld = ctx.createGain(),
              r = (st.chord || CA[0])[0];
            lp.type = 'lowpass';
            lp.frequency.value = 700;
            tg.gain.value = .7;
            ld.gain.value = .26;
            l.frequency.setValueAtTime(3.5, t);
            l.frequency.linearRampToValueAtTime(5.8, t + rise);
            l.connect(ld);
            ld.connect(tg.gain);
            l.start(t);
            l.stop(end);
            curve(g, t, rise, hold, fall, .02 * lvl('trem') * G());
            markPu(t, rise, rise + hold);
            lp.connect(tg);
            tg.connect(g);
            g.connect(epOut(panNext() * .3, .5, 1));
            [D3 * r, D3 * r * 1.5].forEach(f => oscs(t, f, 2, 3, end, lp, null, orgW));
            return rise;
          }
        };
        DO.horizon = (t, ra, ho, fa) => {
          if (t < st.humEnd) return 0;
          if (ra == null) nextChord();
          const a = ra || rnd(6, 10),
            h = ho || rnd(1, 4),
            b = fa || rnd(8, 13);
          setHum(t, P.on.hfollow ? st.chordR : 4);
          curve(humEnv, t, a, h, b, .014);
          st.humEnd = t + a + h + b;
          return a;
        };
        ['strings', 'brass', 'horn', 'choir', 'timp', 'trem'].forEach(k => {
          DO[k] = VB[k];
        });
        const UW = {
          rustle: 2,
          tick: 1.6,
          sand: 1,
          blip: 1.2,
          key: .8,
          relay: .8,
          stutter: .8,
          chirp: .8
        };
        const W = {
          signal: 1.6,
          rise: 1.1,
          answer: 1,
          ascent: .8,
          hope: .9,
          sparkle: 1.6,
          probe: .7,
          scan: .6,
          aurora: .7,
          revC: .6,
          freeze: .5,
          scatter: .6,
          sieve: .5,
          smear: .5,
          chain: .9
        };
        function ctl(t) {
          const A = arc(t),
            on = id => enabled(id) ? 1 : 0,
            tt = t - st.t0;
          if (onArc) onArc(t, A);
          lay.horizon.gain.setTargetAtTime(on('horizon') * lvl('horizon') * (.5 + .5 * A) * T(), t, .4);
          humLp.frequency.setTargetAtTime(600 + 1400 * A, t, .8);
          lay.solar.gain.setTargetAtTime(on('solar') * lvl('solar') * .04 * (.6 + .4 * A) * T(), t, .5);
          airB.frequency.setTargetAtTime(2200 + 2200 * A + 700 * Math.sin(tt * .17), t, .5);
          lay.deep.gain.setTargetAtTime(on('deep') * lvl('deep') * .12 * (.8 + .2 * Math.sin(tt * .11)) * S(), t, .6);
          lay.pulsar.gain.setTargetAtTime(on('pulsar') * lvl('pulsar') * T(), t, .3);
          {
            const px = puAmt(t),
              pk = -(P.on.turn ? P.depth : 0) * px;
            [peakP, peakH].forEach(f => f.gain.setTargetAtTime(pk, t, .9));
          }
          wet.gain.setTargetAtTime(.7 + .6 * A, t, .8);
          nG.gain.setTargetAtTime(P.on.tunedV ? 0 : 1, t, .1);
          tG.gain.setTargetAtTime(P.on.tunedV ? .3 : 0, t, .1);
          const tw = P.on.twink ? .18 : 0;
          dL.gain.setTargetAtTime(tw, t, .3);
          dR.gain.setTargetAtTime(tw, t, .3);
          exO.gain.setTargetAtTime(P.on.exciter ? .07 * D7 * H2 : 0, t, .1);
          if (!P.on.duck) duck.gain.setTargetAtTime(1, t, .05);
        }
        function advance(until) {
          while (st.nextCtl < until) {
            ctl(st.nextCtl);
            st.nextCtl += .25;
          }
          while (st.nextHum < until) {
            if (P.on.turn || st.nextHum < st.humEnd) {
              st.nextHum += 1;
              continue;
            }
            const t = st.nextHum;
            setHum(t, 4);
            const len = curve(humEnv, t, rnd(6, 10), rnd(1, 4), rnd(8, 13), .014);
            st.humEnd = t + len;
            st.nextHum = t + len + rnd(4, 14);
          }
          while (st.nextPul < until) {
            const t = st.nextPul;
            pulEnv.gain.setValueAtTime(.0001, t);
            pulEnv.gain.linearRampToValueAtTime(.03, t + .012);
            pulEnv.gain.setTargetAtTime(.0001, t + .02, .09);
            st.nextPul = t + .83;
          }
          if (bank) startBeds();
          while (st.nextLane < until) {
            const t = st.nextLane;
            const id = lanePick();
            st.t = t;
            if (!id || !bank) {
              st.nextLane = t + 1;
              continue;
            }
            nextChord();
            const a = st.la ? rnd(7, 10) : (st.la = 1, rnd(2.5, 3.5)),
              h = rnd(10, 16),
              b = rnd(8, 11);
            DO[id](t, a, h, b);
            st.laneLast = id;
            st.laneN = LANE.filter(enabled).length;
            st.nextLane = st.laneN > 1 ? t + a + h : t + a + h + b + rnd(2, 6);
          }
          EPC.forEach(([id, a, b]) => {
            while (st.nextE[id] < until) {
              const t = st.nextE[id];
              st.t = t;
              if (t < st.puEnd) {
                st.nextE[id] = t + 3;
                continue;
              }
              if (bank && enabled(id)) DO[id](t);
              st.nextE[id] = t + rnd(a, b);
            }
          });
          while (st.nextHorn < until) {
            const t = st.nextHorn;
            if (bank && enabled('horn') && t >= st.puEnd && (st.chordHome || P.solo === 'horn')) {
              DO.horn(t);
              st.nextHorn = t + (P.solo === 'horn' ? rnd(16, 22) : rnd(60, 100));
            } else st.nextHorn = t + 2;
          }
          while (st.nextEv < until) {
            const t = st.nextEv,
              pool = E.filter(e => e[4] === 'event' && enabled(e[0]));
            st.t = t;
            if (bank && pool.length) {
              let sum = pool.reduce((a, e) => a + (W[e[0]] || 1), 0),
                r = Math.random() * sum,
                c = pool[0];
              for (const e of pool) {
                r -= W[e[0]] || 1;
                if (r <= 0) {
                  c = e;
                  break;
                }
              }
              fire(c[0], t);
            }
            st.nextEv = t + rnd(6, 12) / Math.max(.2, P.dens / .5);
          }
          while (st.nextUi < until) {
            const t = st.nextUi,
              pool = E.filter(e => e[4] === 'ui' && enabled(e[0]));
            if (bank && pool.length) {
              let sum = pool.reduce((a, e) => a + UW[e[0]], 0),
                r = Math.random() * sum,
                c = pool[0];
              for (const e of pool) {
                r -= UW[e[0]];
                if (r <= 0) {
                  c = e;
                  break;
                }
              }
              fire(c[0], t);
            }
            st.nextUi = t + rnd(1.5, 4) / Math.max(.2, P.dens / .5);
          }
          LD.forEach(l => {
            while (l.next < until) {
              const t = l.next;
              let span = l.a;
              if (P.on.doppler) span = layerSweep(l, t);
              l.next = t + span + rnd(8, 26);
            }
          });
        }
        function one(id, t) {
          st.t = t;
          if (DO[id] && bank) fire(id, t);
          if (id === 'fourier') useWave(P.on.fourier);
        }
        return {
          master,
          bus,
          advance,
          reset,
          one,
          arc,
          leave,
          setBank: b => {
            bank = b;
          },
          useWave
        };
      }
      return {
        E,
        P,
        engine,
        renderBank,
        masterBus,
        specSynth,
        normalize,
        makeIR0,
        makeTunedIR0,
        irs: [["n", 5.5, 0.7, 0.03], ["t", 5.5]]
      };
    }
  };
  let TP = null,
    scB = null,
    trBus = null,
    trG = null;
  const TB = {},
    TA = {};
  const pinkBuf = () => {
    if (TP) return TP;
    const sr = ctx.sampleRate,
      n = sr * 8,
      b = ctx.createBuffer(2, n, sr);
    for (let c = 0; c < 2; c++) {
      const d = b.getChannelData(c);
      let b0 = 0,
        b1 = 0,
        b2 = 0,
        b3 = 0,
        b4 = 0,
        b5 = 0,
        b6 = 0;
      for (let i = 0; i < n; i++) {
        const w = Math.random() * 2 - 1;
        b0 = .99886 * b0 + w * .0555179;
        b1 = .99332 * b1 + w * .0750759;
        b2 = .969 * b2 + w * .153852;
        b3 = .8665 * b3 + w * .3104856;
        b4 = .55 * b4 + w * .5329522;
        b5 = -.7616 * b5 - w * .016898;
        d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * .5362) * .11;
        b6 = w * .115926;
      }
    }
    TP = b;
    return b;
  };
  const kit = o => {
    const k = {
      o,
      sr: o.sampleRate,
      g: (v = 1) => {
        const n = o.createGain();
        n.gain.value = v;
        return n;
      },
      f: (t, f, q) => {
        const n = o.createBiquadFilter();
        n.type = t;
        n.frequency.value = f;
        if (q != null) n.Q.value = q;
        return n;
      },
      R: (p, a) => {
        p.setValueAtTime(a[0][1], a[0][0]);
        a.slice(1).forEach(([t, v]) => p.linearRampToValueAtTime(v, t));
      },
      X: (p, a) => {
        p.setValueAtTime(a[0][1], a[0][0]);
        a.slice(1).forEach(([t, v]) => p.exponentialRampToValueAtTime(Math.max(v, .0001), t));
      },
      osc: (ty, f, t, e) => {
        const n = o.createOscillator();
        n.type = ty;
        n.frequency.value = f;
        n.start(t);
        n.stop(e);
        return n;
      },
      noise: (t, e) => {
        const n = o.createBufferSource();
        n.buffer = pinkBuf();
        n.loop = true;
        n.start(t, rnd(0, 6));
        n.stop(e);
        return n;
      },
      sat: a => {
        const s = o.createWaveShaper(),
          c = new Float32Array(1024);
        for (let i = 0; i < 1024; i++) {
          const v = i / 511.5 - 1;
          c[i] = Math.tanh(a * v);
        }
        s.curve = c;
        s.oversample = '2x';
        return s;
      },
      pan: a => {
        const n = o.createStereoPanner();
        if (a) k.R(n.pan, a);
        return n;
      },
      rev: (sec, br) => {
        const sr = o.sampleRate,
          len = sr * sec | 0,
          b = o.createBuffer(2, len, sr);
        for (let c = 0; c < 2; c++) {
          const d = b.getChannelData(c);
          let y = 0;
          for (let i = 0; i < len; i++) {
            const u = i / len;
            y += (br * (1 - .7 * u) + .03) * (Math.random() * 2 - 1 - y);
            d[i] = y * Math.exp(-5 * u) * Math.pow(1 - u, .6);
          }
        }
        const n = o.createConvolver();
        n.buffer = b;
        return n;
      },
      send: (src, d, sec, br, amt) => {
        const r = k.rev(sec, br),
          w = k.g(amt);
        src.connect(r);
        r.connect(w);
        w.connect(d);
      },
      dop: (inp, t, span, cross, str) => {
        const n = 128,
          c = new Float32Array(n);
        let mx = 0;
        const b = span * .1;
        for (let i = 0; i < n; i++) {
          const x = (i / (n - 1) - cross) * span;
          c[i] = .003 + str * Math.hypot(x, b);
          mx = Math.max(mx, c[i]);
        }
        const d = o.createDelay(mx + .02);
        d.delayTime.setValueCurveAtTime(c, t, span);
        inp.connect(d);
        return d;
      },
      buf: (ch, len) => {
        const s = o.createBufferSource();
        s.buffer = ch;
        s.start(0);
        return s;
      }
    };
    return k;
  };
  const fftPair = async (sec, fn) => {
    const m = TM(),
      sr = ctx.sampleRate,
      a = m.normalize(await m.specSynth(sr, sec, fn)),
      b = m.normalize(await m.specSynth(sr, sec, fn)),
      buf = ctx.createBuffer(2, a.length, sr);
    buf.copyToChannel(Float32Array.from(a), 0);
    buf.copyToChannel(Float32Array.from(b), 1);
    return buf;
  };
  const TM = () => TM._ || (TM._ = MK.C());
  function hop(k, src, d, t0, t1, {
    lo = .025,
    hi = .09,
    w = .95,
    filt = 1
  } = {}) {
    const p = k.pan();
    let x = t0,
      s = Math.random() < .5 ? 1 : -1;
    p.pan.setValueAtTime(0, 0);
    const lp = k.f('lowpass', 12000, .6);
    while (x < t1) {
      s = Math.random() < .82 ? -s : s;
      p.pan.setTargetAtTime(s * rnd(.55, w), x, .004);
      if (filt) lp.frequency.setTargetAtTime(Math.random() < .35 ? rnd(1600, 3600) : rnd(6000, 15000), x, .006);
      x += rnd(lo, hi);
    }
    p.pan.setTargetAtTime(0, t1, .05);
    if (filt) lp.frequency.setTargetAtTime(14000, t1, .05);
    src.connect(lp);
    lp.connect(p);
    p.connect(d);
  }
  function glitch(k, d, {
    t0,
    t1,
    set,
    step,
    dens,
    panF,
    crush = .2,
    dec = .05,
    wet = .4,
    len,
    heavy
  }) {
    const g = k.g(),
      cr = k.g(),
      c = new Float32Array(512);
    for (let i = 0; i < 512; i++) {
      const v = i / 255.5 - 1;
      c[i] = Math.round(v * 14) / 14;
    }
    const sh = k.o.createWaveShaper();
    sh.curve = c;
    const hp = k.f('highpass', 500);
    cr.connect(sh);
    sh.connect(hp);
    hp.connect(g);
    hop(k, g, d, t0, t1 + .3);
    k.send(g, d, 1.6, .6, wet);
    const pip = (t, f, a, dur, p, dst) => {
      const o = k.osc('sine', f, t, t + dur + .02),
        e = k.g(0),
        n = k.pan();
      n.pan.value = p;
      e.gain.setValueAtTime(.00001, t);
      e.gain.exponentialRampToValueAtTime(a, t + .0015);
      e.gain.setTargetAtTime(.00001, t + .002, dur / 3.5);
      o.connect(e);
      e.connect(n);
      n.connect(dst);
    };
    const tick = (t, f, a, p, dst) => {
      const s = k.noise(t, t + .03),
        bp = k.f('bandpass', f, 22),
        e = k.g(0),
        n = k.pan();
      n.pan.value = p;
      e.gain.setValueAtTime(a, t);
      e.gain.setTargetAtTime(.00001, t + .001, .003);
      s.connect(bp);
      bp.connect(e);
      e.connect(n);
      n.connect(dst);
    };
    for (let t = t0; t < t1; t += step) {
      const u = (t - t0) / (t1 - t0);
      if (Math.random() > dens(u)) continue;
      const f = D2 * set[Math.floor(Math.random() * set.length)],
        p = panF ? panF(u) : rnd(-.85, .85),
        dst = Math.random() < crush ? cr : g,
        m = heavy ? Math.random() * .78 : Math.random();
      if (m < .42) pip(t, f, rnd(.5, 1), rnd(.5, 1.4) * dec * (heavy ? 2.4 : 1), p, dst);else if (m < .78) {
        const n = 2 + Math.floor(Math.random() * 5),
          sp = step / (Math.random() < .5 ? 3 : 4);
        for (let i = 0; i < n; i++) pip(t + i * sp, f * (i === n - 1 && Math.random() < .3 ? 2 : 1), .8 * (1 - i / n * .7), .014, p, dst);
      } else tick(t, f, 6, p, dst);
    }
  }
  const fbell = (u, c, w) => Math.exp(-Math.pow((u - c) / w, 2));
  function spark(k, d, {
    t0,
    t1,
    n,
    wet = .3
  }) {
    const out = k.g();
    hop(k, out, d, t0, t1 + .3, {
      filt: 0,
      lo: .018,
      hi: .06
    });
    k.send(out, d, 1.1, .7, wet);
    for (let i = 0; i < n; i++) {
      const t = rnd(t0, t1),
        len = rnd(.04, .26),
        s = k.noise(t, t + len + .02),
        hp = k.f('highpass', rnd(3000, 5200), .8),
        e = k.g(0),
        p = k.pan(),
        a = rnd(.5, 1);
      p.pan.value = rnd(-.9, .9);
      let x = t;
      e.gain.setValueAtTime(0, t);
      while (x < t + len) {
        e.gain.setValueAtTime(Math.random() < .55 ? a * rnd(.4, 1) : 0, x);
        x += rnd(.0012, .007);
      }
      e.gain.setValueAtTime(0, t + len);
      s.connect(hp);
      hp.connect(e);
      e.connect(p);
      p.connect(out);
      if (Math.random() < .6) {
        const o = k.osc('sawtooth', D2 * pick0([2, 3, 4]), t, t + len + .02),
          b = k.f('highpass', 2100, 1),
          m = k.g(0);
        let y = t;
        m.gain.setValueAtTime(0, t);
        while (y < t + len) {
          m.gain.setValueAtTime(Math.random() < .6 ? .14 * a : 0, y);
          y += rnd(.002, .011);
        }
        m.gain.setValueAtTime(0, t + len);
        o.connect(b);
        b.connect(m);
        m.connect(p);
      }
    }
  }
  const pick0 = a => a[Math.floor(Math.random() * a.length)];
  const flare = (T, c, w) => {
    const ps = [32, 36, 48, 54, 64, 72, 81, 96, 108, 128],
      on = new Uint8Array(ps.length),
      fn = (f, kk, hz, fr) => {
        if (kk === 1) ps.forEach((_, i) => {
          on[i] = Math.random() < .32 ? 1 : on[i] && Math.random() < .55 ? 1 : 0;
        });
        const u = f / fr;
        let m = 0;
        ps.forEach((n, i) => {
          if (!on[i]) return;
          const q = D2 * n,
            bw = q * .012;
          m += Math.exp(-Math.pow((hz - q) / bw, 2));
        });
        return m * fbell(u, c, w);
      };
    return fftPair(T.len, W(fn, {
      ps,
      on,
      c,
      w
    }));
  };
  const TR = [{
    n: "s151",
    filt: 1,
    len: 3.2,
    hit: 1,
    gain: 1.41,
    revSkip: 1.25,
    revDb: -2,
    revStop: 1.74,
    revFade: .2,
    revRise: .9,
    revGlitch: 1,
    dip: [1, .5, 1.4],
    L: [{
      id: "s152",
      pk: -15,
      on: 1,
      b(k, d, T) {
        const h = T.hit,
          e = T.len,
          n = k.noise(0, e),
          bp = k.f('bandpass', 110, .9),
          g = k.g(0),
          lp = k.f('lowpass', 900);
        k.X(bp.frequency, [[0, 110], [h, 520], [e, 75]]);
        k.R(g.gain, [[0, 0], [h * .55, .1], [h - .1, 1], [h + .2, .35], [h + .7, 0]]);
        n.connect(bp);
        bp.connect(lp);
        lp.connect(g);
        const p = k.pan([[0, .95], [h - .25, .6], [h + .25, -.6], [e, -.95]]);
        k.dop(g, 0, e, h / e, .018).connect(p);
        p.connect(d);
        k.send(p, d, 2, .3, .25);
      }
    }, {
      id: "s153",
      pk: -16,
      on: 1,
      b(k, d, T) {
        const h = T.hit,
          e = T.len,
          lp = k.f('lowpass', 140, 1),
          s = k.sat(2),
          g = k.g(0);
        k.X(lp.frequency, [[0, 140], [h, 850], [h + .9, 130], [e, 90]]);
        k.R(g.gain, [[0, 0], [h - .5, .12], [h - .05, 1], [h + .25, .12], [h + .55, 0]]);
        [[1, 1], [1.5, .55], [.5, .8]].forEach(([r, a]) => {
          const o = k.osc('sawtooth', D2 * r * 1.28, 0, e),
            m = k.g(a);
          k.R(o.frequency, [[0, D2 * r * 1.28], [h - .25, D2 * r * 1.2], [h + .25, D2 * r * .82], [e, D2 * r * .74]]);
          o.connect(m);
          m.connect(s);
        });
        s.connect(lp);
        lp.connect(g);
        const p = k.pan([[0, .8], [h - .2, .4], [h + .2, -.4], [e, -.8]]);
        g.connect(p);
        p.connect(d);
      }
    }, {
      id: "s154",
      pk: -14,
      on: 1,
      b(k, d, T) {
        const h = T.hit,
          o = k.osc('sine', 70, h - .08, T.len),
          g = k.g(0),
          s = k.sat(1.6);
        k.X(o.frequency, [[h - .08, 78], [h + 1.5, 36]]);
        k.R(g.gain, [[h - .08, 0], [h, 1], [h + .4, .6], [h + 1.9, 0]]);
        o.connect(g);
        g.connect(s);
        s.connect(d);
      }
    }, {
      id: "s155",
      pk: -15,
      on: 1,
      b(k, d, T) {
        const h = T.hit,
          e = T.len,
          out = k.g(),
          s = k.sat(3),
          g = k.g(0);
        [2750, 3930, 5480, 7210].forEach((f, i) => {
          const o = k.osc('sawtooth', f * .8, h - 1, h + 1.1),
            bp = k.f('bandpass', f, 5),
            m = k.g(1 / (1 + i * .3));
          k.X(o.frequency, [[h - 1, f * .8], [h, f * 1.12], [h + 1.1, f * .9]]);
          k.X(bp.frequency, [[h - 1, f * .85], [h, f * 1.1], [h + 1.1, f * .85]]);
          o.connect(bp);
          bp.connect(m);
          m.connect(s);
        });
        const n = k.noise(h - .9, h + 1.1),
          hp = k.f('highpass', 4200, .9),
          ng = k.g(.3);
        n.connect(hp);
        hp.connect(ng);
        ng.connect(s);
        k.R(g.gain, [[h - 1, 0], [h - .08, 1], [h + .3, .5], [h + 1.05, 0]]);
        s.connect(g);
        const p = k.pan([[0, .95], [h - .2, .7], [h + .2, -.7], [e, -.95]]);
        k.dop(g, 0, e, h / e, .06).connect(p);
        p.connect(d);
        k.send(p, d, 1.2, .8, .15);
      }
    }, {
      id: "s156",
      pk: -17,
      on: 1,
      pre: T => flare(T, .4, .22),
      b(k, d, T, pre) {
        const s = k.buf(pre),
          dp = k.dop(s, 0, T.len, T.hit / T.len, .05);
        k.send(dp, d, 1.8, .8, .5);
        hop(k, dp, d, .4, T.hit + 1.2, {
          filt: 0,
          lo: .05,
          hi: .14
        });
      }
    }, {
      id: "s157",
      pk: -22,
      on: 1,
      pre: T => fftPair(T.len, W((f, kk, hz, fr) => {
        const u = f / fr,
          fc = 1100 * Math.pow(.22, u),
          lg = Math.log(hz / fc);
        return Math.exp(-lg * lg / .3) * (.6 + .4 * Math.sin(f * .11 + kk * .41)) * fbell(u, .5, .3);
      }, {})),
      b(k, d, T, pre) {
        const s = k.buf(pre);
        s.connect(d);
      }
    }, {
      id: 'glitch',
      pk: -18,
      on: 1,
      b(k, d, T) {
        glitch(k, d, {
          t0: .35,
          t1: T.hit + 1,
          set: [48, 57, 64, 76, 85, 96, 114, 128],
          step: 1 / 20,
          dens: u => u < .62 ? .2 + u : .82 * (1 - (u - .62) / .38) + .06,
          crush: .5
        });
      }
    }]
  }, {
    n: "s158",
    gain: 1.840,
    filt: 1,
    len: 5.5,
    hit: 3.42,
    cut: 1,
    cutF: .4,
    duck: {
      at: 3.42,
      hold: 1.5,
      rel: 1.8,
      pre: .7,
      fall: .3
    },
    L: [{
      id: "s159",
      pk: -15,
      on: 1,
      b(k, d, T) {
        const h = T.hit,
          lp = k.f('lowpass', 280, .7),
          tr = k.g(.7),
          tl = k.osc('sine', 3, 0, h + .5),
          td = k.g(.3),
          g = k.g(0);
        k.X(tl.frequency, [[0, 3], [h, 24]]);
        tl.connect(td);
        td.connect(tr.gain);
        k.X(lp.frequency, [[0, 280], [h, 5200]]);
        k.X(g.gain, [[0, .02], [h, 1]]);
        [1, 1.5, 2, 3, 4, 6].forEach((r, i) => {
          [-6, 6].forEach(dt => {
            const o = k.osc('sawtooth', D2 * r, 0, h + .5);
            o.detune.value = dt;
            k.X(o.frequency, [[0, D2 * r], [h, D2 * r * 4]]);
            const m = k.g(1 / (1 + i * .6));
            o.connect(m);
            m.connect(lp);
          });
        });
        lp.connect(tr);
        tr.connect(g);
        g.connect(d);
      }
    }, {
      id: "s160",
      pk: -14,
      on: 1,
      b(k, d, T) {
        const h = T.hit,
          o = k.osc('triangle', 40, 0, h + .5),
          s = k.sat(2.4),
          lp = k.f('lowpass', 400),
          g = k.g(0);
        k.X(o.frequency, [[0, 38], [h, 132]]);
        k.X(g.gain, [[0, .03], [h, 1]]);
        o.connect(s);
        s.connect(lp);
        lp.connect(g);
        g.connect(d);
      }
    }, {
      id: "s161",
      pk: -18,
      on: 1,
      b(k, d, T) {
        const h = T.hit;
        [[220, 3600, 1.2, .9], [420, 1400, .7, -.9]].forEach(([a, b, q, pa]) => {
          const n = k.noise(0, h + .5),
            bp = k.f('bandpass', a, q),
            g = k.g(0),
            p = k.pan([[0, pa], [h, -pa * .3]]);
          k.X(bp.frequency, [[0, a], [h, b]]);
          k.X(g.gain, [[0, .008], [h, 1]]);
          n.connect(bp);
          bp.connect(g);
          g.connect(p);
          p.connect(d);
        });
      }
    }, {
      id: "s162",
      pk: -16,
      on: 1,
      nocut: 1,
      revG: .9,
      pre: T => {
        const hu = T.hit / T.len;
        return fftPair(T.len, W((f, kk, hz, fr) => {
          const r = f / fr,
            u = Math.min(1, r / hu),
            fc = 230 * Math.pow(3.6, u) * (r > hu ? Math.exp(-(r - hu) * T.len * .9) : 1),
            lg = Math.log(hz / fc);
          return Math.exp(-lg * lg / .5) * (.55 + .3 * Math.sin(f * .15 + kk * .31) + .15 * Math.sin(f * .04 - kk * .11)) * (r < hu ? Math.pow(u, 1.5) : Math.exp(-(r - hu) * T.len / .45));
        }, {
          T,
          hu
        }));
      },
      b(k, d, T, pre) {
        const s = k.buf(pre),
          p = k.pan([[0, .6], [T.hit, -.3]]);
        s.connect(p);
        p.connect(d);
      }
    }, {
      id: "s163",
      pk: -22,
      on: 1,
      pre: T => {
        const ps = [2, 3, 4, 6, 8, 9, 12, 16, 18, 24, 32, 36, 48, 64],
          hu = T.hit / T.len;
        return fftPair(T.len, W((f, kk, hz, fr) => {
          const u = Math.min(1, f / fr / hu);
          let m = 0;
          for (const n of ps) {
            const c = D2 * n,
              w = c * (.006 + .05 * u * u);
            m += Math.exp(-Math.pow((hz - c) / w, 2)) * Math.pow(n, -.2);
          }
          return m * Math.exp(-Math.max(0, hz - (300 + 9000 * u * u)) / 900) * (.1 + u * u);
        }, {
          hu,
          ps
        }));
      },
      b(k, d, T, pre) {
        const s = k.buf(pre);
        s.connect(d);
      }
    }, {
      id: 'glitch',
      pk: -29,
      on: 1,
      b(k, d, T) {
        glitch(k, d, {
          t0: 1.8,
          t1: T.hit,
          set: [32, 36, 48, 64, 72],
          step: 1 / 20,
          dens: u => .08 + .7 * u * u,
          crush: .25,
          wet: .2
        });
      }
    }, {
      id: "s164",
      pk: -15,
      on: 1,
      nocut: 1,
      b(k, d, T) {
        const h = T.hit,
          o = k.osc('sine', 46, h, h + 2.05),
          g = k.g(0),
          o2 = k.osc('sine', 92, h, h + 1),
          g2 = k.g(0);
        k.X(o.frequency, [[h, 48], [h + .35, 40], [h + 2, 38]]);
        k.R(g.gain, [[h, 0], [h + .02, 1], [h + .7, .8], [h + 2, 0]]);
        k.R(g2.gain, [[h, 0], [h + .02, .1], [h + .9, 0]]);
        const o3 = k.osc('sine', 184, h, h + .8),
          g3 = k.g(0);
        k.R(g3.gain, [[h, 0], [h + .02, .035], [h + .7, 0]]);
        o3.connect(g3);
        g3.connect(d);
        o.connect(g);
        o2.connect(g2);
        g.connect(d);
        g2.connect(d);
      }
    }]
  }, {
    n: "s165",
    gain: 2.510,
    filt: 1,
    len: 7.5,
    hit: 4.3,
    dip: [4.3, .35, 1.2],
    sweep: {
      t: [3.1, 3.7, 4.3, 4.75],
      f: 140
    },
    revSkip: 2.6,
    revStop: 3,
    L: [{
      id: "s166",
      pk: -15,
      on: 1,
      b(k, d, T) {
        const h = T.hit,
          n = k.noise(0, h + .7),
          lp = k.f('lowpass', 170, 1.2),
          dl = k.o.createDelay(.05),
          fb = k.g(.55),
          gL = k.g(.5),
          gR = k.g(.5),
          l = k.osc('sine', .8, 0, h + .7),
          aL = k.g(.5),
          aR = k.g(-.5),
          g = k.g(0),
          mg = k.o.createChannelMerger(2);
        dl.delayTime.value = .012;
        k.X(dl.delayTime, [[0, .014], [h, .0035]]);
        k.X(lp.frequency, [[0, 170], [h, 980]]);
        k.X(l.frequency, [[0, .8], [h, 7.5]]);
        k.R(g.gain, [[0, 0], [1, .25], [h - .02, 1], [h + .1, .55], [h + .22, .28], [h + .36, .12], [h + .55, 0]]);
        n.connect(lp);
        lp.connect(dl);
        dl.connect(fb);
        fb.connect(dl);
        lp.connect(g);
        dl.connect(g);
        l.connect(aL);
        l.connect(aR);
        aL.connect(gL.gain);
        aR.connect(gR.gain);
        g.connect(gL);
        g.connect(gR);
        gL.connect(mg, 0, 0);
        gR.connect(mg, 0, 1);
        mg.connect(d);
      }
    }, {
      id: "s167",
      pk: -15,
      on: 1,
      b(k, d, T) {
        const h = T.hit,
          o = k.osc('triangle', 55, 0, h + .7),
          s = k.sat(2.2),
          g = k.g(0),
          n = k.noise(.8, h + .7),
          bp = k.f('bandpass', 260, 1),
          ng = k.g(0);
        k.X(o.frequency, [[0, 50], [h, 190]]);
        k.X(g.gain, [[0, .02], [h - .02, 1], [h + .5, .001]]);
        k.X(bp.frequency, [[.8, 260], [h, 1250]]);
        k.X(ng.gain, [[.8, .01], [h - .02, .5], [h + .5, .001]]);
        o.connect(s);
        s.connect(g);
        n.connect(bp);
        bp.connect(ng);
        g.connect(d);
        ng.connect(d);
      }
    }, {
      id: "s162",
      pk: -16,
      on: 1,
      revG: .9,
      pre: T => {
        const hu = T.hit / T.len;
        return fftPair(T.len, W((f, kk, hz, fr) => {
          const r = f / fr,
            u = Math.min(1, r / hu),
            fc = 200 * Math.pow(3.4, u),
            lg = Math.log(hz / fc);
          return Math.exp(-lg * lg / .55) * (.55 + .3 * Math.sin(f * .19 - kk * .27) + .15 * Math.sin(f * .06 + kk * .17)) * (r < hu ? Math.pow(u, 1.3) : Math.exp(-(r - hu) * 7));
        }, {
          hu
        }));
      },
      b(k, d, T, pre) {
        const h = T.hit,
          s = k.buf(pre),
          p = k.pan(),
          l = k.osc('sine', .7, 0, T.len),
          a = k.g(.75);
        k.X(l.frequency, [[0, .7], [h, 5]]);
        l.connect(a);
        a.connect(p.pan);
        s.connect(p);
        p.connect(d);
        k.send(p, d, 1.4, .3, .15);
      }
    }, {
      id: "s168",
      pk: -19,
      on: 1,
      b(k, d, T) {
        const h = T.hit,
          lp = k.f('lowpass', 500, .8),
          g = k.g(0);
        k.X(lp.frequency, [[0, 320], [h, 1500]]);
        k.R(g.gain, [[.5, 0], [h - .2, 1], [h + .1, .45], [h + .45, 0]]);
        [2, 3, 4].forEach(r => {
          [-7, 7].forEach(dt => {
            const o = k.osc('sawtooth', D2 * r, 0, h + .7);
            o.detune.value = dt;
            k.X(o.frequency, [[0, D2 * r], [h, D2 * r * 2]]);
            o.connect(lp);
          });
        });
        lp.connect(g);
        const p = k.pan();
        const l = k.osc('sine', 1.2, 0, h + .7),
          a = k.g(.7);
        k.X(l.frequency, [[0, 1.2], [h, 6]]);
        l.connect(a);
        a.connect(p.pan);
        g.connect(p);
        p.connect(d);
      }
    }, {
      id: 'glitch',
      pk: -19,
      on: 1,
      b(k, d, T) {
        glitch(k, d, {
          t0: 1,
          t1: T.hit + .25,
          set: [12, 16, 18, 24, 32],
          step: 1 / 16,
          dens: u => .08 + .65 * u,
          panF: u => Math.sin(u * u * 34),
          crush: .3,
          dec: .07
        });
      }
    }, {
      id: "s169",
      pk: -14,
      on: 1,
      b(k, d, T) {
        const h = T.hit,
          e = T.len,
          g = k.g(0);
        [[36.7, 1], [38.3, .75]].forEach(([f, a]) => {
          const o = k.osc('sine', f * 1.2, h, e),
            m = k.g(a);
          k.X(o.frequency, [[h, f * 1.2], [h + .14, f]]);
          o.connect(m);
          m.connect(g);
        });
        k.X(g.gain, [[h, .0001], [h + .03, 1], [h + .5, .75], [h + 3, .0008]]);
        g.connect(d);
      }
    }, {
      id: "s170",
      pk: -21,
      on: 1,
      revOnly: 1,
      b(k, d, T) {
        glitch(k, d, {
          t0: .02,
          t1: 1,
          set: [12, 16, 24, 32],
          step: 1 / 22,
          dens: u => .8 * (1 - u) + .1,
          crush: .4,
          heavy: 1,
          dec: .08,
          wet: .2
        });
      }
    }]
  }, {
    n: "s171",
    gain: 3.550,
    filt: 1,
    len: 3.9,
    hit: .9,
    dip: [.9, .5, 1.5],
    revSkip: 2,
    L: [{
      id: "s172",
      pk: -14,
      on: 1,
      pre: T => {
        const hu = T.hit / T.len;
        return fftPair(T.len, W((f, kk, hz, fr) => {
          const u = f / fr,
            fc = u < hu ? 180 * Math.pow(650 / 180, u / hu) : 650 * Math.pow(200 / 650, (u - hu) / (1 - hu)),
            lg = Math.log(hz / fc);
          return Math.exp(-lg * lg / .55) * (.55 + .3 * Math.sin(f * .17 + kk * .29) + .15 * Math.sin(f * .05 - kk * .13)) * (u < hu ? Math.pow(u / hu, 2.2) : Math.exp(-(u - hu) * 5.5));
        }, {
          hu
        }));
      },
      b(k, d, T, pre) {
        const h = T.hit,
          s = k.buf(pre),
          p = k.pan([[0, .9], [h - .2, .45], [h + .25, -.55], [T.len, -.9]]);
        k.dop(s, 0, T.len, h / T.len, .012).connect(p);
        p.connect(d);
        k.send(p, d, 1.6, .3, .2);
      }
    }, {
      id: "s173",
      pk: -12.5,
      on: 1,
      revG: .33,
      b(k, d, T) {
        const h = T.hit,
          out = k.g();
        out.connect(d);
        k.send(out, d, 2.4, .9, .8);
        [[64, 1, .7], [96, .55, .5], [128, .3, .35], [192, .14, .2]].forEach(([n, a, tc]) => {
          const o = k.osc('sine', D2 * n, h, h + tc * 7),
            g = k.g(0);
          g.gain.setValueAtTime(.00001, h);
          g.gain.exponentialRampToValueAtTime(a, h + .002);
          g.gain.setTargetAtTime(.00001, h + .004, tc);
          o.connect(g);
          g.connect(out);
        });
        [[5230, 8], [7390, 10]].forEach(([f, q]) => {
          const o = k.osc('sawtooth', f, h, h + .4),
            bp = k.f('bandpass', f, q),
            g = k.g(0);
          k.R(g.gain, [[h, 0], [h + .004, .5], [h + .09, .2], [h + .36, 0]]);
          o.connect(bp);
          bp.connect(g);
          g.connect(out);
        });
        const n = k.noise(h, h + .5),
          hp = k.f('highpass', 6000, .7),
          ng = k.g(0);
        k.R(ng.gain, [[h, 0], [h + .005, .25], [h + .4, 0]]);
        n.connect(hp);
        hp.connect(ng);
        ng.connect(out);
      }
    }, {
      id: 'whoosh',
      pk: -17,
      on: 1,
      b(k, d, T) {
        const h = T.hit,
          n = k.noise(0, h + .8),
          bp = k.f('bandpass', 90, .8),
          g = k.g(0),
          p = k.pan([[0, .9], [h, -.2], [h + .6, -.9]]);
        k.X(bp.frequency, [[0, 90], [h, 360], [h + .6, 110]]);
        k.X(g.gain, [[0, .01], [h - .02, 1], [h + .55, .01]]);
        n.connect(bp);
        bp.connect(g);
        k.dop(g, 0, h + .8, h / (h + .8), .012).connect(p);
        p.connect(d);
      }
    }, {
      id: "s174",
      pk: -19,
      on: 0,
      revG: 1,
      b(k, d, T) {
        const h = T.hit,
          out = k.g();
        out.connect(d);
        k.send(out, d, 1.4, .8, .35);
        const n = 5;
        for (let i = 0; i < n; i++) {
          const t = h - .28 + i * rnd(.07, .13),
            dur = rnd(.08, .17),
            o = k.osc('sawtooth', 2400, t, t + dur + .03),
            bp = k.f('bandpass', 2600, 9),
            g = k.g(0),
            p = k.pan();
          p.pan.value = (i % 2 ? 1 : -1) * rnd(.3, .9);
          const top = rnd(6000, 9500);
          k.X(o.frequency, [[t, rnd(1800, 2800)], [t + dur, top]]);
          k.X(bp.frequency, [[t, 2400], [t + dur, top]]);
          k.R(g.gain, [[t, 0], [t + dur * .7, 1], [t + dur, 0]]);
          o.connect(bp);
          bp.connect(g);
          g.connect(p);
          p.connect(out);
        }
      }
    }, {
      id: 'glitch',
      pk: -24,
      on: 1,
      b(k, d, T) {
        glitch(k, d, {
          t0: T.hit,
          t1: T.hit + 1.4,
          set: [32, 48, 54, 64, 96],
          step: 1 / 14,
          dens: u => .5 * (1 - u) + .04,
          crush: .2
        });
      }
    }, {
      id: "s175",
      pk: -18,
      on: 0,
      b(k, d, T) {
        const h = T.hit,
          e = h + 1.5,
          c = k.osc('sawtooth', D2 * 2, h, e),
          c2 = k.osc('sawtooth', D2 * 2, h, e),
          m = k.osc('sine', D2 * 4.02, h, e),
          mg = k.g(0),
          lp = k.f('lowpass', 1900, 6),
          s = k.sat(1.8),
          g = k.g(0);
        c2.detune.value = 9;
        k.X(c.frequency, [[h, D2 * 3], [h + .5, D2 * 1.5], [e, D2 * 1.45]]);
        k.X(c2.frequency, [[h, D2 * 3], [h + .5, D2 * 1.5], [e, D2 * 1.45]]);
        k.X(mg.gain, [[h, 420], [h + .7, 18]]);
        m.connect(mg);
        mg.connect(c.frequency);
        mg.connect(c2.frequency);
        k.X(lp.frequency, [[h, 1900], [h + .55, 360], [e, 240]]);
        k.R(g.gain, [[h, 0], [h + .012, 1], [h + .5, .5], [e, 0]]);
        c.connect(lp);
        c2.connect(lp);
        lp.connect(s);
        s.connect(g);
        g.connect(d);
        k.send(g, d, 2.2, .3, .45);
      }
    }, {
      id: "s176",
      pk: -18,
      on: 0,
      b(k, d, T) {
        const h = T.hit,
          e = T.len,
          s = k.sat(2),
          lp = k.f('lowpass', 420, .6),
          g = k.g(0);
        [[.5, 1, 0], [.75, .65, .35], [1, .8, -.3], [1.5, .5, .25], [2, .3, -.2]].forEach(([r, a, b]) => {
          const o = k.osc('sawtooth', D2 * r + b, h, e),
            m = k.g(a);
          o.connect(m);
          m.connect(s);
        });
        k.R(g.gain, [[h, 0], [h + .05, 1], [h + .9, .55], [e - .05, 0]]);
        s.connect(lp);
        lp.connect(g);
        g.connect(d);
        k.send(g, d, 2.4, .25, .35);
      }
    }]
  }, {
    n: "s177",
    gain: 2.660,
    filt: 1,
    len: 4.6,
    hit: 2.2,
    revG: .8,
    revSkip: .7,
    dip: [2.2, .4, 1.5],
    L: [{
      id: "s178",
      pk: -14,
      on: 1,
      b(k, d, T) {
        const h = T.hit,
          lp = k.f('lowpass', 180, 1),
          s = k.sat(2.4),
          tr = k.g(.7),
          tl = k.osc('sine', 2, 0, h + .3),
          td = k.g(.3),
          g = k.g(0);
        k.X(tl.frequency, [[0, 2], [h, 16]]);
        tl.connect(td);
        td.connect(tr.gain);
        k.X(lp.frequency, [[0, 180], [h, 1300]]);
        k.X(g.gain, [[0, .02], [h - .02, 1], [h + .25, .001]]);
        [1, 1.5, 2].forEach(r => [-6, 6].forEach(dt => {
          const o = k.osc('sawtooth', D2 * r * .75, 0, h + .3);
          o.detune.value = dt;
          k.X(o.frequency, [[0, D2 * r * .75], [h, D2 * r * 2.2]]);
          o.connect(s);
        }));
        s.connect(lp);
        lp.connect(tr);
        tr.connect(g);
        g.connect(d);
      }
    }, {
      id: 'glitch',
      pk: -19,
      on: 1,
      b(k, d, T) {
        glitch(k, d, {
          t0: .4,
          t1: T.hit + 1.5,
          set: [24, 32, 36, 48, 64, 81, 96],
          step: 1 / 22,
          dens: u => u < .55 ? .15 + u * 1.2 : .8 * (1 - (u - .55) / .45) + .05,
          crush: .4,
          dec: .06
        });
      }
    }, {
      id: "s179",
      pk: -18,
      on: 1,
      b(k, d, T) {
        spark(k, d, {
          t0: .9,
          t1: T.hit + 1.4,
          n: 9
        });
      }
    }, {
      id: 'whoosh',
      pk: -20,
      on: 1,
      b(k, d, T) {
        const h = T.hit,
          n = k.noise(0, h + .6),
          bp = k.f('bandpass', 160, .9),
          g = k.g(0),
          p = k.pan([[0, .8], [h, 0]]);
        k.X(bp.frequency, [[0, 160], [h, 560]]);
        k.R(g.gain, [[0, 0], [h * .6, .35], [h - .01, 1], [h + .5, 0]]);
        n.connect(bp);
        bp.connect(g);
        g.connect(p);
        p.connect(d);
      }
    }, {
      id: "s167",
      pk: -19,
      on: 1,
      b(k, d, T) {
        const h = T.hit,
          n = k.noise(.4, h + .6),
          lp = k.f('lowpass', 130, 1.4),
          g = k.g(0);
        k.X(lp.frequency, [[.4, 130], [h, 1900]]);
        k.X(g.gain, [[.4, .01], [h - .005, 1], [h + .5, .001]]);
        n.connect(lp);
        lp.connect(g);
        g.connect(d);
      }
    }, {
      id: "s180",
      pk: -15,
      on: 1,
      b(k, d, T) {
        const h = T.hit,
          o = k.osc('sine', 130, h, h + 1.2),
          g = k.g(0),
          s = k.sat(2.2),
          n = k.noise(h, h + .5),
          lp = k.f('lowpass', 500, .7),
          ng = k.g(0);
        k.X(o.frequency, [[h, 135], [h + .16, 44], [h + .9, 36]]);
        k.R(g.gain, [[h, 0], [h + .004, 1], [h + .22, .5], [h + 1.1, 0]]);
        k.X(lp.frequency, [[h, 520], [h + .3, 110]]);
        k.R(ng.gain, [[h, 0], [h + .004, .5], [h + .3, 0]]);
        o.connect(g);
        g.connect(s);
        n.connect(lp);
        lp.connect(ng);
        s.connect(d);
        ng.connect(d);
        k.send(s, d, 1.8, .2, .25);
      }
    }, {
      id: "s170",
      pk: -20,
      on: 1,
      revOnly: 1,
      b(k, d, T) {
        glitch(k, d, {
          t0: .02,
          t1: .9,
          set: [12, 16, 24, 32, 48, 64],
          step: 1 / 24,
          dens: u => .85 * (1 - u) + .1,
          crush: .5,
          heavy: 1,
          dec: .08,
          wet: .2
        });
      }
    }]
  }, {
    n: "s181",
    gain: 2.880,
    filt: 1,
    len: 3.2,
    hit: 1.6,
    revG: .7,
    dip: [1.6, .55, 1],
    revSkip: 1.1,
    L: [{
      id: "s182",
      pk: -15,
      on: 1,
      b(k, d, T) {
        const h = T.hit,
          o = k.osc('sawtooth', 44, 0, h + 1),
          o2 = k.osc('triangle', 44, 0, h + 1),
          lp = k.f('lowpass', 160, .9),
          s = k.sat(2),
          g = k.g(0);
        k.X(o.frequency, [[0, 40], [h, 128]]);
        k.X(o2.frequency, [[0, 40], [h, 128]]);
        k.X(lp.frequency, [[0, 160], [h, 720]]);
        k.X(g.gain, [[0, .02], [h, 1], [h + .35, .001]]);
        o.connect(s);
        o2.connect(s);
        s.connect(lp);
        lp.connect(g);
        g.connect(d);
        k.send(g, d, 1.6, .3, .2);
      }
    }, {
      id: "s183",
      pk: -16,
      on: 1,
      b(k, d, T) {
        glitch(k, d, {
          t0: .15,
          t1: T.hit + .8,
          set: [8, 12, 16, 18, 24, 32],
          step: 1 / 24,
          dens: u => u < .7 ? .35 + u * .8 : .9 * (1 - (u - .7) / .3) + .08,
          crush: .65,
          dec: .1,
          wet: .25,
          heavy: 1
        });
      }
    }, {
      id: "s184",
      pk: -20,
      on: 1,
      pre: T => flare(T, .58, .26),
      b(k, d, T, pre) {
        const s = k.buf(pre);
        k.send(s, d, 2.2, .85, .7);
        hop(k, s, d, 1, T.hit + 1.2, {
          filt: 0,
          lo: .05,
          hi: .14
        });
      }
    }, {
      id: "s179",
      pk: -22,
      on: 1,
      b(k, d, T) {
        spark(k, d, {
          t0: .8,
          t1: T.hit + .6,
          n: 7,
          wet: .2
        });
      }
    }, {
      id: "s185",
      pk: -23,
      on: 1,
      b(k, d, T) {
        const e = T.len,
          n = k.noise(0, e),
          bp = k.f('bandpass', 300, .7),
          g = k.g(0),
          p = k.pan([[0, -.5], [e, .5]]);
        k.X(bp.frequency, [[0, 300], [T.hit, 900], [e, 150]]);
        k.R(g.gain, [[0, 0], [T.hit, 1], [e, 0]]);
        n.connect(bp);
        bp.connect(g);
        g.connect(p);
        p.connect(d);
      }
    }]
  }, {
    n: "s186",
    gain: 2.370,
    solo: 1,
    len: 6,
    hit: 3,
    dip: null,
    L: [{
      id: "s187",
      pk: -24,
      on: 1,
      rev: 1,
      b(k, d, T) {
        const out = k.g();
        out.connect(d);
        k.send(out, d, 3.5, .8, 1.2);
        [[.3, 64], [.55, 96], [1.3, 72], [2, 48]].forEach(([t, n]) => {
          const o = k.osc('sine', D2 * n, t, t + .5),
            g = k.g(0),
            p = k.pan();
          p.pan.value = rnd(-.7, .7);
          g.gain.setValueAtTime(.00001, t);
          g.gain.exponentialRampToValueAtTime(.7, t + .002);
          g.gain.setTargetAtTime(.00001, t + .003, .07);
          o.connect(g);
          g.connect(p);
          p.connect(out);
        });
      }
    }, {
      id: "s188",
      pk: -23,
      on: 1,
      b(k, d, T) {
        const e = T.len,
          out = k.g(),
          lp = k.f('lowpass', 1800, .4);
        [[8, 1, .3, 0], [12, .45, 1.2, .4], [16, .32, 1.8, -.4], [18, .2, 2.4, .3], [24, .14, 2.8, -.3]].forEach(([n, a, t, pa]) => {
          const o = k.osc('sine', D2 * n, t, e),
            g = k.g(0),
            p = k.pan();
          p.pan.value = pa;
          k.R(g.gain, [[t, 0], [t + 1.4, a], [e - 1, a * .8], [e - .05, 0]]);
          o.connect(g);
          g.connect(p);
          p.connect(out);
        });
        out.connect(lp);
        lp.connect(d);
        k.send(lp, d, 3, .5, .5);
      }
    }, {
      id: "s11",
      pk: -16,
      on: 1,
      b(k, d, T) {
        const e = T.len,
          lp = k.f('lowpass', 240, .5),
          g = k.g(0);
        [[.5, .8], [1, 1], [2, .5], [3, .18]].forEach(([r, a]) => {
          const o = k.osc('sine', D2 * r, 0, e),
            m = k.g(a);
          o.connect(m);
          m.connect(lp);
        });
        k.R(g.gain, [[0, 0], [T.hit, 1], [e - .05, 0]]);
        lp.connect(g);
        g.connect(d);
      }
    }, {
      id: "s189",
      pk: -27,
      on: 1,
      pre: T => {
        const ps = [4, 6, 8, 9, 12, 16, 18, 24, 32, 36, 48];
        return fftPair(T.len, W((f, kk, hz, fr) => {
          const u = f / fr;
          let m = 0;
          for (const n of ps) {
            const c = D2 * n,
              w = c * .01;
            m += Math.exp(-Math.pow((hz - c) / w, 2)) * Math.pow(n, -.35);
          }
          return m * Math.exp(-Math.max(0, hz - (200 + 5200 * u * u)) / 500) * Math.sin(Math.PI * u);
        }, {
          ps
        }));
      },
      b(k, d, T, pre) {
        const s = k.buf(pre);
        s.connect(d);
      }
    }, {
      id: "s190",
      pk: -34,
      on: 1,
      b(k, d, T) {
        glitch(k, d, {
          t0: 1,
          t1: 4.5,
          set: [48, 64, 72, 96],
          step: 1 / 6,
          dens: () => .12,
          crush: .05,
          wet: .8,
          dec: .04
        });
      }
    }]
  }];
  function scaleTo(buf, db) {
    let pk = 0;
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < d.length; i++) {
        const a = Math.abs(d[i]);
        if (a > pk) pk = a;
      }
    }
    if (pk < 1e-6) return;
    const g = Math.pow(10, db / 20) / pk;
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < d.length; i++) d[i] *= g;
    }
  }
  function cutAt(buf, t, sec) {
    const sr = buf.sampleRate,
      i0 = t * sr | 0,
      f = sr * (sec || .006) | 0;
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = i0; i < d.length; i++) {
        const u = i - i0;
        d[i] *= u < f ? Math.pow(1 - u / f, 2) : 0;
      }
    }
  }
  function revOf(b) {
    const r = ctx.createBuffer(2, b.length, b.sampleRate);
    for (let c = 0; c < 2; c++) {
      const s = b.getChannelData(c),
        d = r.getChannelData(c),
        n = s.length;
      for (let i = 0; i < n; i++) d[i] = s[n - 1 - i];
    }
    return r;
  }
  function duckFor(T, now) {
    const g = scB.gain,
      cv = g.value;
    g.cancelScheduledValues(now);
    g.setValueAtTime(cv > .001 ? cv : .001, now);
    if (T.duck) {
      const d = T.duck,
        h = now + d.at;
      g.linearRampToValueAtTime(d.pre, h - .05);
      g.linearRampToValueAtTime(0.0001, h + (d.fall || .008));
      g.setValueAtTime(0.0001, h + d.hold);
      g.linearRampToValueAtTime(1, h + d.hold + d.rel);
    } else if (T.dip) {
      const [a, v, r] = T.dip,
        h = now + a;
      g.linearRampToValueAtTime(1, Math.max(now + .05, h - .2));
      g.setValueAtTime(1, h - .12);
      g.linearRampToValueAtTime(v, h);
      g.linearRampToValueAtTime(1, h + r);
    } else g.linearRampToValueAtTime(1, now + .3);
    if (T.sweep && swN) {
      const [a, b, c, e] = T.sweep.t,
        F = swN.frequency;
      F.cancelScheduledValues(now);
      F.setValueAtTime(20000, now + a);
      F.exponentialRampToValueAtTime(T.sweep.f, now + b);
      F.setValueAtTime(T.sweep.f, now + c);
      F.exponentialRampToValueAtTime(20000, now + e);
    }
  }
  function trReady() {
    if (trBus) return;
    scB = ctx.createGain();
    scB.connect(sum);
    trG = ctx.createGain();
    trG.gain.value = Math.pow(10, -13 / 20);
    const inp = ctx.createGain();
    inp.connect(trG);
    TM().masterBus(ctx, trG, sum);
    trBus = inp;
  }
  const SC = [{
    n: 'Awakening',
    f: 'O',
    p: {
      inten: .4,
      ver: 'A'
    }
  }, {
    n: 'Tension',
    f: 'T'
  }, {
    n: 'Immersion',
    f: 'I',
    p: {}
  }, {
    n: 'Emotion',
    f: 'E'
  }, {
    n: "s191",
    f: 'D'
  }, {
    n: 'Cosmos',
    f: 'C'
  }, {
    n: 'Vibration',
    f: 'O',
    p: {
      inten: .7,
      sparse: 1,
      ver: 'C'
    }
  }];
  const SUG = [-2, -7, -3, -2.5, -2, 0, -4.5],
    db = v => Math.pow(10, v / 20),
    clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const TU = JSON.parse(JSON.stringify({
    "master": 0,
    "trDb": -13,
    "phoneDb": -2,
    "eq": [0, 0, 0, 0, 0],
    "scene": [{
      "db": 0,
      "rev": 0,
      "fade": 0
    }, {
      "db": 0,
      "rev": 0,
      "fade": 0
    }, {
      "db": 0,
      "rev": 0,
      "fade": 0
    }, {
      "db": 0,
      "rev": 0,
      "fade": 0
    }, {
      "db": 0,
      "rev": 0,
      "fade": 0
    }, {
      "db": 0,
      "rev": 0,
      "fade": 0
    }, {
      "db": 0,
      "rev": 0,
      "fade": 0
    }],
    "tr": [{
      "at": 0.02,
      "delay": 0,
      "db": 0,
      "a": 0,
      "b": 1,
      "filt": 1
    }, {
      "at": 0.02,
      "delay": 0,
      "db": 0,
      "a": 0,
      "b": 1,
      "filt": 1
    }, {
      "at": 0.02,
      "delay": 0,
      "db": 0,
      "a": 0,
      "b": 1,
      "filt": 1
    }, {
      "at": 0.02,
      "delay": 0,
      "db": 0,
      "a": 0,
      "b": 1,
      "filt": 1
    }, {
      "at": 0.02,
      "delay": 0,
      "db": 0,
      "a": 0,
      "b": 1,
      "filt": 1
    }, {
      "at": 0.02,
      "delay": 0,
      "db": 0,
      "a": 0,
      "b": 1,
      "filt": 1
    }, {
      "at": 0.02,
      "delay": 0,
      "db": 0,
      "a": 0,
      "b": 1,
      "filt": 0
    }],
    "layers": {},
    "ui": ["s192", "s193", "s194", "s195", "s196", "s197", "s192"],
    "uiB": [1, 2, 2, 2, 2, 2, 1],
    "foleyHv": -12,
    "foleyCv": -6,
    "foleyDb": 0,
    "voiceDb": 0,
    "motifDb": 0,
    "on": {
      "foley": 1,
      "voice": 1,
      "hotpot": 1,
      "glitch": 1,
      "motif": 0,
      "push": 1,
      "pointer": 1,
      "quake": 1
    }
  }));
  let TUNING = false,
    MAN = null,
    PRE = null;
  const banks = {},
    FACT = {};
  const fac = f => FACT[f] || (FACT[f] = MK[f]());
  function decode(ab) {
    if (window.BL_DECODE) return window.BL_DECODE(ctx, ab);
    return new Promise((res, rej) => {
      const p = ctx.decodeAudioData(ab, res, rej);
      if (p && p.catch) p.catch(rej);
    });
  }
  async function loadItem(name) {
    const it = MAN.files[name];
    let b = null;
    if (PRE.dec) {
      try {
        b = await PRE.dec(name);
      } catch (e) {}
    }
    if (!b) b = await decode((await PRE.get(name)).slice(0));
    if (it.n) {
      const r = b.sampleRate / MAN.sr,
        n = Math.round(it.n * r),
        o = Math.round(it.pad * b.sampleRate),
        c = ctx.createBuffer(b.numberOfChannels, n, b.sampleRate);
      for (let ch = 0; ch < b.numberOfChannels; ch++) {
        const s = b.getChannelData(ch).subarray(o, o + n);
        c.copyToChannel(s, ch);
      }
      b = c;
    }
    return b;
  }
  async function loadBank(F) {
    const out = {},
      names = MAN.banks[F];
    for (const nm of names) {
      out[nm.slice(F.length + 1)] = await loadItem(nm);
    }
    return out;
  }
  function bankOf(i) {
    const f = SC[i].f,
      F = f === 'C' ? 'O' : f;
    if (!banks[F]) {
      banks[F] = {
        p: null,
        b: null
      };
      banks[F].p = bankQ = bankQ.then(() => {
        if (MAN && MAN.banks[F]) return loadBank(F).catch(e => {
          console.warn('sound baked', e);
          STAT.err = String(e);
          return fac(f).renderBank(ctx.sampleRate, () => {});
        });
        return fac(f).renderBank(ctx.sampleRate, () => {});
      }).then(b => {
        banks[F].b = b;
        return b;
      }).catch(e => {
        console.warn('sound bank', e);
        STAT.err = String(e);
      });
    }
    return banks[F];
  }
  const irDone = {};
  function prewarmIR(f) {
    if (irDone[f]) return irDone[f];
    const m = fac(f);
    irDone[f] = (async () => {
      for (const a of m.irs) {
        const key = a[0] === 'n' ? f + 'n' + a[1] + '|' + a[2] + '|' + a[3] : f + 't' + a[1];
        if (IRC[key]) continue;
        const r = await fftIR(ctx.sampleRate, a, m.makeIR0.toString(), m.makeTunedIR0.toString());
        if (r) {
          const b = ctx.createBuffer(2, r[0].length, ctx.sampleRate);
          b.copyToChannel(r[0], 0);
          b.copyToChannel(r[1], 1);
          IRC[key] = b;
        }
      }
    })().catch(e => {
      STAT.err = String(e);
    });
    return irDone[f];
  }
  const LB = {};
  function liteBuf(i) {
    if (i < 0 || i > 6) return Promise.resolve(null);
    if (LB[i]) return LB[i];
    if (PRE && PRE.bed) return LB[i] = PRE.bed(i);
    LB[i] = window.fetch("@@/sound/lite/act" + i + '.m4a?v=1').then(r => r.ok ? r.arrayBuffer() : null).then(a => a && new Promise((res, rej) => ctx.decodeAudioData(a, res, rej))).catch(() => null);
    return LB[i];
  }
  function liteEng(i, s) {
    const g = ctx.createGain();
    g.gain.value = .53 / db(SUG[i] + TU.scene[i].db);
    g.connect(s.inp);
    let src = null;
    const api = {
      reset() {
        liteBuf(i + 1);
        if (src) return;
        liteBuf(i).then(b => {
          if (!b || !s.on || src) return;
          src = ctx.createBufferSource();
          src.buffer = b;
          src.loop = true;
          src.connect(g);
          src.start(ctx.currentTime + .02, Math.random() * b.duration);
        });
      },
      advance() {},
      setBank() {},
      stop() {
        if (src) {
          try {
            src.stop();
          } catch (e) {}
          try {
            src.disconnect();
          } catch (e) {}
          src = null;
        }
      }
    };
    return new Proxy(api, {
      get: (t, k) => k in t ? t[k] : k === 'master' || k === 'bus' ? g : () => {}
    });
  }
  function ensure(i) {
    const s = SC[i];
    if (s.eng) return s;
    s.mod = MK[s.f]();
    if (s.p) Object.assign(s.mod.P, s.p);
    const fd = TU.scene[i].fade || (i >= 3 && i <= 5 ? 3 : 0);
    if (fd) s.mod.P.fadeT = fd;
    s.inp = ctx.createGain();
    s.lp = ctx.createBiquadFilter();
    s.lp.type = 'lowpass';
    s.lp.Q.value = .6;
    s.lp.frequency.value = 20000;
    s.hp = ctx.createBiquadFilter();
    s.hp.type = 'highpass';
    s.hp.Q.value = .6;
    s.hp.frequency.value = 10;
    s.cross = ctx.createGain();
    s.cross.gain.value = 0;
    s.trim = ctx.createGain();
    s.trim.gain.value = db(SUG[i] + TU.scene[i].db);
    s.inp.connect(s.lp);
    s.lp.connect(s.hp);
    s.hp.connect(s.cross);
    s.cross.connect(s.trim);
    if (BL_LITE()) {
      s.eng = liteEng(i, s);
      return s;
    }
    s.eng = s.mod.engine(ctx, s.inp, null, null, null);
    if (s.mod.P.revG) s.mod.P.revG.gain.value = db(TU.scene[i].rev);
    const bk = bankOf(i);
    if (bk.b) s.eng.setBank(bk.b);else bk.p.then(b => {
      if (b) s.eng.setBank(b);
    });
    return s;
  }
  function wake(i) {
    const s = ensure(i);
    if (s.on) return;
    s.on = true;
    s.zeroAt = null;
    if (i === 0 && s.seen || i === 6) s.mod.P.quick = 1;
    if (i === 0 && !s.seen) s.mod.P.first = 1;
    s.seen = 1;
    s.trim.connect(scB);
    s.eng.reset(ctx.currentTime);
    s.eng.advance(ctx.currentTime + BL_AHEAD());
  }
  function sleep(i) {
    const s = SC[i];
    if (!s.on) return;
    s.on = false;
    try {
      s.trim.disconnect();
    } catch (e) {}
    if (BL_LITE() && s.eng && s.eng.stop) s.eng.stop();
  }
  function filters(i, u, now) {
    SC.forEach((s, k) => {
      if (!s.lp) return;
      let l = 20000,
        hp = 10;
      if (u > 0 && i >= 0 && TU.tr[i].filt) {
        if (i === 0 && k === 0) l = exp(20000, 1500, u);
        if (i === 1 && k === 1) l = exp(20000, 500, u);
        if (i === 2 && k === 3) l = exp(500, 20000, u);
        if (i === 3 && k === 3) l = exp(20000, 2500, u);
        if (i === 4 && k === 4) hp = exp(10, 1500, u);
        if (i === 4 && k === 5) l = exp(1500, 20000, u);
        if (i === 5 && k === 5) l = exp(20000, 1500, u);
      }
      s.lp.frequency.setTargetAtTime(l, now, .05);
      s.hp.frequency.setTargetAtTime(hp, now, .05);
    });
  }
  function trBank(i) {
    if (i < 0 || i >= TR.length) return null;
    if (TB[i]) return TB[i];
    const T = TR[i],
      B = TB[i] = {
        ready: false,
        fw: null,
        bw: null,
        bufs: [],
        rev: []
      };
    B.p = bankQ = bankQ.then(async () => {
      if (TB[i] !== B) return;
      if (!TUNING && MAN && MAN.files['tr' + i + '_fw']) {
        B.fw = await loadItem('tr' + i + '_fw');
        B.bw = await loadItem('tr' + i + '_bw');
        B.ready = true;
        return;
      }
      const n = Math.ceil(T.len * ctx.sampleRate),
        fw = TUNING ? null : ctx.createBuffer(2, n, ctx.sampleRate),
        bw = TUNING ? null : ctx.createBuffer(2, n, ctx.sampleRate);
      for (const l of T.L) {
        if (!TUNING && !l.on) continue;
        await new Promise(r => window.setTimeout(r, 0));
        const pre = l.pre ? await l.pre(T) : null;
        const o = new OfflineAudioContext(2, n, ctx.sampleRate);
        l.b(kit(o), o.destination, T, pre);
        let b = await o.startRendering();
        if (T.cut && !l.nocut) cutAt(b, T.hit, T.cutF);
        if (l.rev) b = revOf(b);
        scaleTo(b, l.pk);
        if (TUNING) {
          B.bufs.push(b);
          continue;
        }
        const rg = l.revG || T.revG || .5;
        for (let c = 0; c < 2; c++) {
          const s = b.getChannelData(c),
            F = fw.getChannelData(c),
            R = bw.getChannelData(c);
          if (l.revOnly) {
            const sk = Math.round((T.revSkip || 0) * ctx.sampleRate);
            for (let q = 0; q < n - sk; q++) R[q + sk] += s[q];
          } else for (let q = 0; q < n; q++) {
            F[q] += s[q];
            R[n - 1 - q] += s[q] * rg;
          }
        }
      }
      [fw, bw].forEach(bf => {
        const f = Math.round(.12 * ctx.sampleRate);
        for (let c = 0; c < 2; c++) {
          const d = bf.getChannelData(c);
          for (let q = 0; q < f; q++) d[n - 1 - q] *= q / f;
        }
      });
      B.fw = fw;
      B.bw = bw;
      B.ready = true;
    }).catch(e => {
      console.warn('sound transition', e);
      STAT.err = String(e);
    });
    return B;
  }
  const lastFire = {};
  let lastLight = 0;
  function fireT(i, dir, force) {
    const T = TR[i],
      B = trBank(i),
      key = i + ':' + dir,
      tn = ctx.currentTime;
    if (!force && dir > 0 && lastFire[i + ':-1'] && tn - lastFire[i + ':-1'] < 3.5) return false;
    if (!force && lastFire[key] && tn - lastFire[key] < 3) return false;
    if (!B || !B.ready) {
      STAT.miss = (STAT.miss || 0) + 1;
      if (B && B.p && !B.wait) {
        B.wait = 1;
        B.p.then(() => {
          B.wait = 0;
          if (B.ready && ctx.currentTime - tn < 1.2) fireT(i, dir, force);
        });
      }
      return false;
    }
    lastFire[key] = tn;
    const tu = TU.tr[i],
      now = ctx.currentTime + .02 + (dir > 0 ? tu.delay : 0);
    (TA[i] || []).forEach(a => {
      try {
        a.g.gain.cancelScheduledValues(now);
        a.g.gain.setTargetAtTime(0, now, .02);
        a.s.stop(now + .15);
      } catch (e) {}
    });
    TA[i] = [];
    const G = (T.gain || 1) * db(tu.db) * db(dir < 0 ? T.revDb || 0 : 0);
    const add = (buf, g, off) => {
      const s = ctx.createBufferSource(),
        n = ctx.createGain();
      s.buffer = buf;
      if (off && dir < 0 && T.revRise) {
        n.gain.setValueAtTime(0, now);
        n.gain.linearRampToValueAtTime(g * .16, now + .05);
        n.gain.linearRampToValueAtTime(g, now + T.revRise);
      } else if (off) {
        n.gain.setValueAtTime(0, now);
        n.gain.linearRampToValueAtTime(g, now + .05);
      } else n.gain.value = g;
      if (dir < 0 && T.revStop) {
        n.gain.setValueAtTime(g, now + T.revStop - (T.revFade || .25));
        n.gain.linearRampToValueAtTime(0, now + T.revStop);
        s.start(now, off || 0);
        s.stop(now + T.revStop + .02);
      } else s.start(now, off || 0);
      s.connect(n);
      n.connect(trBus);
      TA[i].push({
        s,
        g: n
      });
    };
    const skip = dir < 0 ? T.revSkip || 0 : 0;
    if (TUNING) {
      T.L.forEach((l, j) => {
        const L = TU.layers[i + ':' + l.id],
          on = L && L.on != null ? L.on : l.on;
        if (!on) return;
        const lg = db(L && L.db || 0),
          b = B.bufs[j];
        if (l.revOnly) {
          if (dir < 0) add(b, G * lg, 0);
          return;
        }
        if (dir > 0) add(b, G * lg, 0);else {
          if (!B.rev[j]) B.rev[j] = revOf(b);
          add(B.rev[j], G * lg * (l.revG || T.revG || .5), skip);
        }
      });
    } else add(dir > 0 ? B.fw : B.bw, G, skip);
    if (dir > 0) duckFor(T, now);
    if (dir < 0 && T.revGlitch) revGlitch(now + T.revStop - .06);
    return true;
  }
  const cdist = (a, b) => {
    const d = Math.abs(a - b);
    return Math.min(d, 7 - d);
  };
  let prevX = null,
    x = 0,
    prep = -1,
    advT = null,
    trAll = false;
  function checkCross() {
    const a = prevX;
    prevX = x;
    if (a == null || a === x) return;
    const dl = ((x - a + 10.5) % 7 + 7) % 7 - 3.5;
    if (Math.abs(dl) > 1.01) return;
    const A = a,
      B = a + dl;
    if (A < 3.5 && B >= 3.5 && (!lastLight || ctx.currentTime - lastLight > 3)) {
      lastLight = ctx.currentTime;
      lightGlitch();
    }
    for (let k = -1; k < 8; k++) {
      const kk = (k + 7) % 7,
        at = TU.tr[kk].at;
      if (window.__blNoTr && window.__blNoTr(kk)) continue;
      if (A < k + at && B >= k + at) fireT(kk, 1);
      if (A > k + .98 && B <= k + .98) fireT(kk, -1);
    }
  }
  const idle = () => new Promise(r => {
    const f = window.requestIdleCallback;
    if (f) f(() => r(), {
      timeout: 1500
    });else window.setTimeout(r, 60);
  });
  function prepare(i) {
    if (prep === i) return;
    prep = i;
    const eng1 = k => {
      if (k < 0 || k > 6) return;
      if (BL_LITE()) {
        if (!SC[k].eng) bankQ = bankQ.then(idle).then(() => {
          if (!SC[k].eng) ensure(k);
        }).catch(() => {});
        return;
      }
      bankOf(k);
      if (!SC[k].eng) {
        bankQ = bankQ.then(() => prewarmIR(SC[k].f)).then(idle).then(() => {
          if (!SC[k].eng) ensure(k);
        }).catch(e => {
          console.warn('sound engine', e);
          STAT.err = String(e);
        });
      }
    };
    if (!trAll) {
      trAll = true;
      eng1(i);
      for (let k = 0; k < 7; k++) trBank(k);
    }
    eng1(i);
    eng1(i + 1);
    if (i + 1 < 7) trBank(i + 1);
    if (i - 1 >= 0) {
      trBank(i - 1);
      eng1(i - 1);
    }
    eng1(i + 2);
    if (i + 2 < 7) trBank(i + 2);
    if (i >= 4) {
      bankOf(0);
      trBank(6);
      eng1(0);
    }
  }
  function apply(xIn) {
    x = xIn;
    const now = ctx.currentTime,
      i = Math.min(6, Math.floor(x)),
      u0 = x - i,
      t = TU.tr[i],
      u = clamp((u0 - t.a) / Math.max(.02, t.b - t.a), 0, 1),
      nx = i < 6 ? i + 1 : 0,
      want = new Map();
    want.set(i, Math.cos(Math.PI * u / 2));
    if (u > .002) want.set(nx, Math.sin(Math.PI * u / 2));
    SC.forEach((s, k) => {
      const v = want.get(k);
      if (v != null && v > .0005) {
        wake(k);
        s.zeroAt = null;
        s.cross.gain.setTargetAtTime(v, now, .05);
      } else if (s.on) {
        s.cross.gain.setTargetAtTime(0, now, .05);
        if (s.zeroAt == null) s.zeroAt = now;else if (now - s.zeroAt > .5) sleep(k);
      }
    });
    filters(i < 6 ? i : -1, i < 6 ? u : 0, now);
    checkCross();
    {
      const em = SC[3];
      if (em.mod) {
        const off = x > 3.001 && x < 4 ? 0 : 1;
        em.mod.P.on.gull = off;
        em.mod.P.on.bird = off;
      }
    }
    prepare(i);
    if (Math.abs(x - Math.round(x)) < .004) arrive(Math.round(x) % 7);
  }
  let mV = null,
    eqN = [],
    tapeN = null;
  const EQB = [['lowshelf', 90], ['peaking', 300, .8], ['peaking', 1200, .8], ['peaking', 4000, .9], ['highshelf', 10000]];
  let coarseDev = false;
  function tuneApply() {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (mV) mV.gain.setTargetAtTime(db(TU.master), t, .05);
    sum.gain.setTargetAtTime(coarseDev ? db(TU.phoneDb) : 1, t, .05);
    eqN.forEach((f, i) => f.gain.setTargetAtTime(TU.eq[i], t, .05));
    if (trG) trG.gain.setTargetAtTime(db(TU.trDb), t, .05);
    SC.forEach((s, i) => {
      if (s.trim) s.trim.gain.setTargetAtTime(db(SUG[i] + TU.scene[i].db), t, .05);
      if (s.mod && s.mod.P.revG) s.mod.P.revG.gain.setTargetAtTime(db(TU.scene[i].rev), t, .1);
      if (s.mod && TU.scene[i].fade) s.mod.P.fadeT = TU.scene[i].fade;
    });
  }
  function start(c, out, opts) {
    ctx = c;
    coarseDev = !!(opts && opts.phone);
    TUNING = !!(opts && opts.tune);
    PRE = opts && opts.pre || null;
    if (coarseDev) SC[2].p.air = .5;
    if (TUNING) {
      try {
        const v = JSON.parse(window.localStorage.getItem('bsTune3') || 'null');
        if (v && v.tr && v.scene) Object.assign(TU, v);
      } catch (e) {}
    }
    sum = ctx.createGain();
    sum.gain.value = coarseDev ? db(TU.phoneDb) : 1;
    const lim = ctx.createDynamicsCompressor();
    lim.threshold.value = -6;
    lim.knee.value = 2;
    lim.ratio.value = 20;
    lim.attack.value = .001;
    lim.release.value = .12;
    let last = sum;
    EQB.forEach((d, i) => {
      const f = ctx.createBiquadFilter();
      f.type = d[0];
      f.frequency.value = d[1];
      if (d[2]) f.Q.value = d[2];
      f.gain.value = TU.eq[i];
      last.connect(f);
      last = f;
      eqN.push(f);
    });
    mV = ctx.createGain();
    mV.gain.value = db(TU.master);
    last.connect(mV);
    mV.connect(lim);
    lim.connect(out);
    trReady();
    interactStart(opts);
    bankQ = bankQ.then(() => PRE && PRE.manifest).then(m => {
      MAN = m || null;
    }).catch(() => {
      MAN = null;
    });
    advT = window.setInterval(() => {
      if (ctx.state !== 'running') return;
      const now = ctx.currentTime;
      SC.forEach(s => {
        if (s.on) s.eng.advance(now + BL_AHEAD());
      });
    }, 250);
    if (opts && opts.debug) {
      const an = ctx.createAnalyser();
      an.fftSize = 2048;
      lim.connect(an);
      window.__bsA = {
        an,
        SC,
        TB,
        TR,
        banks,
        get x() {
          return x;
        }
      };
    }
  }
  function status() {
    return {
      banks: Object.keys(banks).filter(f => banks[f].b).join(''),
      tr: Object.keys(TB).filter(k => TB[k].ready).join(''),
      on: SC.filter(s => s.on).map(s => s.n).join('+'),
      err: STAT.err || null,
      worker: !fwBad && !!fw,
      baked: !!MAN,
      miss: STAT.miss || 0,
      fired: Object.keys(lastFire).join(' ')
    };
  }
  const bake = {
    bank: f => {
      const m = MK[f]();
      return m.renderBank(ctx.sampleRate, () => {});
    },
    async tr(i) {
      MAN = null;
      const B = trBank(i);
      await B.p;
      return B;
    }
  };
  const API = {
    prep: i => prepare(i),
    ck: (r, d) => {
      if (isFinite(r) && isFinite(d)) {
        MIXK.rice = r;
        MIXK.dish = d;
      }
    },
    x: () => x,
    start,
    apply,
    status,
    TU,
    TR,
    SC,
    tuneApply,
    fire: (i, d) => {
      const B = trBank(i);
      if (B.ready) return fireT(i, d, 1);
      B.p.then(() => fireT(i, d, 1));
    },
    bake
  };
  const UIV = (() => {
    const NORM = {
      "s195": -.7,
      "s192": -1.4,
      "s196": 1.4,
      "s198": .8,
      "s194": 2.3,
      "s193": 5.3,
      "s199": .4,
      "s197": 9.6,
      "s133": .6,
      "s200": 8
    };
    const T = (f, t, a, dec, ty, d, det) => {
      const o = ctx.createOscillator(),
        g = ctx.createGain();
      o.type = ty || 'sine';
      o.frequency.value = f;
      if (det) o.detune.value = det;
      g.gain.setValueAtTime(.00001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(a, .00002), t + .003);
      g.gain.setTargetAtTime(.00001, t + .004, dec);
      o.connect(g);
      g.connect(d);
      o.start(t);
      o.stop(t + dec * 8 + .02);
      return o;
    };
    const air = (t, a, f, dec, d) => {
      const n = ctx.createBufferSource(),
        len = ctx.sampleRate * .05 | 0,
        b = ctx.createBuffer(1, len, ctx.sampleRate),
        q = b.getChannelData(0);
      for (let i = 0; i < len; i++) q[i] = Math.random() * 2 - 1;
      n.buffer = b;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = f;
      bp.Q.value = 1.4;
      const g = ctx.createGain();
      g.gain.setValueAtTime(a, t);
      g.gain.setTargetAtTime(.0001, t + .001, dec);
      n.connect(bp);
      bp.connect(g);
      g.connect(d);
      n.start(t);
    };
    const lpf = (f, d, q) => {
      const l = ctx.createBiquadFilter();
      l.type = 'lowpass';
      l.frequency.value = f;
      l.Q.value = q || .5;
      l.connect(d);
      return l;
    };
    const R = {
      "s195": (f, t, a, c, d) => {
        T(f, t, a, c ? .14 : .07, 'sine', d, -2);
        T(f, t, a * .6, c ? .12 : .06, 'sine', d, 3);
        T(f * 2.76, t, a * .28, c ? .05 : .025, 'sine', d);
        air(t, a * .5, f * 4, .003, d);
      },
      "s192": (f, t, a, c, d) => {
        const l = lpf(Math.min(2200, f * 3), d);
        T(f, t, a * 1.2, c ? .16 : .08, 'triangle', l, -3);
        T(f, t, a * .8, c ? .14 : .07, 'triangle', l, 3);
        T(f / 2, t, a * .3, c ? .1 : .05, 'sine', d);
      },
      "s196": (f, t, a, c, d) => {
        const m = ctx.createOscillator(),
          mg = ctx.createGain(),
          e = t + .9;
        m.frequency.value = f * 3.5;
        mg.gain.setValueAtTime(f * 1.4, t);
        mg.gain.setTargetAtTime(0, t, c ? .05 : .025);
        m.connect(mg);
        const o = T(f, t, a, c ? .2 : .09, 'sine', d);
        mg.connect(o.frequency);
        m.start(t);
        m.stop(e);
      },
      "s198": (f, t, a, c, d) => {
        const b = Math.min(f, 700);
        T(b, t, a * 1.4, c ? .09 : .05, 'sine', d);
        T(b * 4, t, a * .35, c ? .025 : .014, 'sine', d);
        T(b * 10, t, a * .1, .008, 'sine', d);
      },
      "s194": (f, t, a, c, d) => {
        const o = T(f * .7, t, a * 1.2, c ? .08 : .045, 'sine', d);
        o.frequency.exponentialRampToValueAtTime(f * 1.35, t + .06);
        T(f * 2, t + .012, a * .15, .02, 'sine', d);
      },
      "s193": (f, t, a, c, d) => {
        const b = Math.min(f, 620),
          l = lpf(1500, d);
        T(b * .5, t, a * 1.6, c ? .05 : .028, 'triangle', l);
        T(b * 1.5, t, a * .45, .016, 'square', l);
        air(t, a * .6, 1200, .004, d);
      },
      "s199": (f, t, a, c, d) => {
        const l = lpf(f * 5, d);
        T(f * .5, t, a * 1.2, c ? .18 : .09, 'sawtooth', l, -2);
        T(f * .5, t, a * .7, c ? .14 : .07, 'triangle', l, 2);
        air(t, a * .4, f * 2, .003, d);
      },
      "s197": (f, t, a, c, d) => {
        const l = lpf(2800, d, 3);
        l.frequency.setValueAtTime(5200, t);
        l.frequency.exponentialRampToValueAtTime(900, t + .05);
        T(f, t, a * .55, c ? .035 : .018, 'square', l);
        T(f * 2.01, t, a * .2, .012, 'square', l);
      },
      "s133": (f, t, a, c, d) => {
        [[1, 1, .11], [2.76, .5, .07], [5.4, .26, .05], [8.93, .1, .03]].forEach(([r, x, tc]) => T(f * r, t, a * x, c ? tc * 1.6 : tc * .8, 'sine', d));
      },
      "s200": (f, t, a, c, d) => {
        air(t, a * 3, f * 2, c ? .008 : .004, d);
      }
    };
    Object.keys(R).forEach(n => {
      const fn = R[n],
        g = Math.pow(10, NORM[n] / 20);
      R[n] = (f, t, a, c, d) => fn(f, t, a * g, c, d);
    });
    return R;
  })();
  const SCL = [{
    s: [8, 9, 12, 16, 18, 24, 27],
    v: 'glass',
    w: .45
  }, {
    s: [4, 5, 6, 8, 10, 12, 16],
    v: 'soft',
    w: .25
  }, {
    s: [8, 10, 12, 14, 16, 20, 24],
    v: 'glass',
    w: .6
  }, {
    s: [8, 10, 12, 16, 20, 24, 32],
    v: 'soft',
    w: .3
  }, {
    s: [16, 18, 22, 24, 32, 36, 44],
    v: 'metal',
    w: .9
  }, {
    s: [14, 18, 22, 28, 36, 44, 56],
    v: 'glass',
    w: .65
  }, {
    s: [8, 9, 12, 16, 18, 24, 27],
    v: 'glass',
    w: .45
  }];
  let fgIn = null,
    fgW = null,
    lastHit = 0,
    fat = 0,
    seqN = 0,
    heat = 0,
    heatT = 0,
    nextB = 0,
    hotOn = false;
  function interactStart(opts) {
    fgIn = ctx.createGain();
    const m = fac('O').masterBus(ctx, fgIn, opts && opts.fg || sum);
    fgW = ctx.createGain();
    fgW.gain.value = .25;
    fgW.connect(fgIn);
    bankQ = bankQ.then(() => prewarmIR('O')).then(() => {
      const b = IRC['On5.5|0.7|0.03'];
      if (b) {
        const c = ctx.createConvolver();
        c.buffer = b;
        const r = ctx.createGain();
        fgW.disconnect();
        fgW.connect(c);
        c.connect(r);
        r.connect(fgIn);
      }
    }).catch(() => {});
    window.setInterval(hotTick, 60);
    const sw = ctx.createBiquadFilter();
    sw.type = 'lowpass';
    sw.frequency.value = 20000;
    sw.Q.value = .7;
    scB.disconnect();
    scB.connect(sw);
    const dry = ctx.createGain(),
      inG = ctx.createGain(),
      dl = ctx.createDelay(.2),
      fb = ctx.createGain(),
      wet = ctx.createGain();
    dl.delayTime.value = .045;
    fb.gain.value = 0;
    wet.gain.value = 0;
    const tp = ctx.createDelay(.3);
    tp.delayTime.value = .08;
    tapeN = tp;
    const spl = ctx.createChannelSplitter(2),
      mg = ctx.createChannelMerger(2),
      gL = ctx.createGain(),
      gR = ctx.createGain();
    sw.connect(tp);
    tp.connect(spl);
    spl.connect(gL, 0);
    spl.connect(gR, 1);
    gL.connect(mg, 0, 0);
    gR.connect(mg, 0, 1);
    mg.connect(dry);
    dry.connect(sum);
    mg.connect(inG);
    lrN = [gL, gR];
    window.setInterval(tapeTick, 40);
    inG.connect(dl);
    dl.connect(fb);
    fb.connect(dl);
    dl.connect(wet);
    wet.connect(sum);
    swN = sw;
    glN = {
      dry,
      inG,
      fb,
      wet
    };
  }
  let swN = null,
    glN = null,
    lrN = null,
    tV = 0,
    tO = 0,
    tT = 0;
  function push(v) {
    if (!TU.on.push) return;
    if (Math.abs(x - Math.round(x)) > .02) return;
    tV = clamp(tV + v, -1.2, 1.2);
  }
  function tapeTick() {
    if (!ctx || ctx.state !== 'running' || !tapeN) return;
    const n = ctx.currentTime,
      dt = Math.min(.1, n - (tT || n));
    tT = n;
    if (Math.abs(x - Math.round(x)) > .02) tV = 0;
    tO = clamp(tO - tV * .03 * dt, -.07, .07);
    tO *= Math.exp(-dt / 1.5);
    tV *= Math.exp(-dt / .18);
    tapeN.delayTime.setTargetAtTime(.08 + tO, n, .025);
  }
  function pointer(a) {
    if (!TU.on.pointer || !lrN) return;
    const n = ctx.currentTime;
    lrN[0].gain.setTargetAtTime(db(-a * 1.75), n, .2);
    lrN[1].gain.setTargetAtTime(db(a * 1.75), n, .2);
  }
  let qLast = 0;
  function quake(m) {
    if (!TU.on.quake || !fgIn || ctx.state !== 'running') return;
    qLast = ctx.currentTime;
    const t = ctx.currentTime + .02,
      M = clamp(m, 1, 7),
      T = 2.5 + M * .5,
      A = window.__blTier === 'lite' ? .05 + M * .012 : .012 + M * .003,
      lp = ctx.createBiquadFilter(),
      g = ctx.createGain(),
      p = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(90, t);
    lp.frequency.linearRampToValueAtTime(320, t + T * .4);
    lp.frequency.linearRampToValueAtTime(70, t + T);
    g.gain.setValueAtTime(.0001, t);
    g.gain.linearRampToValueAtTime(A, t + T * .35);
    g.gain.linearRampToValueAtTime(.0001, t + T);
    if (p.pan) {
      p.pan.setValueAtTime(-.8, t);
      p.pan.linearRampToValueAtTime(.8, t + T);
    }
    [[.5, 1], [1, .8], [1.5, .3]].forEach(([r, a]) => {
      const o = ctx.createOscillator(),
        m2 = ctx.createGain();
      o.type = 'triangle';
      o.frequency.value = D2 * r;
      o.detune.value = rnd(-6, 6);
      m2.gain.value = a;
      o.connect(m2);
      m2.connect(lp);
      o.start(t);
      o.stop(t + T + .05);
    });
    lp.connect(g);
    g.connect(p);
    p.connect(fgIn);
  }
  function dest(p) {
    const g = ctx.createGain();
    if (ctx.createStereoPanner) {
      const n = ctx.createStereoPanner();
      n.pan.value = clamp(p || 0, -1, 1);
      g.connect(n);
      n.connect(fgIn);
      return g;
    }
    g.connect(fgIn);
    return g;
  }
  function tone(f, t, a, dec, type, d) {
    const o = ctx.createOscillator(),
      g = ctx.createGain();
    o.type = type || 'sine';
    o.frequency.value = f;
    g.gain.setValueAtTime(.00001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(a, .00002), t + .003);
    g.gain.setTargetAtTime(.00001, t + .004, dec);
    o.connect(g);
    g.connect(d);
    o.start(t);
    o.stop(t + dec * 8 + .02);
  }
  function foley(el, click, px, soft) {
    if (!TU.on.foley || !fgIn) return;
    const n = ctx.currentTime;
    if (n - lastHit < (soft ? .3 : click ? .03 : .06)) return;
    fat = Math.max(0, fat - (n - lastHit) * 2.2);
    lastHit = n;
    fat = Math.min(5, fat + 1);
    const si = Math.min(6, Math.round(x) % 7),
      sc = SCL[si],
      S = sc.s,
      ub = TU.uiB[si],
      h = (el || 0) + (click && ub === 1 ? seqN++ : 0),
      k = ub === 2 ? S[Math.floor(Math.random() * S.length)] : S[(h % S.length + S.length) % S.length],
      f = D2 * k * (1 + rnd(-.002, .002)),
      A = .09 * db((click ? TU.foleyCv : TU.foleyHv) + TU.foleyDb) / (1 + fat * .3),
      d = dest(px || 0),
      t = n + .002,
      w = ctx.createGain();
    w.gain.value = sc.w;
    d.connect(w);
    w.connect(fgW);
    (UIV[TU.ui[si]] || UIV["s192"])(f, t, A, click, d);
  }
  function say(chars) {
    if (!TU.on.voice || !fgIn) return;
    const STEPS = [4, 5, 6, 7, 8];
    let t = ctx.currentTime + .04,
      idx = 1 + Math.floor(Math.random() * 2);
    const sec = clamp(.7 + chars / 70, .9, 3.4),
      end = t + sec,
      wave = (() => {
        const a = [1, .55, .34, .22, .14, .09, .06],
          re = new Float32Array(a.length + 1),
          im = new Float32Array(a.length + 1);
        a.forEach((v, i) => im[i + 1] = v);
        return ctx.createPeriodicWave(re, im);
      })(),
      bus = ctx.createGain(),
      lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 3800;
    lp.Q.value = .5;
    bus.gain.value = db(TU.voiceDb);
    bus.connect(lp);
    lp.connect(fgIn);
    const w = ctx.createGain();
    w.gain.value = .3;
    lp.connect(w);
    w.connect(fgW);
    while (t < end) {
      const last = t + .25 >= end,
        d = .13 + Math.random() * .12,
        gap = Math.random() < .14 ? .1 + Math.random() * .12 : .012;
      idx = clamp(idx + [-1, 0, 0, 1][Math.floor(Math.random() * 4)], 0, 4);
      if (last) idx = Math.random() < .5 ? 0 : 1;
      const f = D2 * STEPS[idx] / 2 * (1 + rnd(-.004, .004)),
        o = ctx.createOscillator(),
        g = ctx.createGain(),
        a = .05 * rnd(.7, 1) * (last ? .7 : 1);
      o.setPeriodicWave(wave);
      o.frequency.setValueAtTime(f * rnd(.985, 1.015), t);
      o.frequency.linearRampToValueAtTime(f, t + d * .4);
      if (last) o.frequency.linearRampToValueAtTime(f * .97, t + d * 1.6);
      g.gain.setValueAtTime(.0001, t);
      g.gain.linearRampToValueAtTime(a, t + .018);
      g.gain.setValueAtTime(a, t + d * .7);
      g.gain.linearRampToValueAtTime(.0001, t + d * (last ? 1.7 : 1.05));
      o.connect(g);
      g.connect(bus);
      o.start(t);
      o.stop(t + d * 1.8);
      t += d + gap;
    }
  }
  let potG = null;
  function potBus() {
    if (!potG) {
      potG = ctx.createGain();
      potG.gain.value = 0;
      potG.connect(fgIn);
    }
    return potG;
  }
  function potDest(p) {
    const g = ctx.createGain(),
      b = potBus();
    if (ctx.createStereoPanner) {
      const n = ctx.createStereoPanner();
      n.pan.value = clamp(p || 0, -1, 1);
      g.connect(n);
      n.connect(b);
    } else g.connect(b);
    return g;
  }
  function hotTick() {
    if (!ctx || ctx.state !== 'running' || !fgIn) return;
    const n = ctx.currentTime;
    heat += (heatT - heat) * (heatT > heat ? .22 : .25);
    if (!TU.on.hotpot || heatT < .02 || n < nextB) return;
    nextB = n + rnd(.04, .2) / (.25 + heat * 1.5);
    const BUB = [6, 8, 9, 10, 12, 15, 16],
      k = BUB[Math.floor(Math.random() * BUB.length)],
      f = D2 * k,
      t = n + .003,
      o = ctx.createOscillator(),
      g = ctx.createGain(),
      a = (.018 + .03 * heat) * rnd(.5, 1);
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(f * rnd(1.2, 1.45), t + rnd(.07, .12));
    g.gain.setValueAtTime(.0001, t);
    g.gain.linearRampToValueAtTime(a, t + .004);
    g.gain.setTargetAtTime(.0001, t + .006, rnd(.03, .05));
    o.connect(g);
    g.connect(potDest(rnd(-.5, .5)));
    o.start(t);
    o.stop(t + .28);
    if (heatT > .7 && Math.random() < .55) {
      const s = ctx.createBufferSource(),
        hp = ctx.createBiquadFilter(),
        e = ctx.createGain(),
        d = rnd(.005, .018);
      s.buffer = crkB || (crkB = (() => {
        const b = ctx.createBuffer(1, ctx.sampleRate * .1 | 0, ctx.sampleRate),
          q = b.getChannelData(0);
        for (let i = 0; i < q.length; i++) q[i] = Math.random() * 2 - 1;
        return b;
      })());
      hp.type = 'highpass';
      hp.frequency.value = rnd(5500, 9000);
      e.gain.setValueAtTime(rnd(.012, .03), t);
      e.gain.setTargetAtTime(.0001, t + .001, d);
      s.connect(hp);
      hp.connect(e);
      e.connect(potDest(rnd(-.8, .8)));
      s.start(t, rnd(0, .05));
      s.stop(t + d * 5);
    }
  }
  let crkB = null;
  let potT = 0;
  function potFade(v, sec) {
    const n = ctx.currentTime,
      b = potBus();
    b.gain.cancelScheduledValues(n);
    b.gain.setValueAtTime(b.gain.value, n);
    b.gain.linearRampToValueAtTime(v, n + sec);
  }
  function hotpot(st) {
    const n = ctx.currentTime,
      b = potBus();
    const up = () => {
        window.clearTimeout(potT);
        b.gain.cancelScheduledValues(n);
        b.gain.setTargetAtTime(1, n, .12);
      },
      down = () => {
        b.gain.cancelScheduledValues(n);
        b.gain.setTargetAtTime(0, n, .22);
      };
    if (st === 'hover') {
      heatT = Math.max(heatT, .6);
      up();
    } else if (st === 'leave') {
      if (!hotOn) {
        heatT = 0;
        down();
      }
    } else if (st === 'open') {
      hotOn = true;
      heatT = 1;
      up();
      const t = n + .01;
      [[0, 32, .06], [.1, 36, .04]].forEach(([d, k, a]) => {
        const x = potDest(.3);
        tone(D2 * k, t + d, a, .05, 'sine', x);
        tone(D2 * k * 2.76, t + d, a * .3, .025, 'sine', x);
      });
    } else if (st === 'close') {
      hotOn = false;
      condiment(null);
      potFade(0, 1.25);
      window.clearTimeout(potT);
      potT = window.setTimeout(() => {
        if (!hotOn) heatT = 0;
      }, 1250);
    }
  }
  let condi = null;
  function condiment(d) {
    const n = ctx.currentTime;
    if (d && d.on && condi) {
      condi.set(d.f);
      return;
    }
    if (condi) {
      if (hotOn) {
        window.clearTimeout(potT);
        heatT = 1;
        potFade(1, 1.25);
      }
      const c = condi;
      condi = null;
      c.g.gain.cancelScheduledValues(n);
      c.g.gain.setTargetAtTime(0, n, .05);
      c.st.forEach(o => {
        try {
          o.stop(n + .4);
        } catch (e) {}
      });
    }
    if (!d || !d.on || !fgIn) return;
    if (hotOn) {
      window.clearTimeout(potT);
      potFade(0, 1.25);
      potT = window.setTimeout(() => {
        if (condi) heatT = 0;
      }, 1250);
    }
    const lvl = f => .09 * db(TU.foleyCv + TU.foleyDb) * 1.1 * (f > 1500 ? Math.pow(1500 / f, .6) : 1),
      o = ctx.createOscillator(),
      h = ctx.createOscillator(),
      hg = ctx.createGain(),
      sw = ctx.createOscillator(),
      swG = ctx.createGain(),
      am = ctx.createOscillator(),
      amG = ctx.createGain(),
      p = ctx.createGain(),
      g = ctx.createGain();
    let f0 = d.f || 1175;
    o.frequency.value = f0;
    h.frequency.value = f0 * 2;
    hg.gain.value = f0 > 5000 ? 0 : .2;
    sw.frequency.value = .31;
    swG.gain.value = 30;
    sw.connect(swG);
    swG.connect(o.detune);
    swG.connect(h.detune);
    am.frequency.value = 7;
    amG.gain.value = .35;
    p.gain.value = .65;
    am.connect(amG);
    amG.connect(p.gain);
    o.connect(p);
    h.connect(hg);
    hg.connect(p);
    p.connect(g);
    g.gain.value = 0;
    g.gain.setTargetAtTime(lvl(f0), n, .12);
    g.connect(dest(0));
    const st = [o, h, sw, am];
    st.forEach(x => x.start(n));
    condi = {
      g,
      st,
      set(f) {
        const t = ctx.currentTime;
        o.frequency.setTargetAtTime(f, t, .03);
        h.frequency.setTargetAtTime(f * 2, t, .03);
        hg.gain.setTargetAtTime(f > 5000 ? 0 : .2, t, .03);
        g.gain.setTargetAtTime(lvl(f), t, .06);
      }
    };
  }
  const BELL = {
    "s201": [[1, 1, 1], [2.32, .28, .6], [4.25, .16, .36], [6.63, .08, .22]]
  };
  const BELLP = {
    v: "s201",
    k: 33,
    dec: 3.6,
    br: .66,
    beat: 1.8,
    ting: .76,
    wet: .27,
    rev: 2.7,
    pre: .055,
    bri: .86,
    db: -19.5
  };
  function ringBell(o, dry, wet, t, P) {
    const base = D2 * P.k,
      sr = o.sampleRate,
      out = o.createGain(),
      send = o.createGain();
    out.gain.value = Math.pow(10, P.db / 20);
    send.gain.value = P.wet;
    out.connect(dry);
    out.connect(send);
    send.connect(wet);
    (BELL[P.v] || BELL["s201"]).forEach(([r, a, d]) => {
      const f = base * r;
      if (f > sr * .42) return;
      const A = a * Math.pow(P.br, Math.log2(Math.max(r, 1))),
        T = P.dec * d,
        g = o.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(A, t + .0015);
      g.gain.setTargetAtTime(0, t + .0015, T / 6.9);
      g.connect(out);
      [-1, 1].forEach(s => {
        const n = o.createOscillator();
        n.frequency.value = f;
        n.detune.value = s * P.beat * (.6 + r * .25);
        const q = o.createGain();
        q.gain.value = .5;
        n.connect(q);
        q.connect(g);
        n.start(t);
        n.stop(t + T * 1.6 + .05);
      });
    });
    if (P.ting > 0) {
      const len = Math.round(sr * .03),
        b = o.createBuffer(1, len, sr),
        q = b.getChannelData(0);
      for (let i = 0; i < len; i++) q[i] = Math.random() * 2 - 1;
      const s = o.createBufferSource();
      s.buffer = b;
      const bp = o.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = Math.min(sr * .4, base * 5.2);
      bp.Q.value = 1.6;
      const e = o.createGain();
      e.gain.setValueAtTime(P.ting * .5, t);
      e.gain.setTargetAtTime(0, t + .0005, .005);
      s.connect(bp);
      bp.connect(e);
      e.connect(out);
      s.start(t);
    }
  }
  function bellIR(o, sec, pre, bright) {
    const sr = o.sampleRate,
      p = Math.round(pre * sr),
      n = Math.round(sec * sr) + p,
      b = o.createBuffer(2, n, sr);
    for (let c = 0; c < 2; c++) {
      const d = b.getChannelData(c);
      let lp = 0;
      for (let i = p; i < n; i++) {
        const u = (i - p) / (n - p),
          co = .04 + .5 * bright * Math.pow(1 - u, 1.6);
        lp += co * (Math.random() * 2 - 1 - lp);
        const fade = Math.min(1, (i - p) / (sr * .012));
        d[i] = lp * Math.pow(1 - u, 3.4) * fade;
      }
      let e = 0;
      for (let i = 0; i < n; i++) e += d[i] * d[i];
      const k = 1 / Math.sqrt(e / 3 + 1e-9);
      for (let i = 0; i < n; i++) d[i] *= k;
    }
    return b;
  }
  function enterBell() {
    if (!fgIn) return;
    const P = BELLP,
      dry = dest(0),
      w = ctx.createConvolver();
    w.normalize = false;
    w.buffer = bellIR(ctx, P.rev, P.pre, P.bri);
    w.connect(fgIn);
    ringBell(ctx, dry, w, ctx.currentTime + .02, P);
    window.setTimeout(() => {
      try {
        w.disconnect();
      } catch (e) {}
    }, (P.rev + P.dec * 1.8 + 1) * 1000);
  }
  function lightGlitch() {
    if (!TU.on.glitch || !fgIn) return;
    const t0 = ctx.currentTime + .01,
      S = [48, 64, 72, 96, 128];
    if (!crkB) {
      crkB = ctx.createBuffer(1, ctx.sampleRate * .1 | 0, ctx.sampleRate);
      const q = crkB.getChannelData(0);
      for (let i = 0; i < q.length; i++) q[i] = Math.random() * 2 - 1;
    }
    [[.16, 1], [.232, .7], [.304, .55], [.424, .95]].forEach(([dt, a]) => {
      const c = 3 + Math.floor(Math.random() * 3);
      let tt = t0 + dt - .012;
      for (let i = 0; i < c; i++) {
        const d = dest(i % 2 ? .85 : -.85),
          w = ctx.createGain();
        w.gain.value = .5;
        d.connect(w);
        w.connect(fgW);
        tone(D2 * S[Math.floor(Math.random() * S.length)], tt, .085 * a * (1 - i / c * .45), .01 + Math.random() * .012, 'square', d);
        tt += .016 + Math.random() * .02;
      }
      const s = ctx.createBufferSource(),
        hp = ctx.createBiquadFilter(),
        e = ctx.createGain(),
        t = t0 + dt;
      s.buffer = crkB;
      hp.type = 'highpass';
      hp.frequency.value = 5500;
      e.gain.setValueAtTime(.08 * a, t);
      e.gain.setTargetAtTime(.0001, t + .001, .008);
      s.connect(hp);
      hp.connect(e);
      e.connect(dest(0));
      s.start(t, Math.random() * .05);
      s.stop(t + .06);
    });
    const b = dest(0),
      w = ctx.createGain();
    w.gain.value = .8;
    b.connect(w);
    w.connect(fgW);
    tone(D2 * 96, t0 + .424, .04, .2, 'sine', b);
    tone(D2 * 128, t0 + .424, .022, .14, 'sine', b);
  }
  function revGlitch(t0, L = 2, F = 1.5, G = 1) {
    if (!TU.on.glitch || !fgIn) return;
    const S = [48, 64, 72, 96, 128, 144, 192],
      m = ctx.createGain();
    m.gain.setValueAtTime(G, t0);
    m.gain.setValueAtTime(G, t0 + F);
    m.gain.linearRampToValueAtTime(.0001, t0 + L);
    m.connect(fgIn);
    if (!crkB) {
      crkB = ctx.createBuffer(1, ctx.sampleRate * .1 | 0, ctx.sampleRate);
      const q = crkB.getChannelData(0);
      for (let i = 0; i < q.length; i++) q[i] = Math.random() * 2 - 1;
    }
    const out = p => {
      const g = ctx.createGain();
      if (ctx.createStereoPanner) {
        const n = ctx.createStereoPanner();
        n.pan.value = p;
        g.connect(n);
        n.connect(m);
      } else g.connect(m);
      return g;
    };
    let t = t0;
    while (t < t0 + L) {
      const a = .55 + Math.random() * .45,
        c = 2 + Math.floor(Math.random() * 3);
      let tt = t;
      for (let i = 0; i < c; i++) {
        const d = out((Math.random() * 2 - 1) * .85);
        tone(D2 * S[Math.floor(Math.random() * S.length)], tt, .1 * a * (1 - i / c * .4), .008 + Math.random() * .012, 'square', d);
        tt += .012 + Math.random() * .018;
      }
      const n = ctx.createBufferSource(),
        hp = ctx.createBiquadFilter(),
        e = ctx.createGain();
      n.buffer = crkB;
      hp.type = 'highpass';
      hp.frequency.value = 5500;
      e.gain.setValueAtTime(.09 * a, t);
      e.gain.setTargetAtTime(.0001, t + .001, .008);
      n.connect(hp);
      hp.connect(e);
      e.connect(out((Math.random() * 2 - 1) * .6));
      n.start(t, Math.random() * .05);
      n.stop(t + .06);
      t += .05 + Math.random() * .13;
    }
  }
  function glitchNow() {
    if (!TU.on.glitch || !glN) return;
    const t = ctx.currentTime + .005,
      G = .045,
      R = 3,
      L = G * R,
      e = .004,
      N = glN;
    N.inG.gain.setValueAtTime(1, t);
    N.inG.gain.linearRampToValueAtTime(0, t + G);
    N.fb.gain.setValueAtTime(.95, t);
    N.fb.gain.setValueAtTime(.95, t + L);
    N.fb.gain.linearRampToValueAtTime(0, t + L + .02);
    N.wet.gain.setValueAtTime(0, t + G);
    N.wet.gain.linearRampToValueAtTime(1, t + G + e);
    N.wet.gain.setValueAtTime(1, t + L);
    N.wet.gain.linearRampToValueAtTime(0, t + L + e);
    N.dry.gain.setValueAtTime(1, t + G);
    N.dry.gain.linearRampToValueAtTime(0, t + G + e);
    N.dry.gain.setValueAtTime(0, t + L);
    N.dry.gain.linearRampToValueAtTime(1, t + L + e);
    N.inG.gain.setValueAtTime(1, t + L + .03);
  }
  function pressGlitch() {
    if (!fgIn) return;
    const t = ctx.currentTime + .005,
      n = 4 + Math.floor(Math.random() * 3),
      S = [8, 12, 16, 24, 32];
    let tt = t;
    for (let i = 0; i < n; i++) {
      const f = D2 * S[Math.floor(Math.random() * S.length)],
        d = dest(i % 2 ? .8 : -.8),
        A = .09 * (1 - i / n * .5);
      tone(f, tt, A, .035, 'sawtooth', d);
      tt += .028 + Math.random() * .04;
    }
  }
  const seenM = {};
  let motifAt = -1;
  function motif(cnt) {
    if (!TU.on.motif || !fgIn) return;
    const i = Math.min(6, Math.round(x) % 7),
      sc = SCL[i],
      t0 = ctx.currentTime + .3,
      seq = cnt === 4 ? [4, 5, 6, 7] : cnt === 2 ? [4, 6] : [4];
    seq.forEach((k, j) => {
      const f = D2 * k / 2,
        t = t0 + j * (cnt === 4 ? .42 : .3),
        d = dest(0),
        w = ctx.createGain();
      w.gain.value = .82;
      d.connect(w);
      w.connect(fgW);
      tone(f, t, .028 * db(TU.motifDb), cnt === 4 ? .5 : .35, sc.v === 'soft' ? 'triangle' : 'sine', d);
      tone(f * 2, t, .008 * db(TU.motifDb), .2, 'sine', d);
    });
  }
  function arrive(i) {
    if (i === motifAt) return;
    motifAt = i;
    if (window.__blNoTr && window.__blNoTr(-1)) return;
    if (i === 0) {
      if (!seenM[0]) {
        seenM[0] = 1;
        enterBell();
      }
      return;
    }
    motif(seenM[i] ? 1 : 2);
    seenM[i] = 1;
  }
  function event(k, d) {
    if (!ctx) return;
    if (k === 'enter') {} else if (k === 'glitch') glitchNow();else if (k === 'seaglitch') revGlitch(ctx.currentTime + .01, 1.25, .95, 1.7);else if (k === 'ask-say') say(d);else if (k === 'foley') foley(d.el, d.click, d.px, d.soft);else if (k === 'hotpot') hotpot(d);else if (k === 'condiment') condiment(d);else if (k === 'prompt' && d.seg === 'U' || k === 'back' && d.seg === 'E') {
      pressGlitch();
      if (k === 'back') fireT(5, -1);
    } else if (k === 'segment') {
      if (d.from === 'E' && d.to === 'U' && d.dir < 0) fireT(5, -1);
    }
  }
  Object.assign(API, {
    event,
    arrive,
    glitchNow,
    lightGlitch,
    foley,
    say,
    hotpot,
    condiment,
    push,
    pointer,
    quake
  });
  window.setInterval(() => {
    if (!ctx || ctx.state !== 'running' || !x && x !== 0) return;
    if (window.__blTier === 'lite' && ctx.currentTime - qLast > 420 && Math.random() < .2) quake(rnd(2, 3.5));
  }, 60000);
  return API;
}();
window.__def({ BL_LITE: () => BL_LITE, BL_AHEAD: () => BL_AHEAD });
  },
});
