// 가사 맞추기의 계산입니다. 화면과 재생기를 모르는 순수 함수라, 줄마다 시각을 적고 되돌리는 규칙을 여기서만 봅니다.

import type { LyricLine } from '@/entities/music';

/** next는 다음에 시각을 적을 줄입니다. 끝까지 적으면 줄 수와 같습니다. */
export type SyncState = { lines: LyricLine[]; next: number };

// 천분의 일 초에서 정리해 0.1을 더하고 뺀 값이 12.300000001처럼 되지 않게 합니다.
const round = (seconds: number) => Math.round(seconds * 1000) / 1000;
const withTime = (lines: LyricLine[], at: number, t: number) => lines.map((line, i) => (i === at ? { ...line, t } : line));

/** 맞추기를 시작합니다. 시각이 없는 첫 줄부터 적고, 모두 있으면 첫 줄부터 고칠 수 있게 둡니다. */
export function startSync(lines: LyricLine[]): SyncState {
  const first = lines.findIndex((line) => line.t < 0);
  return { lines, next: Math.max(0, first) };
}

// at번째 줄이 가질 수 있는 시각의 범위입니다. 앞뒤에서 가장 가까운, 시각이 있는 줄 사이입니다.
function bounds(lines: LyricLine[], at: number): [min: number, max: number] {
  const before = lines.slice(0, at).filter((line) => line.t >= 0).at(-1);
  const after = lines.slice(at + 1).find((line) => line.t >= 0);
  return [before?.t ?? 0, after?.t ?? Infinity];
}

/** 다음 줄이 지금(time) 시작했다고 적습니다. 앞줄보다 이르면 앞줄과 같게 하고, 뒤에 남은 더 이른 시각은 지워 다시 적게 합니다. */
export function stampLine({ lines, next }: SyncState, time: number): SyncState {
  if (next >= lines.length) return { lines, next };
  const t = round(Math.max(bounds(lines, next)[0], time));
  return { lines: lines.map((line, i) => (i === next ? { ...line, t } : i > next && line.t >= 0 && line.t <= t ? { ...line, t: -1 } : line)), next: next + 1 };
}

/** 방금 적은 한 줄을 되돌립니다. 그 줄의 시각을 지우고 다시 적을 줄로 삼습니다. */
export function undoLine({ lines, next }: SyncState): SyncState {
  return next === 0 ? { lines, next } : { lines: withTime(lines, next - 1, -1), next: next - 1 };
}

/** 한 줄의 시각을 앞뒤로 옮깁니다. 앞뒤 줄을 넘어가지 않습니다. */
export function nudgeLine({ lines, next }: SyncState, at: number, delta: number): SyncState {
  if (lines[at].t < 0) return { lines, next };
  const [min, max] = bounds(lines, at);
  return { lines: withTime(lines, at, round(Math.min(max, Math.max(min, lines[at].t + delta)))), next };
}

/** 모든 시각을 지우고 첫 줄부터 다시 적습니다. */
export const restartSync = ({ lines }: SyncState): SyncState => ({ lines: lines.map((line) => ({ ...line, t: -1 })), next: 0 });
