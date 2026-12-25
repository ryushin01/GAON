// PC 앱 메인 프로세스의 음악 폴더(electron/music-folder.cjs)를 임시 폴더로 검사합니다. 실제 음악 폴더는 건드리지 않습니다.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, statSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { makeFlac } from '../../../../e2e/support/makeFlac';

import type { FolderEntry, FolderUpdate } from './musicFolder';
import { toFolderTrack } from './musicFolder';

type Folder = {
  scan: () => Promise<void>;
  start: () => Promise<void>;
  setDir: (dir: string | null) => Promise<void>;
  resolvePath: (id: string) => string | null;
  find: (id: string) => Promise<string | null>;
  respond: (request: Request) => Promise<Response | null>;
  close: () => void;
};
const { createMusicFolder }: { createMusicFolder: (options: { configFile: string; defaultDir: string; emit: (update: FolderUpdate) => void }) => Folder } = jest.requireActual('../../../../electron/music-folder.cjs');

let base: string;
let dir: string;
let updates: FolderUpdate[];
const open: Folder[] = [];

const put = (name: string, data: Uint8Array | string) => {
  mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
  writeFileSync(path.join(dir, name), data);
};
const create = (defaultDir = dir) => {
  const folder = createMusicFolder({ configFile: path.join(base, 'music-folder.json'), defaultDir, emit: (update) => updates.push(update) });
  open.push(folder);
  return folder;
};
const entries = (): FolderEntry[] => updates.flatMap((u) => (u.type === 'tracks' ? u.tracks : []));
const lastDone = () => {
  const done = updates.filter((u) => u.type === 'done').at(-1);
  if (done?.type !== 'done') throw new Error('끝났다는 알림이 없습니다.');
  return done;
};
const get = (folder: Folder, kind: string, id: string, headers?: Record<string, string>) => folder.respond(new Request(`gaon-app://app/__folder/${kind}/${id}`, { headers }));
async function bytesOf(response: Response | null): Promise<Buffer> {
  if (!response) throw new Error('응답이 없습니다.');
  return Buffer.from(await response.arrayBuffer());
}
async function until(check: () => boolean) {
  for (let i = 0; i < 250 && !check(); i += 1) await new Promise((resolve) => setTimeout(resolve, 100));
  expect(check()).toBe(true);
}

beforeEach(() => {
  base = mkdtempSync(path.join(tmpdir(), 'gaon-folder-'));
  dir = path.join(base, 'Music', 'GAON');
  updates = [];
});
afterEach(() => {
  open.splice(0).forEach((folder) => folder.close());
  rmSync(base, { recursive: true, force: true });
});

describe('음악 폴더 훑기', () => {
  it('기본 폴더가 없으면 만들고, 빈 폴더라고 알립니다', async () => {
    await create().start();
    expect(existsSync(dir)).toBe(true);
    expect(lastDone()).toMatchObject({ dir, isDefault: true, missing: false, ids: [], skipped: { notFlac: 0, broken: 0 } });
  });

  it('하위 폴더까지 읽고, 태그가 없으면 폴더·파일 이름으로 채웁니다', async () => {
    put('새벽.flac', makeFlac({ sound: 'a', tags: { TITLE: '새벽 산책', ARTIST: '유신; 윤슬', ALBUM: '내 서랍', GENRE: '재즈', DATE: '20190304', TRACKNUMBER: '3' } }));
    put('윤슬/물결/02 - 파도.flac', makeFlac({ sound: 'b' }));
    put('24 hours.flac', makeFlac({ sound: 'c' }));
    await create().start();
    const tracks = entries().map((entry) => toFolderTrack(entry));
    expect(tracks).toHaveLength(3);
    expect(tracks.find((t) => t.title === '새벽 산책')).toMatchObject({ source: 'local', artists: ['유신', '윤슬'], albumTitle: '내 서랍', genre: '재즈', released: '2019-03-04', trackNumber: 3, durationSec: 2, format: { sampleRate: 96000, bitDepth: 24, channels: 2 } });
    expect(tracks.find((t) => t.title === '파도')).toMatchObject({ artists: ['윤슬'], albumTitle: '물결', trackNumber: 2 });
    expect(tracks.find((t) => t.title === '24 hours')).toMatchObject({ artists: ['알 수 없는 가수'], albumTitle: '내 FLAC', trackNumber: undefined });
  });

  it('FLAC이 아닌 파일과 깨진 파일은 건너뛰고 수를 알립니다. 숨은 파일은 세지 않습니다', async () => {
    const good = makeFlac({ sound: 'a', tags: { TITLE: '곡' } });
    put('good.flac', good);
    put('cut.flac', good.subarray(0, 60));
    put('fake.flac', 'not flac');
    put('empty.flac', '');
    put('cover.jpg', 'x');
    put('.DS_Store', 'x');
    put('._good.flac', 'x');
    await create().start();
    expect(entries()).toHaveLength(1);
    expect(lastDone().skipped).toEqual({ notFlac: 1, broken: 3 });
  });

  it('이름과 자리, 태그를 바꿔도 같은 곡 id라 고친 정보가 이어지고, 그대로인 파일은 다시 보내지 않습니다', async () => {
    put('a.flac', makeFlac({ sound: 'a', tags: { TITLE: '옛 제목' } }));
    put('b.flac', makeFlac({ sound: 'b' }));
    const folder = create();
    await folder.start();
    const [first] = lastDone().ids;
    updates = [];
    mkdirSync(path.join(dir, '앨범'));
    renameSync(path.join(dir, 'a.flac'), path.join(dir, '앨범', '새 이름.flac'));
    await folder.scan();
    expect(entries().map((e) => e.id)).toEqual([first]);
    expect(lastDone().ids).toHaveLength(2);
    put('앨범/새 이름.flac', makeFlac({ sound: 'a', tags: { TITLE: '새 제목' } }));
    updates = [];
    await folder.scan();
    expect(entries().map((e) => [e.id, toFolderTrack(e).title])).toEqual([[first, '새 제목']]);
  });

  it('같은 곡이 두 번 있으면 한 번만, MD5가 없는 파일은 내용으로 가려 서로 다른 곡으로 봅니다', async () => {
    put('a.flac', makeFlac({ sound: 'a' }));
    put('copy/a.flac', makeFlac({ sound: 'a' }));
    put('x.flac', makeFlac({ sound: 'x', md5: false }));
    put('y.flac', makeFlac({ sound: 'y', md5: false }));
    await create().start();
    expect(lastDone().ids).toHaveLength(3);
    expect(lastDone().skipped).toEqual({ notFlac: 0, broken: 0 });
  });

  it('곡이 수백 개면 나눠서 보냅니다', async () => {
    for (let i = 0; i < 300; i += 1) put(`앨범 ${i % 10}/${i}.flac`, makeFlac({ sound: `곡 ${i}` }));
    await create().start();
    const batches = updates.filter((u) => u.type === 'tracks');
    expect(batches.length).toBeGreaterThan(5);
    expect(entries()).toHaveLength(300);
  });

  it('켜져 있는 동안 넣고 빼면 스스로 따라옵니다', async () => {
    const folder = create();
    await folder.start();
    put('새 앨범/a.flac', makeFlac({ sound: 'a' }));
    await until(() => lastDone().ids.length === 1);
    rmSync(path.join(dir, '새 앨범'), { recursive: true });
    await until(() => lastDone().ids.length === 0);
  }, 60_000);

  it('원본 파일을 고치지 않습니다', async () => {
    const data = makeFlac({ sound: 'a' });
    put('a.flac', data);
    const before = statSync(path.join(dir, 'a.flac')).mtimeMs;
    const folder = create();
    await folder.start();
    await (await get(folder, 'audio', lastDone().ids[0]))?.arrayBuffer();
    expect(statSync(path.join(dir, 'a.flac')).mtimeMs).toBe(before);
    expect(createHash('md5').update(readFileSync(path.join(dir, 'a.flac'))).digest('hex')).toBe(createHash('md5').update(data).digest('hex'));
  });
});

describe('음악 폴더 바꾸기', () => {
  it('고른 폴더를 기억하고, 기본 폴더로 되돌립니다. 사라진 폴더는 만들지 않고 없다고 알립니다', async () => {
    const other = path.join(base, '외장');
    mkdirSync(other);
    writeFileSync(path.join(other, 'o.flac'), makeFlac({ sound: 'o' }));
    const folder = create();
    await folder.start();
    await folder.setDir(other);
    expect(lastDone()).toMatchObject({ dir: other, isDefault: false });
    expect(lastDone().ids).toHaveLength(1);

    // 앱을 다시 켜도 같은 폴더를 읽습니다. 그사이 사라졌으면 알립니다.
    rmSync(other, { recursive: true });
    const again = create();
    await again.start();
    expect(lastDone()).toMatchObject({ dir: other, missing: true, ids: [] });
    expect(existsSync(other)).toBe(false);
    await again.setDir(null);
    expect(lastDone()).toMatchObject({ dir, isDefault: true, missing: false });
  });
});

describe('음악 폴더 밖으로 나가지 못하게 막기', () => {
  it('폴더 밖을 가리키는 심볼릭 링크(파일·폴더)는 읽지 않습니다', async () => {
    const outside = path.join(base, '밖');
    mkdirSync(outside);
    writeFileSync(path.join(outside, 'secret.flac'), makeFlac({ sound: 's' }));
    mkdirSync(dir, { recursive: true });
    symlinkSync(path.join(outside, 'secret.flac'), path.join(dir, 'link.flac'));
    symlinkSync(outside, path.join(dir, 'linked'));
    await create().start();
    expect(lastDone().ids).toEqual([]);
  });

  it('훑은 뒤 파일이나 하위 폴더가 밖을 가리키는 링크로 바뀌면 내주지 않습니다', async () => {
    const outside = path.join(base, '밖');
    mkdirSync(outside);
    writeFileSync(path.join(outside, 'a.flac'), 'secret');
    put('a.flac', makeFlac({ sound: 'a' }));
    put('sub/a.flac', makeFlac({ sound: 'b' }));
    const folder = create();
    await folder.start();
    const ids = lastDone().ids;
    expect(ids).toHaveLength(2);
    // 알림(0.7초 뒤)으로 다시 훑기 전에 바로 요청합니다.
    rmSync(path.join(dir, 'a.flac'));
    symlinkSync(path.join(outside, 'a.flac'), path.join(dir, 'a.flac'));
    rmSync(path.join(dir, 'sub'), { recursive: true });
    symlinkSync(outside, path.join(dir, 'sub'));
    for (const id of ids) {
      expect(folder.resolvePath(id)).toBeNull();
      expect((await get(folder, 'audio', id))?.status).toBe(404);
    }
  });

  it('앱을 켜자마자(아직 훑기 전에) 지난 곡을 재생해도 폴더를 읽은 뒤 내줍니다', async () => {
    put('a.flac', makeFlac({ sound: 'a' }));
    const before = create();
    await before.start();
    const [id] = lastDone().ids;
    expect((await get(create(), 'audio', id))?.status).toBe(200);
    expect(await create().find(id)).toMatch(/a\.flac$/);
  });

  it('훑지 않은 id나 경로는 내주지 않고, 폴더 주소가 아닌 요청은 맡지 않습니다', async () => {
    put('a.flac', makeFlac({ sound: 'a' }));
    const folder = create();
    await folder.start();
    expect((await get(folder, 'audio', `local-folder-${'0'.repeat(32)}`))?.status).toBe(404);
    expect(await get(folder, 'audio', '..%2F..%2Fetc%2Fpasswd')).toBeNull();
    expect(await folder.respond(new Request('gaon-app://app/index.html'))).toBeNull();
    expect(folder.resolvePath('../../etc/passwd')).toBeNull();
  });
});

describe('음원과 그림 내주기', () => {
  it('음원은 통째로도, 재생 위치를 옮길 때 쓰는 일부(Range)로도 줍니다', async () => {
    const data = makeFlac({ sound: 'a' });
    put('a.flac', data);
    const folder = create();
    await folder.start();
    const [id] = lastDone().ids;
    const whole = await get(folder, 'audio', id);
    expect(whole?.headers.get('Content-Type')).toBe('audio/flac');
    expect((await bytesOf(whole)).equals(data)).toBe(true);
    const part = await get(folder, 'audio', id, { Range: 'bytes=4-7' });
    expect(part?.status).toBe(206);
    expect(part?.headers.get('Content-Range')).toBe(`bytes 4-7/${data.length}`);
    expect((await bytesOf(part)).equals(data.subarray(4, 8))).toBe(true);
    expect((await get(folder, 'audio', id, { Range: 'bytes=999999-' }))?.status).toBe(416);
  });

  it('태그에 든 앞표지를 그 형식 그대로 줍니다. 그림이 없는 곡은 404입니다', async () => {
    const art = Buffer.from('그림 데이터');
    put('a.flac', makeFlac({ sound: 'a', art }));
    put('b.flac', makeFlac({ sound: 'b' }));
    const folder = create();
    await folder.start();
    const [withArt, without] = entries();
    expect([withArt.art, without.art]).toEqual([expect.any(String), null]);
    const response = await get(folder, 'art', withArt.id);
    expect(response?.headers.get('Content-Type')).toBe('image/png');
    expect((await bytesOf(response)).equals(art)).toBe(true);
    expect((await get(folder, 'art', without.id))?.status).toBe(404);
  });
});
