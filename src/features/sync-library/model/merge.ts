// 두 기기의 보관함을 합치는 순수 함수들입니다. 서버·저장소를 건드리지 않아 테스트하기 쉽습니다(merge.test.ts).
// 핵심 규칙은 "나중에 한 일이 이긴다"입니다. 더한 시각과 뺀 시각(삭제 기록)을 견줘 항목을 남길지 정합니다.

import { hasStamp, pruneStamps, type Playlist, type Stamps } from '@/entities/library';

// 최근 재생은 합친 뒤에도 이 개수까지만 남깁니다.
const RECENT_LIMIT = 50;

/**
 * 서버에 저장하는 보관함입니다. 시각 기록(likedAt, unlikedAt, deletedPlaylistAt, 플레이리스트의 시각)은
 * 이전 버전 앱이 저장한 보관함에는 없어서 빈 기록으로 읽습니다.
 */
export type LibrarySnapshot = {
  likedIds: string[];
  likedAt: Stamps;
  unlikedAt: Stamps;
  recentIds: string[];
  playlists: Playlist[];
  deletedPlaylistAt: Stamps;
};

// 아래는 타입 가드입니다. 서버에서 온 값(unknown)이 기대한 모양인지 실제로 확인하고, 확인되면 TypeScript가 그 타입으로 다룹니다.
const isStrings = (value: unknown): value is string[] => Array.isArray(value) && value.every((item) => typeof item === 'string');
const isTime = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value);

function isStamps(value: unknown): value is Stamps {
  return typeof value === 'object' && value !== null && !Array.isArray(value) && Object.values(value).every(isTime);
}

/** Gist는 사용자가 직접 고칠 수 있어, 모양이 어긋난 시각 기록은 없는 것으로 봅니다. */
const stampsOf = (value: unknown): Stamps => (isStamps(value) ? value : {});

// 플레이리스트의 꼭 있어야 하는 값(id, 이름, 곡 목록, 만든 시각)을 확인합니다.
function isPlaylist(value: unknown): value is Playlist {
  const p = value as Playlist;
  return typeof p === 'object' && p !== null && typeof p.id === 'string' && typeof p.name === 'string' && isStrings(p.trackIds) && isTime(p.createdAt);
}

// 확인한 필드만 골라 새 객체를 만듭니다. 서버 데이터에 섞여 온 모르는 필드는 버립니다.
function toPlaylist(p: Playlist): Playlist {
  return {
    id: p.id,
    name: p.name,
    trackIds: p.trackIds,
    createdAt: p.createdAt,
    ...(isTime(p.updatedAt) ? { updatedAt: p.updatedAt } : {}),
    ...(isTime(p.renamedAt) ? { renamedAt: p.renamedAt } : {}),
    trackAddedAt: stampsOf(p.trackAddedAt),
    trackRemovedAt: stampsOf(p.trackRemovedAt),
  };
}

/** 서버에서 받은 값이 보관함 모양인지 확인합니다. 아니면 null입니다. */
export function parseSnapshot(data: unknown): LibrarySnapshot | null {
  const d = data as Partial<Record<keyof LibrarySnapshot, unknown>> | null;
  if (!d || !isStrings(d.likedIds) || !isStrings(d.recentIds) || !Array.isArray(d.playlists) || !d.playlists.every(isPlaylist)) return null;
  return {
    likedIds: d.likedIds,
    likedAt: stampsOf(d.likedAt),
    unlikedAt: stampsOf(d.unlikedAt),
    recentIds: d.recentIds,
    playlists: d.playlists.map(toPlaylist),
    deletedPlaylistAt: stampsOf(d.deletedPlaylistAt),
  };
}

/**
 * 두 기록에서 키마다 나중 시각을 고릅니다. Gist의 JSON에는 `__proto__`, `constructor` 같은 키도 올 수 있어,
 * 객체의 기본 속성과 섞이지 않게 Map으로 셉니다.
 */
function latest(a: Stamps, b: Stamps): Map<string, number> {
  const merged = new Map(Object.entries(a));
  for (const [key, at] of Object.entries(b)) {
    const seen = merged.get(key);
    if (seen === undefined || at > seen) merged.set(key, at);
  }
  return merged;
}

/** 자기 속성에 있는 시각만 읽습니다. */
const stampOf = (stamps: Stamps, key: string) => (hasStamp(stamps, key) ? stamps[key] : undefined);

// 합칠 목록 하나입니다. 항목의 id, 더한 시각, 뺀 시각(삭제 기록)을 함께 다룹니다. 좋아요와 플레이리스트의 곡이 이 모양을 씁니다.
type Members = { ids: string[]; addedAt: Stamps; removedAt: Stamps };

/**
 * 두 기기의 목록(좋아요, 플레이리스트의 곡)을 합칩니다. 항목은 더한 시각이 뺀 시각(삭제 기록)보다 나중일 때만 남아,
 * 한 기기에서 뺀 항목이 다른 기기의 옛 목록 때문에 되살아나지 않습니다. 시각이 없는 항목(이전 버전에서 더함)은
 * 가장 오래된 것으로 봅니다. 이 기기의 순서가 앞섭니다.
 */
function mergeMembers(a: Members, b: Members): Members {
  const removedAt = latest(a.removedAt, b.removedAt);
  const inA = new Set(a.ids);
  const inB = new Set(b.ids);
  const addedAt = new Map<string, number>();
  const ids: string[] = [];
  // 두 목록의 항목을 겹치지 않게 하나씩 봅니다. a(이 기기)를 먼저 펼쳤으므로 이 기기의 순서가 앞에 옵니다.
  for (const id of new Set([...a.ids, ...b.ids])) {
    // 더한 시각은 두 기기 중 나중 것입니다. 목록에 없으면 -1, 있지만 시각을 모르면 0으로 칩니다.
    const at = Math.max(inA.has(id) ? (stampOf(a.addedAt, id) ?? 0) : -1, inB.has(id) ? (stampOf(b.addedAt, id) ?? 0) : -1);
    const removed = removedAt.get(id);
    // 뺀 시각이 더한 시각과 같거나 나중이면 뺀 것이 이깁니다. 목록에 넣지 않고 삭제 기록을 남깁니다.
    if (removed !== undefined && removed >= at) continue;
    ids.push(id);
    if (at > 0) addedAt.set(id, at);
    // 남기기로 한 항목의 옛 삭제 기록은 지웁니다.
    removedAt.delete(id);
  }
  // Object.fromEntries는 `__proto__` 키도 자기 속성으로 만듭니다(대입으로 넣으면 프로토타입이 바뀌는 문제를 피함).
  return { ids, addedAt: Object.fromEntries(addedAt), removedAt: pruneStamps(Object.fromEntries(removedAt)) };
}

/** 플레이리스트를 마지막으로 바꾼 시각입니다. 이전 버전의 플레이리스트는 만든 시각입니다. */
const touchedAt = (p: Playlist) => p.updatedAt ?? p.createdAt;
const renamedAt = (p: Playlist) => p.renamedAt ?? p.createdAt;

// 같은 id의 플레이리스트 두 개를 합칩니다. 곡은 mergeMembers로, 이름과 시각은 아래 규칙으로 정합니다.
function mergePlaylist(a: Playlist, b: Playlist): Playlist {
  const tracks = mergeMembers(
    { ids: a.trackIds, addedAt: a.trackAddedAt ?? {}, removedAt: a.trackRemovedAt ?? {} },
    { ids: b.trackIds, addedAt: b.trackAddedAt ?? {}, removedAt: b.trackRemovedAt ?? {} },
  );
  return {
    id: a.id,
    // 이름은 나중에 바꾼 쪽을 씁니다. 같으면 이 기기의 이름입니다.
    name: renamedAt(b) > renamedAt(a) ? b.name : a.name,
    createdAt: Math.min(a.createdAt, b.createdAt),
    updatedAt: Math.max(touchedAt(a), touchedAt(b)),
    renamedAt: Math.max(renamedAt(a), renamedAt(b)),
    trackIds: tracks.ids,
    trackAddedAt: tracks.addedAt,
    trackRemovedAt: tracks.removedAt,
  };
}

/**
 * 이 기기와 서버의 보관함을 합칩니다. 더한 것은 잃지 않고, 지운 것(좋아요 취소, 플레이리스트 삭제, 곡 빼기)은
 * 삭제 기록의 시각이 더 나중이면 다른 쪽에 남아 있어도 지운 채로 둡니다. 이 기기의 순서가 앞섭니다.
 */
export function mergeLibraries(local: LibrarySnapshot, remote: LibrarySnapshot): LibrarySnapshot {
  const likes = mergeMembers(
    { ids: local.likedIds, addedAt: local.likedAt, removedAt: local.unlikedAt },
    { ids: remote.likedIds, addedAt: remote.likedAt, removedAt: remote.unlikedAt },
  );

  const deletedPlaylistAt = latest(local.deletedPlaylistAt, remote.deletedPlaylistAt);
  // 플레이리스트를 id로 모읍니다. 두 기기에 다 있으면 합치고, 한쪽에만 있으면 그대로 둡니다.
  const byId = new Map<string, Playlist>();
  for (const playlist of [...local.playlists, ...remote.playlists]) {
    const seen = byId.get(playlist.id);
    byId.set(playlist.id, seen ? mergePlaylist(seen, playlist) : playlist);
  }
  // 지운 뒤에 다른 기기에서 고친 플레이리스트는 남깁니다. 나중에 한 일이 이깁니다.
  const playlists = [...byId.values()].filter((p) => {
    const deleted = deletedPlaylistAt.get(p.id);
    if (deleted !== undefined && deleted >= touchedAt(p)) return false;
    deletedPlaylistAt.delete(p.id);
    return true;
  });

  return {
    likedIds: likes.ids,
    likedAt: likes.addedAt,
    unlikedAt: likes.removedAt,
    recentIds: [...new Set([...local.recentIds, ...remote.recentIds])].slice(0, RECENT_LIMIT),
    playlists: playlists.sort((a, b) => b.createdAt - a.createdAt),
    deletedPlaylistAt: pruneStamps(Object.fromEntries(deletedPlaylistAt)),
  };
}

// 이 기기의 동기화 기록입니다. 어느 계정과(userId) 언제 맞췄는지(syncedAt), 올리지 않은 변경이 있는지(dirty)입니다.
export type SyncMeta = { userId: string | null; syncedAt: string | null; dirty: boolean };
export type SyncAction = 'push' | 'merge' | 'pull' | 'none';

/**
 * 서버 보관함과 이 기기의 상태를 보고 할 일을 정합니다.
 * - 이 기기에서 처음 동기화하는 계정이면 합칩니다.
 * - 서버가 더 새로우면 받습니다. 이 기기에도 올리지 않은 변경이 있으면 합칩니다.
 * - 이 기기만 바뀌었으면 올립니다.
 */
export function decideSync(meta: SyncMeta, userId: string, remoteUpdatedAt: string | null): SyncAction {
  // 서버에 아직 보관함이 없으면 이 기기의 것을 올립니다.
  if (remoteUpdatedAt == null) return 'push';
  if (meta.userId !== userId) return 'merge';
  const remoteNewer = meta.syncedAt == null || Date.parse(remoteUpdatedAt) > Date.parse(meta.syncedAt);
  if (remoteNewer) return meta.dirty ? 'merge' : 'pull';
  return meta.dirty ? 'push' : 'none';
}
