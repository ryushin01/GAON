// 가사에서 지금 부르는 줄을 찾습니다. 플레이어 화면과 하단 플레이어 바가 함께 씁니다.

import type { LyricLine } from '../model/types';

// 지금 시각에 부르는 줄의 위치를 찾습니다. 시작 시각이 지금보다 이르거나 같은 줄 중 마지막 줄입니다. 없으면 -1입니다.
export function activeLyricIndex(lines: LyricLine[], time: number): number {
  let active = -1;
  lines.forEach((line, i) => {
    if (line.t >= 0 && line.t <= time) active = i;
  });
  return active;
}
