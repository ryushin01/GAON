// 사용자가 바꾼 키보드 단축키를 기기에 저장합니다. 안내 창에서 바꾸고, 단축키 처리(shortcuts.ts)가 읽습니다.
// 단축키 코드와 함께 처음 쓸 때 받습니다(ui/lazy.tsx). 첫 묶음에는 들어가지 않습니다.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

/** 바꿀 수 있는 단축키입니다. 안내 창 열기(?)는 늘 같은 키라 여기에 없습니다. */
export type BindableAction = 'toggle' | 'forward' | 'back' | 'next' | 'previous' | 'louder' | 'quieter' | 'mute' | 'repeat' | 'shuffle' | 'like';
/** 키 하나입니다. code는 자판 위치(event.code)라 한글 입력 상태에서도 같은 값입니다. */
export type KeyBinding = { code: string; shift: boolean };
export type KeyBindings = Record<BindableAction, KeyBinding>;

/** 안내 창에 보여 줄 순서와 이름입니다. */
export const BINDABLE_ACTIONS: { action: BindableAction; label: string }[] = [
  { action: 'toggle', label: '재생·일시 정지' },
  { action: 'forward', label: '10초 앞으로' },
  { action: 'back', label: '10초 뒤로' },
  { action: 'next', label: '다음 곡' },
  { action: 'previous', label: '이전 곡' },
  { action: 'louder', label: '소리 키우기' },
  { action: 'quieter', label: '소리 줄이기' },
  { action: 'mute', label: '음소거' },
  { action: 'repeat', label: '반복 바꾸기' },
  { action: 'shuffle', label: '셔플 켜기·끄기' },
  { action: 'like', label: '지금 곡 좋아요' },
];

// 방향키만 누르면 홈 화면의 디스크 넘기기와 페이지 스크롤에 쓰여서, 기본 탐색 키는 Shift와 함께 누릅니다.
export const DEFAULT_BINDINGS: KeyBindings = {
  toggle: { code: 'Space', shift: false },
  forward: { code: 'ArrowRight', shift: true },
  back: { code: 'ArrowLeft', shift: true },
  next: { code: 'KeyN', shift: true },
  previous: { code: 'KeyP', shift: true },
  louder: { code: 'ArrowUp', shift: true },
  quieter: { code: 'ArrowDown', shift: true },
  mute: { code: 'KeyM', shift: true },
  repeat: { code: 'KeyR', shift: true },
  shuffle: { code: 'KeyS', shift: true },
  like: { code: 'KeyL', shift: true },
};

// 단축키로 쓸 수 있는 키입니다: 글자, 숫자, 방향키, Space.
const ALLOWED_CODE = /^(Key[A-Z]|Digit[0-9]|Arrow(Up|Down|Left|Right)|Space)$/;
// 방향키는 이름 대신 화살표 글자로 보여 줍니다.
const ARROWS: Record<string, string> = { ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→' };

/** 단축키로 쓸 수 있는 키인지 봅니다. 안내 창 열기(Shift + /)는 바꿀 수 없어 쓸 수 있는 키 목록에도 없습니다. */
export function isBindableCode(code: string): boolean {
  return ALLOWED_CODE.test(code);
}

/** 키를 사람이 읽을 글로 바꿉니다. 예: { code: 'KeyN', shift: true } → 'Shift + N' */
export function bindingLabel({ code, shift }: KeyBinding): string {
  // 'KeyN' → 'N', 'Digit1' → '1'처럼 앞말을 떼어 냅니다.
  const name = ARROWS[code] ?? code.replace(/^(Key|Digit)/, '');
  return shift ? `Shift + ${name}` : name;
}

/**
 * action의 키를 binding으로 바꾼 새 지정을 돌려줍니다. 다른 단축키가 이미 그 키를 쓰면 두 단축키의 키를 맞바꿉니다.
 * 한 키가 두 일을 하지 않게 하려는 것입니다.
 */
export function rebind(bindings: KeyBindings, action: BindableAction, binding: KeyBinding): KeyBindings {
  const next = { ...bindings, [action]: binding };
  // 같은 키(Shift 여부까지)를 이미 쓰는 다른 단축키를 찾아, 있으면 바꾸기 전의 키를 넘겨줍니다.
  const taken = BINDABLE_ACTIONS.find(({ action: other }) => other !== action && bindings[other].code === binding.code && bindings[other].shift === binding.shift);
  if (taken) next[taken.action] = bindings[action];
  return next;
}

const sameKey = (a: KeyBinding, b: KeyBinding) => a.code === b.code && a.shift === b.shift;

/** 이미 쓰는 키와 겹치지 않는 Shift + 글자 키를 찾습니다. */
function freeBinding(used: KeyBinding[]): KeyBinding {
  for (const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
    const binding = { code: `Key${letter}`, shift: true };
    if (!used.some((key) => sameKey(key, binding))) return binding;
  }
  return { code: 'Digit0', shift: false };
}

// 아무 값이나 받아 속성을 읽을 수 있는 객체인지 봅니다(타입 가드).
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

type State = { bindings: KeyBindings };

export const useShortcutKeys = create<State>()(
  persist((): State => ({ bindings: DEFAULT_BINDINGS }), {
    // 기기 저장소(웹은 localStorage)에 쓰는 이름입니다.
    name: 'gaon-shortcut-keys',
    version: 1,
    // AsyncStorage는 웹에서는 localStorage, 휴대폰에서는 기기 저장소를 씁니다.
    storage: createJSONStorage(() => AsyncStorage),
    // 저장된 값은 바깥 입력처럼 하나씩 확인하고, 빠지거나 잘못된 단축키는 기본값으로 채웁니다(나중에 단축키가 늘어난 경우 등).
    merge: (persisted, current) => {
      const saved = isRecord(persisted) && isRecord(persisted.bindings) ? persisted.bindings : {};
      const bindings = { ...DEFAULT_BINDINGS };
      const kept = new Set<BindableAction>();
      for (const { action } of BINDABLE_ACTIONS) {
        const value = saved[action];
        if (isRecord(value) && typeof value.code === 'string' && typeof value.shift === 'boolean' && isBindableCode(value.code)) {
          bindings[action] = { code: value.code, shift: value.shift };
          kept.add(action);
        }
      }
      // 앱이 새 단축키를 더했을 때, 그 기본 키를 이미 다른 일에 바꿔 쓰고 있으면 사용자의 키를 지키고 새 단축키에 빈 키를 줍니다.
      for (const { action } of BINDABLE_ACTIONS) {
        if (kept.has(action)) continue;
        const others = BINDABLE_ACTIONS.filter((other) => other.action !== action).map((other) => bindings[other.action]);
        if (others.some((key) => sameKey(key, bindings[action]))) bindings[action] = freeBinding(others);
      }
      return { ...current, bindings };
    },
  }),
);
