// 최근 검색어입니다. 이 기기에만 저장하고(AsyncStorage), 다른 기기와 맞추지 않습니다.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

// 기억할 검색어 수입니다. 넘으면 오래된 것부터 지웁니다.
const LIMIT = 8;

type RecentSearches = {
  queries: string[];
  /** 검색어를 맨 앞에 넣습니다. 같은 검색어가 있으면 빼고 앞으로 옮깁니다. */
  remember: (query: string) => void;
  /** 검색어 하나를 지웁니다. */
  forget: (query: string) => void;
  /** 모두 지웁니다. */
  clear: () => void;
};

// persist는 상태를 저장소에 저장했다가 앱을 다시 켤 때 되살리는 zustand 미들웨어입니다. name이 저장소의 키입니다.
export const useRecentSearches = create<RecentSearches>()(
  persist(
    (set) => ({
      queries: [],
      remember: (query) => {
        const value = query.trim();
        if (!value) return;
        set((s) => ({ queries: [value, ...s.queries.filter((q) => q !== value)].slice(0, LIMIT) }));
      },
      forget: (query) => set((s) => ({ queries: s.queries.filter((q) => q !== query) })),
      clear: () => set({ queries: [] }),
    }),
    // 함수(remember 등)는 저장되지 않고 값(queries)만 JSON으로 저장됩니다.
    { name: 'gaon-recent-searches', storage: createJSONStorage(() => AsyncStorage) },
  ),
);
