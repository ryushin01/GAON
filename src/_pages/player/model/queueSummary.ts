// 재생 목록 머리말에 쓰는 글입니다.

import type { Track } from '@/entities/music';

/** 곡 수와 모두 듣는 데 걸리는 시간입니다. 예: 12곡 · 48분, 30곡 · 1시간 52분 */
export function queueSummary(tracks: Pick<Track, 'durationSec'>[]): string {
  const seconds = tracks.reduce((sum, track) => sum + (Number.isFinite(track.durationSec) ? track.durationSec : 0), 0);
  // 1분이 안 되는 목록이 0분으로 보이지 않게 올림합니다.
  const minutes = Math.ceil(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  const time = hours ? `${hours}시간${rest ? ` ${rest}분` : ''}` : `${minutes}분`;
  return `${tracks.length}곡 · ${time}`;
}
