// 보관함 스토어입니다(zustand). 좋아요·최근 재생·플레이리스트·기기에 저장한 곡을 갖고 있고, 기기에 저장해 앱을 다시 켜도 남깁니다.
// 스토어는 "상태 + 상태를 바꾸는 함수"를 한 객체에 담은 것이고, 컴포넌트는 필요한 부분만 골라 구독합니다.

import { useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

// 엔티티끼리는 서로 가져올 수 없는 것이 FSD 규칙입니다. 꼭 필요한 타입만 `@x`(교차 가져오기 전용 통로)로 받습니다.
import type { Track } from '@/entities/music/@x/library';

import { isFolderTrack } from '../lib/localId';
import { pruneStamps, stamp, unstamp, type Stamps } from '../lib/stamps';

// 최근 재생은 이 개수까지만 기억합니다.
const RECENT_LIMIT = 50;

// 플레이리스트 하나의 모양입니다. 시각 기록은 이전 버전이 저장한 데이터에 없을 수 있어 선택(?)입니다.
export type Playlist = {
  id: string;
  name: string;
  trackIds: string[];
  createdAt: number;
  /** 이름이나 곡을 마지막으로 바꾼 시각입니다. 다른 기기에서 지운 것보다 나중이면 플레이리스트를 남깁니다. */
  updatedAt?: number;
  /** 이름을 바꾼 시각입니다. 기기마다 이름이 다르면 나중에 바꾼 이름을 씁니다. */
  renamedAt?: number;
  /** 곡을 담은 시각입니다. */
  trackAddedAt?: Stamps;
  /** 뺀 곡과 뺀 시각입니다(삭제 기록). */
  trackRemovedAt?: Stamps;
};

// 스토어 전체의 모양입니다. 위쪽은 상태, 아래쪽은 상태를 바꾸는 함수(액션)입니다.
type LibraryState = {
  likedIds: string[];
  /** 좋아요를 누른 시각입니다. */
  likedAt: Stamps;
  /** 좋아요를 취소한 시각입니다(삭제 기록). 다른 기기와 합칠 때 취소한 좋아요가 되살아나지 않게 합니다. */
  unlikedAt: Stamps;
  recentIds: string[];
  /** 곡마다 이 기기에서 재생을 시작한 횟수입니다(많이 들은 곡). 이 기기에만 두고 다른 기기와 맞추지 않습니다. */
  playCounts: Record<string, number>;
  playlists: Playlist[];
  /** 지운 플레이리스트와 지운 시각입니다(삭제 기록). */
  deletedPlaylistAt: Stamps;
  /** 내 FLAC입니다. 메타데이터만 저장합니다. 실제 파일 주소는 재생 직전에 구합니다. */
  localTracks: Track[];
  /** 음악 폴더(PC 앱)에서 찾은 곡입니다. 앱을 켤 때마다 폴더를 다시 읽으므로 저장하지 않습니다. */
  folderTracks: Track[];
  /** 음악 폴더 곡의 고친 정보입니다(곡 id → 고친 값). 원본 파일은 고치지 않고 이 기기의 앱에만 둡니다. */
  folderEdits: Record<string, Partial<Track>>;
  /** 인터넷 없이 듣도록 기기에 저장한 스트리밍 곡입니다(오프라인 저장). 곡 정보만 두고, 파일은 내 FLAC과 같은 저장소에 둡니다. */
  offlineTracks: Track[];
  /**
   * 파일을 지워야 하는 곡입니다. 재생 중이라 지우기를 미뤘거나 지우다 실패한 파일이 앱을 다시 켜도 남지 않게,
   * 지울 때까지 기억했다가 앱을 켤 때 다시 지웁니다.
   */
  fileTrash: string[];
  /** 기기에 저장한 앨범 아트(내 FLAC, 오프라인 저장)의 주소입니다. 앱을 켤 때마다 새로 만들어 저장하지 않습니다. */
  localArt: Record<string, string>;
  toggleLike: (id: string) => void;
  addRecent: (id: string) => void;
  createPlaylist: (name: string, trackIds?: string[]) => string;
  renamePlaylist: (id: string, name: string) => void;
  deletePlaylist: (id: string) => void;
  addToPlaylist: (id: string, trackIds: string[]) => void;
  removeFromPlaylist: (id: string, trackId: string) => void;
  addLocalTracks: (tracks: Track[]) => void;
  /** 내 FLAC의 곡 정보(제목·가수·앨범·장르 등)를 고칩니다. 파일과 id는 그대로입니다. */
  updateLocalTrack: (id: string, patch: Partial<Omit<Track, 'id' | 'source'>>) => void;
  removeLocalTrack: (id: string) => void;
  setFolderTracks: (tracks: Track[]) => void;
  setLocalArt: (art: Record<string, string>) => void;
  addOfflineTrack: (track: Track) => void;
  /** 곡 정보를 빼고 파일은 지울 목록에 넣습니다. */
  removeOfflineTracks: (ids: string[]) => void;
  trashFiles: (ids: string[]) => void;
  clearFileTrash: (ids: string[]) => void;
};

// 두 목록을 합치고 겹치는 것을 없앱니다. Set은 같은 값을 한 번만 담습니다.
const union = (a: string[], b: string[]) => [...new Set([...a, ...b])];

// 플레이리스트의 새 id입니다. 시각과 난수를 36진수 글자로 바꿔 짧게 만듭니다.
function newId() {
  return `pl-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

// `create<타입>()(…)`처럼 괄호를 두 번 쓰는 것은 미들웨어(persist)와 함께 쓸 때 타입 추론이 되게 하는 zustand의 문법입니다.
// persist는 상태가 바뀔 때마다 저장소에 써 두고, 앱을 켤 때 다시 읽어 옵니다.
export const useLibraryStore = create<LibraryState>()(
  persist(
    // set은 상태를 바꾸는 함수입니다. `set((s) => 새 조각)`처럼 지금 상태 s를 받아 바뀐 부분만 돌려주면 됩니다.
    // 배열과 객체는 직접 고치지 않고 새로 만들어 넣습니다. 그래야 구독한 컴포넌트가 바뀐 것을 알아챕니다.
    (set) => ({
      likedIds: [],
      likedAt: {},
      unlikedAt: {},
      recentIds: [],
      playCounts: {},
      playlists: [],
      deletedPlaylistAt: {},
      localTracks: [],
      folderTracks: [],
      folderEdits: {},
      offlineTracks: [],
      fileTrash: [],
      localArt: {},
      // 좋아요를 켜고 끕니다. 끌 때는 삭제 기록(unlikedAt)을 남기고, 켤 때는 그 기록을 지웁니다.
      toggleLike: (id) =>
        set((s) => {
          const now = Date.now();
          if (s.likedIds.includes(id)) {
            return {
              likedIds: s.likedIds.filter((x) => x !== id),
              likedAt: unstamp(s.likedAt, [id]),
              unlikedAt: pruneStamps(stamp(s.unlikedAt, [id], now), now),
            };
          }
          return { likedIds: [id, ...s.likedIds], likedAt: stamp(s.likedAt, [id], now), unlikedAt: unstamp(s.unlikedAt, [id]) };
        }),
      // 최근 재생 맨 앞에 넣습니다. 이미 있으면 빼고 앞으로 옮기고, 한도를 넘으면 뒤를 자릅니다.
      // 재생을 시작할 때마다 불리므로 들은 횟수도 여기서 하나 올립니다(`?? 0`은 처음 듣는 곡을 0에서 시작하게 합니다).
      addRecent: (id) =>
        set((s) => ({
          recentIds: [id, ...s.recentIds.filter((x) => x !== id)].slice(0, RECENT_LIMIT),
          playCounts: { ...s.playCounts, [id]: (s.playCounts[id] ?? 0) + 1 },
        })),
      // 플레이리스트를 만들고 새 id를 돌려줍니다. 담을 곡이 겹치면 한 번만 담습니다.
      createPlaylist: (name, trackIds = []) => {
        const id = newId();
        const now = Date.now();
        const ids = [...new Set(trackIds)];
        const playlist: Playlist = { id, name, trackIds: ids, createdAt: now, updatedAt: now, renamedAt: now, trackAddedAt: stamp({}, ids, now) };
        set((s) => ({ playlists: [playlist, ...s.playlists] }));
        return id;
      },
      // 이름을 바꾸고 바꾼 시각을 남깁니다. map으로 그 플레이리스트만 새 객체로 갈아 끼웁니다.
      renamePlaylist: (id, name) =>
        set((s) => {
          const now = Date.now();
          return { playlists: s.playlists.map((p) => (p.id === id ? { ...p, name, updatedAt: now, renamedAt: now } : p)) };
        }),
      // 플레이리스트를 지우고 삭제 기록을 남깁니다. 기록이 없으면 다른 기기의 옛 목록이 되살려 놓습니다.
      deletePlaylist: (id) =>
        set((s) => {
          const now = Date.now();
          return {
            playlists: s.playlists.filter((p) => p.id !== id),
            deletedPlaylistAt: pruneStamps(stamp(s.deletedPlaylistAt, [id], now), now),
          };
        }),
      // 곡을 담습니다. 이미 있는 곡은 빼고(fresh), 새로 담을 것이 없으면 같은 객체를 돌려줘 불필요한 저장과 동기화를 피합니다.
      addToPlaylist: (id, trackIds) =>
        set((s) => {
          const now = Date.now();
          return {
            playlists: s.playlists.map((p) => {
              if (p.id !== id) return p;
              const fresh = [...new Set(trackIds)].filter((t) => !p.trackIds.includes(t));
              if (!fresh.length) return p;
              return {
                ...p,
                trackIds: [...p.trackIds, ...fresh],
                updatedAt: now,
                trackAddedAt: stamp(p.trackAddedAt, fresh, now),
                trackRemovedAt: unstamp(p.trackRemovedAt, fresh),
              };
            }),
          };
        }),
      // 곡을 빼고 삭제 기록을 남깁니다.
      removeFromPlaylist: (id, trackId) =>
        set((s) => {
          const now = Date.now();
          return {
            playlists: s.playlists.map((p) =>
              p.id === id && p.trackIds.includes(trackId)
                ? {
                    ...p,
                    trackIds: p.trackIds.filter((t) => t !== trackId),
                    updatedAt: now,
                    trackAddedAt: unstamp(p.trackAddedAt, [trackId]),
                    trackRemovedAt: pruneStamps(stamp(p.trackRemovedAt, [trackId], now), now),
                  }
                : p,
            ),
          };
        }),
      // 내 FLAC을 더합니다. 같은 파일을 다시 가져오면 옛 정보를 새 정보로 바꿉니다.
      addLocalTracks: (tracks) =>
        set((s) => {
          const ids = new Set(tracks.map((t) => t.id));
          return { localTracks: [...tracks, ...s.localTracks.filter((t) => !ids.has(t.id))] };
        }),
      // 내 FLAC의 곡 정보를 고칩니다. 그 곡만 새 객체로 갈아 끼웁니다.
      updateLocalTrack: (id, patch) =>
        set((s) =>
          isFolderTrack(id)
            ? { folderEdits: { ...s.folderEdits, [id]: { ...s.folderEdits[id], ...patch } } }
            : { localTracks: s.localTracks.map((t) => (t.id === id ? { ...t, ...patch } : t)) },
        ),
      setFolderTracks: (folderTracks) => set({ folderTracks }),
      // 내 FLAC은 이 기기의 파일이라, 지워도 다른 기기의 좋아요·플레이리스트에 삭제 기록을 남기지 않습니다.
      removeLocalTrack: (id) =>
        set((s) => {
          // 구조 분해로 그 id만 떼어 내고 나머지를 새 객체로 받습니다. 떼어 낸 값은 쓰지 않아 이름 앞에 밑줄을 붙였습니다.
          const { [id]: _removed, ...localArt } = s.localArt;
          return {
            localTracks: s.localTracks.filter((t) => t.id !== id),
            localArt,
            likedIds: s.likedIds.filter((x) => x !== id),
            likedAt: unstamp(s.likedAt, [id]),
            recentIds: s.recentIds.filter((x) => x !== id),
            playlists: s.playlists.map((p) =>
              p.trackIds.includes(id) ? { ...p, trackIds: p.trackIds.filter((t) => t !== id), trackAddedAt: unstamp(p.trackAddedAt, [id]) } : p,
            ),
          };
        }),
      // 앨범 아트 주소를 더합니다(기존 것에 덮어 합침).
      setLocalArt: (art) => set((s) => ({ localArt: { ...s.localArt, ...art } })),
      // 오프라인 저장한 곡을 더합니다. 다시 저장한 곡의 새 파일은 지울 목록에서 뺍니다.
      addOfflineTrack: (track) =>
        set((s) => ({
          offlineTracks: [track, ...s.offlineTracks.filter((t) => t.id !== track.id)],
          fileTrash: s.fileTrash.filter((id) => id !== track.id),
        })),
      // 곡 정보와 앨범 아트 주소를 빼고, 파일은 지울 목록에 넣습니다(실제 지우기는 features/save-offline이 합니다).
      removeOfflineTracks: (ids) =>
        set((s) => {
          const gone = new Set(ids);
          const localArt = Object.fromEntries(Object.entries(s.localArt).filter(([id]) => !gone.has(id)));
          return {
            offlineTracks: s.offlineTracks.filter((t) => !gone.has(t.id)),
            localArt,
            fileTrash: union(s.fileTrash, ids),
          };
        }),
      // 지울 목록에 더하기와 빼기입니다.
      trashFiles: (ids) => set((s) => ({ fileTrash: union(s.fileTrash, ids) })),
      clearFileTrash: (ids) =>
        set((s) => {
          const done = new Set(ids);
          return { fileTrash: s.fileTrash.filter((id) => !done.has(id)) };
        }),
    }),
    {
      // 저장소에 쓰는 키 이름입니다.
      name: 'gaon-library',
      // 시각 기록은 없어도 되는 값이라 버전을 올리지 않습니다. 이전 버전에서 저장한 보관함은 기록 없이 불러옵니다.
      version: 1,
      // 앱은 AsyncStorage, 웹은 localStorage에 JSON으로 저장합니다.
      storage: createJSONStorage(() => AsyncStorage),
      // 저장할 것만 고릅니다. 앨범 아트 주소(localArt)는 앱을 켤 때마다 새로 만드는 값이라 저장하지 않습니다.
      partialize: ({ likedIds, likedAt, unlikedAt, recentIds, playCounts, playlists, deletedPlaylistAt, localTracks, folderEdits, offlineTracks, fileTrash }) => ({
        likedIds,
        likedAt,
        unlikedAt,
        recentIds,
        playCounts,
        playlists,
        deletedPlaylistAt,
        localTracks,
        folderEdits,
        offlineTracks,
        fileTrash,
      }),
    },
  ),
);

/** 가져온 내 FLAC에 앨범 아트 주소를, 음악 폴더의 곡에 고친 정보를 붙여 함께 돌려줍니다. useMemo로 재료가 바뀔 때만 새 배열을 만듭니다. */
export function useLocalTracks(): Track[] {
  const tracks = useLibraryStore((s) => s.localTracks);
  const art = useLibraryStore((s) => s.localArt);
  const folder = useLibraryStore((s) => s.folderTracks);
  const edits = useLibraryStore((s) => s.folderEdits);
  return useMemo(() => [...tracks.map((t) => ({ ...t, artUri: art[t.id] })), ...folder.map((t) => ({ ...t, ...edits[t.id] }))], [tracks, art, folder, edits]);
}

/**
 * 오프라인 저장한 곡입니다. 인터넷 없이도 보이도록 기기에 저장한 앨범 아트를 쓰고, CD 라벨은 받지 않아 커버로 대신합니다.
 * 카탈로그를 받으면 화면은 카탈로그의 곡 정보를 먼저 씁니다.
 */
export function useOfflineTracks(): Track[] {
  const tracks = useLibraryStore((s) => s.offlineTracks);
  const art = useLibraryStore((s) => s.localArt);
  return useMemo(() => tracks.map((t) => ({ ...t, artUri: art[t.id] ?? t.artUri, discUri: undefined })), [tracks, art]);
}

/** 오프라인 저장한 곡인지 봅니다. 재생할 때 스트리밍 대신 기기의 파일을 씁니다. getState는 컴포넌트 밖에서 지금 상태를 읽는 방법입니다. */
export function isStoredOffline(id: string): boolean {
  return useLibraryStore.getState().offlineTracks.some((t) => t.id === id);
}
