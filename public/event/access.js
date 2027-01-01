// 공간의 접근성입니다. 원본의 모양은 그대로 두고, 키보드·화면 낭독기·휴대폰 키보드에서 모자란 것만 채웁니다. 껍데기 장면(shell) 안에서 돕니다.
GaonEvent.page('access', {
  run(window, document) {
    const html = document.documentElement;
    const $ = (s) => document.querySelector(s);
    const ko = () => window.__ui?.lang !== 'en';
    /** 열리면 뒤쪽을 잠가야 하는 창: 껍데기에 붙는 이름, 창, 잠글 것, 닫으면 초점이 돌아갈 단추(불러오는 동안은 창 없이 잠그기만 합니다) */
    const PANELS = [
      ['m-ask', '#ask', ['#stage', '#bl-ui', '#blProg'], '.bl-ask'],
      ['m-sig', '#sig', ['#stage', '#bl-ui', '#blProg'], '.bl-logo'],
      ['m-loading', null, ['#bl-ui', '#blProg'], null],
      ['bl-menu-open', '.bl-menu', ['#stage', '.bl-tl', '.bl-tr'], '.bl-spec'],
    ];
    const say = (s, name) => $(s)?.setAttribute('aria-label', name);
    const names = () => {
      const close = `−∞ dBFS · ${ko() ? '닫기' : 'Close'}`;
      for (const s of ['.bl-close', '#ask .x', '#sig .x']) say(s, close);
      say('.bl-menu', ko() ? '목차' : 'Contents');
      say('#sig', ko() ? '이 막의 한 마디' : 'A line for this act');
      say('#blProg', ko() ? '막 고르기' : 'Acts');
    };
    let open;
    const sync = () => {
      names();
      const now = PANELS.find(([name]) => html.classList.contains(name));
      if (now === open) return;
      const was = open;
      open = now;
      document.querySelectorAll('[data-behind]').forEach((el) => { el.inert = false; delete el.dataset.behind; });
      if (now) {
        now[2].forEach((s) => { const el = $(s); if (el) { el.inert = true; el.dataset.behind = ''; } });
        // 물어보기는 PC에서 원본이 입력칸에 초점을 줍니다. 휴대폰에서는 키보드가 갑자기 올라오지 않게 닫기 단추에 둡니다.
        if (now[1] && (now[1] !== '#ask' || window.innerWidth < 600)) $(now[1])?.querySelector('.bl-close, .x')?.focus({ preventScroll: true });
      } else if (was?.[3] && !document.querySelector('#bl-ui.view')) $(was[3])?.focus({ preventScroll: true });
    };
    const watch = new MutationObserver(sync);
    watch.observe(html, { attributes: true, attributeFilter: ['class'] });
    window.setTimeout(sync, 0);
    // 단추가 아닌 것으로 만든 단추(로고, 목차의 줄)도 Enter와 스페이스로 눌립니다.
    document.addEventListener('keydown', (e) => {
      const el = e.target.closest?.('[data-press]');
      if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); el.click(); }
    });
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open?.[1] === '.bl-menu') ($('.bl-back') ?? $('.bl-close')).click(); });
    // 목차의 줄을 열거나 돌아오면 안쪽을 다시 그려 초점이 사라지므로, 이어질 자리에 다시 놓습니다.
    let row = '0';
    document.addEventListener('click', (e) => {
      const bus = e.target.closest?.('.bl-bus');
      if (bus) row = bus.dataset.i;
      if (bus || e.target.closest?.('.bl-back')) window.setTimeout(() => $(bus ? '.bl-back' : `.bl-bus[data-i="${row}"]`)?.focus({ preventScroll: true }), 0);
    }, true);
    // 움직임 줄이기: 첫 세 막은 한 장면 안에서 빛의 터널을 날아 이어집니다. 날아가는 동안만 검게 덮어 다음 막이 바로 떠오르게 합니다.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const cover = document.createElement('div');
      cover.style.cssText = 'position:fixed;inset:0;z-index:39;background:#000;opacity:0;pointer-events:none;transition:opacity .25s linear';
      document.body.append(cover);
      let flew = -Infinity;
      window.setInterval(() => {
        const at = window.__activeFrame?.()?.contentWindow?.__S?.s;
        if (window.__blEntered && Math.abs(at - Math.round(at)) > 0.0005) flew = Date.now();
        // 닿은 뒤에도 빛이 번졌다 가라앉는 동안은 덮어 둡니다.
        cover.style.opacity = at !== undefined && Date.now() - flew < 1300 ? 1 : 0;
      }, 60);
    }
    // 휴대폰 키보드가 올라오면 물어보기 창을 남은 자리에 맞춰 입력칸이 가리지 않게 합니다.
    const view = window.visualViewport;
    const fit = () => {
      const ask = $('#ask');
      if (!html.isConnected || !ask) { view.removeEventListener('resize', fit); view.removeEventListener('scroll', fit); return; }
      Object.assign(ask.style, { top: `${view.offsetTop}px`, height: `${view.height}px`, bottom: 'auto' });
    };
    if (view) { view.addEventListener('resize', fit); view.addEventListener('scroll', fit); }
  },
});
