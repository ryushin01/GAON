// 비트 퍼펙트 재생기(native/gaon-audio, C 프로그램)를 실행하고 화면과 잇습니다.
// 재생기는 별도 프로세스입니다. 명령은 재생기의 표준 입력(stdin)에 한 줄씩 쓰고, 상태는 표준 출력(stdout)에서 JSON 한 줄씩 읽습니다.

// Buffer는 Node.js의 바이트 묶음입니다. 전역으로도 있지만, 어디서 온 것인지 드러나게 직접 가져옵니다.
const { Buffer } = require('node:buffer');
const { spawn } = require('node:child_process');
const { createHash } = require('node:crypto');
const { closeSync, createWriteStream, existsSync, mkdirSync, openSync, readdirSync, readSync, renameSync, rmSync, statSync, utimesSync, writeFileSync } = require('node:fs');
const { Readable } = require('node:stream');
const { pipeline } = require('node:stream/promises');
const path = require('node:path');

const { app, ipcMain } = require('electron');

/** 캐시로 내려받는 주소입니다. 화면이 넘긴 값을 그대로 믿지 않습니다(허용 목록에 있는 주소만 받음). */
const ALLOWED_MEDIA = ['https://ryushin01.github.io/GAON/media/', 'http://localhost:8787/'];
// 캐시 한도(2GB), 받을 수 있는 명령, 캐시 파일 이름의 모양(SHA-256 16진수 64자 + .flac)입니다.
const CACHE_LIMIT_BYTES = 2 * 1024 * 1024 * 1024;
const COMMANDS = new Set(['play', 'pause', 'stop']);
const CACHE_NAME = /^[0-9a-f]{64}\.flac$/;
/** 음악 폴더 곡의 주소입니다. 원본을 캐시로 복사하지 않고 재생기가 바로 읽습니다. */
const FOLDER_URL = /^gaon-app:\/\/app\/__folder\/audio\/(local-folder-[0-9a-f]{32})$/;
const FOLDER_NAME = /^local-folder-[0-9a-f]{32}$/;

// 재생기 실행 파일의 경로입니다. 설치본에서는 자원 폴더에, 개발 중에는 native/build에 있습니다.
function helperPath() {
  const name = process.platform === 'win32' ? 'gaon-audio.exe' : 'gaon-audio';
  return app.isPackaged ? path.join(process.resourcesPath, 'native', name) : path.join(__dirname, '..', 'native', 'build', name);
}

// 파일의 첫 4바이트가 `fLaC`인지 봅니다. 받은 파일이 정말 FLAC인지 내용으로 확인합니다.
function isFlacFile(file) {
  const head = Buffer.alloc(4);
  const fd = openSync(file, 'r');
  try {
    readSync(fd, head, 0, 4, 0);
  } finally {
    closeSync(fd);
  }
  return head.toString('latin1') === 'fLaC';
}

/** 오래 안 쓴 파일부터 지워 캐시 크기를 제한합니다. keep(방금 받은 파일)은 지우지 않습니다. */
function pruneCache(dir, keep) {
  const files = readdirSync(dir)
    .filter((name) => name.endsWith('.flac'))
    // 파일마다 크기와 마지막 사용 시각을 읽습니다. flatMap은 빈 배열을 돌려주면 그 항목을 건너뜁니다(그사이 지워진 파일).
    .flatMap((name) => {
      try {
        const stat = statSync(path.join(dir, name));
        return [{ name, size: stat.size, used: stat.mtimeMs }];
      } catch {
        return [];
      }
    })
    .sort((a, b) => b.used - a.used);
  let total = 0;
  // 최근에 쓴 것부터 크기를 더해 가다가, 한도를 넘는 것부터 지웁니다.
  // 재생기가 열고 있는 파일(Windows)은 지우지 못합니다. 다음 정리 때 다시 지웁니다.
  for (const file of files) {
    total += file.size;
    if (total <= CACHE_LIMIT_BYTES || file.name === keep) continue;
    try {
      rmSync(path.join(dir, file.name), { force: true });
    } catch {
    }
  }
}

// 재생기와의 연결을 준비합니다. getWindow는 이벤트를 보낼 창을, folder는 음악 폴더(music-folder.cjs)입니다.
function setupNativeAudio(getWindow, folder) {
  // 재생기 프로세스와, 아직 한 줄이 다 오지 않은 출력 조각입니다.
  let child = null;
  let buffer = '';
  /** 다음 곡으로 알린 음악 폴더 곡의 파일 이름 → 곡 id입니다. 재생기는 파일 이름만 알려 주므로 화면이 아는 이름으로 되돌립니다. */
  let nextNames = new Map();
  // 캐시 폴더입니다(사용자 데이터 폴더 아래). 없으면 만듭니다.
  const cacheDir = () => {
    const dir = path.join(app.getPath('userData'), 'audio-cache');
    mkdirSync(dir, { recursive: true });
    return dir;
  };
  // 재생기의 이벤트를 화면으로 보냅니다.
  const send = (event) => {
    const win = getWindow();
    if (event.event === 'advanced' && nextNames.has(event.file)) event.file = nextNames.get(event.file);
    if (win && !win.isDestroyed()) win.webContents.send('audio:event', event);
  };

  // 재생기가 없으면 실행합니다. 처음 재생할 때 켜고, 꺼졌으면 다음 명령 때 다시 켭니다.
  const ensureChild = () => {
    if (child) return child;
    // 검사할 때는 소리를 내지 않는 시험 출력(null)을 씁니다.
    const args = process.env.GAON_AUDIO_BACKEND === 'null' ? ['--backend', 'null'] : [];
    child = spawn(helperPath(), args, { stdio: ['pipe', 'pipe', 'ignore'] });
    buffer = '';
    child.stdout.setEncoding('utf8');
    // 출력은 조각으로 나뉘어 올 수 있어, 모아 두었다가 줄바꿈이 올 때마다 한 줄씩 JSON으로 읽습니다.
    // 한 줄이 깨져도 재생은 이어 갑니다.
    child.stdout.on('data', (chunk) => {
      buffer += chunk;
      let end = buffer.indexOf('\n');
      while (end >= 0) {
        try {
          send(JSON.parse(buffer.slice(0, end)));
        } catch {
        }
        buffer = buffer.slice(end + 1);
        end = buffer.indexOf('\n');
      }
    });
    // 재생기가 꺼지면(오류든 종료든) 한 번만 화면에 알립니다.
    const lost = () => {
      if (!child) return;
      child = null;
      send({ event: 'error', message: 'helper_stopped' });
    };
    child.on('error', lost);
    child.on('exit', lost);
    // 이미 꺼진 재생기에 쓰다 난 오류로 앱이 죽지 않게 받아 둡니다.
    child.stdin.on('error', () => {});
    return child;
  };
  // 재생기에 명령 한 줄을 보냅니다.
  const command = (line) => ensureChild().stdin.write(`${line}\n`);

  // 화면이 넘긴 이름을 재생기가 열 경로로 바꿉니다. 캐시 파일 이름이나 폴더 곡 id의 모양이 아니면 null입니다.
  // 명령은 한 줄에 하나라, 줄바꿈이 든 경로는 다른 명령으로 읽힐 수 있어 받지 않습니다.
  const playablePath = (name) => {
    if (typeof name !== 'string') return null;
    if (CACHE_NAME.test(name)) return path.join(cacheDir(), name);
    const file = FOLDER_NAME.test(name) ? folder.resolvePath(name) : null;
    return file && !/[\r\n]/.test(file) ? file : null;
  };

  // 같은 곡을 연달아 눌러도 한 번만 내려받습니다. 받다 만 파일이 캐시에 남지 않게 다 받은 뒤 이름을 바꿉니다.
  const inflight = new Map();
  // 캐시에 있으면 그 이름을, 없으면 write로 받아 넣은 뒤의 이름을 돌려줍니다. 이름은 key의 SHA-256 해시입니다.
  const cached = (key, write) => {
    const dir = cacheDir();
    const name = `${createHash('sha256').update(key).digest('hex')}.flac`;
    const file = path.join(dir, name);
    // 꺼내 쓴 시각을 남겨 캐시 정리가 오래 안 쓴 곡부터 지우게 합니다.
    if (existsSync(file)) {
      const now = new Date();
      try {
        utimesSync(file, now, now);
      } catch {
      }
      return Promise.resolve(name);
    }
    if (!inflight.has(name)) {
      const job = (async () => {
        // 임시 이름으로 받고, FLAC인지 확인한 뒤 진짜 이름으로 바꿉니다. 성공하든 실패하든 임시 파일은 지웁니다.
        const part = `${file}.${process.pid}.${Date.now()}.part`;
        try {
          await write(part);
          if (!isFlacFile(part)) throw new Error('not_flac');
          renameSync(part, file);
          pruneCache(dir, name);
          return name;
        } finally {
          rmSync(part, { force: true });
          inflight.delete(name);
        }
      })();
      inflight.set(name, job);
    }
    return inflight.get(name);
  };

  // 재생기 실행 파일이 있는지 화면에 알려 줍니다(없으면 화면에 독점 출력 선택지를 보여 주지 않음).
  ipcMain.on('audio:available', (event) => {
    event.returnValue = existsSync(helperPath());
  });
  // 파일을 준비하고 이름만 돌려줍니다. 곡을 빨리 넘길 때 화면이 마지막 곡만 재생하도록 load는 따로 부릅니다.
  ipcMain.handle('audio:prepareUrl', async (_event, url) => {
    const folderId = typeof url === 'string' ? FOLDER_URL.exec(url)?.[1] : undefined;
    if (folderId) {
      // 앱을 켜자마자 재생하면 폴더를 다 읽을 때까지 기다립니다.
      await folder.find(folderId);
      if (!playablePath(folderId)) throw new Error('missing_file');
      return folderId;
    }
    if (typeof url !== 'string' || !ALLOWED_MEDIA.some((base) => url.startsWith(base))) throw new Error('blocked_url');
    return cached(url, async (part) => {
      const response = await fetch(url);
      if (!response.ok || !response.body) throw new Error('download_failed');
      // Hi-Res 곡은 수백 MB라 메모리에 다 올리지 않고 받는 대로 파일에 씁니다(스트림).
      await pipeline(Readable.fromWeb(response.body), createWriteStream(part));
    });
  });
  // 화면이 읽어 넘긴 바이트(내 FLAC, 앱에 든 데모 곡)를 캐시에 넣습니다. 내용의 해시가 이름이라 같은 파일은 한 번만 저장합니다.
  ipcMain.handle('audio:prepareBytes', (_event, bytes) => {
    const data = Buffer.from(bytes);
    return cached(createHash('sha256').update(data).digest('hex'), async (part) => writeFileSync(part, data));
  });
  // 화면이 넘긴 이름이 캐시 파일 이름이나 폴더 곡 id의 모양일 때만 받습니다. 경로를 화면이 정하지 못하게 합니다.
  ipcMain.on('audio:load', (_event, name) => {
    const file = playablePath(name);
    if (file) command(`load ${file}`);
  });
  // 지금 곡 다음에 이어 재생할 곡입니다. 같은 형식이면 재생기가 끊김 없이 이어 붙입니다. null이면 지웁니다.
  ipcMain.on('audio:next', (_event, name) => {
    if (name === null) {
      command('next');
      return;
    }
    const file = playablePath(name);
    if (!file) return;
    // 재생기는 JSON에 넣을 수 없는 글자를 빼고 255바이트까지만 알립니다(native/gaon-audio의 remember_next_name).
    const told = Buffer.from(path.basename(file).replace(/["\\\p{Cc}]/gu, '')).subarray(0, 255).toString('utf8');
    nextNames = new Map([[told, name]]);
    command(`next ${file}`);
  });
  // 정해 둔 명령(play·pause·stop)과 숫자인 위치만 재생기로 넘깁니다.
  ipcMain.on('audio:command', (_event, name) => {
    if (COMMANDS.has(name)) command(name);
  });
  // 음량(0~1)입니다. 재생기는 1이면 샘플을 바꾸지 않습니다.
  ipcMain.on('audio:volume', (_event, gain) => {
    if (Number.isFinite(gain) && gain >= 0 && gain <= 1) command(`volume ${gain.toFixed(6)}`);
  });
  ipcMain.on('audio:seek', (_event, seconds) => {
    if (Number.isFinite(seconds)) command(`seek ${seconds}`);
  });

  // 앱을 끌 때 재생기의 입력을 닫습니다. 입력을 닫으면 재생기가 장치를 놓고 끝납니다.
  app.on('will-quit', () => {
    if (!child) return;
    const running = child;
    child = null;
    running.removeAllListeners('exit');
    running.stdin.end();
  });
}

module.exports = { setupNativeAudio };
