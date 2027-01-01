// 작은 창이 쓰던 창의 자리·최대화를 기억했다가 되돌리는지, 가짜 창으로 검사합니다.
import { createMiniWindow, MINI, miniBounds } from '../../../../electron/mini-window.cjs';

const AREA = { x: 0, y: 25, width: 1440, height: 875 };
const NORMAL = { width: 360, height: 560 };
const screen = { getDisplayMatching: () => ({ workArea: AREA }) };

function fakeWindow({ maximized = false, full = false } = {}) {
  const bounds = { x: 100, y: 80, width: 1200, height: 800 };
  const state = { bounds, min: NORMAL, top: false, maximized, full };
  let leave: () => void = () => undefined;
  const win = {
    isDestroyed: () => false,
    isFullScreen: () => state.full,
    isMaximized: () => state.maximized,
    getNormalBounds: () => bounds,
    getBounds: () => state.bounds,
    once: (_name: string, listener: () => void) => (leave = listener),
    setFullScreen: (on: boolean) => (state.full = on),
    unmaximize: () => (state.maximized = false),
    maximize: () => (state.maximized = true),
    setMinimumSize: (width: number, height: number) => (state.min = { width, height }),
    setBounds: (next: typeof bounds) => (state.bounds = next),
    setAlwaysOnTop: (on: boolean) => (state.top = on),
  };
  return { win, state, bounds, leftFullScreen: () => leave() };
}

it('켜면 오른쪽 아래의 작은 창이 되어 맨 앞에 있고, 끄면 쓰던 자리와 크기로 돌아옵니다', () => {
  const { win, state, bounds } = fakeWindow();
  const mini = createMiniWindow(win, screen, NORMAL);
  mini.set(true);
  expect(state).toMatchObject({ bounds: miniBounds(AREA), min: MINI, top: true });
  expect(state.bounds.x + state.bounds.width).toBeLessThanOrEqual(AREA.x + AREA.width);
  expect(state.bounds.y + state.bounds.height).toBeLessThanOrEqual(AREA.y + AREA.height);
  // 두 번 켜도 기억한 자리를 잃지 않습니다.
  mini.set(true);
  mini.set(false);
  expect(state).toMatchObject({ bounds, min: NORMAL, top: false, maximized: false });
});

it('최대화한 창은 풀어서 줄이고, 끄면 다시 최대화합니다', () => {
  const { win, state } = fakeWindow({ maximized: true });
  const mini = createMiniWindow(win, screen, NORMAL);
  mini.set(true);
  expect(state.maximized).toBe(false);
  mini.set(false);
  expect(state.maximized).toBe(true);
});

it('전체 화면은 다 빠져나온 뒤에 줄이고, 그 사이 껐으면 줄이지 않습니다', () => {
  const a = fakeWindow({ full: true });
  createMiniWindow(a.win, screen, NORMAL).set(true);
  expect(a.state.bounds).toBe(a.bounds);
  a.leftFullScreen();
  expect(a.state.bounds).toEqual(miniBounds(AREA));

  const b = fakeWindow({ full: true });
  const mini = createMiniWindow(b.win, screen, NORMAL);
  mini.set(true);
  mini.set(false);
  b.leftFullScreen();
  expect(b.state).toMatchObject({ bounds: b.bounds, top: false });
});
