// PC 앱 메인 프로세스(electron/main.cjs)가 밖에서 온 주소를 어떻게 받는지, 가짜 Electron으로 그대로 불러 검사합니다.
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

type Handler = (...args: unknown[]) => unknown;
type FakeWindow = { options: { show?: boolean }; sent: unknown[][]; focus: jest.Mock; showInactive: jest.Mock; emit: (name: string) => void; page: (name: string) => void };

const mockApp = new Map<string, Handler>();
const mockIpc = new Map<string, Handler>();
const mockWindows: FakeWindow[] = [];
const mockOpenExternal = jest.fn(async () => undefined);
let mockReady: () => void = () => undefined;
const mockWhenReady = new Promise<void>((resolve) => {
  mockReady = resolve;
});
let mockIsReady = false;
const mockData = mkdtempSync(path.join(tmpdir(), 'gaon-link-'));

jest.mock('electron', () => {
  class BrowserWindow {
    static getAllWindows() {
      return mockWindows;
    }
    options: { show?: boolean };
    sent: unknown[][] = [];
    focus = jest.fn();
    showInactive = jest.fn();
    listeners = new Map<string, Handler[]>();
    pageListeners = new Map<string, Handler[]>();
    webContents = {
      send: (...args: unknown[]) => this.sent.push(args),
      setWindowOpenHandler: () => undefined,
      on: (name: string, handler: Handler) => this.pageListeners.set(name, [...(this.pageListeners.get(name) ?? []), handler]),
    };
    constructor(options: { show?: boolean }) {
      this.options = options;
      mockWindows.push(this);
    }
    on(name: string, handler: Handler) {
      this.listeners.set(name, [...(this.listeners.get(name) ?? []), handler]);
    }
    once(name: string, handler: Handler) {
      this.on(name, handler);
    }
    emit(name: string) {
      this.listeners.get(name)?.forEach((handler) => handler());
    }
    page(name: string) {
      this.pageListeners.get(name)?.forEach((handler) => handler());
    }
    isMinimized() {
      return false;
    }
    isDestroyed() {
      return false;
    }
    async loadURL() {}
  }
  return {
    app: {
      on: (name: string, handler: Handler) => mockApp.set(name, handler),
      setAsDefaultProtocolClient: () => undefined,
      requestSingleInstanceLock: () => true,
      whenReady: () => mockWhenReady,
      isReady: () => mockIsReady,
      isPackaged: false,
      getPath: () => mockData,
      quit: () => undefined,
    },
    BrowserWindow,
    ipcMain: { on: (name: string, handler: Handler) => mockIpc.set(name, handler), handle: (name: string, handler: Handler) => mockIpc.set(name, handler) },
    Menu: { setApplicationMenu: () => undefined },
    nativeTheme: { shouldUseDarkColors: false },
    net: {},
    protocol: { registerSchemesAsPrivileged: () => undefined, handle: () => undefined },
    shell: { openExternal: mockOpenExternal, openPath: async () => '' },
    dialog: {},
  };
});

const openUrl = (url: string) => mockApp.get('open-url')?.({ preventDefault: () => undefined }, url);
const commands = () => mockWindows.flatMap((win) => win.sent).filter(([channel]) => channel === 'player:command');
const screenReady = () => mockIpc.get('player:ready')?.({});

describe('밖에서 온 주소(gaon://)', () => {
  beforeAll(() => {
    jest.requireActual('../../../../electron/main.cjs');
  });
  beforeEach(() => {
    mockWindows.forEach((win) => {
      win.sent.length = 0;
      win.focus.mockClear();
    });
  });

  // 아래는 앱이 켜지는 순서대로 이어지는 시험입니다.
  it('앱이 꺼져 있다가 열리면 화면이 준비된 뒤 마지막 요청을 한 번만 보내고, 창을 앞으로 가져오지 않습니다', async () => {
    openUrl('gaon://player/next');
    openUrl('gaon://player/play');
    mockIsReady = true;
    mockReady();
    await mockWhenReady;
    await Promise.resolve();
    expect(mockWindows).toHaveLength(1);
    const [win] = mockWindows;
    expect(win.options.show).toBe(false);
    win.emit('ready-to-show');
    expect(win.showInactive).toHaveBeenCalledTimes(1);
    expect(commands()).toEqual([]);
    screenReady();
    expect(commands()).toEqual([['player:command', 'play']]);
    screenReady();
    expect(commands()).toHaveLength(1);
    expect(win.focus).not.toHaveBeenCalled();
  });

  it('네 주소만 정해 둔 낱말로 바꿔 보냅니다', () => {
    for (const word of ['play', 'pause', 'next', 'previous']) openUrl(`gaon://player/${word}`);
    expect(commands()).toEqual([['player:command', 'play'], ['player:command', 'pause'], ['player:command', 'next'], ['player:command', 'previous']]);
    expect(mockWindows[0].focus).not.toHaveBeenCalled();
  });

  it.each([
    'gaon://player/play?track=1',
    'gaon://player/play#x',
    'gaon://player/play/',
    'gaon://player/play/../pause',
    'gaon://player/stop',
    'gaon://player',
    'gaon://player/',
    'gaon://player/PLAY',
    'gaon://player/play%00',
    'gaon://player/ play',
    'gaon://user@player/play',
    'gaon://player/constructor',
    'gaon://library/play',
    'https://player/play',
    '',
  ])('그 밖의 주소는 버립니다: %s', (url) => {
    openUrl(url);
    expect(mockWindows.flatMap((win) => win.sent)).toEqual([]);
    expect(mockWindows[0].focus).not.toHaveBeenCalled();
  });

  it('화면을 다시 읽는 동안 온 요청은 준비된 뒤에 보냅니다', () => {
    // 앱 안에서 화면만 옮길 때도 did-start-loading이 나지만, 문서는 그대로라 바로 보냅니다.
    mockWindows[0].page('did-start-loading');
    openUrl('gaon://player/next');
    expect(commands()).toEqual([['player:command', 'next']]);
    mockWindows[0].sent.length = 0;
    mockWindows[0].page('did-navigate');
    openUrl('gaon://player/pause');
    expect(commands()).toEqual([]);
    screenReady();
    expect(commands()).toEqual([['player:command', 'pause']]);
  });

  it('Windows처럼 새 실행 인자로 와도 같고, 이때도 창을 앞으로 가져오지 않습니다', () => {
    mockApp.get('second-instance')?.({}, ['GAON.exe', '--flag', 'gaon://player/next']);
    expect(commands()).toEqual([['player:command', 'next']]);
    expect(mockWindows[0].focus).not.toHaveBeenCalled();
    // 앱을 그냥 한 번 더 실행하면 지금처럼 창을 앞으로 가져옵니다.
    mockApp.get('second-instance')?.({}, ['GAON.exe']);
    expect(mockWindows[0].focus).toHaveBeenCalledTimes(1);
  });

  it('로그인에서 돌아온 주소는 전처럼 기다리던 로그인에 넘기고 창을 앞으로 가져옵니다', async () => {
    const back = mockIpc.get('auth:signIn')?.({}, 'https://login.test/start');
    openUrl('gaon://player/play');
    openUrl('gaon://auth-callback?code=abc');
    await expect(back).resolves.toBe('gaon://auth-callback?code=abc');
    expect(mockWindows[0].focus).toHaveBeenCalledTimes(1);
    expect(commands()).toEqual([['player:command', 'play']]);
    const again = mockIpc.get('auth:signIn')?.({}, 'https://login.test/start');
    mockApp.get('second-instance')?.({}, ['GAON.exe', 'gaon://auth-callback?code=win']);
    await expect(again).resolves.toBe('gaon://auth-callback?code=win');
  });

  it('창을 모두 닫은 채(macOS) 요청이 오면 창을 앞세우지 않고 새로 열어 처리합니다', () => {
    mockWindows[0].emit('closed');
    mockWindows.length = 0;
    openUrl('gaon://player/play');
    expect(mockWindows).toHaveLength(1);
    expect(mockWindows[0].options.show).toBe(false);
    screenReady();
    expect(commands()).toEqual([['player:command', 'play']]);
  });
});
