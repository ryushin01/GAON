// 지금 재생 위치를 더 정확히 구합니다. 스토어의 currentTime은 0.25초마다 바뀌어, 가사의 시각을 적기에는 거칩니다.

import { usePlayerStore } from './playerStore';

// 이만큼(초) 지나도록 소식이 없으면 끊겼거나 받는 중일 수 있어 더 앞서 가지 않습니다.
const MAX_AHEAD_SEC = 0.5;

// 스토어의 재생 위치나 재생 상태가 마지막으로 바뀐 때입니다(밀리초).
let changedAt = 0;
usePlayerStore.subscribe((state, previous) => {
  if (state.currentTime !== previous.currentTime || state.playing !== previous.playing) changedAt = Date.now();
});

/** 지금 재생 위치(초)입니다. 재생 중이면 마지막으로 받은 위치에 그 뒤 흐른 시간을 더합니다. */
export function currentPosition(): number {
  const { currentTime, playing, buffering, duration } = usePlayerStore.getState();
  if (!playing || buffering) return currentTime;
  const ahead = Math.min(MAX_AHEAD_SEC, Math.max(0, (Date.now() - changedAt) / 1000));
  return Math.min(currentTime + ahead, duration || Infinity);
}
