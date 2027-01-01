// GAON PC 앱의 메인 프로세스입니다. Expo 웹 빌드(dist)를 설치본 안에 넣고, 창을 띄워 그 화면을 보여 줍니다.
// Electron에는 프로세스가 둘 있습니다. 메인(이 파일, Node.js)은 창·파일·운영체제를 다루고, 렌더러(화면)는 웹 페이지처럼 격리되어 돕니다.
// 둘은 IPC(프로세스 사이 통신)로만 이야기하고, 그 사이에 preload.cjs가 꼭 필요한 기능만 화면에 내줍니다.

const { app, BrowserWindow, ipcMain, Menu, nativeTheme, net, protocol, screen, shell } = require('electron');
const { createHash } = require('node:crypto');
const { existsSync, readFileSync, statSync } = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const { setupMusicFolder } = require('./music-folder.cjs');
const { setupNativeAudio } = require('./native-audio.cjs');
const { createMiniWindow } = require('./mini-window.cjs');
const { createPlayerLink, playerCommand } = require('./player-link.cjs');

// 앱 화면을 불러오는 전용 주소 체계입니다. `gaon-app://app/…`으로 dist의 파일을 읽습니다(file://보다 웹과 비슷하게 동작).
const SCHEME = 'gaon-app';
const HOST = 'app';
const ORIGIN = `${SCHEME}://${HOST}`;
const WEB_ROOT = path.join(__dirname, '..', 'dist');

// 소셜 로그인은 시스템 브라우저에서 하고 이 주소(gaon://auth-callback)로 앱에 돌아옵니다.
const AUTH_SCHEME = 'gaon';
const AUTH_CALLBACK = `${AUTH_SCHEME}://auth-callback`;
const AUTH_TIMEOUT_MS = 5 * 60 * 1000;
// 진행 중인 로그인입니다. 돌아온 주소를 기다리는 Promise의 resolve·reject와 시간 제한 타이머를 담습니다.
let pendingAuth = null;

// 앱 창을 맨 앞으로 가져옵니다(최소화돼 있으면 되살림).
function focusWindow() {
  const [win] = BrowserWindow.getAllWindows();
  if (!win) return;
  if (win.isMinimized()) win.restore();
  win.focus();
}

// 밖에서 온 재생 요청을 정해 둔 낱말로 화면에 보냅니다. 창은 앞으로 가져오지 않습니다.
const playerLink = createPlayerLink((command) => {
  const [win] = BrowserWindow.getAllWindows();
  if (win && !win.isDestroyed()) win.webContents.send('player:command', command);
});

// 앱으로 돌아온 로그인 주소를 기다리던 쪽에 넘깁니다. 우리 주소가 아니면 무시합니다.
function handleAuthUrl(url) {
  if (typeof url !== 'string' || !url.startsWith(AUTH_CALLBACK)) return;
  focusWindow();
  if (!pendingAuth) return;
  clearTimeout(pendingAuth.timer);
  pendingAuth.resolve(url);
  pendingAuth = null;
}

// `gaon://` 주소를 이 앱이 열도록 운영체제에 등록합니다.
// 개발 중에는 Electron 실행 파일에 스크립트 경로를 함께 넘겨야 링크가 이 앱으로 옵니다.
if (process.defaultApp && process.argv.length >= 2) {
  app.setAsDefaultProtocolClient(AUTH_SCHEME, process.execPath, [path.resolve(process.argv[1])]);
} else {
  app.setAsDefaultProtocolClient(AUTH_SCHEME);
}
// macOS는 링크를 이 이벤트로 넘깁니다. 앱이 준비되기 전에 등록해야 합니다.
app.on('open-url', (event, url) => {
  event.preventDefault();
  if (playerLink.receive(url)) {
    // 창을 모두 닫아 두었으면(macOS) 창을 열어 처리합니다. 앱이 켜지는 중이면 아래 whenReady가 엽니다.
    if (app.isReady() && BrowserWindow.getAllWindows().length === 0) createWindow();
    return;
  }
  handleAuthUrl(url);
});

// standard와 secure가 있어야 IndexedDB, Media Session, 절대 경로가 웹과 같게 동작합니다.
protocol.registerSchemesAsPrivileged([
  { scheme: SCHEME, privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, codeCache: true } },
]);

/**
 * 앱 화면의 콘텐츠 보안 정책(CSP)입니다. 스크립트는 앱에 든 파일과 index.html의 테마 스크립트(해시)만 실행합니다.
 * 스타일은 React Native Web과 Unistyles가 런타임에 넣어 인라인을 허용합니다.
 * 앨범 아트·음원·카탈로그는 공개 미디어(https)와 개발용 미디어 서버에서, 내 FLAC은 blob 주소로 받습니다.
 * CSP는 "이 화면이 무엇을 불러와도 되는지"의 허용 목록이라, 나쁜 스크립트가 끼어들어도 실행되지 않게 합니다. 느슨하게 바꾸지 않습니다.
 */
function contentSecurityPolicy() {
  let html = '';
  try {
    // 화면 파일이 없으면 인라인 스크립트도 없으니 빈 글자로 둡니다.
    html = readFileSync(path.join(WEB_ROOT, 'index.html'), 'utf8');
  } catch {
  }
  // index.html 안의 인라인 스크립트를 찾아 SHA-256 해시를 계산합니다. 이 해시와 같은 스크립트만 실행이 허용됩니다.
  // 브라우저는 HTML을 읽을 때 줄바꿈(CRLF, CR)을 LF로 바꾼 뒤 해시를 비교합니다.
  // Windows에서는 git이 화면 파일을 CRLF로 받으므로 같은 규칙으로 바꿔서 계산합니다.
  const inline = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(
    ([, code]) => `'sha256-${createHash('sha256').update(code.replace(/\r\n?/g, '\n')).digest('base64')}'`,
  );
  // 개발용 미디어 서버(pnpm media:serve)의 주소입니다.
  const local = 'http://localhost:8787';
  return [
    "default-src 'self'",
    `script-src 'self' ${inline.join(' ')}`.trim(),
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' blob: data: https: ${local}`,
    `media-src 'self' blob: https: ${local}`,
    "font-src 'self' data:",
    `connect-src 'self' blob: https: ${local}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'none'",
    "frame-ancestors 'none'",
  ].join('; ');
}

// 요청한 주소를 dist 안의 파일 경로로 바꿉니다.
function resolveFile(requestUrl) {
  const pathname = decodeURIComponent(new URL(requestUrl).pathname);
  const candidate = path.normalize(path.join(WEB_ROOT, pathname));
  // `../`로 dist 밖의 파일을 읽으려는 요청을 막습니다(경로 탈출 방지). normalize로 경로를 정리한 뒤 dist로 시작하는지 봅니다.
  const inside = candidate === WEB_ROOT || candidate.startsWith(WEB_ROOT + path.sep);
  if (inside && existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  // 파일이 없으면 화면 경로(/chart 등)입니다. 모두 index.html이 받아 라우터가 처리합니다.
  return path.join(WEB_ROOT, 'index.html');
}

// 앱 창을 만듭니다.
// 보통 창의 최소 크기입니다.
const MIN_SIZE = { width: 360, height: 560 };
// 창마다의 작은 창 상태입니다. 창이 사라지면 함께 사라집니다.
const miniWindows = new WeakMap();

function createWindow() {
  // 재생 요청 때문에 열리는 창은 쓰던 앱을 가리지 않게, 초점을 가져오지 않고 보입니다.
  const quiet = playerLink.isWaiting();
  const win = new BrowserWindow({
    show: !quiet,
    width: 1200,
    height: 800,
    minWidth: MIN_SIZE.width,
    minHeight: MIN_SIZE.height,
    title: 'GAON',
    // 화면을 받기 전에 보이는 창 바탕색입니다. 테마의 바탕색(shared/config/theme.ts의 bg)과 같아야 깜빡임이 없습니다(테스트가 확인).
    backgroundColor: nativeTheme.shouldUseDarkColors ? '#09090B' : '#F4F4F5',
    autoHideMenuBar: true,
    // 화면을 격리합니다: 화면과 preload의 전역을 나누고(contextIsolation), 샌드박스에 넣고(sandbox), 화면에서 Node.js를 쓰지 못하게 합니다(nodeIntegration: false).
    webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false, preload: path.join(__dirname, 'preload.cjs') },
  });

  // 앱 밖의 주소는 앱 창이 아니라 기본 브라우저에서 엽니다. 새 창은 모두 막고, https 주소만 브라우저로 넘깁니다.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://')) void shell.openExternal(url);
    return { action: 'deny' };
  });
  // 앱 창이 앱 밖의 주소로 이동하려 하면 막습니다.
  win.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith(ORIGIN)) {
      event.preventDefault();
      if (url.startsWith('https://')) void shell.openExternal(url);
    }
  });
  if (quiet) win.once('ready-to-show', () => win.showInactive());
  // 화면을 다시 읽거나 창을 닫으면, 화면이 다시 준비됐다고 알릴 때까지 재생 요청을 기억해 둡니다.
  // did-start-loading은 앱 안에서 화면만 옮겨도 나므로, 새 문서를 읽을 때만 나는 did-navigate를 봅니다.
  win.webContents.on('did-navigate', playerLink.lost);
  const mini = createMiniWindow(win, screen, MIN_SIZE);
  miniWindows.set(win, mini);
  // 화면을 다시 읽으면 작은 창 화면도 사라지므로 창을 되돌립니다.
  win.webContents.on('did-navigate', () => mini.set(false));
  win.on('closed', playerLink.lost);
  void win.loadURL(`${ORIGIN}/`);
  return win;
}

// 앱은 하나만 실행합니다. 이미 떠 있으면 새로 뜬 쪽은 바로 끝냅니다.
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  // Windows는 링크를 새 실행 인자로 넘깁니다. 먼저 떠 있던 앱이 이 이벤트로 받습니다.
  app.on('second-instance', (_event, argv) => {
    const command = argv.find((arg) => playerCommand(arg));
    if (command) {
      playerLink.receive(command);
      return;
    }
    focusWindow();
    handleAuthUrl(argv.find((arg) => arg.startsWith(AUTH_CALLBACK)));
  });

  // 화면이 넘긴 로그인 주소를 브라우저에서 열고, 앱으로 돌아온 주소를 돌려줍니다.
  // handle은 화면의 invoke 호출에 Promise로 답합니다. 화면이 넘긴 값은 믿지 않고 https 주소인지 확인합니다.
  ipcMain.handle('auth:signIn', (_event, url) => {
    if (typeof url !== 'string' || !url.startsWith('https://')) throw new Error('로그인 주소가 올바르지 않습니다.');
    // 앞서 시작한 로그인이 있으면 취소합니다.
    if (pendingAuth) {
      clearTimeout(pendingAuth.timer);
      pendingAuth.reject(new Error('새 로그인을 시작했습니다.'));
    }
    // 5분 안에 돌아오지 않으면 실패로 끝냅니다. 브라우저를 열지 못해도 실패로 끝냅니다.
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        pendingAuth = null;
        reject(new Error('로그인 시간이 지났습니다. 다시 시도해 주세요.'));
      }, AUTH_TIMEOUT_MS);
      pendingAuth = { resolve, reject, timer };
      shell.openExternal(url).catch((error) => {
        clearTimeout(timer);
        pendingAuth = null;
        reject(error);
      });
    });
  });

  ipcMain.on('player:ready', playerLink.ready);
  // 작은 창을 켜고 끕니다. 부른 화면이 든 창만 바꿉니다.
  ipcMain.on('window:mini', (event, on) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    if (win) miniWindows.get(win)?.set(on === true);
  });
  // Windows에서 재생 주소로 앱이 켜지면 주소가 첫 실행 인자로 옵니다.
  process.argv.forEach((arg) => playerLink.receive(arg));

  // Electron이 준비되면 전용 주소의 처리기를 달고 창을 띄웁니다.
  app.whenReady().then(() => {
    const csp = contentSecurityPolicy();
    const folder = setupMusicFolder(() => BrowserWindow.getAllWindows()[0]);
    // `gaon-app://` 요청이 오면 dist의 파일을 읽어 돌려줍니다.
    protocol.handle(SCHEME, async (request) => {
      // 음악 폴더의 곡이면 그 파일을, 아니면 아래에서 화면 파일을 돌려줍니다.
      const track = await folder.respond(request);
      if (track) return track;
      const file = resolveFile(request.url);
      const response = await net.fetch(pathToFileURL(file).toString());
      // 화면 문서에만 보안 정책 머리말을 붙입니다.
      if (!file.endsWith('.html')) return response;
      const headers = new Headers(response.headers);
      headers.set('Content-Security-Policy', csp);
      return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
    });
    // Windows에서는 메뉴 막대를 없앱니다(macOS는 메뉴 막대가 있어야 복사·붙여넣기 단축키가 동작합니다).
    if (process.platform !== 'darwin') Menu.setApplicationMenu(null);
    setupNativeAudio(() => BrowserWindow.getAllWindows()[0], folder);
    createWindow();
    // macOS: 창을 모두 닫아도 앱은 남아 있고, 독 아이콘을 누르면 창을 다시 만듭니다.
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

  // Windows: 창을 모두 닫으면 앱을 끝냅니다.
  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
}
