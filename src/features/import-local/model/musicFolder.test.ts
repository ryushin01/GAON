import { useLibraryStore } from '@/entities/library';
import type { Track } from '@/entities/music';

import { makeFlac } from '../../../../e2e/support/makeFlac';

import { updateLocal } from './importFlac';
import { startMusicFolder, useMusicFolder, type FolderBridge, type FolderEntry, type FolderUpdate } from './musicFolder';

const mockHead = jest.fn(async (_id: string, _bytes: number): Promise<{ head: Uint8Array; size: number } | null> => null);
jest.mock('@/entities/library', () => ({
  ...jest.requireActual('@/entities/library'),
  folderUri: (kind: string, id: string, version?: string) => `gaon-app://app/__folder/${kind}/${id}?v=${version}`,
  readStoredHead: (id: string, bytes: number) => mockHead(id, bytes),
}));

const idOf = (letter: string) => `local-folder-${letter.repeat(32)}`;
const entry = (letter: string, title: string, art: string | null = null): FolderEntry => ({ id: idOf(letter), path: `${title}.flac`, meta: makeFlac({ sound: letter, tags: { TITLE: title } }), art });
const done = (ids: string[], broken = 0): FolderUpdate => ({ type: 'done', dir: '/음악/GAON', isDefault: true, missing: false, ids, skipped: { notFlac: 0, broken } });

let send: (update: FolderUpdate) => void;
const bridge = {
  start: jest.fn(),
  choose: jest.fn(),
  reset: jest.fn(),
  open: jest.fn(),
  identify: jest.fn(async (_head: Uint8Array, _size: number) => ''),
  onUpdate: (listener: (update: FolderUpdate) => void) => {
    send = listener;
    return () => undefined;
  },
} satisfies FolderBridge;
let stop: () => void = () => undefined;
const removed = jest.fn();
const titles = () => useLibraryStore.getState().folderTracks.map((t) => t.title);
const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

beforeEach(() => {
  jest.clearAllMocks();
  useLibraryStore.setState({ localTracks: [], folderTracks: [], folderEdits: {} });
  Object.assign(globalThis, { gaonFolder: bridge });
});
afterEach(() => {
  stop();
  Reflect.deleteProperty(globalThis, 'gaonFolder');
});

describe('음악 폴더의 곡을 보관함에 올리기', () => {
  it('온 만큼 바로 보여 주고, 끝나면 폴더 순서와 건너뛴 수를 맞춥니다', async () => {
    stop = startMusicFolder(removed);
    await flush();
    expect(bridge.start).toHaveBeenCalledTimes(1);
    send({ type: 'tracks', tracks: [entry('b', '나'), entry('a', '가', '10-20')] });
    expect(titles()).toEqual(['나', '가']);
    send(done([idOf('a'), idOf('b')], 2));
    expect(titles()).toEqual(['가', '나']);
    expect(useLibraryStore.getState().folderTracks[0].artUri).toBe(`gaon-app://app/__folder/art/${idOf('a')}?v=10-20`);
    expect(useMusicFolder.getState()).toMatchObject({ dir: '/음악/GAON', count: 2, skipped: { notFlac: 0, broken: 2 } });
    expect(removed).not.toHaveBeenCalled();
  });

  it('폴더에서 빠진 곡은 목록에서도 빼고 알려 줍니다', async () => {
    stop = startMusicFolder(removed);
    await flush();
    send({ type: 'tracks', tracks: [entry('a', '가'), entry('b', '나')] });
    send(done([idOf('a'), idOf('b')]));
    send(done([idOf('b')]));
    expect(titles()).toEqual(['나']);
    expect(removed).toHaveBeenCalledWith([idOf('a')]);
  });

  it('고친 곡 정보는 앱에만 두고, 폴더를 다시 읽어도 이어집니다', async () => {
    stop = startMusicFolder(removed);
    await flush();
    send({ type: 'tracks', tracks: [entry('a', '가')] });
    send(done([idOf('a')]));
    updateLocal(useLibraryStore.getState().folderTracks[0], { title: '고친 제목', artists: '유신', albumTitle: '', genre: '재즈', released: '', trackNumber: '' });
    // 파일 이름만 바뀌면 같은 id로 다시 옵니다.
    send({ type: 'tracks', tracks: [{ ...entry('a', '가'), path: '바뀐 이름.flac' }] });
    send(done([idOf('a')]));
    expect(useLibraryStore.getState().folderEdits[idOf('a')]).toMatchObject({ title: '고친 제목', genre: '재즈' });
    expect(useLibraryStore.persist.getOptions().partialize?.(useLibraryStore.getState())).toHaveProperty('folderEdits');
  });

  it('가져온 내 FLAC과 같은 곡은 한 번만 보이고, 가져온 곡을 지우면 폴더의 곡이 나옵니다', async () => {
    const own = { id: 'local-own', title: '가져온 가', source: 'local' } as Track;
    useLibraryStore.setState({ localTracks: [own] });
    mockHead.mockResolvedValue({ head: new Uint8Array([1]), size: 9 });
    bridge.identify.mockResolvedValue(idOf('a'));
    stop = startMusicFolder(removed);
    await flush();
    expect(bridge.identify).toHaveBeenCalledWith(new Uint8Array([1]), 9);
    send({ type: 'tracks', tracks: [entry('a', '가'), entry('b', '나')] });
    send(done([idOf('a'), idOf('b')]));
    expect(titles()).toEqual(['나']);
    useLibraryStore.getState().removeLocalTrack(own.id);
    await flush();
    expect(titles()).toEqual(['가', '나']);
    expect(removed).not.toHaveBeenCalled();
  });

  it('곡 하나의 머리를 읽지 못해도 나머지는 올리고, 못 읽은 수에 더합니다', async () => {
    stop = startMusicFolder(removed);
    await flush();
    send({ type: 'tracks', tracks: [{ ...entry('a', '가'), meta: new Uint8Array([1, 2, 3]) }, entry('b', '나')] });
    send(done([idOf('a'), idOf('b')]));
    expect(titles()).toEqual(['나']);
    expect(useMusicFolder.getState().skipped.broken).toBe(1);
  });

  it('통로가 없는 웹·휴대폰 앱에서는 아무 일도 하지 않습니다', () => {
    Reflect.deleteProperty(globalThis, 'gaonFolder');
    stop = startMusicFolder(removed);
    expect(bridge.start).not.toHaveBeenCalled();
  });
});
