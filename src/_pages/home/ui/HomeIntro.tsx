// 앱을 처음 열 때 한 번 보여 주는 인트로입니다. 숫자가 000에서 100까지 오르고 디스크가 돌아 나옵니다.

import { useEffect, useState } from 'react';
import { View, useWindowDimensions } from 'react-native';
import Animated, { Easing, interpolate, useAnimatedStyle, useSharedValue, withDelay, withSequence, withTiming } from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { scheduleOnRN } from 'react-native-worklets';

import { MONO_FONT, sansFont, WIDE_LAYOUT_MIN_WIDTH } from '@/shared/config';
import { zeroPad } from '@/shared/lib';
import { AppText, Disc } from '@/shared/ui';

type Props = {
  uri?: string;
  /** 카탈로그를 받기 전에는 숫자가 끝까지 오르지 않습니다. */
  ready: boolean;
  /** 인트로가 다 끝났을 때 부릅니다. */
  onDone: () => void;
};

// 숫자가 2씩 오르는 간격(밀리초)입니다.
const TICK_MS = 28;
/** 진행률에 따라 한 줄씩 늘어나는 준비 기록입니다. `[나타날 진행률, 글]`의 쌍입니다. */
const BOOT_LOG: [number, string][] = [
  [0, '> 카탈로그 서버에 연결하는 중...'],
  [24, '> Hi-Res FLAC 목록을 받는 중...'],
  [52, '> 디스크 라벨을 맞추는 중...'],
  [80, '> 출력 장치를 확인하는 중... OK'],
];
// 움직임의 속도 곡선입니다(빠르게 시작해 천천히 멈춤).
const EASE = Easing.bezier(0.625, 0.05, 0, 1);
// 오른쪽의 연도가 이 해에서 올해까지 오릅니다.
const FIRST_YEAR = 2016;

/** 앱을 처음 열 때 한 번 보여 주는 인트로입니다. 꾸밈이라 보조 기술에서 숨기고 누르기도 막지 않습니다. */
export function HomeIntro({ uri, ready, onDone }: Props) {
  const { theme } = useUnistyles();
  const { width, height } = useWindowDimensions();
  // 진행률 숫자(React 상태)와, 디스크 뒤집기·로고·전체 투명도의 애니메이션 값입니다.
  const [count, setCount] = useState(0);
  const flip = useSharedValue(0);
  const logo = useSharedValue(1);
  const opacity = useSharedValue(1);

  useEffect(() => {
    // 나타나자마자 디스크를 세워 돌리고, 로고를 아래에서 올렸다가 잠시 뒤 위로 보냅니다.
    flip.set(withTiming(1, { duration: 900, easing: EASE }));
    logo.set(withSequence(withTiming(0, { duration: 520, easing: EASE }), withDelay(620, withTiming(-1, { duration: 420, easing: EASE }))));
  }, [flip, logo]);

  useEffect(() => {
    // 카탈로그를 받기 전에는 88에서 기다립니다. 받으면 100까지 오릅니다.
    // count가 바뀔 때마다 effect가 다시 실행되어 다음 타이머를 겁니다. 정리 함수가 앞 타이머를 지웁니다.
    const limit = ready ? 100 : 88;
    if (count >= limit) return;
    const id = setTimeout(() => setCount(Math.min(limit, count + 2)), TICK_MS);
    return () => clearTimeout(id);
  }, [count, ready]);

  useEffect(() => {
    // 100에 닿으면 전체를 흐리게 지우고, 다 지워지면 부모에 끝났다고 알립니다.
    // withTiming의 콜백은 애니메이션 스레드에서 불리므로 scheduleOnRN으로 React 쪽 함수를 부릅니다.
    if (count < 100) return;
    opacity.set(
      withTiming(0, { duration: 380, easing: EASE }, (finished) => {
        if (finished) scheduleOnRN(onDone);
      }),
    );
  }, [count, opacity, onDone]);

  // 공유 값에서 스타일을 만듭니다. interpolate로 0~1의 진행 값을 각도·크기로 바꿉니다.
  const overlay = useAnimatedStyle(() => ({ opacity: opacity.get() }));
  const disc = useAnimatedStyle(() => ({
    transform: [
      { perspective: 1400 },
      { rotateY: `${interpolate(flip.get(), [0, 1], [84, 0])}deg` },
      { scale: interpolate(flip.get(), [0, 1], [0.55, 1]) },
    ],
  }));
  const letters = useAnimatedStyle(() => ({ transform: [{ translateY: logo.get() * LOGO_HEIGHT }] }));

  // 디스크 크기는 창에 맞추고, 연도는 진행률에 맞춰 오릅니다.
  const size = Math.min(height * 0.46, width * 0.5);
  const year = FIRST_YEAR + Math.round((count / 100) * (new Date().getFullYear() - FIRST_YEAR));

  return (
    // 화면 전체를 덮지만 누르기를 가로막지 않고(pointerEvents), 보조 기술에는 보이지 않습니다(aria-hidden).
    <Animated.View aria-hidden pointerEvents="none" style={[overlayBase, { backgroundColor: theme.colors.bg }, overlay]}>
      {/* 넓은 화면은 상단 메뉴 자리에 같은 내용을 보여 줍니다. */}
      {width < WIDE_LAYOUT_MIN_WIDTH && (
        <View style={styles.top}>
          <AppText variant="label">GAON</AppText>
          <AppText variant="label" tone="muted">재생 준비 중</AppText>
        </View>
      )}
      <AppText variant="label" tone="muted" style={styles.left}>GAON / BOOT</AppText>
      <AppText variant="label" tone="muted" style={styles.right}>{year}</AppText>
      <AppText style={[styles.count, { left: Math.max(16, width / 2 - size / 2 - 180) }]}>{zeroPad(count, 3)}</AppText>
      <View style={styles.log}>
        {/* 진행률이 닿은 줄까지만 보여 줍니다. */}
        {BOOT_LOG.filter(([at]) => count >= at).map(([at, line]) => (
          <AppText key={at} variant="mono" tone="muted">{line}</AppText>
        ))}
        {count >= 100 && <AppText variant="mono" tone="signal">{'> 재생 준비 완료'}</AppText>}
      </View>
      <Animated.View style={[{ width: size }, disc]}>
        <Disc uri={ready ? uri : undefined} size={size} tilted />
      </Animated.View>
      <View style={styles.logoMask}>
        <Animated.View style={letters}>
          <AppText style={styles.logo}>GAON</AppText>
        </Animated.View>
      </View>
    </Animated.View>
  );
}

// 로고 글자의 줄 높이입니다. 이만큼 위아래로 밀어 가림막(logoMask) 밖으로 내보냅니다.
const LOGO_HEIGHT = 92;

// Animated.View는 Unistyles가 다루는 기본 컴포넌트가 아니라, 바뀌지 않는 값을 일반 객체로 넘깁니다.
const overlayBase = { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, zIndex: 30, alignItems: 'center', justifyContent: 'center' } as const;

const styles = StyleSheet.create((theme) => ({
  top: { position: 'absolute', top: theme.spacing.md, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: theme.spacing.lg },
  left: { position: 'absolute', left: theme.spacing.lg, top: '50%' },
  right: { position: 'absolute', right: theme.spacing.lg, top: '50%' },
  count: { position: 'absolute', top: '44%', fontFamily: MONO_FONT, fontSize: 64, lineHeight: 76, letterSpacing: -2, color: theme.colors.text, fontVariant: ['tabular-nums'] },
  log: { position: 'absolute', left: theme.spacing.lg, bottom: theme.spacing.lg, gap: 2, display: { xs: 'none', md: 'flex' } },
  logoMask: { position: 'absolute', bottom: 40, height: LOGO_HEIGHT, overflow: 'hidden' },
  logo: { ...sansFont('200'), fontSize: 76, lineHeight: LOGO_HEIGHT, letterSpacing: -4, color: theme.colors.text },
}));
