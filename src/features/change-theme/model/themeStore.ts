// 사용자가 고른 테마(시스템·라이트·다크)를 기억하고 화면에 적용하는 스토어입니다.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { UnistylesRuntime } from 'react-native-unistyles';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type ThemePreference = 'system' | 'light' | 'dark';

/** 고른 값을 화면에 적용합니다. 직접 테마를 지정하려면 먼저 시스템 따르기를 꺼야 합니다. */
export function applyThemePreference(preference: ThemePreference) {
  const adaptive = preference === 'system';
  UnistylesRuntime.setAdaptiveThemes(adaptive);
  if (!adaptive) UnistylesRuntime.setTheme(preference);
}

type ThemeState = {
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
};

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      preference: 'system',
      // 화면에 먼저 적용하고 스토어에 기억합니다(저장은 persist가 합니다).
      setPreference: (preference) => {
        applyThemePreference(preference);
        set({ preference });
      },
    }),
    {
      name: 'gaon-theme',
      storage: createJSONStorage(() => AsyncStorage),
      // 저장된 값을 스스로 읽지 않게 합니다. 앱 시작 때 _app(RootLayout)이 직접 읽어, 다 읽은 뒤에 첫 화면을 그립니다.
      skipHydration: true,
      // 저장된 값을 다 읽었을 때 불립니다. 읽은 테마를 바로 화면에 적용합니다.
      onRehydrateStorage: () => (state) => {
        if (state) applyThemePreference(state.preference);
      },
    },
  ),
);
