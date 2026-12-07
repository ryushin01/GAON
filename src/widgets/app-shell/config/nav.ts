// 주요 메뉴의 목록입니다. 상단 메뉴(넓은 화면)와 하단 탭(좁은 화면)이 같은 목록을 씁니다.

// name은 key로 쓰는 이름, href는 갈 주소, label은 보이는 글자입니다. href를 정해진 글자만 받게 해 오타를 컴파일 때 잡습니다.
type Item = {
  name: string;
  href: '/' | '/chart' | '/search' | '/library';
  label: string;
};

export const NAV_ITEMS: Item[] = [
  { name: 'index', href: '/', label: '홈' },
  { name: 'chart', href: '/chart', label: 'TOP 100' },
  { name: 'search', href: '/search', label: '검색' },
  { name: 'library', href: '/library', label: '보관함' },
];

// 지금 주소가 그 메뉴에 속하는지 봅니다. 홈(`/`)은 모든 주소의 앞머리라서 정확히 같을 때만 참으로 칩니다.
export function isActive(pathname: string, href: Item['href']) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href);
}
