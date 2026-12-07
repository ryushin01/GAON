import { useSyncExternalStore, type MouseEvent } from 'react';

import { BASE_PATH } from '../config';

/** 어드민 화면 주소입니다. Pages에서도 새로 고침되도록 빌드가 주소마다 index.html을 둡니다(vite.config.ts). */
export type Route = '' | 'dashboard' | 'catalog' | 'chart' | 'users' | 'publish';
const ROUTES: Route[] = ['', 'dashboard', 'catalog', 'chart', 'users', 'publish'];
const CHANGE = 'gaon-admin-navigate';

function read(): Route | null {
  const path = window.location.pathname;
  if (!path.startsWith(BASE_PATH) && `${path}/` !== BASE_PATH) return null;
  const rest = path.slice(BASE_PATH.length).replace(/\/$/, '');
  return ROUTES.find((route) => route === rest) ?? null;
}

function subscribe(onChange: () => void) {
  window.addEventListener('popstate', onChange);
  window.addEventListener(CHANGE, onChange);
  return () => {
    window.removeEventListener('popstate', onChange);
    window.removeEventListener(CHANGE, onChange);
  };
}

/** 지금 화면입니다. 모르는 주소면 null입니다. */
export function usePath(): Route | null {
  return useSyncExternalStore(subscribe, read, () => '');
}

export const routeHref = (route: Route) => `${BASE_PATH}${route ? `${route}/` : ''}`;

export function navigate(route: Route, { replace = false } = {}) {
  const href = routeHref(route);
  if (window.location.pathname !== href) {
    if (replace) window.history.replaceState(null, '', href);
    else window.history.pushState(null, '', href);
  }
  window.dispatchEvent(new Event(CHANGE));
}

export function routeLink(route: Route) {
  return {
    href: routeHref(route),
    onClick: (event: MouseEvent<HTMLAnchorElement>) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      navigate(route);
    },
  };
}
