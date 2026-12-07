// 웹·PC 앱의 키보드 단축키입니다. 창 전체의 키 입력을 듣고 재생을 조작합니다.
// 앱 겉틀(탭 레이아웃)에 두어, 모든 화면이 함께 받는 첫 묶음이 아니라 겉틀 묶음에 들어가게 합니다.

import { create } from 'zustand';

import { next, previous, seekTo, togglePlay, usePlayerStore } from '@/features/player';

/** 단축키 안내 창이 열렸는지입니다. `?` 키가 엽니다. */
export const useShortcutHelp = create<{ open: boolean }>(() => ({ open: false }));

/** 안내 창과 설정 화면이 함께 쓰는 단축키 목록입니다. */
export const SHORTCUTS: { keys: string; action: string }[] = [
  { keys: 'Space', action: '재생·일시 정지' },
  { keys: 'Shift + →', action: '10초 앞으로' },
  { keys: 'Shift + ←', action: '10초 뒤로' },
  { keys: 'Shift + N', action: '다음 곡' },
  { keys: 'Shift + P', action: '이전 곡' },
  { keys: '?', action: '단축키 안내 열기' },
];

// 한 번에 옮길 시간(초)입니다.
const SEEK_SEC = 10;
// 글자를 치는 곳입니다. 여기서는 어떤 단축키도 가로채지 않습니다.
const EDITABLE = 'input, textarea, select, [contenteditable="true"]';
// Space가 원래 "누르기"인 요소입니다. 여기에 초점이 있으면 Space는 그 요소를 누르게 둡니다.
const PRESSABLE = 'button, a[href], [role="button"], [role="link"], [role="slider"], [role="checkbox"], [role="switch"], [role="tab"], [role="radio"]';

/** 단축키가 하는 일입니다. */
export type ShortcutAction = 'help' | 'toggle' | 'forward' | 'back' | 'next' | 'previous';

/** 키를 누른 곳의 사정입니다. 화면(DOM)에서 읽어 넘깁니다. */
type Context = { editable: boolean; pressable: boolean; modalOpen: boolean; hasQueue: boolean };
type Key = Pick<KeyboardEvent, 'code' | 'key' | 'shiftKey' | 'ctrlKey' | 'metaKey' | 'altKey' | 'defaultPrevented'>;

/**
 * 누른 키가 어떤 단축키인지 고릅니다. 단축키가 아니면 null입니다. 화면을 읽지 않는 순수 함수라 테스트하기 쉽습니다.
 * 방향키만 누르면 홈 화면의 디스크 넘기기와 페이지 스크롤에 쓰이므로, 탐색은 Shift와 함께 눌러야 합니다.
 * 글자 키는 event.key 대신 event.code(자판 위치)로 봅니다. 한글 입력 상태에서는 N 자리를 눌러도 key가 'ㅜ'로 오기 때문입니다.
 */
export function shortcutFor(event: Key, context: Context): ShortcutAction | null {
  // 다른 곳이 이미 처리했거나, Ctrl·Cmd·Alt 조합(브라우저·운영체제 단축키)이면 건드리지 않습니다.
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return null;
  // 글자를 치는 중이거나 대화상자가 열려 있으면 가로채지 않습니다.
  if (context.editable || context.modalOpen) return null;
  if (event.code === 'Slash' && event.shiftKey) return 'help';
  // 들을 곡이 없으면 재생 단축키는 쓸 일이 없습니다. Space는 원래대로(페이지 스크롤) 둡니다.
  if (!context.hasQueue) return null;
  // Space가 원래 "누르기"인 요소(단추·링크·슬라이더)에 초점이 있으면 그 요소를 누르게 둡니다.
  if (event.code === 'Space' && !event.shiftKey) return context.pressable ? null : 'toggle';
  if (!event.shiftKey) return null;
  if (event.key === 'ArrowRight') return 'forward';
  if (event.key === 'ArrowLeft') return 'back';
  if (event.code === 'KeyN') return 'next';
  if (event.code === 'KeyP') return 'previous';
  return null;
}

// 고른 일을 실제로 합니다.
function run(action: ShortcutAction) {
  const { currentTime, duration } = usePlayerStore.getState();
  if (action === 'help') useShortcutHelp.setState({ open: true });
  else if (action === 'toggle') togglePlay();
  // 곡 길이(0~duration) 밖으로 나가지 않게 자릅니다.
  else if (action === 'forward') seekTo(Math.min(duration, currentTime + SEEK_SEC));
  else if (action === 'back') seekTo(Math.max(0, currentTime - SEEK_SEC));
  else if (action === 'next') next();
  else previous();
}

/** 창에 키 입력 리스너를 답니다. 떼어 내는 함수를 돌려줍니다(웹에서만 부릅니다). */
export function listenShortcuts(): () => void {
  const listener = (event: KeyboardEvent) => {
    // 키를 누를 때 초점이 있던 요소입니다. closest는 자기 자신과 조상 중 선택자에 맞는 첫 요소를 찾습니다.
    const target = event.target instanceof Element ? event.target : null;
    const action = shortcutFor(event, {
      editable: Boolean(target?.closest(EDITABLE)),
      pressable: Boolean(target?.closest(PRESSABLE)),
      modalOpen: document.querySelector('[aria-modal="true"]') != null,
      hasQueue: usePlayerStore.getState().queue.length > 0,
    });
    if (!action) return;
    // 처리한 키는 브라우저의 기본 동작(Space로 페이지 스크롤 등)을 막습니다.
    event.preventDefault();
    run(action);
  };
  window.addEventListener('keydown', listener);
  return () => window.removeEventListener('keydown', listener);
}
