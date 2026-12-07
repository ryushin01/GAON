// 화면이 바뀔 때 본문을 부드럽게 나타내는 감싸개입니다.

import type { ReactNode } from 'react';
import { Platform } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { useLiveReducedMotion } from './useLiveReducedMotion';

// 나타나는 데 걸리는 시간(밀리초)입니다.
const ENTER_MS = 260;

/** 웹과 PC 앱에서 화면이 바뀔 때 본문을 부드럽게 나타냅니다. 앱은 화면 스택이 전환을 맡습니다. */
export function PageFade({ children }: { children: ReactNode }) {
  const reduceMotion = useLiveReducedMotion();
  // 앱에서는 아무것도 더하지 않고 자식만 돌려줍니다. `<>…</>`는 요소를 더하지 않는 묶음(Fragment)입니다.
  if (Platform.OS !== 'web') return <>{children}</>;
  return (
    // entering은 화면에 처음 나타날 때 한 번 도는 애니메이션입니다. 동작 줄이기에서는 주지 않습니다.
    <Animated.View entering={reduceMotion ? undefined : FadeIn.duration(ENTER_MS)} style={fill}>
      {children}
    </Animated.View>
  );
}

// Animated.View는 Unistyles가 다루는 기본 컴포넌트가 아니라, 바뀌지 않는 값을 일반 객체로 넘깁니다.
const fill = { flex: 1, minHeight: 0 } as const;
