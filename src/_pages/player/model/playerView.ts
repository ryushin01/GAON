// 플레이어 화면을 보는 방식입니다. 지금은 가사 글자 크기만 있고 이 기기에 남습니다.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export const LYRIC_SIZES = ['small', 'normal', 'large'] as const;
export type LyricSize = (typeof LYRIC_SIZES)[number];
/** 단추에 보여 줄 이름입니다. */
export const LYRIC_SIZE_LABEL: Record<LyricSize, string> = { small: '작게', normal: '보통', large: '크게' };

type State = { lyricSize: LyricSize };

export const usePlayerView = create<State>()(
  persist((): State => ({ lyricSize: 'normal' }), {
    name: 'gaon-player-view',
    version: 1,
    storage: createJSONStorage(() => AsyncStorage),
    // 저장된 값은 바깥 입력처럼 확인해, 모르는 값이면 기본 크기를 씁니다.
    merge: (persisted, current) => {
      const saved = typeof persisted === 'object' && persisted !== null && 'lyricSize' in persisted ? persisted.lyricSize : undefined;
      return { lyricSize: LYRIC_SIZES.find((size) => size === saved) ?? current.lyricSize };
    },
  }),
);

/** 작게 → 보통 → 크게 → 작게 순으로 바꿉니다. */
export function cycleLyricSize() {
  const at = LYRIC_SIZES.indexOf(usePlayerView.getState().lyricSize);
  usePlayerView.setState({ lyricSize: LYRIC_SIZES[(at + 1) % LYRIC_SIZES.length] });
}
