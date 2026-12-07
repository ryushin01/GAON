import { shortcutFor } from './shortcuts';

// 재생 엔진은 실제 재생기를 만들므로 빈 함수로 바꿔 둡니다(이 테스트는 키를 고르는 부분만 봅니다).
jest.mock('@/features/player', () => ({ next: jest.fn(), previous: jest.fn(), seekTo: jest.fn(), togglePlay: jest.fn(), usePlayerStore: {} }));

// 눌린 키와 그때의 사정을 만듭니다. 기본은 "아무 데도 초점 없음, 곡이 있음"입니다.
const key = (init: { code?: string; key?: string; shiftKey?: boolean; ctrlKey?: boolean }) => ({
  code: '', key: '', shiftKey: false, ctrlKey: false, metaKey: false, altKey: false, defaultPrevented: false, ...init,
});
const idle = { editable: false, pressable: false, modalOpen: false, hasQueue: true };

describe('키보드 단축키', () => {
  it('Space는 재생·일시 정지, Shift+방향키는 탐색, Shift+N·P는 다음·이전 곡, ?는 안내입니다', () => {
    expect(shortcutFor(key({ code: 'Space', key: ' ' }), idle)).toBe('toggle');
    expect(shortcutFor(key({ key: 'ArrowRight', shiftKey: true }), idle)).toBe('forward');
    expect(shortcutFor(key({ key: 'ArrowLeft', shiftKey: true }), idle)).toBe('back');
    // 한글 입력 상태에서는 key가 'ㅜ'로 오지만 자판 위치(code)로 알아봅니다.
    expect(shortcutFor(key({ code: 'KeyN', key: 'ㅜ', shiftKey: true }), idle)).toBe('next');
    expect(shortcutFor(key({ code: 'KeyP', key: 'P', shiftKey: true }), idle)).toBe('previous');
    expect(shortcutFor(key({ code: 'Slash', key: '?', shiftKey: true }), { ...idle, hasQueue: false })).toBe('help');
  });

  it('방향키만, 입력 칸, 단추 위의 Space, Ctrl 조합, 열린 대화상자, 빈 큐에서는 가로채지 않습니다', () => {
    const space = key({ code: 'Space', key: ' ' });
    expect(shortcutFor(key({ key: 'ArrowRight' }), idle)).toBeNull();
    expect(shortcutFor(space, { ...idle, editable: true })).toBeNull();
    expect(shortcutFor(space, { ...idle, pressable: true })).toBeNull();
    expect(shortcutFor(key({ code: 'Space', key: ' ', ctrlKey: true }), idle)).toBeNull();
    expect(shortcutFor(space, { ...idle, modalOpen: true })).toBeNull();
    expect(shortcutFor(space, { ...idle, hasQueue: false })).toBeNull();
  });
});
