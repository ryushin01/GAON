import { bindingLabel, DEFAULT_BINDINGS, isBindableCode, rebind, useShortcutKeys } from './shortcutKeys';

describe('단축키 지정', () => {
  it('키를 읽을 글로 바꿉니다', () => {
    expect(bindingLabel({ code: 'KeyN', shift: true })).toBe('Shift + N');
    expect(bindingLabel({ code: 'ArrowRight', shift: true })).toBe('Shift + →');
    expect(bindingLabel({ code: 'Digit7', shift: false })).toBe('7');
    expect(bindingLabel({ code: 'Space', shift: false })).toBe('Space');
  });

  it('글자·숫자·방향키·Space만 쓸 수 있습니다', () => {
    expect(['KeyA', 'Digit0', 'ArrowUp', 'Space'].every(isBindableCode)).toBe(true);
    expect(['Slash', 'Enter', 'Escape', 'F5', 'Tab'].some(isBindableCode)).toBe(false);
  });

  it('다른 단축키가 쓰던 키를 고르면 두 키를 맞바꿉니다', () => {
    const next = rebind(DEFAULT_BINDINGS, 'next', { code: 'KeyP', shift: true });
    expect(next.next).toEqual({ code: 'KeyP', shift: true });
    expect(next.previous).toEqual(DEFAULT_BINDINGS.next);
    // 겹치지 않으면 다른 단축키는 그대로입니다.
    const free = rebind(DEFAULT_BINDINGS, 'next', { code: 'KeyM', shift: false });
    expect(free.previous).toEqual(DEFAULT_BINDINGS.previous);
  });

  it('저장된 값이 잘못됐거나 빠지면 기본값으로 채웁니다', () => {
    const merge = useShortcutKeys.persist.getOptions().merge;
    if (!merge) throw new Error('merge가 없습니다');
    const merged = merge({ bindings: { next: { code: 'KeyM', shift: false }, toggle: { code: 'Enter', shift: false }, back: 'x' } }, useShortcutKeys.getState());
    expect(merged.bindings.next).toEqual({ code: 'KeyM', shift: false });
    expect(merged.bindings.toggle).toEqual(DEFAULT_BINDINGS.toggle);
    expect(merged.bindings.back).toEqual(DEFAULT_BINDINGS.back);
    expect(merge(null, useShortcutKeys.getState()).bindings).toEqual(DEFAULT_BINDINGS);
  });

  it('새로 생긴 단축키의 기본 키를 사용자가 이미 쓰고 있으면, 사용자의 키를 지키고 새 단축키에 빈 키를 줍니다', () => {
    const merge = useShortcutKeys.persist.getOptions().merge;
    if (!merge) throw new Error('merge가 없습니다');
    // 반복 바꾸기가 없던 판에서 다음 곡을 Shift + R로 바꿔 둔 경우입니다.
    const { bindings } = merge({ bindings: { next: { code: 'KeyR', shift: true } } }, useShortcutKeys.getState());
    expect(bindings.next).toEqual({ code: 'KeyR', shift: true });
    const keys = Object.values(bindings).map((key) => `${key.code}-${key.shift}`);
    expect(new Set(keys).size).toBe(keys.length);
    expect(bindings.shuffle).toEqual(DEFAULT_BINDINGS.shuffle);
  });
});
