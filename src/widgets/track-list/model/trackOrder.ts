// 곡 목록의 정렬과 가수로 거르기입니다. 보이는 순서만 바꾸고 저장된 순서는 건드리지 않습니다.

import type { Track } from '@/entities/music';

export type TrackOrder = 'default' | 'recent' | 'title' | 'plays';
/** 가수를 고르지 않은 상태입니다. */
export const ALL_ARTISTS = '';

type Options = {
  order: TrackOrder;
  artist: string;
  /** 곡마다 들은 횟수입니다(많이 들은 순). */
  playCounts: Record<string, number>;
  /** 곡을 담은 시각입니다(최근 담은 순). 시각이 없는 옛 기록은 맨 뒤에 둡니다. */
  addedAt?: Record<string, number>;
};

/** 고른 가수의 곡만 남기고 정렬합니다. 값이 같은 곡끼리는 원래 순서를 지킵니다(sort는 안정 정렬). */
export function arrangeTracks(tracks: Track[], { order, artist, playCounts, addedAt = {} }: Options): Track[] {
  const list = artist === ALL_ARTISTS ? tracks : tracks.filter((t) => t.artists.includes(artist));
  if (order === 'title') return [...list].sort((a, b) => a.title.localeCompare(b.title, 'ko'));
  if (order === 'plays') return [...list].sort((a, b) => (playCounts[b.id] ?? 0) - (playCounts[a.id] ?? 0));
  if (order === 'recent') return [...list].sort((a, b) => (addedAt[b.id] ?? 0) - (addedAt[a.id] ?? 0));
  return list;
}

/** 목록에 있는 가수와 곡 수입니다. 가나다순입니다. */
export function artistsIn(tracks: Track[]): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const name of tracks.flatMap((t) => t.artists)) counts.set(name, (counts.get(name) ?? 0) + 1);
  return [...counts].map(([name, count]) => ({ name, count })).sort((a, b) => a.name.localeCompare(b.name, 'ko'));
}
