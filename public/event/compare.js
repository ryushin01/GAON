// 견줘 듣기 창입니다. 같은 곡의 일반 음질과 원음을 나란히 틀어 놓고 오갑니다. 장면 안에서도, 목록 화면에서도 이 창 하나를 씁니다.
(() => {
  'use strict';
  const G = (window.GaonEvent ??= { lang: 'ko' });
  const t = (ko, en) => (G.lang === 'ko' ? ko : en);
  const ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>',
  };
  const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  // 앞뒤로 튀는 소리 없이 바꾸는 시간(초)입니다.
  const FADE = 0.012;

  const rms = (buf) => {
    let sum = 0;
    let n = 0;
    for (let c = 0; c < buf.numberOfChannels; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < d.length; i += 3) { sum += d[i] * d[i]; n++; }
    }
    return Math.sqrt(sum / n) || 1e-9;
  };
  /**
   * AAC는 앞에 빈 소리가 붙어 풀리기도 합니다. 두 소리를 겹쳐 차이가 가장 작은 자리를 찾아 몇 표본 밀렸는지 답합니다.
   * 곱의 합만 보면 길게 이어지는 소리에서 엉뚱한 자리를 고르므로, 세 곳에서 남는 차이를 크기로 나눠 봅니다.
   */
  function lag(a, b) {
    const x = a.getChannelData(0);
    const y = b.getChannelData(0);
    const size = Math.min(x.length, y.length);
    const spots = [0.25, 0.5, 0.75].map((p) => Math.floor(size * p));
    const LEN = 4096;
    const SPAN = 3000;
    let best = 0;
    let least = Infinity;
    for (let s = -SPAN; s <= SPAN; s++) {
      let rest = 0;
      for (const at of spots) {
        let xy = 0;
        let xx = 0;
        let yy = 0;
        for (let i = 0; i < LEN; i += 2) {
          const p = x[at + i];
          const q = y[at + i + s];
          xy += p * q;
          xx += p * p;
          yy += q * q;
        }
        rest += xx && yy ? 1 - xy / Math.sqrt(xx * yy) : 1;
      }
      // 거의 같으면 덜 밀린 쪽을 고릅니다.
      if (rest < least - 1e-6 || (rest < least + 1e-6 && Math.abs(s) < Math.abs(best))) { least = rest; best = s; }
    }
    return best;
  }
  G.lag = lag;

  /** 곡 하나의 두 소리를 받아 나란히 틉니다. 화면을 모르는 재생 부분입니다. */
  function createPair(ctx, original, everyday) {
    const shift = lag(original, everyday) / everyday.sampleRate;
    const match = rms(original) / rms(everyday);
    const mix = ctx.createGain();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 2048;
    analyser.smoothingTimeConstant = 0.72;
    mix.connect(analyser).connect(ctx.destination);
    const gains = [everyday, original].map(() => { const g = ctx.createGain(); g.gain.value = 0; g.connect(mix); return g; });
    const level = [match, 1];
    let nodes = [];
    let from = 0;
    let began = 0;
    let playing = false;
    let side = 1;
    const duration = Math.min(original.duration, everyday.duration - Math.max(0, shift));
    const pair = {
      analyser, duration, match,
      get playing() { return playing; },
      get side() { return side; },
      get time() { return playing ? (from + ctx.currentTime - began) % duration : from; },
      pick(next) { side = next; gains.forEach((g, i) => g.gain.setTargetAtTime(i === side ? level[i] : 0, ctx.currentTime, FADE)); },
      play() {
        if (playing) return;
        playing = true;
        began = ctx.currentTime + 0.03;
        // 두 소리를 같은 순간에 시작해야 바꿀 때 노래가 건너뛰지 않습니다.
        nodes = [everyday, original].map((buffer, i) => {
          const n = ctx.createBufferSource();
          const off = i === 0 ? Math.max(0, shift) : Math.max(0, -shift);
          n.buffer = buffer;
          n.loop = true;
          n.loopStart = off;
          n.loopEnd = off + duration;
          n.connect(gains[i]);
          n.start(began, off + from);
          return n;
        });
        pair.pick(side);
      },
      pause() { if (!playing) return; from = pair.time; playing = false; nodes.forEach((n) => n.stop()); nodes = []; },
      seek(s) { const was = playing; pair.pause(); from = Math.min(Math.max(0, s), duration - 0.05); if (was) pair.play(); },
    };
    return pair;
  }

  async function bytes(url, onProgress, signal) {
    const res = await fetch(url, { signal });
    if (!res.ok) throw new Error(String(res.status));
    const total = Number(res.headers.get('content-length')) || 0;
    if (!res.body || !total) return res.arrayBuffer();
    const reader = res.body.getReader();
    const parts = [];
    let got = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      parts.push(value);
      got += value.length;
      onProgress(got / total);
    }
    return new Blob(parts).arrayBuffer();
  }

  /** 창을 엽니다. 닫는 함수를 돌려줍니다. 초점은 창 안에 가두고, 닫으면 연 자리로 돌려줍니다. */
  G.openCompare = (host, { key, base, source, onClose }) => {
    const C = G.content;
    const track = C.TRACKS[key];
    const opener = host.getRootNode().activeElement ?? document.activeElement;
    const el = document.createElement('dialog');
    el.dataset.gaonCompare = '';
    el.lang = G.lang;
    el.setAttribute('aria-labelledby', 'gc-title');
    el.innerHTML = `<div class="gc-box">
  <button type="button" class="gc-x" aria-label="${t('닫기', 'Close')}">${ICON.close}</button>
  <div class="gc-scope"><canvas aria-hidden="true"></canvas><p class="gc-load" role="status"></p></div>
  <div class="gc-body">
    <h2 id="gc-title">${C.one(track.title)}</h2>
    <p class="gc-by">${track.artist} · ${C.credit(track)}</p>
    <p class="gc-ask">${C.one(track.ask)}</p>
    <div class="gc-ab" role="group" aria-label="${t('들을 소리', 'Which sound to hear')}">
      <button type="button" data-side="0" aria-pressed="false"><b>${t('일반 음질', 'Everyday')}</b><span>AAC 64 kbps</span></button>
      <button type="button" data-side="1" aria-pressed="true"><b>${t('원음', 'Original')}</b><span>FLAC 24bit / ${track.rate}</span></button>
    </div>
    <div class="gc-bar">
      <button type="button" class="gc-play" aria-label="${t('재생', 'Play')}">${ICON.play}</button>
      <input type="range" min="0" max="1000" value="0" aria-label="${t('재생 위치', 'Position')}">
      <output>0:00</output>
    </div>
    <div class="gc-foot"><button type="button" class="gc-guess">${t('맞혀 보기', 'Guess')}</button><p class="gc-say" role="status"></p></div>
    <p class="gc-note">${t('소리 크기를 맞췄습니다. 브라우저가 기기에 맞춰 바꿔 내는 소리라 비트 퍼펙트는 아닙니다.', 'Matched in loudness. Your browser converts the sound for this device, so it is not bit-perfect.')}</p>
  </div></div>`;
    const $ = (s) => el.querySelector(s);
    host.append(el);
    el.showModal();
    const ctx = new AudioContext();
    const abort = new AbortController();
    const sides = [...el.querySelectorAll('[data-side]')];
    const range = $('input');
    const out = $('output');
    const playButton = $('.gc-play');
    const say = $('.gc-say');
    const loadText = $('.gc-load');
    const controls = [...sides, range, playButton, $('.gc-guess')];
    let pair = null;
    let closed = false;
    let dragging = false;
    // 맞혀 보기: swap이면 「1번」이 원음입니다. null이면 맞혀 보는 중이 아닙니다.
    let quiz = null;
    const score = { hit: 0, all: 0 };
    const enable = (on) => controls.forEach((c) => (c.disabled = !on));
    const labels = () => sides.forEach((b, i) => {
      const [name, sub] = quiz ? [t(`${i + 1}번 소리`, `Sound ${i + 1}`), ''] : i ? [t('원음', 'Original'), `FLAC 24bit / ${track.rate}`] : [t('일반 음질', 'Everyday'), 'AAC 64 kbps'];
      b.querySelector('b').textContent = name;
      b.querySelector('span').textContent = sub;
    });
    const real = (i) => (quiz ? (quiz.swap ? 1 - i : i) : i);
    const pick = (i) => { pair.pick(real(i)); sides.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); };
    const toggle = () => {
      if (pair.playing) pair.pause();
      else { void ctx.resume(); pair.play(); }
      playButton.innerHTML = pair.playing ? ICON.pause : ICON.play;
      playButton.setAttribute('aria-label', pair.playing ? t('멈춤', 'Pause') : t('재생', 'Play'));
    };
    const guessButton = $('.gc-guess');
    const askQuiz = () => {
      quiz = { swap: Math.random() < 0.5 };
      labels();
      pick(0);
      guessButton.hidden = true;
      say.replaceChildren(t('원음은 어느 쪽인가요? ', 'Which one is the original? '), ...[0, 1].map((i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = t(`${i + 1}번`, `Sound ${i + 1}`);
        b.onclick = () => {
          const ok = real(i) === 1;
          score.all++;
          if (ok) score.hit++;
          const was = pair.side;
          quiz = null;
          labels();
          pick(was);
          guessButton.hidden = false;
          guessButton.textContent = t('한 번 더', 'Once more');
          say.textContent = `${ok ? t('맞혔습니다.', 'Correct.') : t('이번에는 일반 음질이었습니다.', 'That one was everyday quality.')} ${t(`${score.all}번 가운데 ${score.hit}번`, `${score.hit} of ${score.all}`)}`;
          guessButton.focus();
        };
        return b;
      }));
      say.querySelector('button').focus();
    };
    const close = () => {
      if (closed) return;
      closed = true;
      abort.abort();
      cancelAnimationFrame(raf);
      void ctx.close();
      el.close();
      el.remove();
      onClose?.();
      opener?.focus?.();
    };
    sides.forEach((b, i) => (b.onclick = () => pick(i)));
    playButton.onclick = toggle;
    guessButton.onclick = askQuiz;
    $('.gc-x').onclick = close;
    el.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
    el.addEventListener('pointerdown', (e) => { if (e.target === el) close(); });
    // 스페이스는 재생·멈춤, 1과 2는 두 소리입니다. 단추에 초점이 있으면 단추가 먼저입니다.
    el.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (!pair) return;
      if (e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); toggle(); }
      if (e.key === '1' || e.key === '2') pick(Number(e.key) - 1);
    });
    for (const k of ['wheel', 'touchstart', 'touchmove', 'pointermove']) el.addEventListener(k, (e) => e.stopPropagation(), { passive: true });
    range.oninput = () => { dragging = true; out.textContent = clock((range.value / 1000) * pair.duration); };
    range.onchange = () => { dragging = false; pair.seek((range.value / 1000) * pair.duration); };

    // 지금 나는 소리를 높이별로 그립니다. 일반 음질은 높은 쪽이 비어 있는 것이 눈으로 보입니다.
    const canvas = $('canvas');
    const g = canvas.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let bins = null;
    const TOP = 22000;
    const LOW = 40;
    const draw = (now) => {
      raf = requestAnimationFrame(draw);
      if (!pair) return;
      const s = pair.time;
      if (!dragging) { range.value = String(Math.round((s / pair.duration) * 1000)); out.textContent = clock(s); range.style.setProperty('--at', `${(s / pair.duration) * 100}%`); range.setAttribute('aria-valuetext', clock(s)); }
      // 움직임 줄이기에서는 1초에 두 번만 고칩니다.
      if (still && now - (draw.last ?? 0) < 500) return;
      draw.last = now;
      const d = Math.min(2, devicePixelRatio);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== Math.round(w * d)) { canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); }
      g.setTransform(d, 0, 0, d, 0, 0);
      g.clearRect(0, 0, w, h);
      bins ??= new Uint8Array(pair.analyser.frequencyBinCount);
      pair.analyser.getByteFrequencyData(bins);
      const hz = ctx.sampleRate / 2 / bins.length;
      const count = Math.max(40, Math.floor(w / 7));
      const mid = h * 0.56;
      for (let i = 0; i < count; i++) {
        const f = LOW * (TOP / LOW) ** (i / count);
        const f2 = LOW * (TOP / LOW) ** ((i + 1) / count);
        let v = 0;
        for (let b = Math.floor(f / hz); b <= Math.max(Math.floor(f / hz), Math.ceil(f2 / hz) - 1); b++) v = Math.max(v, bins[b] ?? 0);
        const a = (v / 255) ** 1.35;
        const x = (i + 0.5) * (w / count);
        g.fillStyle = `rgba(${Math.round(190 + 60 * a)},${Math.round(214 + 30 * a)},255,${0.16 + 0.84 * a})`;
        g.fillRect(x - 1, mid - a * mid * 0.86, 2, a * mid * 0.86 + 1);
        g.fillStyle = `rgba(150,200,255,${0.05 + 0.22 * a})`;
        g.fillRect(x - 1, mid + 2, 2, a * h * 0.2);
      }
      g.fillStyle = 'rgba(233,237,243,.72)';
      g.font = '400 11px "JetBrains Mono", ui-monospace, monospace';
      g.textAlign = 'center';
      for (const [f, name] of [[100, '100 Hz'], [1000, '1 kHz'], [5000, '5 kHz'], [15000, '15 kHz']]) g.fillText(name, Math.min((Math.log(f / LOW) / Math.log(TOP / LOW)) * w, w - 30), h - 12);
    };

    const load = async () => {
      enable(false);
      loadText.textContent = t('원음을 받는 중 0%', 'Loading the original 0%');
      try {
        const [a, b] = await Promise.all([
          bytes(await source(track.id), (p) => { if (!closed) loadText.textContent = t(`원음을 받는 중 ${Math.round(p * 100)}%`, `Loading the original ${Math.round(p * 100)}%`); }, abort.signal),
          bytes(`${base}listen/${track.id}.m4a`, () => {}, abort.signal),
        ]);
        const [original, everyday] = await Promise.all([ctx.decodeAudioData(a), ctx.decodeAudioData(b)]);
        if (closed) return;
        pair = createPair(ctx, original, everyday);
        loadText.textContent = '';
        enable(true);
        toggle();
        playButton.focus();
      } catch {
        if (closed) return;
        loadText.replaceChildren(t('곡을 받지 못했습니다. 인터넷 연결을 확인해 주세요. ', 'The song could not be loaded. Check your connection. '));
        const again = document.createElement('button');
        again.type = 'button';
        again.textContent = t('다시 받기', 'Try again');
        again.onclick = () => void load();
        loadText.append(again);
        again.focus();
      }
    };
    raf = requestAnimationFrame(draw);
    void load();
    return close;
  };
})();
