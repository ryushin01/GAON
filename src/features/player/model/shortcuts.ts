// 웹·PC 앱의 키보드 단축키입니다. 창 전체의 키 입력을 듣고 재생을 조작합니다.
// 코드는 처음 쓸 때 받습니다(ui/lazy.tsx). 앱 맨 위(RootLayout)에 놓여 어느 화면에서든 됩니다.
// 어떤 키가 어떤 일을 하는지는 사용자가 안내 창에서 바꿀 수 있습니다(shortcutKeys.ts).

import { useLibraryStore } from '@/entities/library';

import { cycleRepeat, next, previous, seekTo, setVolume, toggleMute, togglePlay, toggleShuffle } from './engine';
import { usePlayerStore } from './playerStore';
import { useShortcutHelp } from './shortcutHelp';
import { BINDABLE_ACTIONS, useShortcutKeys, type BindableAction, type KeyBindings } from './shortcutKeys';

// 한 번에 옮길 시간(초)입니다.
const SEEK_SEC = 10;
// 한 번에 바꿀 음량입니다.
const VOLUME_STEP = 5;
// 글자를 치는 곳입니다. 여기서는 어떤 단축키도 가로채지 않습니다.
const EDITABLE = 'input, textarea, select, [contenteditable="true"]';
// Space가 원래 "누르기"인 요소입니다. 여기에 초점이 있으면 Space는 그 요소를 누르게 둡니다.
const PRESSABLE = 'button, a[href], [role="button"], [role="link"], [role="slider"], [role="checkbox"], [role="switch"], [role="tab"], [role="radio"]';

/** 단축키가 하는 일입니다. */
export type ShortcutAction = 'help' | BindableAction;

/** 키를 누른 곳의 사정입니다. 화면(DOM)에서 읽어 넘깁니다. */
type Context = { editable: boolean; pressable: boolean; modalOpen: boolean; hasQueue: boolean };
type Key = Pick<KeyboardEvent, 'code' | 'shiftKey' | 'ctrlKey' | 'metaKey' | 'altKey' | 'defaultPrevented'>;

// Shift 없이 누르면 초점이 있는 단추·슬라이더의 원래 동작(누르기, 값 바꾸기)이 되는 키입니다.
const NATIVE_KEYS = /^(Space|Arrow(Up|Down|Left|Right))$/;

/**
 * 누른 키가 어떤 단축키인지 고릅니다. 단축키가 아니면 null입니다. 화면을 읽지 않는 순수 함수라 테스트하기 쉽습니다.
 * 글자 키는 event.key 대신 event.code(자판 위치)로 봅니다. 한글 입력 상태에서는 N 자리를 눌러도 key가 'ㅜ'로 오기 때문입니다.
 */
export function shortcutFor(event: Key, context: Context, bindings: KeyBindings): ShortcutAction | null {
  // 다른 곳이 이미 처리했거나, Ctrl·Cmd·Alt 조합(브라우저·운영체제 단축키)이면 건드리지 않습니다.
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return null;
  // 글자를 치는 중이거나 대화상자가 열려 있으면 가로채지 않습니다.
  if (context.editable || context.modalOpen) return null;
  // 안내 창 열기(?)는 바꿀 수 없는 키입니다.
  if (event.code === 'Slash' && event.shiftKey) return 'help';
  // 들을 곡이 없으면 재생 단축키는 쓸 일이 없습니다. Space는 원래대로(페이지 스크롤) 둡니다.
  if (!context.hasQueue) return null;
  // 단추·링크·슬라이더에 초점이 있으면 Shift 없는 Space·방향키는 그 요소의 원래 동작에 양보합니다.
  if (context.pressable && !event.shiftKey && NATIVE_KEYS.test(event.code)) return null;
  const found = BINDABLE_ACTIONS.find(({ action }) => bindings[action].code === event.code && bindings[action].shift === event.shiftKey);
  return found ? found.action : null;
}

// 고른 일을 실제로 합니다.
function run(action: ShortcutAction) {
  const { currentTime, duration, volume, queue, index } = usePlayerStore.getState();
  if (action === 'help') useShortcutHelp.setState({ open: true });
  else if (action === 'toggle') togglePlay();
  // 곡 길이(0~duration) 밖으로 나가지 않게 자릅니다.
  else if (action === 'forward') seekTo(Math.min(duration, currentTime + SEEK_SEC));
  else if (action === 'back') seekTo(Math.max(0, currentTime - SEEK_SEC));
  else if (action === 'louder') setVolume(volume + VOLUME_STEP);
  else if (action === 'quieter') setVolume(volume - VOLUME_STEP);
  else if (action === 'mute') toggleMute();
  else if (action === 'repeat') cycleRepeat();
  else if (action === 'shuffle') void toggleShuffle();
  else if (action === 'like') useLibraryStore.getState().toggleLike(queue[index].id);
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
    }, useShortcutKeys.getState().bindings);
    if (!action) return;
    // 처리한 키는 브라우저의 기본 동작(Space로 페이지 스크롤 등)을 막습니다.
    event.preventDefault();
    run(action);
  };
  window.addEventListener('keydown', listener);
  return () => window.removeEventListener('keydown', listener);
}
