// 어드민의 작은 라우터입니다. 화면이 여섯 개뿐이라 라이브러리 없이 주소(History API)만으로 만듭니다.

import { startTransition, useEffect, useState, type MouseEvent } from 'react';

import { BASE_PATH } from '../config';

/** 어드민 화면 주소입니다. Pages에서도 새로 고침되도록 빌드가 주소마다 index.html을 둡니다(vite.config.ts). */
export type Route = '' | 'dashboard' | 'catalog' | 'chart' | 'users' | 'publish';
const ROUTES: Route[] = ['', 'dashboard', 'catalog', 'chart', 'users', 'publish'];
// 우리가 주소를 바꿨을 때 스스로 알리는 이벤트 이름입니다(pushState는 이벤트를 내지 않습니다).
const CHANGE = 'gaon-admin-navigate';

// 지금 주소를 화면 이름으로 바꿉니다. 올린 경로(BASE_PATH)를 떼고 끝의 /를 뗀 나머지가 화면 이름입니다.
function read(): Route | null {
  const path = window.location.pathname;
  if (!path.startsWith(BASE_PATH) && `${path}/` !== BASE_PATH) return null;
  const rest = path.slice(BASE_PATH.length).replace(/\/$/, '');
  return ROUTES.find((route) => route === rest) ?? null;
}

// 주소가 바뀌는 두 경우를 모두 듣습니다: 뒤로·앞으로 가기(popstate)와 우리가 바꾼 경우(CHANGE).
function subscribe(onChange: () => void) {
  window.addEventListener('popstate', onChange);
  window.addEventListener(CHANGE, onChange);
  return () => {
    window.removeEventListener('popstate', onChange);
    window.removeEventListener(CHANGE, onChange);
  };
}

/**
 * 지금 화면입니다. 모르는 주소면 null입니다.
 * 주소는 React 밖의 값이라 상태(useState)에 옮겨 담고, 주소가 바뀔 때마다 상태를 맞춥니다.
 * 상태를 startTransition 안에서 바꾸는 까닭: React는 "전환(Transition)"으로 표시한 변경에만 `<ViewTransition>` 애니메이션을 겁니다.
 * (전에 쓰던 useSyncExternalStore는 변경을 늘 "급한 변경"으로 처리해 화면 전환 애니메이션이 걸리지 않습니다.)
 */
export function usePath(): Route | null {
  // useState에 함수를 넘기면 처음 그릴 때 한 번만 불러 첫 값을 정합니다.
  const [path, setPath] = useState(read);
  useEffect(() => {
    const sync = () => startTransition(() => setPath(read()));
    // 처음 그린 뒤 구독하기 전 사이에 주소가 바뀌었을 수 있어 한 번 맞춥니다(같은 값이면 React가 다시 그리지 않습니다).
    sync();
    // subscribe가 돌려주는 "구독 끊기" 함수를 그대로 돌려주면, 화면이 사라질 때 React가 불러 줍니다.
    return subscribe(sync);
  }, []);
  return path;
}

// 화면 이름을 주소로 바꿉니다. 예: 'catalog' → /GAON/admin/catalog/
export const routeHref = (route: Route) => `${BASE_PATH}${route ? `${route}/` : ''}`;

// 화면을 옮깁니다. 주소를 바꾸고(기록에 쌓거나 갈아 끼우고) 바뀌었다고 알립니다.
export function navigate(route: Route, { replace = false } = {}) {
  const href = routeHref(route);
  if (window.location.pathname !== href) {
    if (replace) window.history.replaceState(null, '', href);
    else window.history.pushState(null, '', href);
  }
  window.dispatchEvent(new Event(CHANGE));
}

/**
 * 화면으로 가는 링크의 속성(href, onClick)입니다. `<a {...routeLink('catalog')}>`처럼 펼쳐 씁니다.
 * 진짜 링크(href)를 그대로 두어 새 탭으로 열기·주소 복사가 되고, 보통 클릭만 가로채 페이지를 새로 받지 않고 옮깁니다.
 */
export function routeLink(route: Route) {
  return {
    href: routeHref(route),
    onClick: (event: MouseEvent<HTMLAnchorElement>) => {
      // Cmd·Ctrl·Shift와 함께 누르거나 가운데 버튼으로 누른 것은 "새 탭·새 창으로 열기"라 브라우저에 맡깁니다.
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      navigate(route);
    },
  };
}
