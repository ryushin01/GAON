// 대시보드와 사용자 화면의 지표를 세는 순수 함수입니다.

import type { CatalogDraft, Member } from '../api/schema';

// 동기화 상태 세 가지입니다.
export type SyncState = 'recent' | 'stale' | 'never';

const DAY_MS = 24 * 60 * 60 * 1000;

/** 보관함 동기화 상태입니다. 하루 안이면 최근, 그보다 오래되면 지연, 한 번도 없으면 없음입니다. now를 인자로 받아 테스트에서 시각을 정할 수 있습니다. */
export function syncStateOf(member: Member, now: number): SyncState {
  if (!member.syncedAt) return 'never';
  return now - Date.parse(member.syncedAt) <= DAY_MS ? 'recent' : 'stale';
}

// 막대 그래프 한 줄입니다.
export type TrackStat = { id: string; title: string; artists: string; value: number };

// 대시보드에 보여 줄 숫자들입니다.
export type Metrics = {
  tracks: number;
  visibleTracks: number;
  albums: number;
  artists: number;
  hidden: number;
  members: number;
  syncedToday: number;
  neverSynced: number;
  /** 카탈로그에 기록된 좋아요 누적 합계 */
  catalogLikes: number;
  /** 동기화된 보관함들의 좋아요 수 합계 */
  memberLikes: number;
  /** 동기화된 보관함들의 최근 재생 목록에 든 곡 수 합계(재생 기록 대신 쓰는 지표) */
  recentPlays: number;
  topLiked: TrackStat[];
  topPlayed: TrackStat[];
};

/**
 * 대시보드 지표를 셉니다. 앱은 재생 기록을 서버에 보내지 않으므로, 재생 지표는 보관함 동기화에 든
 * 최근 재생 목록(사람마다 최근 곡)을 셉니다. 좋아요는 카탈로그의 누적 값과 보관함의 좋아요를 더합니다.
 */
export function computeMetrics(draft: CatalogDraft, members: Member[], now: number, limit = 8): Metrics {
  const memberLikes = new Map<string, number>();
  const plays = new Map<string, number>();
  // 사용자마다 좋아요와 최근 재생의 곡을 세어 곡 id → 횟수 Map을 만듭니다.
  for (const member of members) {
    for (const id of member.library?.likedIds ?? []) memberLikes.set(id, (memberLikes.get(id) ?? 0) + 1);
    for (const id of member.library?.recentIds ?? []) plays.set(id, (plays.get(id) ?? 0) + 1);
  }
  // 값이 큰 순서로 위에서 limit개를 뽑습니다. 값이 같으면 제목의 가나다순입니다.
  const stat = (value: (id: string, likes: number) => number) =>
    draft.tracks
      .filter((t) => !t.hidden)
      .map(({ item }) => ({ id: item.id, title: item.title, artists: item.artists.join(', '), value: value(item.id, item.likes) }))
      .filter((t) => t.value > 0)
      .sort((a, b) => b.value - a.value || a.title.localeCompare(b.title, 'ko'))
      .slice(0, limit);
  const sum = (values: Iterable<number>) => [...values].reduce((a, b) => a + b, 0);

  return {
    tracks: draft.tracks.length,
    visibleTracks: draft.tracks.filter((t) => !t.hidden).length,
    albums: draft.albums.length,
    artists: draft.artists.length,
    hidden: [...draft.tracks, ...draft.albums, ...draft.artists].filter((x) => x.hidden).length,
    members: members.length,
    syncedToday: members.filter((m) => syncStateOf(m, now) === 'recent').length,
    neverSynced: members.filter((m) => syncStateOf(m, now) === 'never').length,
    catalogLikes: sum(draft.tracks.map((t) => t.item.likes)),
    memberLikes: sum(memberLikes.values()),
    recentPlays: sum(plays.values()),
    topLiked: stat((id, likes) => likes + (memberLikes.get(id) ?? 0)),
    topPlayed: stat((id) => plays.get(id) ?? 0),
  };
}
