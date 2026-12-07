// 명령줄처럼 깜빡이는 커서입니다. 화면 제목 뒤와 대표 버튼에 붙는 꾸밈입니다.

import { useEffect } from 'react';
import type { TextStyle } from 'react-native';
import Animated, { cancelAnimation, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { useUnistyles } from 'react-native-unistyles';

import { useLiveReducedMotion } from './useLiveReducedMotion';

type Props = {
  /** block은 명령줄의 네모 커서, line은 제목 뒤의 밑줄 커서입니다. */
  shape?: 'block' | 'line';
  color?: string;
  /** line 커서의 글자 모양입니다. 제목과 같은 크기로 맞출 때 씁니다. */
  textStyle?: TextStyle;
};

// 켜져 있는 시간과 꺼져 있는 시간(밀리초)입니다.
const HALF_MS = 530;
/** 깜빡임은 이 횟수만 하고 멈춥니다. 오래 움직이는 꾸밈이 읽기를 방해하지 않게 합니다(WCAG 2.2.2). */
const BLINKS = 4;

/** 명령줄처럼 깜빡이는 커서입니다. 꾸밈이라 보조 기술에서 숨기고, 동작 줄이기에서는 깜빡이지 않습니다. */
export function Cursor({ shape = 'line', color, textStyle }: Props) {
  const { theme } = useUnistyles();
  const reduced = useLiveReducedMotion();
  // 공유 값(shared value): 애니메이션 스레드가 직접 읽는 값입니다. 바뀌어도 컴포넌트를 다시 그리지 않아 부드럽습니다.
  const opacity = useSharedValue(1);

  // 화면에 나타날 때 깜빡임을 시작합니다. 동작 줄이기 설정이 바뀌면 다시 실행됩니다.
  useEffect(() => {
    // 먼저 돌던 애니메이션을 멈추고 켜진 상태로 되돌립니다.
    cancelAnimation(opacity);
    opacity.set(1);
    if (reduced) return;
    // "반 박자 기다렸다가 바로 꺼짐", "반 박자 기다렸다가 바로 켜짐"을 이어 붙여 한 번의 깜빡임을 만들고 BLINKS번 반복합니다.
    const off = withDelay(HALF_MS, withTiming(0, { duration: 0 }));
    const on = withDelay(HALF_MS, withTiming(1, { duration: 0 }));
    opacity.set(withRepeat(withSequence(off, on), BLINKS, false));
    // 정리 함수: 화면에서 사라질 때 애니메이션을 멈춥니다.
    return () => cancelAnimation(opacity);
  }, [opacity, reduced]);

  // 공유 값에서 스타일을 만듭니다. 이 함수는 애니메이션 스레드에서 돌아갑니다.
  const blink = useAnimatedStyle(() => ({ opacity: opacity.get() }));

  // Animated 컴포넌트는 Unistyles가 다루는 기본 컴포넌트가 아니라, 크기와 색을 일반 객체로 넘깁니다.
  if (shape === 'block') {
    return <Animated.View aria-hidden testID="cursor" style={[{ width: 8, height: 16, backgroundColor: color ?? theme.colors.signal }, blink]} />;
  }
  return (
    <Animated.Text aria-hidden testID="cursor" style={[{ color: color ?? theme.colors.textMuted }, textStyle, blink]}>
      _
    </Animated.Text>
  );
}
