// 웹·PC 앱의 청음 공간입니다. 공간의 코드(public/event/)는 들어갈 때만 받아 첫 화면을 무겁게 하지 않습니다.
// iframe을 쓰지 않고 이 문서 안에 그려, PC 앱의 보안 정책(frame-ancestors 'none')을 그대로 둡니다.

import { webAssetPath } from '@/shared/config';

import type { Stage } from './stageType';

type EventApi = {
  start: (host: HTMLElement, options: { base: string; lang: 'ko'; source: (id: string) => string; onLeave: () => void }) => () => void;
  openCompare: (host: HTMLElement, options: { key: string; base: string; source: (id: string) => string; onClose: () => void }) => () => void;
};

const api = () => (globalThis as { GaonEvent?: EventApi }).GaonEvent;
const BASE = webAssetPath('event/');

/** 태그를 달고 다 받을 때까지 기다립니다. 실패하면 태그를 떼어 다음에 다시 받게 합니다. */
function load(node: HTMLScriptElement | HTMLLinkElement): Promise<void> {
  return new Promise((resolve, reject) => {
    node.addEventListener('load', () => resolve());
    node.addEventListener('error', () => {
      node.remove();
      reject(new Error('event_load_failed'));
    });
    document.head.append(node);
  });
}

let ready: Promise<EventApi> | null = null;
function prepare(): Promise<EventApi> {
  ready ??= (async () => {
    const styles = ['fonts/fonts.css', 'compare.css'].map((name) => load(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: BASE + name })));
    // content.js와 compare.js는 frame.js가 만든 자리에 붙으므로 차례대로 받습니다.
    for (const name of ['frame.js', 'content.js', 'compare.js']) await load(Object.assign(document.createElement('script'), { src: BASE + name }));
    await Promise.all(styles);
    const loaded = api();
    if (!loaded) throw new Error('event_load_failed');
    return loaded;
  })();
  // 실패한 약속을 붙들고 있으면 「다시 시도」가 늘 실패합니다.
  ready.catch(() => (ready = null));
  return ready;
}

let shut: (() => void) | null = null;
// 받는 사이 화면을 떠났으면 늦게 열리지 않게 합니다.
let turn = 0;

export const stage: Stage = {
  inApp: true,
  enter: async (find, onLeave) => {
    const mine = ++turn;
    const loaded = await prepare();
    if (mine !== turn) return;
    const host = document.createElement('div');
    // aria-modal이 켜져 있는 동안 앱의 재생 단축키는 쉽니다(shortcuts.ts).
    for (const [name, value] of Object.entries({ role: 'dialog', 'aria-modal': 'true', 'aria-label': 'GAON 청음 행사', tabindex: '-1' })) host.setAttribute(name, value);
    Object.assign(host.style, { position: 'fixed', inset: '0', zIndex: '1000', background: '#000', outline: 'none', overflow: 'hidden' });
    const app = document.getElementById('root');
    const opener = document.activeElement;
    document.body.append(host);
    app?.setAttribute('inert', '');
    const stop = loaded.start(host, { base: BASE, lang: 'ko', source: find, onLeave });
    host.focus();
    shut = () => {
      stop();
      host.remove();
      app?.removeAttribute('inert');
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  },
  compare: async (key, find, onClose) => {
    const mine = ++turn;
    const loaded = await prepare();
    if (mine !== turn) return;
    shut = loaded.openCompare(document.body, { key, base: BASE, source: find, onClose });
  },
  close: () => {
    turn += 1;
    // 견줘 듣기 창은 닫히며 onClose를 다시 부르므로 먼저 비웁니다.
    const now = shut;
    shut = null;
    now?.();
  },
};
