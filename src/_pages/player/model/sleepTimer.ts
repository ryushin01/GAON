// 잠들기 타이머입니다. 정한 시간이 지나거나 듣던 곡이 끝나면 재생을 멈춥니다.
// 플레이어 화면에서만 쓰므로 이 화면에 둡니다(모든 화면이 함께 받는 첫 묶음에 들지 않게).

import { create } from 'zustand';

import { seekTo, togglePlay, usePlayerStore } from '@/features/player';

type SleepTimer = {
  /** 멈출 시각(밀리초)입니다. 시간으로 정하지 않았으면 null입니다. */
  endsAt: number | null;
  /** "이 곡이 끝나면 멈춤"일 때 그 곡의 id입니다. 아니면 null입니다. */
  untilTrackId: string | null;
};

// 화면이 구독하는 상태입니다. 앱을 다시 켜면 타이머는 꺼진 채로 시작합니다(저장하지 않음).
export const useSleepTimer = create<SleepTimer>(() => ({ endsAt: null, untilTrackId: null }));

// setTimeout이 돌려준 번호입니다. 타이머를 바꾸거나 끌 때 clearTimeout으로 취소합니다.
let timeout: ReturnType<typeof setTimeout> | null = null;
// "곡이 끝나면" 모드에서 플레이어 상태를 지켜보는 구독을 끊는 함수입니다.
let unwatch: (() => void) | null = null;

// 재생 중일 때만 멈춥니다. togglePlay는 재생과 멈춤을 오가므로, 이미 멈춰 있을 때 부르면 오히려 재생됩니다.
function pause() {
  if (usePlayerStore.getState().playing) togglePlay();
}

/** 타이머를 끕니다. 멈추지는 않습니다. */
export function cancelSleepTimer() {
  if (timeout) clearTimeout(timeout);
  timeout = null;
  unwatch?.();
  unwatch = null;
  useSleepTimer.setState({ endsAt: null, untilTrackId: null });
}

/** minutes분 뒤에 멈춥니다. 앞서 켠 타이머는 이것으로 바뀝니다. now는 테스트에서 시각을 고정하려고 받습니다. */
export function startSleepTimer(minutes: number, now = Date.now()) {
  cancelSleepTimer();
  const endsAt = now + minutes * 60_000;
  timeout = setTimeout(() => {
    pause();
    cancelSleepTimer();
  }, endsAt - now);
  useSleepTimer.setState({ endsAt });
}

// 곡이 끝났다고 볼 남은 시간(초)입니다. 재생 위치는 조금씩 늦게 알려 오므로 끝 바로 앞에서 멈춥니다.
const END_MARGIN_SEC = 0.3;

/** 지금 듣는 곡이 끝나면 멈춥니다. 다음 곡으로 넘어가면 그 곡의 처음에서 멈춰 둡니다. */
export function sleepAfterCurrentTrack() {
  cancelSleepTimer();
  const { queue, index } = usePlayerStore.getState();
  const trackId = queue[index]?.id;
  if (!trackId) return;
  useSleepTimer.setState({ untilTrackId: trackId });
  // zustand의 subscribe는 상태가 바뀔 때마다 부를 함수를 등록하고, 등록을 끊는 함수를 돌려줍니다.
  unwatch = usePlayerStore.subscribe((state) => {
    const current = state.queue[state.index];
    // 곡이 바뀌었으면(끝까지 들어 다음 곡으로 넘어감) 멈추고 그 곡의 처음으로 돌립니다.
    if (current?.id !== trackId) {
      pause();
      seekTo(0);
      cancelSleepTimer();
      return;
    }
    // 같은 곡의 끝에 닿았으면 멈춥니다. 한 곡 반복이어도 여기서 멈춥니다.
    if (state.duration > 0 && state.currentTime >= state.duration - END_MARGIN_SEC) {
      pause();
      cancelSleepTimer();
    }
  });
}
