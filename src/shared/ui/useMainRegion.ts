// 지금 보이는 화면의 본문을 표시하고, 화면을 옮기면 초점을 본문으로 옮기는 훅입니다.

import { useIsFocused } from 'expo-router';
import { useEffect, useRef, type ComponentRef } from 'react';
import { Platform, type View } from 'react-native';

import { focusNode } from '../lib/navigation';

// 앱을 켜고 처음 그리는 화면인지입니다. 컴포넌트가 아니라 모듈에 두어 앱 전체에서 한 번만 참이 됩니다.
let firstScreen = true;

/**
 * 현재 화면의 본문 영역을 표시합니다. 이전 화면도 숨겨진 채 남아 있으므로 현재 화면에만 바로가기 대상 id를 답니다.
 * 웹에서 화면을 옮기면 초점을 새 본문으로 옮깁니다. 처음 연 화면은 본문 바로가기부터 지나도록 그대로 둡니다.
 */
export function useMainRegion() {
  // 이 화면이 지금 맨 앞에 보이는지입니다(화면 스택에는 지나온 화면도 남아 있습니다).
  const focused = useIsFocused();
  // ref는 화면에 그려진 실제 요소를 가리키는 손잡이입니다. ComponentRef로 그 컴포넌트의 ref 타입을 꺼내 씁니다.
  const ref = useRef<ComponentRef<typeof View>>(null);
  useEffect(() => {
    if (Platform.OS !== 'web' || !focused) return;
    // 처음 화면에서는 초점을 옮기지 않습니다. Tab을 처음 누르면 본문 바로가기가 먼저 나와야 합니다.
    if (firstScreen) {
      firstScreen = false;
      return;
    }
    // 초점만 옮기고 스크롤 위치는 건드리지 않습니다.
    focusNode(ref.current, { preventScroll: true });
  }, [focused]);
  // nativeID는 웹에서 id 속성이 됩니다. 본문 바로가기(#main)가 찾는 대상입니다.
  return { ref, nativeID: focused ? 'main' : undefined };
}
