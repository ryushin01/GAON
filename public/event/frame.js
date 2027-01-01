// 청음 행사의 장면을 한 문서 안에서 돌리는 작은 틀입니다.
// 장면마다 그림자 영역(shadow root) 하나와 가짜 window·document를 줍니다. iframe을 쓰지 않아 PC 앱의 보안 정책(frame-ancestors 'none')을 그대로 지키고,
// 장면을 치울 때 타이머·그리기·소리·GPU를 한꺼번에 거둘 수 있습니다.
(() => {
  'use strict';
  const PAGES = new Map();
  const WAIT = new Map();
  let BASE = '';
  let root = null;
  const REAL = new Set(['resize', 'orientationchange', 'deviceorientation', 'devicemotion', 'pagehide', 'pageshow', 'online', 'offline', 'visibilitychange', 'focus', 'blur']);
  const url = (path) => {
    path = path.replace('@@/', '');
    if (/^(https?:|data:|blob:|#|\/)/.test(path)) return path;
    const out = [];
    for (const part of path.split('/')) {
      if (part === '..') out.pop();
      else if (part && part !== '.') out.push(part);
    }
    return BASE + out.join('/');
  };

  /** 장면 파일이 자기를 알립니다. */
  function page(path, def) {
    PAGES.set(path, def);
    WAIT.get(path)?.resolve(def);
  }
  function load(path) {
    if (PAGES.has(path)) return Promise.resolve(PAGES.get(path));
    if (WAIT.has(path)) return WAIT.get(path).promise;
    const w = {};
    w.promise = new Promise((resolve, reject) => Object.assign(w, { resolve, reject }));
    WAIT.set(path, w);
    const s = document.createElement('script');
    s.src = url(path + '.js');
    s.onerror = () => { WAIT.delete(path); w.reject(new Error('장면을 받지 못했습니다: ' + path)); };
    document.head.append(s);
    s.onload = () => s.remove();
    return w.promise;
  }

  // 글꼴은 그림자 영역 안의 @font-face로는 켜지지 않아 문서에 한 번만 답니다.
  const fontSeen = new Set();
  function hoistFonts(css) {
    let fonts = '';
    const rest = css.replace(/@font-face\s*\{[^}]*\}/g, (m) => { fonts += m + '\n'; return ''; });
    if (fonts && !fontSeen.has(fonts)) {
      fontSeen.add(fonts);
      const el = document.createElement('style');
      el.dataset.gaonEvent = '';
      el.textContent = fonts;
      document.head.append(el);
    }
    return rest;
  }
  // html·body·:root를 가리키는 선택자를 장면의 가짜 html·body로 바꿉니다. 선언 안의 글자는 건드리지 않습니다.
  function scopeSelector(sel) {
    return sel.replace(/:root\b/g, '.v-html').replace(/(^|[\s,>+~(])iframe(?![\w-])/g, '$1.v-frame').replace(/(^|[\s,>+~(])html(?=[\s,.:#[>+~){]|$)/g, '$1.v-html').replace(/(^|[\s,>+~(])body(?=[\s,.:#[>+~){]|$)/g, '$1.v-body');
  }
  function scopeCss(css) {
    css = css.replace(/\/\*[\s\S]*?\*\//g, '').replaceAll('@@/', BASE);
    return hoistFonts(css).replace(/(^|[{};])([^{};@]+)(?=\{)/g, (m, a, sel) => (/^\s*(from|to|[\d.]+%)/.test(sel) ? m : a + scopeSelector(sel)));
  }

  class Frame {
    constructor(parent) {
      this.parent = parent;
      this.children = new Set();
      parent?.children.add(this);
      this.el = document.createElement('div');
      this.el.className = 'v-frame';
      this.el.__frame = this;
      this.win = null;
      this.gen = 0;
      this.path = '';
      const el = this.el;
      const frame = this;
      Object.defineProperties(el, {
        contentWindow: { get: () => (frame.win && (frame.parent?.win?.look(frame.win) ?? frame.win.proxy)) ?? null },
        contentDocument: { get: () => frame.win?.doc ?? null },
        src: { get: () => frame.srcText ?? '', set: (v) => void frame.open(String(v)) },
        allow: { value: '', writable: true },
      });
      const setAttribute = el.setAttribute.bind(el);
      // 장면 코드가 iframe[src*="…"]로 안쪽 장면을 찾으므로 주소를 속성으로도 남깁니다.
      this.keepSrc = (v) => setAttribute('src', v);
      el.setAttribute = (k, v) => (k === 'src' ? void frame.open(String(v)) : setAttribute(k, v));
      const remove = el.remove.bind(el);
      el.remove = () => { frame.close(); parent?.children.delete(frame); remove(); };
    }
    async open(src) {
      this.srcText = src;
      this.keepSrc(src);
      const gen = ++this.gen;
      this.close();
      if (!src || src === 'about:blank') { this.win = new Win(this, 'about:blank', ''); return; }
      const [file, query = ''] = src.split('?');
      const dir = this.parent?.win?.dir ?? '';
      const path = url(dir + file).slice(BASE.length).replace(/\.html$/, '');
      const def = await load(path);
      const uses = await Promise.all((def.uses ?? []).map(load));
      if (gen !== this.gen) return;
      this.win = new Win(this, path, query);
      try { this.win.build(def); for (const u of [...uses, def]) u.run.call(this.win.proxy, this.win.proxy, this.win.doc); } catch (error) { console.error('장면 오류', path, error); }
      if (gen !== this.gen) return;
      this.win.doc.readyState = 'complete';
      // 원본의 load는 그림까지 받은 뒤에 나므로 한 박자 늦춥니다.
      setTimeout(() => { if (gen === this.gen) { this.win.fire(new Event('load')); this.el.dispatchEvent(new Event('load')); } }, 60);
    }
    close() {
      this.win?.close();
      this.win = null;
    }
  }

  /** 일이 난 가장 안쪽 장면입니다. */
  const ownerOf = (e) => { for (const n of e.composedPath()) if (n.__win) return n.__win; return null; };

  class Win {
    constructor(frame, path, query) {
      this.frame = frame;
      this.path = path;
      this.dir = path.includes('/') ? path.slice(0, path.lastIndexOf('/') + 1) : '';
      this.cleanup = new Set();
      this.timers = new Set();
      this.rafs = new Set();
      this.t0 = performance.now();
      this.bus = new EventTarget();
      this.heard = [];
      this.sounds = new Set();
      this.views = new WeakMap();
      this.touch = new Map();
      this.flip = !!PAGES.get(path)?.flip;
      this.dead = false;
      this.shadow = frame.el.shadowRoot ?? frame.el.attachShadow({ mode: 'open' });
      this.shadow.replaceChildren();
      const base = document.createElement('style');
      base.textContent = ':host{all:initial}.v-win,.v-doc,.v-html{display:block;position:absolute;inset:0;overflow:visible}.v-html{overflow:hidden;word-break:keep-all;overflow-wrap:break-word}:is(button,a,[tabindex],input[type=range]):focus-visible{outline:2px solid #bfe1ff!important;outline-offset:3px!important}.v-body{display:block;margin:8px;min-height:100%}.v-frame{display:inline-block;width:300px;height:150px;overflow:hidden;position:relative}';
      const div = (c) => Object.assign(document.createElement('div'), { className: c });
      this.winEl = div('v-win'); this.docEl = div('v-doc'); this.html = div('v-html'); this.head = div('v-head'); this.body = div('v-body');
      this.head.style.display = 'none';
      this.html.append(this.head, this.body); this.docEl.append(this.html); this.winEl.append(this.docEl); this.shadow.append(base, this.winEl);
      // <style>을 나중에 넣거나 바꿔도 같은 규칙으로 고칩니다.
      const fix = (n) => { if (n.nodeName === 'STYLE' && !n.__done) { n.__done = true; const t = n.textContent; if (t) n.textContent = scopeCss(t); } };
      const watch = new MutationObserver((list) => list.forEach((r) => r.addedNodes.forEach((n) => { if (n.nodeType !== 1) return; fix(n); if (n.nodeName === 'LINK') { n.dataset.gaonEvent = ''; if (fontSeen.has(n.href)) n.remove(); else { fontSeen.add(n.href); document.head.append(n); } return; } n.querySelectorAll?.('style').forEach(fix); })));
      watch.observe(this.winEl, { childList: true, subtree: true });
      this.cleanup.add(() => watch.disconnect());
      this.winEl.__win = this;
      // 안쪽에서 난 일이 바깥으로 올라가지 않게 장면의 끝에서 멈춥니다.
      for (const k of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'mousedown', 'mousemove', 'mouseup', 'click', 'dblclick', 'contextmenu', 'wheel', 'touchstart', 'touchmove', 'touchend', 'touchcancel']) this.shadow.addEventListener(k, (e) => e.stopPropagation(), { passive: true });
      this.winEl.addEventListener('touchstart', (e) => { for (const t of e.changedTouches) this.touch.set(t.identifier, [t.clientY, t.pageY, t.screenY]); }, { capture: true, passive: true });
      this.doc = this.makeDocument();
      this.proxy = this.makeWindow(path, query);
    }
    build(def) {
      const css = document.createElement('style');
      css.__done = true;
      css.textContent = scopeCss(def.css);
      this.head.append(css);
      if (def.htmlClass) this.html.className += ' ' + def.htmlClass;
      if (def.lang) this.html.lang = def.lang;
      for (const [k, v] of Object.entries(def.body ?? {})) k === 'class' ? (this.body.className += ' ' + v) : this.body.setAttribute(k, v);
      this.body.innerHTML = def.html.replaceAll('@@/', BASE);
      // 원본의 <iframe>은 생성할 때 <v-frame>으로 바꿔 두었습니다. 자리마다 장면 틀을 끼웁니다.
      this.body.querySelectorAll('v-frame').forEach((n) => {
        const f = new Frame(this.frame);
        for (const a of n.attributes) if (a.name !== 'src') a.name === 'class' ? (f.el.className += ' ' + a.value) : f.el.setAttribute(a.name, a.value);
        n.replaceWith(f.el);
        if (n.getAttribute('src')) f.el.src = n.getAttribute('src');
      });
      return null;
    }
    makeDocument() {
      const me = this;
      const q = (s) => s.replace(/iframe/g, '.v-frame').split(',').map(scopeSelector).join(',');
      const own = {
        readyState: 'loading', title: '', cookie: '',
        get body() { return me.body; }, get head() { return me.head; }, get documentElement() { return me.html; },
        get defaultView() { return me.proxy; }, get activeElement() { return me.shadow.activeElement ?? me.body; }, get hidden() { return document.hidden; }, get visibilityState() { return document.visibilityState; }, get fonts() { return document.fonts; }, get currentScript() { return { src: url('kit/ui.js') }; },
        getElementById: (id) => me.shadow.getElementById(id),
        querySelector: (s) => me.winEl.querySelector(q(s)), querySelectorAll: (s) => me.winEl.querySelectorAll(q(s)),
        getElementsByTagName: (t) => me.winEl.querySelectorAll(t), getElementsByClassName: (t) => me.winEl.getElementsByClassName(t),
        elementFromPoint: (x, y) => me.shadow.elementFromPoint(x, y), contains: (n) => me.winEl.contains(n),
        createElement: (t, o) => {
          const name = String(t).toLowerCase();
          if (name === 'iframe') return new Frame(me.frame).el;
          const el = document.createElement(t, o);
          // 나중에 다는 스크립트도 파일은 page()로 자기를 알리기만 합니다. 장면이 load를 듣기 전에 이 장면의 창에서 돌립니다.
          if (name === 'script') el.addEventListener('load', () => { if (!me.dead) PAGES.get(new URL(el.src).pathname.slice(new URL(BASE, location.href).pathname.length).replace(/\.js$/, ''))?.run.call(me.proxy, me.proxy, me.doc); });
          return el;
        },
        addEventListener: (k, f, o) => (REAL.has(k) ? me.listen(document, k, f, o) : me.listen(me.docEl, k, f, o)),
        removeEventListener: (k, f, o) => me.unlisten(REAL.has(k) ? document : me.docEl, k, f, o),
        dispatchEvent: (e) => me.docEl.dispatchEvent(e),
      };
      return new Proxy(own, {
        get: (t, k) => { if (k in t) return t[k]; const v = document[k]; return typeof v === 'function' ? v.bind(document) : v; },
        set: (t, k, v) => { t[k] = v; return true; },
        has: (t, k) => k in t || k in document,
      });
    }
    /**
     * iframe이던 때처럼 안쪽 장면에서 난 일은 바깥 장면의 듣는 쪽에 가지 않게 거릅니다.
     * flip인 장면은 손가락을 위로 밀면 앞으로 가도록, 닿은 자리를 기준으로 세로 방향을 뒤집어 넘깁니다.
     */
    listen(target, k, f, o) {
      if (!f) return;
      const call = typeof f === 'function' ? f : f.handleEvent.bind(f);
      const mine = target === this.winEl || target === this.docEl;
      const mirror = this.flip && /^touch/.test(k);
      const g = mine ? (e) => { if (ownerOf(e) === this) return call.call(target === this.docEl ? this.doc : this.proxy, mirror ? this.mirror(e) : e); } : f;
      this.heard.push({ target, k, f, g, o });
      target.addEventListener(k, g, o);
      this.cleanup.add(() => target.removeEventListener(k, g, o));
    }
    unlisten(target, k, f, o) {
      const capture = (x) => (typeof x === 'object' ? !!x?.capture : !!x);
      const i = this.heard.findIndex((h) => h.target === target && h.k === k && h.f === f && capture(h.o) === capture(o));
      if (i < 0) return;
      const [h] = this.heard.splice(i, 1);
      target.removeEventListener(k, h.g, h.o);
    }
    mirror(e) {
      const turn = (t) => {
        const s = this.touch.get(t.identifier);
        return s ? { identifier: t.identifier, target: t.target, clientX: t.clientX, pageX: t.pageX, screenX: t.screenX, force: t.force, clientY: 2 * s[0] - t.clientY, pageY: 2 * s[1] - t.pageY, screenY: 2 * s[2] - t.screenY } : t;
      };
      const list = (l) => { const a = Array.from(l, turn); a.item = (i) => a[i] ?? null; return a; };
      return new Proxy(e, { get: (t, k) => { if (k === 'touches' || k === 'changedTouches' || k === 'targetTouches') return list(t[k]); const v = t[k]; return typeof v === 'function' ? v.bind(t) : v; } });
    }
    target(k) { return k === 'message' || k === 'load' || k === 'DOMContentLoaded' || k === 'error' || k === 'beforeunload' || k === 'unload' || k === 'keydown' || k === 'keyup' ? this.bus : REAL.has(k) ? window : this.winEl; }
    fire(e) { this.bus.dispatchEvent(e); }
    /** from이 보낸 말을 듣습니다. 장면 코드는 e.source를 window.parent나 contentWindow와 견줘 가려 듣습니다. */
    hear(data, from) { setTimeout(() => { if (!this.dead) this.fire(Object.assign(new Event('message'), { data, source: this.look(from), origin: location.origin })); }, 0); }
    /** 이 장면에서 보는 other의 창입니다. 이 창으로 말을 걸면 보낸 이가 이 장면으로 적힙니다. 같은 창은 늘 같은 것을 돌려줍니다. */
    look(other) {
      if (other === this) return this.proxy;
      let view = this.views.get(other);
      if (!view) this.views.set(other, (view = new Proxy(other.proxy, { get: (t, k) => {
        if (k === 'postMessage') return (data) => other.hear(data, this);
        // 이 창을 거쳐 닿는 창도 이 장면의 눈으로 봐야 window와 같은지 견줄 수 있습니다.
        const near = other.near(k);
        return near ? this.look(near) : t[k];
      } })));
      return view;
    }
    inner() { return [...this.frame.children].flatMap((f) => f.win ?? []); }
    /** window·parent·top·frames[0]처럼 창을 가리키는 이름이면 그 장면을 돌려줍니다. */
    near(k) {
      if (k === 'window' || k === 'self' || k === 'frames') return this;
      if (k === 'parent') return this.frame.parent?.win ?? this;
      if (k === 'top') { let f = this.frame; while (f.parent) f = f.parent; return f.win; }
      // 소리 쪽이 frames[0]부터 차례로 모든 장면의 누름을 듣습니다.
      return /^\d+$/.test(String(k)) ? this.inner()[k] : undefined;
    }
    makeWindow(path, query) {
      const me = this;
      const search = query ? '?' + query : '';
      const origin = location.origin;
      const ctxClass = (name) => { const C = window[name]; return C && class extends C { constructor(...a) { super(...a); me.sounds.add(this); me.cleanup.add(() => { if (this.state !== 'closed') this.close?.().catch(() => {}); }); } }; };
      const t0 = this.t0;
      const own = {
        document: this.doc,
        location: { origin, search, hash: '', pathname: '/' + path + '.html', host: location.host, protocol: location.protocol, toString() { return this.href; }, get href() { return origin + '/' + path + '.html' + search; }, set href(u) { me.leave(u); }, assign: (u) => me.leave(u), replace: (u) => me.leave(u), reload: () => me.frame.open(me.frame.srcText) },
        performance: { now: () => performance.now() - t0, get timeOrigin() { return performance.timeOrigin + t0; }, mark() {}, measure() {}, getEntriesByType: () => [] },
        history: { replaceState() {}, pushState() {}, back() {}, state: null },
        frameElement: this.frame.parent ? this.frame.el : null,
        addEventListener: (k, f, o) => { const t = me.target(k); me.listen(t, k, f, o); },
        removeEventListener: (k, f, o) => me.unlisten(me.target(k), k, f, o),
        dispatchEvent: (e) => { const t = me.target(e.type); return t === window ? window.dispatchEvent(e) : t.dispatchEvent(e); },
        postMessage: (data) => me.hear(data, me),
        requestAnimationFrame: (cb) => { const id = window.requestAnimationFrame((t) => { me.rafs.delete(id); if (!me.dead) cb(t - t0); }); me.rafs.add(id); return id; },
        cancelAnimationFrame: (id) => { me.rafs.delete(id); window.cancelAnimationFrame(id); },
        setTimeout: (f, ms, ...a) => { const id = window.setTimeout(() => { me.timers.delete(id); if (!me.dead) f(...a); }, ms); me.timers.add(id); return id; },
        setInterval: (f, ms, ...a) => { const id = window.setInterval(f, ms, ...a); me.timers.add(id); return id; },
        clearTimeout: (id) => { me.timers.delete(id); window.clearTimeout(id); }, clearInterval: (id) => { me.timers.delete(id); window.clearInterval(id); },
        localStorage: root.store, sessionStorage: root.store,
        fetch: (u, o) => window.fetch(typeof u === 'string' ? url(u).replace(/\.html$/, '.js') : u, o),
        getComputedStyle: (el, p) => window.getComputedStyle(el, p), getSelection: () => window.getSelection(), focus() {}, blur() {}, scrollTo() {},
        AudioContext: ctxClass('AudioContext'), webkitAudioContext: undefined,
        __blFlip: this.flip ? 1 : 0,
        __u: (u) => url(/^(@@\/|kit\/|sound\/|\/|https?:|data:|blob:)/.test(u) ? u : me.dir + u),
        __def(names) { for (const [k, get] of Object.entries(names)) if (!(k in own)) Object.defineProperty(own, k, { get, set(v) { Object.defineProperty(own, k, { value: v, writable: true, configurable: true }); }, configurable: true }); },
      };
      const bound = new Map();
      return new Proxy(own, {
        get(t, k) {
          if (k in t) return t[k];
          if (k === 'length') return me.inner().length;
          const near = me.near(k);
          if (near) return me.look(near);
          const v = window[k];
          // 만드는 함수(대문자)는 그대로, 부르는 함수는 진짜 window에 묶습니다.
          if (typeof v === 'function' && !/^[A-Z]/.test(String(k))) { if (!bound.has(k)) bound.set(k, v.bind(window)); return bound.get(k); }
          return v;
        },
        set: (t, k, v) => { t[k] = v; return true; },
        has: (t, k) => k in t || k in window,
        deleteProperty: (t, k) => delete t[k],
      });
    }
    leave(u) { root?.onLeave?.(String(u)); }
    close() {
      this.dead = true;
      for (const c of [...this.frame.children]) c.el.remove();
      this.timers.forEach((id) => { window.clearTimeout(id); window.clearInterval(id); });
      this.rafs.forEach((id) => window.cancelAnimationFrame(id));
      this.cleanup.forEach((f) => { try { f(); } catch { /* 이미 닫힌 것 */ } });
      this.cleanup.clear();
      // 그래픽 자원을 바로 돌려줍니다. 브라우저가 한 번에 열 수 있는 WebGL은 열여섯 개쯤입니다.
      this.winEl.querySelectorAll('canvas').forEach((c) => { if (c.__gl) c.__gl.getExtension('WEBGL_lose_context')?.loseContext(); c.width = c.height = 0; });
      this.winEl.querySelectorAll('video,audio').forEach((v) => { v.pause(); v.removeAttribute('src'); v.load(); });
      this.shadow.replaceChildren();
    }
  }

  const keys = (e) => {
    // 견줘 듣기 창이 열려 있으면 장면은 키를 받지 않습니다.
    if (!root || document.querySelector('[data-gaon-compare]')) return;
    // iframe이던 때처럼, 지금 보이는 장면과 껍데기만 키를 받습니다.
    const out = [];
    const shell = root.frame.win;
    const walk = (f) => { if (f.win) out.push(f.win); f.children.forEach(walk); };
    if (!shell) return;
    out.push(shell);
    // 창이 열려 뒤가 잠겼거나, 글을 쓰거나 단추를 누르는 중이면 장면은 움직이지 않습니다.
    const at = e.composedPath()[0];
    const busy = at.matches?.('input, textarea') || ((e.key === ' ' || e.key === 'Enter') && at.closest?.('button, a, [role=button]'));
    const active = shell.proxy.__activeFrame?.();
    if (active?.__frame && !busy && !active.closest('[inert]')) walk(active.__frame);
    for (const w of out) {
      const copy = new KeyboardEvent(e.type, { key: e.key, code: e.code, shiftKey: e.shiftKey, ctrlKey: e.ctrlKey, metaKey: e.metaKey, altKey: e.altKey, repeat: e.repeat, cancelable: true });
      w.fire(copy);
      if (copy.defaultPrevented) e.preventDefault();
    }
  };

  /** 장면이 쓰는 기억입니다. 행사를 나가면 사라지고, GAON의 저장소는 건드리지 않습니다. */
  const memory = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, String(v)), removeItem: (k) => void m.delete(k), clear: () => m.clear() }; };
  // 캔버스에 쓰는 글꼴은 먼저 받아 두지 않으면 다른 글꼴로 굳습니다.
  const FONTS = ['300 16px "GAON Event Sans"', '500 16px "GAON Event Sans"', '700 16px "GAON Event Sans"', '300 16px "GAON Event Serif"', '400 16px "GAON Event Serif"'];
  const addStyle = (href) => new Promise((done) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; l.dataset.gaonEvent = ''; l.onload = l.onerror = done; document.head.append(l); });

  /**
   * 행사를 host 안에서 시작합니다. 돌려준 함수를 부르면 소리·그림·타이머를 모두 거둡니다.
   * onLeave는 나가기를 눌렀거나 그래픽을 쓸 수 없을 때, source는 곡 id를 원음 주소로 바꿀 때 부릅니다.
   */
  function start(host, { base, lang, onLeave, source, query = '' }) {
    BASE = base;
    G.lang = lang;
    const frame = new Frame(null);
    frame.el.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
    root = { frame, onLeave, store: memory() };
    const mine = root;
    // 움직임 줄이기를 켠 사람에게는 긴 비행이 없는 가벼운 판을 보여 줍니다.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches && !/tier=/.test(query)) query = (query ? query + '&' : '') + 'tier=lite';
    host.append(frame.el);
    window.addEventListener('keydown', keys);
    window.addEventListener('keyup', keys);
    let closeCompare = null;
    // iframe은 숨거나 눌림이 꺼지면 안까지 통째로 꺼집니다. 한 문서에서는 안쪽 부품이 스스로 켜 앞 장면의 단추를 가리므로, 틀마다 맞춰 줍니다.
    let guard = 0;
    const seal = (f) => {
      const s = f.win && getComputedStyle(f.el);
      if (s) { const off = s.visibility === 'hidden' || s.pointerEvents === 'none'; if (f.win.winEl.inert !== off) f.win.winEl.inert = off; }
      f.children.forEach(seal);
    };
    const watch = () => { guard = requestAnimationFrame(watch); seal(frame); };
    watch();
    G.leave = () => onLeave?.('exit');
    // 견줘 듣는 동안 장면은 그대로 두고 배경 소리만 멈춥니다.
    G.compare = (key) => {
      if (closeCompare) return;
      const sound = frame.win?.proxy.BoliSound;
      const ctx = [...(frame.win?.sounds ?? [])].filter((c) => c.state === 'running');
      ctx.forEach((c) => void c.suspend());
      closeCompare = G.openCompare(host, { key, base: BASE, source, onClose: () => { closeCompare = null; if (sound) ctx.forEach((c) => c.state !== 'closed' && void c.resume()); } });
    };
    void addStyle(url('fonts/fonts.css')).then(() => Promise.all(FONTS.map((x) => document.fonts.load(x, '가힣A')))).catch(() => {}).then(() => { if (root === mine) frame.el.src = 'shell.html?lang=' + lang + (query ? '&' + query : ''); });
    return () => {
      closeCompare?.();
      cancelAnimationFrame(guard);
      window.removeEventListener('keydown', keys);
      window.removeEventListener('keyup', keys);
      frame.close();
      frame.el.remove();
      document.querySelectorAll('head [data-gaon-event]').forEach((n) => n.remove());
      fontSeen.clear();
      root = null;
    };
  }
  const G = { start, page, url, lang: 'ko', busy: () => false };
  window.GaonEvent = G;
})();
