// 요소로 키보드 초점을 옮기는 도우미입니다. 화면을 옮기거나 패널을 닫은 뒤 초점이 길을 잃지 않게 하는 데 씁니다(WCAG 2.4.3).

// preventScroll을 켜면 초점을 옮기면서 그 요소로 스크롤하지 않습니다.
type FocusOptions = { preventScroll?: boolean };
// "focus 함수를 가진 것"이라는 최소한의 모양입니다. 웹의 HTMLElement도, 앱의 View도 이 모양에 맞습니다.
type Focusable = { focus: (options?: FocusOptions) => void };

/**
 * 타입 가드입니다. 돌려주는 타입 `node is Focusable` 덕분에, 이 함수가 true를 돌려준 뒤에는 TypeScript가 node를 Focusable로 봅니다.
 * `as HTMLElement`처럼 "믿어 달라"고 우기는 대신 실제로 focus 함수가 있는지 확인합니다.
 */
function isFocusable(node: unknown): node is Focusable {
  return typeof node === 'object' && node !== null && 'focus' in node && typeof node.focus === 'function';
}

/** ref.current처럼 무엇이 들어 있을지 모르는 값을 받아, 초점을 받을 수 있을 때만 옮깁니다. */
export function focusNode(node: unknown, options?: FocusOptions): void {
  if (isFocusable(node)) node.focus(options);
}
