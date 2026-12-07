// 운영체제의 "동작 줄이기" 설정을 실시간으로 따르는 훅입니다.

import { useSyncExternalStore } from 'react';
import { AccessibilityInfo } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

// 모듈 변수: 앱 전체가 함께 보는 값입니다. current는 지금 설정(아직 모르면 null), consumers는 값이 바뀌면 알려 줄 컴포넌트들입니다.
let current: boolean | null = null;
let started = false;
const consumers = new Set<() => void>();

// 새 값을 기억하고, 구독 중인 모든 컴포넌트에 "바뀌었다"고 알립니다.
function publish(value: boolean) {
  current = value;
  consumers.forEach((notify) => notify());
}

// react-native-web은 리스너를 함수의 소스 문자열로 구분해, 같은 코드를 여러 곳에서 구독하면
// 하나를 해제할 때 다른 구독까지 사라집니다. 그래서 운영체제 구독은 앱 전체에서 한 번만 합니다.
function subscribe(notify: () => void) {
  consumers.add(notify);
  // 첫 구독 때만 운영체제에 묻고 변경 알림을 겁니다.
  if (!started) {
    started = true;
    void AccessibilityInfo.isReduceMotionEnabled().then((value) => {
      // 조회하는 사이에 설정이 바뀌었다면 더 새로운 값을 덮어쓰지 않습니다.
      if (current === null) publish(value);
    });
    AccessibilityInfo.addEventListener('reduceMotionChanged', publish);
  }
  // 구독 해제: 이 컴포넌트만 명단에서 뺍니다. 운영체제 구독은 다른 컴포넌트가 쓰고 있어 그대로 둡니다.
  return () => {
    consumers.delete(notify);
  };
}

/** Reanimated의 값은 앱을 켤 때 정해집니다. 사용 중에 바꾼 동작 줄이기 설정도 따르게 합니다. */
export function useLiveReducedMotion() {
  const initial = useReducedMotion();
  // useSyncExternalStore는 React 밖의 값(여기서는 모듈 변수)을 구독하는 훅입니다.
  // 첫 인자는 구독하는 법, 둘째 인자는 지금 값을 읽는 법입니다. 값이 바뀌면 컴포넌트를 다시 그립니다.
  const live = useSyncExternalStore(subscribe, () => current);
  // 아직 실시간 값을 모르면 앱을 켤 때의 값을 씁니다.
  return live ?? initial;
}
