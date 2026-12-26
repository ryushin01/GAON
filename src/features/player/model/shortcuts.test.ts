import { DEFAULT_BINDINGS, rebind } from './shortcutKeys';
import { shortcutFor } from './shortcuts';

// 재생 엔진은 실제 재생기를 만들므로 빈 함수로 바꿔 둡니다(이 테스트는 키를 고르는 부분만 봅니다).
jest.mock('./engine', () => ({ next: jest.fn(), previous: jest.fn(), seekTo: jest.fn(), togglePlay: jest.fn(), setVolume: jest.fn(), toggleMute: jest.fn() }));

// 눌린 키와 그때의 사정을 만듭니다. 기본은 "아무 데도 초점 없음, 곡이 있음"입니다.
const key = (init: { code?: string; shiftKey?: boolean; ctrlKey?: boolean }) => ({
  code: '', shiftKey: false, ctrlKey: false, metaKey: false, altKey: false, defaultPrevented: false, ...init,
});
const idle = { editable: false, pressable: false, modalOpen: false, hasQueue: true };
const pick = (k: Parameters<typeof key>[0], context = idle, bindings = DEFAULT_BINDINGS) => shortcutFor(key(k), context, bindings);

describe('키보드 단축키', () => {
  it('Space는 재생·일시 정지, Shift+방향키는 탐색, Shift+N·P는 다음·이전 곡, ?는 안내입니다', () => {
    expect(pick({ code: 'Space' })).toBe('toggle');
    expect(pick({ code: 'ArrowRight', shiftKey: true })).toBe('forward');
    expect(pick({ code: 'ArrowLeft', shiftKey: true })).toBe('back');
    // 한글 입력 상태에서도 자판 위치(code)는 KeyN이라 알아봅니다.
    expect(pick({ code: 'KeyN', shiftKey: true })).toBe('next');
    expect(pick({ code: 'KeyP', shiftKey: true })).toBe('previous');
    expect(pick({ code: 'ArrowUp', shiftKey: true })).toBe('louder');
    expect(pick({ code: 'ArrowDown', shiftKey: true })).toBe('quieter');
    expect(pick({ code: 'KeyM', shiftKey: true })).toBe('mute');
    expect(pick({ code: 'Slash', shiftKey: true }, { ...idle, hasQueue: false })).toBe('help');
  });

  it('방향키만, 입력 칸, 단추 위의 Space, Ctrl 조합, 열린 대화상자, 빈 큐에서는 가로채지 않습니다', () => {
    expect(pick({ code: 'ArrowRight' })).toBeNull();
    expect(pick({ code: 'Space' }, { ...idle, editable: true })).toBeNull();
    expect(pick({ code: 'Space' }, { ...idle, pressable: true })).toBeNull();
    expect(pick({ code: 'Space', ctrlKey: true })).toBeNull();
    expect(pick({ code: 'Space' }, { ...idle, modalOpen: true })).toBeNull();
    expect(pick({ code: 'Space' }, { ...idle, hasQueue: false })).toBeNull();
  });

  it('바꾼 키로 동작하고, Shift 없는 방향키는 단추·슬라이더 위에서 양보합니다', () => {
    const bindings = rebind(DEFAULT_BINDINGS, 'next', { code: 'ArrowDown', shift: false });
    expect(pick({ code: 'ArrowDown' }, idle, bindings)).toBe('next');
    expect(pick({ code: 'KeyN', shiftKey: true }, idle, bindings)).toBeNull();
    expect(pick({ code: 'ArrowDown' }, { ...idle, pressable: true }, bindings)).toBeNull();
    // 글자 키는 단추 위에서도 단축키입니다.
    const letter = rebind(DEFAULT_BINDINGS, 'toggle', { code: 'KeyK', shift: false });
    expect(pick({ code: 'KeyK' }, { ...idle, pressable: true }, letter)).toBe('toggle');
  });
});
