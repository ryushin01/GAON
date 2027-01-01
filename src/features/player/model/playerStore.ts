// 플레이어의 상태를 담는 스토어입니다. 값을 바꾸는 일은 엔진(engine.ts)이 하고, 화면은 읽기만 합니다.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { Track } from '@/entities/music';
import { skipUnchangedWrites } from '@/shared/lib';

import type { OutputInfo } from './nativePlaylist';

// 반복: 끔, 전체 반복, 한 곡 반복입니다.
export type RepeatMode = 'off' | 'all' | 'one';

type PlayerState = {
  queue: Track[];
  index: number;
  repeat: RepeatMode;
  shuffle: boolean;
  playing: boolean;
  buffering: boolean;
  currentTime: number;
  duration: number;
  error: string | null;
  /** 음량(0~100)입니다. 음소거해도 값은 남아, 풀면 그 크기로 돌아옵니다. */
  volume: number;
  muted: boolean;
  /** 진행 막대 오른쪽에 곡 길이 대신 남은 시간을 보여 줍니다. */
  showRemaining: boolean;
  /** PC 앱에서 비트 퍼펙트 재생기를 씁니다. */
  exclusive: boolean;
  /** 재생기가 알려 준 실제 출력 상태입니다. */
  output: OutputInfo | null;
};

/** 재생 위치처럼 자주 바뀌는 값까지 들어 있어 화면에서는 필요한 값만 골라 구독합니다. */
export const usePlayerStore = create<PlayerState>()(
  persist(
    (): PlayerState => ({
      queue: [],
      index: 0,
      repeat: 'off',
      shuffle: false,
      playing: false,
      buffering: false,
      currentTime: 0,
      duration: 0,
      error: null,
      volume: 100,
      muted: false,
      showRemaining: false,
      exclusive: false,
      output: null,
    }),
    {
      name: 'gaon-player',
      // 저장 형식의 버전입니다. 형식을 바꾸면 올리고 migrate에서 옛 데이터를 새 형식으로 옮깁니다.
      version: 2,
      // 재생 위치가 바뀔 때마다 같은 내용을 다시 쓰지 않습니다(shared/lib의 skipUnchangedWrites).
      storage: createJSONStorage(() => skipUnchangedWrites(AsyncStorage)),
      // 앱을 다시 켜도 듣던 큐와 곡이 남습니다. 재생 위치처럼 자주 바뀌는 값은 저장하지 않습니다.
      // 기기에 저장한 앨범 아트(내 FLAC, 오프라인 저장)의 주소는 앱을 켤 때마다 새로 만들어서 저장하지 않습니다.
      partialize: ({ repeat, shuffle, volume, muted, showRemaining, exclusive, queue, index }) => ({
        repeat,
        shuffle,
        volume,
        muted,
        showRemaining,
        exclusive,
        queue: queue.map((t) => (t.artUri?.startsWith('http') ? t : { ...t, artUri: undefined })),
        index,
      }),
      // 버전 1은 큐 없이 설정만 저장했습니다. 모양은 그대로 두고 아래 merge가 빠진 값을 채웁니다.
      migrate: (persisted) => persisted as PlayerState,
      // 저장된 값과 기본값을 합칩니다. 큐가 배열이 아니거나 index가 범위를 벗어난 깨진 데이터도 안전한 값으로 바로잡습니다.
      merge: (persisted, current) => {
        const saved = (persisted ?? {}) as Partial<PlayerState>;
        const queue = Array.isArray(saved.queue) ? saved.queue : [];
        const index = Math.min(Math.max(0, saved.index ?? 0), Math.max(0, queue.length - 1));
        const volume = typeof saved.volume === 'number' && saved.volume >= 0 && saved.volume <= 100 ? saved.volume : current.volume;
        return { ...current, ...saved, volume, muted: saved.muted === true, showRemaining: saved.showRemaining === true, queue, index, duration: queue[index]?.durationSec ?? 0 };
      },
    },
  ),
);

// 지금 곡을 구독하는 훅입니다. 큐가 비면 undefined일 수 있어 타입에 그것을 밝힙니다.
export const useCurrentTrack = () => usePlayerStore((s) => s.queue[s.index] as Track | undefined);

/**
 * 반복이 꺼져 있고 마지막 곡이면 true입니다. "다음 곡" 버튼을 끄는 데 씁니다.
 * 선택자가 참·거짓만 돌려주므로, 곡이 바뀌어도 이 값이 그대로면 컴포넌트를 다시 그리지 않습니다.
 */
export const useAtQueueEnd = () => usePlayerStore((s) => s.repeat === 'off' && s.index >= s.queue.length - 1);
