import { useLibraryStore } from '@/entities/library';
import type { Track } from '@/entities/music';
import { useSessionStore } from '@/entities/session';

import * as engine from './engine';
import { startPlayerLink, usePlayerLink } from './playerLink';
import { usePlayerStore } from './playerStore';

jest.mock('./engine', () => ({ play: jest.fn(), pause: jest.fn(), next: jest.fn(), previous: jest.fn() }));

const session = { kind: 'demo', userId: 'demo', name: '데모 사용자', provider: 'kakao' } as const;
const queue = [{ id: 'a' }, { id: 'b' }] as Track[];
let send: ((command: string) => void) | undefined;
let stop: () => void = () => undefined;
const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

beforeEach(async () => {
  jest.clearAllMocks();
  send = undefined;
  Object.assign(globalThis, {
    gaonPlayer: {
      onCommand: (listener: (command: string) => void) => {
        send = listener;
        return () => undefined;
      },
    },
  });
  await usePlayerStore.persist.rehydrate();
  await useLibraryStore.persist.rehydrate();
  usePlayerStore.setState({ queue, index: 0 });
  useSessionStore.setState({ session, ready: true });
  usePlayerLink.setState({ refused: null });
});
afterEach(() => {
  stop();
  Reflect.deleteProperty(globalThis, 'gaonPlayer');
});

describe('밖에서 온 재생 요청', () => {
  it('네 낱말을 그 동작 하나로만 옮기고, 모르는 낱말은 버립니다', async () => {
    stop = startPlayerLink();
    await flush();
    for (const command of ['play', 'pause', 'next', 'previous', 'stop', '<script>']) send?.(command);
    expect(engine.play).toHaveBeenCalledTimes(1);
    expect(engine.pause).toHaveBeenCalledTimes(1);
    expect(engine.next).toHaveBeenCalledTimes(1);
    expect(engine.previous).toHaveBeenCalledTimes(1);
    expect(usePlayerLink.getState().refused).toBeNull();
  });

  it('로그인 상태를 다 읽기 전에는 요청을 받지 않습니다', async () => {
    useSessionStore.setState({ session: null, ready: false });
    stop = startPlayerLink();
    await flush();
    expect(send).toBeUndefined();
    useSessionStore.setState({ session, ready: true });
    await flush();
    send?.('play');
    expect(engine.play).toHaveBeenCalledTimes(1);
  });

  it('로그인하지 않았으면 재생하지 않고 까닭을 남깁니다. 멈춤은 됩니다', async () => {
    useSessionStore.setState({ session: null });
    stop = startPlayerLink();
    await flush();
    for (const command of ['play', 'next', 'previous', 'pause']) send?.(command);
    expect(engine.play).not.toHaveBeenCalled();
    expect(engine.next).not.toHaveBeenCalled();
    expect(engine.previous).not.toHaveBeenCalled();
    expect(engine.pause).toHaveBeenCalledTimes(1);
    expect(usePlayerLink.getState().refused).toBe('signed-out');
  });

  it('들을 곡이 없으면 재생하지 않고 까닭을 남깁니다', async () => {
    usePlayerStore.setState({ queue: [] });
    stop = startPlayerLink();
    await flush();
    send?.('play');
    expect(engine.play).not.toHaveBeenCalled();
    expect(usePlayerLink.getState().refused).toBe('empty');
  });

  it('통로가 없는 웹·휴대폰 앱에서는 아무 일도 하지 않습니다', () => {
    Reflect.deleteProperty(globalThis, 'gaonPlayer');
    expect(startPlayerLink()).toEqual(expect.any(Function));
    expect(send).toBeUndefined();
  });
});
