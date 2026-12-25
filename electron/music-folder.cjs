// 음악 폴더(기본 `음악/GAON`)의 FLAC을 읽어 화면에 알려 주는 곳입니다. 폴더에 넣어 두기만 하면 등록하지 않아도 앱에서 재생됩니다.
// 음원은 읽기만 합니다(옮기기·복사·고치기·지우기 없음). 쓰는 파일은 앱에서 맞춘 가사(곡과 같은 이름의 .lrc) 하나뿐입니다. 화면에는 경로로 파일을 여는 통로를 주지 않고, 훑어서 찾은 곡의 id로만 내줍니다.

const { Buffer } = require('node:buffer');
const { createHash, randomUUID } = require('node:crypto');
const { constants, lstatSync, readFileSync, realpathSync, watch, writeFileSync } = require('node:fs');
const { copyFile, lstat, mkdir, open, readdir, realpath, rename, rm, stat, writeFile } = require('node:fs/promises');
const path = require('node:path');
const { Readable } = require('node:stream');

/** 폴더 곡의 음원·그림 주소입니다(`gaon-app://app/__folder/audio/<id>`). 화면 쪽(entities/library/lib/localId.ts)과 같아야 합니다. */
const URL_PATH = /^\/__folder\/(audio|art)\/(local-folder-[0-9a-f]{32})$/;
const ID_PREFIX = 'local-folder-';
// 파일을 알아보려고 앞에서 읽는 크기, 받는 태그 블록의 최대 크기, 한 번에 여는 파일 수, 화면에 한 번에 보내는 곡 수입니다.
const HEAD_BYTES = 64 * 1024;
const MAX_TAGS = 2 * 1024 * 1024;
/** 가사 파일(.lrc)의 최대 크기입니다. 이보다 크면 가사로 보지 않습니다. */
const MAX_LYRICS = 1024 * 1024;
const PARALLEL = 8;
const BATCH = 40;
/** 이보다 깊은 하위 폴더는 읽지 않습니다. */
const MAX_DEPTH = 12;
/** 파일을 복사하는 동안 이어지는 알림이 이만큼 조용해지면 다시 훑습니다. */
const SETTLE_MS = 700;
const ART_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
// 운영체제가 만드는 파일이라 건너뛴 수에 넣지 않습니다(점으로 시작하는 파일도 같음).
const SYSTEM_FILES = new Set(['thumbs.db', 'desktop.ini']);

/** 파일 앞에 붙은 ID3v2 태그의 길이입니다. 없으면 0입니다(shared/lib/flac의 flacStart와 같은 규칙). */
function flacStart(b) {
  if (b.length > 10 && b.toString('latin1', 0, 3) === 'ID3') return 10 + (((b[6] & 0x7f) << 21) | ((b[7] & 0x7f) << 14) | ((b[8] & 0x7f) << 7) | (b[9] & 0x7f));
  return 0;
}

/**
 * 곡의 id입니다. FLAC에는 압축을 푼 소리의 MD5가 적혀 있어, 이름·자리·태그가 바뀌어도 같은 곡으로 알아봅니다.
 * MD5를 적지 않는 인코더로 만든 파일은 크기와 앞부분으로 대신합니다(이름은 바뀌어도 되지만 태그를 고치면 다른 곡이 됨).
 */
function identityOf(head, size) {
  const at = flacStart(head);
  const info = head.subarray(at + 8, at + 42);
  const hash = createHash('sha256');
  if (info.length === 34 && info.subarray(18).some((byte) => byte !== 0)) hash.update(info.subarray(10));
  else hash.update(String(size)).update(head);
  return ID_PREFIX + hash.digest('hex').slice(0, 32);
}

/** FLAC의 메타데이터 블록만 읽습니다. 소리 데이터는 읽지 않고, 그림은 자리만 기억합니다. FLAC이 아니거나 잘린 파일이면 오류를 던집니다. */
async function readFlacMeta(file, size) {
  const handle = await open(file, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0));
  try {
    const readAt = async (position, length) => {
      if (position + length > size) throw new Error('broken');
      const { buffer, bytesRead } = await handle.read(Buffer.alloc(length), 0, length, position);
      if (bytesRead !== length) throw new Error('broken');
      return buffer;
    };
    const head = await readAt(0, Math.min(HEAD_BYTES, size));
    let at = flacStart(head);
    if ((await readAt(at, 4)).toString('latin1') !== 'fLaC') throw new Error('not_flac');
    at += 4;
    let info = null;
    let tags = null;
    let art = null;
    for (let last = false; !last; ) {
      const header = await readAt(at, 4);
      last = (header[0] & 0x80) !== 0;
      const type = header[0] & 0x7f;
      const length = header.readUIntBE(1, 3);
      at += 4;
      // 블록이나 그 뒤의 소리가 없으면 받다 만(깨진) 파일입니다.
      if (at + length >= size) throw new Error('broken');
      if (type === 0 && length === 34) info = await readAt(at, length);
      else if (type === 4 && length <= MAX_TAGS) tags = await readAt(at, length);
      else if (type === 6 && length > 32) {
        // 그림 블록: 종류(4) · 형식 길이(4) · 형식 · 설명 길이(4) · 설명 · 가로·세로·색(16) · 그림 길이(4) · 그림
        const front = await readAt(at, Math.min(length, 4096));
        const mimeEnd = 8 + front.readUInt32BE(4);
        if (mimeEnd + 4 <= front.length) {
          const mime = front.toString('latin1', 8, mimeEnd).toLowerCase().replace('image/jpg', 'image/jpeg');
          const dataAt = mimeEnd + 4 + front.readUInt32BE(mimeEnd) + 20;
          const isFront = front.readUInt32BE(0) === 3;
          // 여러 장이면 앞표지(종류 3)를 씁니다.
          if (ART_TYPES.has(mime) && dataAt < length && (!art || isFront)) art = { mime, start: at + dataAt, length: length - dataAt };
        }
      }
      at += length;
    }
    if (!info || info.readUIntBE(10, 3) >> 4 === 0) throw new Error('not_flac');
    // 화면의 파서가 그대로 읽게, 음질·태그 블록만 든 작은 FLAC 머리로 다시 묶습니다.
    const block = (type, body, last) => {
      const header = Buffer.alloc(4);
      header.writeUIntBE(body.length, 1, 3);
      header[0] = type | (last ? 0x80 : 0);
      return [header, body];
    };
    const meta = Buffer.concat([Buffer.from('fLaC'), ...block(0, info, !tags), ...(tags ? block(4, tags, true) : [])]);
    return { id: identityOf(head, size), meta, art };
  } finally {
    await handle.close();
  }
}

/** 곡과 가사 파일의 짝을 찾는 열쇠입니다. 확장자를 떼고, 대소문자와 macOS의 한글 풀어쓰기를 맞춥니다. */
const pairKey = (file) => file.slice(0, -path.extname(file).length).normalize('NFC').toLowerCase();

/** 가사 파일을 읽습니다. 링크를 따라가지 않고, 너무 크거나 읽지 못하면 null입니다. */
async function readLyrics(file) {
  const handle = await open(file, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0)).catch(() => null);
  if (!handle) return null;
  try {
    const info = await handle.stat();
    return info.isFile() && info.size <= MAX_LYRICS ? await handle.readFile() : null;
  } catch {
    return null;
  } finally {
    await handle.close();
  }
}

/** Range 머리말(`bytes=시작-끝`)을 읽습니다. 없으면 null, 파일을 벗어나면 undefined입니다. */
function parseRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header ?? '');
  if (!match || (!match[1] && !match[2])) return null;
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  return start <= end ? { start, end } : undefined;
}

/**
 * 음악 폴더 하나를 맡습니다. Electron 없이 도는 부분이라 단위 테스트가 임시 폴더로 바로 검사합니다.
 * configFile: 고른 폴더를 적어 두는 파일, defaultDir: 기본 폴더, emit: 화면에 알리는 함수.
 */
function createMusicFolder({ configFile, defaultDir, emit }) {
  // 고른 폴더입니다. 적어 둔 것이 없거나 읽지 못하면 기본 폴더를 씁니다.
  let dir = defaultDir;
  try {
    const saved = JSON.parse(readFileSync(configFile, 'utf8'));
    if (typeof saved?.dir === 'string' && path.isAbsolute(saved.dir)) dir = saved.dir;
  } catch {
  }
  // 링크를 푼 진짜 폴더 경로입니다. 파일을 열 때마다 이 안인지 봅니다.
  let root = null;
  let watcher = null;
  let timer = null;
  /** 폴더를 바꾸거나 화면을 새로 열 때마다 늘어납니다. 그 전에 시작한 훑기의 결과를 버립니다. */
  let generation = 0;
  let running = null;
  let again = false;
  /** 곡 id → 폴더 안의 경로와 그림 자리입니다. 화면이 넘긴 id는 여기 있을 때만 엽니다. */
  let files = new Map();
  /** 경로 → 지난번에 읽은 결과입니다. 크기와 고친 시각이 같으면 다시 읽지 않습니다. */
  let cache = new Map();
  /** 화면에 이미 보낸 곡입니다(id → 경로와 판). */
  let sent = new Map();

  const closeWatcher = () => {
    clearTimeout(timer);
    watcher?.close();
    watcher = null;
  };

  const schedule = () => {
    clearTimeout(timer);
    timer = setTimeout(() => void scan(), SETTLE_MS);
  };

  // 폴더가 바뀌면 알려 주도록 걸어 둡니다. 걸지 못해도(지원하지 않는 드라이브) 창으로 돌아올 때 다시 훑습니다.
  const watchRoot = () => {
    if (watcher) return;
    try {
      watcher = watch(root, { recursive: true }, schedule);
      watcher.on('error', closeWatcher);
    } catch {
      watcher = null;
    }
  };

  /** 폴더를 돌며 FLAC의 경로를 모읍니다. 심볼릭 링크는 폴더 밖을 가리킬 수 있어 따라가지 않습니다. */
  const walk = async () => {
    const found = [];
    // 짝 열쇠 → 가사 파일의 경로입니다.
    const lyrics = new Map();
    let notFlac = 0;
    const visit = async (relative, depth) => {
      const entries = await readdir(path.join(root, relative), { withFileTypes: true });
      entries.sort((a, b) => a.name.localeCompare(b.name, 'ko', { numeric: true }));
      for (const entry of entries) {
        if (entry.name.startsWith('.') || SYSTEM_FILES.has(entry.name.toLowerCase())) continue;
        const child = path.join(relative, entry.name);
        if (entry.isDirectory()) {
          // 열 수 없는 하위 폴더 하나 때문에 나머지를 못 읽지 않게 건너뜁니다.
          if (depth < MAX_DEPTH) await visit(child, depth + 1).catch(() => {});
        } else if (entry.isFile()) {
          if (/\.flac$/i.test(entry.name)) found.push(child);
          else if (/\.lrc$/i.test(entry.name)) lyrics.set(pairKey(child), child);
          else if (!/\.lrc\.bak$/i.test(entry.name)) notFlac += 1;
        }
      }
    };
    await visit('', 0);
    return { found, lyrics, notFlac };
  };

  const versionOf = (info) => `${info.size}-${Math.round(info.mtimeMs)}`;

  /** 파일 하나를 읽습니다. 그대로인 파일은 지난 결과를 쓰고, 깨진 파일은 entry가 null입니다. */
  const readOne = async (relative, lrcPath) => {
    const file = path.join(root, relative);
    const info = await stat(file).catch(() => null);
    if (!info) return { relative, entry: null, gone: true };
    const version = versionOf(info);
    const lrcInfo = lrcPath && (await lstat(path.join(root, lrcPath)).catch(() => null));
    const lrcVersion = lrcInfo ? versionOf(lrcInfo) : '';
    const known = cache.get(relative);
    const entry = known?.version === version ? known.entry : await readFlacMeta(file, info.size).catch(() => null);
    // 가사 파일만 바뀌었으면 음원은 다시 읽지 않습니다.
    const lrc = known && known.lrcVersion === lrcVersion ? known.lrc : lrcInfo ? await readLyrics(path.join(root, lrcPath)) : null;
    return { relative, version, entry, lrcVersion, lrc };
  };

  const scanOnce = async () => {
    const mine = generation;
    const status = { dir, isDefault: dir === defaultDir };
    try {
      // 기본 폴더는 없으면 만듭니다. 직접 고른 폴더(외장 드라이브 등)는 만들지 않고 없다고 알립니다.
      if (dir === defaultDir) await mkdir(dir, { recursive: true });
      const real = await realpath(dir);
      if (mine !== generation) return;
      root = real;
      const { found, lyrics, notFlac } = await walk();
      if (mine !== generation) return;
      watchRoot();
      const nextFiles = new Map();
      const nextCache = new Map();
      let broken = 0;
      let batch = [];
      const flush = () => {
        if (batch.length) emit({ type: 'tracks', tracks: batch });
        batch = [];
      };
      for (let i = 0; i < found.length; i += PARALLEL) {
        const results = await Promise.all(found.slice(i, i + PARALLEL).map((relative) => readOne(relative, lyrics.get(pairKey(relative)))));
        if (mine !== generation) return;
        for (const { relative, version, entry, lrcVersion, lrc, gone } of results) {
          if (gone) continue;
          nextCache.set(relative, { version, entry, lrcVersion, lrc });
          if (!entry) {
            broken += 1;
            continue;
          }
          // 같은 곡이 폴더에 두 번 있으면 먼저 나온 것만 씁니다.
          if (nextFiles.has(entry.id)) continue;
          const file = { relative, art: entry.art };
          nextFiles.set(entry.id, file);
          files.set(entry.id, file);
          const mark = `${relative}|${version}|${lrcVersion}`;
          if (sent.get(entry.id) === mark) continue;
          sent.set(entry.id, mark);
          batch.push({ id: entry.id, path: relative.split(path.sep).join('/'), meta: entry.meta, art: entry.art ? version : null, lrc });
        }
        if (batch.length >= BATCH) flush();
      }
      flush();
      files = nextFiles;
      cache = nextCache;
      for (const id of [...sent.keys()]) if (!files.has(id)) sent.delete(id);
      emit({ type: 'done', ...status, missing: false, ids: [...files.keys()], skipped: { notFlac, broken } });
    } catch {
      if (mine !== generation) return;
      closeWatcher();
      files = new Map();
      cache = new Map();
      sent = new Map();
      emit({ type: 'done', ...status, missing: true, ids: [], skipped: { notFlac: 0, broken: 0 } });
    }
  };

  /** 훑기는 한 번에 하나만 돕니다. 도는 사이에 또 부르면 끝난 뒤 한 번 더 돕니다. */
  function scan() {
    if (running) {
      again = true;
      return running;
    }
    running = (async () => {
      do {
        again = false;
        await scanOnce();
      } while (again);
    })().finally(() => {
      running = null;
    });
    return running;
  }

  /** 화면이 넘긴 id의 진짜 파일 경로입니다. 훑은 뒤 파일이 링크로 바뀌었거나 폴더 밖이면 null입니다. */
  const resolvePath = (id) => {
    const file = files.get(id);
    if (!file || !root) return null;
    try {
      const full = path.join(root, file.relative);
      const real = realpathSync(full);
      return real.startsWith(root.endsWith(path.sep) ? root : root + path.sep) && lstatSync(full).isFile() ? real : null;
    } catch {
      return null;
    }
  };

  /** 곡의 경로를 찾습니다. 앱을 켜자마자 지난 재생 목록을 재생하면 아직 훑기 전이거나 훑는 중일 수 있어, 끝나기를 기다립니다. */
  const find = async (id) => {
    if (!files.has(id) && (running || !root)) await (running ?? scan());
    return resolvePath(id);
  };

  /**
   * 앱에서 맞춘 가사를 곡 옆에 같은 이름의 .lrc로 씁니다. 화면은 경로가 아니라 곡 id만 넘깁니다.
   * 원래 있던 가사는 처음 한 번만 .bak으로 남깁니다(두 번째부터는 앱이 쓴 파일이라 남기지 않음).
   */
  const saveLyrics = async (id, text) => {
    if (typeof text !== 'string' || Buffer.byteLength(text) > MAX_LYRICS) throw new Error('bad_lyrics');
    // resolvePath가 진짜 경로를 폴더 안에서만 돌려주므로, 그 옆자리도 폴더 안입니다.
    const audio = await find(id);
    if (!audio) throw new Error('not_found');
    const folder = path.dirname(audio);
    const key = pairKey(path.basename(audio));
    // 이미 있는 가사 파일은 이름의 대소문자가 달라도 그 파일을 고칩니다.
    const existing = (await readdir(folder)).find((name) => /\.lrc$/i.test(name) && pairKey(name) === key);
    const target = path.join(folder, existing ?? `${path.basename(audio, path.extname(audio))}.lrc`);
    if (existing) {
      if (!(await lstat(target)).isFile()) throw new Error('not_a_file');
      // COPYFILE_EXCL: .bak이 이미 있으면 덮지 않습니다.
      await copyFile(target, `${target}.bak`, constants.COPYFILE_EXCL).catch((error) => {
        if (error.code !== 'EEXIST') throw error;
      });
    }
    // 쓰다 멈춰도 반쪽 가사가 남지 않게, 숨은 임시 파일에 다 쓴 뒤 이름을 바꿉니다. 훑기는 점으로 시작하는 파일을 읽지 않습니다.
    const draft = path.join(folder, `.${randomUUID()}.lrc.tmp`);
    try {
      await writeFile(draft, text, { flag: 'wx' });
      await rename(draft, target);
    } catch (error) {
      await rm(draft, { force: true });
      throw error;
    }
    await scan();
  };

  return {
    scan,
    saveLyrics,
    /** 화면이 (새로) 떴을 때 부릅니다. 보낸 기록을 비워 모든 곡을 다시 보냅니다. */
    start: () => {
      sent = new Map();
      generation += 1;
      return scan();
    },
    /** 폴더를 바꿉니다. null이면 기본 폴더로 돌아갑니다. */
    setDir: (next) => {
      dir = next ?? defaultDir;
      writeFileSync(configFile, JSON.stringify(next ? { dir } : {}));
      closeWatcher();
      generation += 1;
      files = new Map();
      cache = new Map();
      sent = new Map();
      return scan();
    },
    currentDir: () => dir,
    resolvePath,
    find,
    /** 폴더 곡의 주소면 응답을, 아니면 null을 돌려줍니다. 재생 위치를 옮길 수 있게 파일의 일부(Range)도 보냅니다. */
    respond: async (request) => {
      const match = URL_PATH.exec(new URL(request.url).pathname);
      if (!match) return null;
      const [, kind, id] = match;
      const real = await find(id);
      const art = files.get(id)?.art;
      if (!real || (kind === 'art' && !art)) return new Response(null, { status: 404 });
      const handle = await open(real, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0)).catch(() => null);
      if (!handle) return new Response(null, { status: 404 });
      const offset = kind === 'art' ? art.start : 0;
      const size = kind === 'art' ? art.length : (await handle.stat()).size;
      const range = parseRange(request.headers.get('Range'), size);
      if (range === undefined || size === 0) {
        await handle.close();
        return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
      }
      const { start, end } = range ?? { start: 0, end: size - 1 };
      const headers = { 'Content-Type': kind === 'art' ? art.mime : 'audio/flac', 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes', 'X-Content-Type-Options': 'nosniff' };
      if (range) headers['Content-Range'] = `bytes ${start}-${end}/${size}`;
      // 다 보내거나 화면이 끊으면 스트림이 파일을 닫습니다.
      const body = Readable.toWeb(handle.createReadStream({ start: offset + start, end: offset + end }));
      return new Response(body, { status: range ? 206 : 200, headers });
    },
    close: closeWatcher,
  };
}

/** Electron과 잇습니다. 화면은 폴더 경로를 넘길 수 없고, 폴더는 운영체제의 폴더 고르기 창으로만 바꿉니다. */
function setupMusicFolder(getWindow) {
  const { app, dialog, ipcMain, shell } = require('electron');
  const folder = createMusicFolder({
    configFile: path.join(app.getPath('userData'), 'music-folder.json'),
    defaultDir: path.join(app.getPath('music'), 'GAON'),
    emit: (update) => {
      const win = getWindow();
      if (win && !win.isDestroyed()) win.webContents.send('folder:update', update);
    },
  });
  ipcMain.on('folder:start', () => void folder.start());
  ipcMain.handle('folder:choose', async () => {
    const options = { title: '음악 폴더 고르기', defaultPath: folder.currentDir(), properties: ['openDirectory', 'createDirectory'] };
    const win = getWindow();
    const { canceled, filePaths } = win ? await dialog.showOpenDialog(win, options) : await dialog.showOpenDialog(options);
    if (!canceled && filePaths[0]) await folder.setDir(filePaths[0]);
  });
  ipcMain.handle('folder:reset', () => folder.setDir(null));
  ipcMain.handle('folder:open', async () => {
    // openPath는 실패하면 까닭을 글자로 돌려줍니다.
    if (await shell.openPath(folder.currentDir())) throw new Error('open_failed');
  });
  // 가져와 둔 내 FLAC이 폴더의 곡과 같은지 견줄 id입니다. 파일 앞부분과 크기만 받습니다.
  ipcMain.handle('folder:identify', (_event, head, size) => {
    if (!(head instanceof Uint8Array) || head.length > HEAD_BYTES || !Number.isSafeInteger(size)) throw new Error('bad_head');
    return identityOf(Buffer.from(head), size);
  });
  ipcMain.handle('folder:saveLyrics', (_event, id, text) => folder.saveLyrics(id, text));
  // 알림을 놓치는 드라이브도 있어, 창으로 돌아올 때 한 번 더 훑습니다. 그대로인 파일은 다시 읽지 않습니다.
  app.on('browser-window-focus', () => void folder.scan());
  app.on('will-quit', folder.close);
  return folder;
}

module.exports = { createMusicFolder, setupMusicFolder };
