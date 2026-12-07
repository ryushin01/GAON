// 처음 쓸 때 코드를 받는 플레이어 UI입니다. 공개 API(index.ts)는 이 파일만 내보내고, 실제 코드는 import()로 따로 받아 첫 묶음을 가볍게 둡니다.

import { lazy, Suspense, type ComponentProps } from 'react';
import { Platform } from 'react-native';

// lazy는 컴포넌트를 처음 그릴 때 import()를 불러 코드를 받습니다. 번들러는 import()한 파일을 따로 묶습니다.
const Shortcuts = lazy(() => import('./ShortcutsDialog'));
const SignalPath = lazy(() => import('./SignalPathDialog'));

/**
 * 웹·PC 앱의 키보드 단축키와 그 안내 창입니다. 앱 맨 위(RootLayout)에 한 번 놓아, 플레이어 주소를 바로 열어도 됩니다.
 * 휴대폰 앱에는 키보드가 없어 아무것도 그리지 않습니다(코드도 받지 않음).
 * Suspense는 코드를 받는 동안 fallback(여기서는 아무것도 없음)을 보여 줍니다.
 */
export function ShortcutsDialog() {
  if (Platform.OS !== 'web') return null;
  return (
    <Suspense fallback={null}>
      <Shortcuts />
    </Suspense>
  );
}

/** 「신호 경로」 창입니다. 출력 배지를 처음 누를 때 코드를 받습니다(플레이어 화면 묶음을 가볍게 둠). */
export function SignalPathDialog(props: ComponentProps<typeof SignalPath>) {
  return (
    <Suspense fallback={null}>
      <SignalPath {...props} />
    </Suspense>
  );
}
