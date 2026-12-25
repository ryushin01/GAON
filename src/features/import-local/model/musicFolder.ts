// PC 앱의 음악 폴더입니다. 메인 프로세스(electron/music-folder.cjs)가 훑어 보낸 곡을 앱의 곡으로 바꿔 보관함에 올립니다.
// 웹과 휴대폰 앱에는 통로(window.gaonFolder)가 없어 아무 일도 하지 않습니다.

import { create } from 'zustand';

import { folderUri, isFolderTrack, readStoredHead, useLibraryStore } from '@/entities/library';
import { formatLrc, type LyricLine, type Track } from '@/entities/music';
import { parseFlac } from '@/shared/lib';

import { lyricsFromFile, toLocalTrack } from './importFlac';
import { applyFields, DEFAULT_ALBUM, dropInvalid, fieldsOf } from './localFields';

/** 메인 프로세스가 찾은 곡 하나입니다. meta는 음질·태그 블록만 든 FLAC 머리, art는 그림이 있을 때의 판(파일이 바뀌면 달라짐), lrc는 같은 이름의 가사 파일(.lrc) 내용입니다. */
export type FolderEntry = { id: string; path: string; meta: Uint8Array; art: string | null; lrc?: Uint8Array | null };
type Skipped = { notFlac: number; broken: number };
export type FolderUpdate =
  | { type: 'tracks'; tracks: FolderEntry[] }
  | { type: 'done'; dir: string; isDefault: boolean; missing: boolean; ids: string[]; skipped: Skipped };

/** PC 앱의 preload가 window.gaonFolder로 내보내는 기능입니다. */
export type FolderBridge = {
  start: () => void;
  choose: () => Promise<void>;
  reset: () => Promise<void>;
  open: () => Promise<void>;
  identify: (head: Uint8Array, size: number) => Promise<string>;
  saveLyrics: (id: string, text: string) => Promise<void>;
  onUpdate: (listener: (update: FolderUpdate) => void) => () => void;
};

export function getFolderBridge(): FolderBridge | undefined {
  return (globalThis as { gaonFolder?: FolderBridge }).gaonFolder;
}

/** 화면에 보여 줄 폴더 상태입니다. 처음 다 훑기 전에는 dir이 null입니다. */
type FolderState = { dir: string | null; isDefault: boolean; missing: boolean; count: number; skipped: Skipped };
export const useMusicFolder = create<FolderState>(() => ({ dir: null, isDefault: true, missing: false, count: 0, skipped: { notFlac: 0, broken: 0 } }));

// 같은 곡을 알아볼 때 읽는 앞부분의 크기입니다. electron/music-folder.cjs의 HEAD_BYTES와 같아야 합니다.
const HEAD_BYTES = 64 * 1024;

/** 찾은 곡을 앱의 곡으로 바꿉니다. 태그가 없으면 `가수/앨범/03 - 제목.flac` 모양의 폴더·파일 이름으로 채웁니다. */
export function toFolderTrack({ id, path, meta, art, lrc }: FolderEntry): Track {
  const folders = path.split('/');
  const name = folders.pop() ?? path;
  const info = parseFlac(meta);
  const { tags } = info;
  // 파일 이름 앞의 번호(`03 - `, `3. `, `03 `)는 트랙 번호로 봅니다. `24 hours`처럼 번호가 아닌 숫자는 그대로 둡니다.
  const numbered = /^(\d{1,3})(?:\s*[-._]\s*|(?<=^0\d)\s+)(.+)\.[^.]+$/.exec(name);
  if (numbered && !tags.title) {
    tags.title = numbered[2];
    tags.tracknumber ??= numbered[1];
  }
  tags.album ||= folders.at(-1) ?? DEFAULT_ALBUM;
  tags.artist ||= folders.at(-2);
  const track = toLocalTrack(name, info);
  return { ...applyFields(track, dropInvalid(fieldsOf(track))), id, artUri: art ? folderUri('art', id, art) : undefined, lyrics: lyricsFromFile(lrc) ?? track.lyrics };
}

const found = new Map<string, Track>();
/** 가져온 내 FLAC의 id → 폴더 곡으로 쳤을 때의 id입니다. */
const registered = new Map<string, string>();
/** 가사 파일(.lrc)이 있는 폴더 곡입니다. 같은 곡을 가져온 내 FLAC에도 이 가사를 씁니다. */
const withLyricFile = new Set<string>();

/**
 * 맞춘 가사를 저장합니다. 음악 폴더에 있는 곡(가져온 내 FLAC과 같은 곡 포함)은 폴더에 .lrc로 쓰고, 그 밖에는 이 기기의 보관함에만 둡니다.
 * FLAC 파일은 고치지 않습니다. 저장한 가사를 담은 곡을 돌려줍니다.
 */
export async function saveLyrics(track: Track, lyrics: LyricLine[]): Promise<Track> {
  const folderId = found.has(track.id) ? track.id : registered.get(track.id);
  const inFolder = folderId ? found.get(folderId) : undefined;
  const bridge = getFolderBridge();
  if (bridge && inFolder) {
    await bridge.saveLyrics(inFolder.id, formatLrc(lyrics));
    // 폴더를 다시 읽은 소식보다 먼저 보관함을 고쳐도 옛 가사로 덮이지 않게 기억해 둡니다.
    found.set(inFolder.id, { ...inFolder, lyrics });
    withLyricFile.add(inFolder.id);
  }
  // 폴더에서 막 빠진 곡은 쓸 자리가 없습니다. 저장된 것처럼 보이지 않게 오류로 알립니다.
  else if (isFolderTrack(track.id)) throw new Error('not_found');
  if (useLibraryStore.getState().localTracks.some((t) => t.id === track.id)) useLibraryStore.getState().updateLocalTrack(track.id, { lyrics });
  return { ...track, lyrics };
}

/**
 * 폴더의 곡을 받기 시작합니다. 앱이 켜질 때 한 번 부르고, 구독을 끊는 함수를 돌려줍니다.
 * onRemoved는 폴더에서 사라진 곡을, onLyrics는 가사를 새로 읽은 곡을 알려 줍니다(재생 목록에 맞추는 데 씀).
 */
export function startMusicFolder(onRemoved: (ids: string[]) => void, onLyrics: (id: string, lyrics: LyricLine[]) => void = () => undefined): () => void {
  const bridge = getFolderBridge();
  if (!bridge) return () => undefined;
  found.clear();
  registered.clear();
  withLyricFile.clear();
  let unreadable = new Set<string>();

  // 가져온 내 FLAC과 같은 곡은 빼고 올립니다(가져온 쪽에 좋아요와 고친 정보가 있음). 가져온 곡을 지우면 폴더의 곡이 다시 보입니다.
  const publish = () => {
    const own = new Set(useLibraryStore.getState().localTracks.map((t) => registered.get(t.id)));
    const tracks = [...found.values()].filter((t) => !own.has(t.id));
    useLibraryStore.getState().setFolderTracks(tracks);
    // 폴더의 가사 파일은 같은 곡을 가져온 내 FLAC에도 씁니다. 같으면 고치지 않아 되풀이되지 않습니다.
    for (const own of useLibraryStore.getState().localTracks) {
      const folderId = registered.get(own.id);
      const lyrics = folderId && withLyricFile.has(folderId) ? found.get(folderId)?.lyrics : undefined;
      if (!lyrics || JSON.stringify(lyrics) === JSON.stringify(own.lyrics)) continue;
      useLibraryStore.getState().updateLocalTrack(own.id, { lyrics });
      onLyrics(own.id, lyrics);
    }
    return tracks.length;
  };

  // 아직 견주지 않은 내 FLAC의 지문을 구합니다. 파일을 읽지 못한 곡은 견주지 않고 넘어갑니다.
  const identify = async () => {
    for (const { id } of useLibraryStore.getState().localTracks) {
      if (registered.has(id)) continue;
      try {
        const stored = await readStoredHead(id, HEAD_BYTES);
        registered.set(id, stored ? await bridge.identify(stored.head, stored.size) : '');
      } catch {
        registered.set(id, '');
      }
    }
  };
  const refresh = () => void identify().then(() => useMusicFolder.setState({ count: publish() }));

  const stopUpdates = bridge.onUpdate((update) => {
    if (update.type === 'tracks') {
      for (const entry of update.tracks) {
        try {
          const track = toFolderTrack(entry);
          found.set(entry.id, track);
          if (entry.lrc) withLyricFile.add(entry.id);
          else withLyricFile.delete(entry.id);
          onLyrics(entry.id, track.lyrics);
          unreadable.delete(entry.id);
        } catch {
          unreadable.add(entry.id);
        }
      }
      // 큰 폴더는 나눠서 오므로, 온 만큼 바로 보여 줍니다.
      publish();
      return;
    }
    const { type: _type, ids, skipped, ...folder } = update;
    // 폴더의 순서(하위 폴더·파일 이름순)에 맞추고, 사라진 곡을 뺍니다.
    const before = new Map(found);
    found.clear();
    for (const id of ids) {
      const track = before.get(id);
      if (track) found.set(id, track);
    }
    unreadable = new Set([...unreadable].filter((id) => ids.includes(id)));
    const removed = [...before.keys()].filter((id) => !found.has(id));
    useMusicFolder.setState({ ...folder, count: publish(), skipped: { ...skipped, broken: skipped.broken + unreadable.size } });
    if (removed.length) onRemoved(removed);
  });
  // 내 FLAC을 가져오거나 지우면 겹치는 곡을 다시 견줍니다.
  const stopLibrary = useLibraryStore.subscribe((state, previous) => {
    if (state.localTracks !== previous.localTracks) refresh();
  });
  // 겹치는 곡이 잠깐 두 번 보이지 않게, 가져온 곡의 지문을 먼저 구하고 폴더를 받기 시작합니다.
  void identify().then(bridge.start);
  return () => {
    stopUpdates();
    stopLibrary();
  };
}
