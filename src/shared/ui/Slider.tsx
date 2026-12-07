// 재생 위치 슬라이더입니다. 손가락·마우스로 끌고, 키보드와 화면 낭독기로도 조작합니다.

import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';
import { PanResponder, Platform, View, type AccessibilityActionEvent, type LayoutChangeEvent } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

type Props = {
  value: number;
  max: number;
  label: string;
  /** 화면 낭독기가 읽는 값입니다(예: `1:05 / 3:20`). 숫자만 읽으면 뜻을 알 수 없습니다. */
  valueText: string;
  /** 드래그를 놓았을 때 한 번만 호출합니다. 끄는 동안에는 실제 재생 위치를 바꾸지 않습니다. */
  onCommit: (value: number) => void;
  /** 드래그 중 표시용 값입니다. 끝나면 null을 넘깁니다. */
  onPreview?: (value: number | null) => void;
  /** 방향키 한 번에 움직이는 양(초)입니다. */
  step?: number;
  disabled?: boolean;
};

// 드래그 처리기가 늘 최신으로 알아야 하는 값들입니다. Pick은 타입에서 일부 키만 골라냅니다.
type Live = Pick<Props, 'max' | 'disabled' | 'onCommit' | 'onPreview'>;

/**
 * 드래그 처리기를 한 번만 만들고, 최신 값은 update로 받습니다.
 * 렌더마다 새로 만들면 끄는 도중에 처리기가 바뀌어 드래그가 끊깁니다.
 */
function createSliderPan(initial: Live, setDrag: Dispatch<SetStateAction<number | null>>) {
  // 클로저 안에 두는 변수들입니다. 컴포넌트 밖의 일반 변수라 바뀌어도 화면을 다시 그리지 않습니다.
  let live = initial;
  let width = 0;
  let startX = 0;
  let latest = 0;
  // 누른 가로 위치(px)를 값으로 바꿉니다. 0과 max 사이로 가둡니다.
  const fromX = (x: number) => Math.min(live.max, Math.max(0, width ? (x / width) * live.max : 0));
  // 끄는 동안의 값을 화면(막대)과 부모(시간 글자)에 알립니다.
  const show = (value: number | null) => {
    setDrag(value);
    live.onPreview?.(value);
  };
  const responder = PanResponder.create({
    // "이 터치를 내가 처리할까?"에 답합니다. 비활성일 때는 받지 않습니다.
    onStartShouldSetPanResponder: () => !live.disabled,
    onMoveShouldSetPanResponder: () => !live.disabled,
    // 누르기 시작: 누른 자리로 바로 옮겨 보여 줍니다.
    onPanResponderGrant: (e) => {
      startX = e.nativeEvent.locationX;
      latest = fromX(startX);
      show(latest);
    },
    // 끄는 중: 시작점에서 움직인 거리(dx)만큼 값을 옮깁니다.
    onPanResponderMove: (_, g) => {
      latest = fromX(startX + g.dx);
      show(latest);
    },
    // 손을 떼야 위치가 바뀝니다. 다른 곳으로 뺏기면(스크롤 등) 취소합니다.
    onPanResponderRelease: () => {
      show(null);
      live.onCommit(latest);
    },
    onPanResponderTerminate: () => show(null),
  });
  return {
    handlers: responder.panHandlers,
    update: (next: Live) => {
      live = next;
    },
    setWidth: (value: number) => {
      width = value;
    },
  };
}

/** 포인터와 키보드, 스크린 리더로 모두 조작할 수 있는 재생 위치 슬라이더입니다. */
export function Slider({ value, max, label, valueText, onCommit, onPreview, step = 5, disabled = false }: Props) {
  // 끄는 동안의 임시 값입니다. null이면 끌고 있지 않은 것이고 실제 값(value)을 보여 줍니다.
  const [drag, setDrag] = useState<number | null>(null);
  // useState에 함수를 넘기면 처음 한 번만 실행됩니다. 드래그 처리기를 한 번만 만들고 계속 쓰려는 것입니다.
  const [pan] = useState(() => createSliderPan({ max, disabled, onCommit, onPreview }, setDrag));
  // 의존성 배열이 없는 effect는 렌더가 끝날 때마다 실행됩니다. 처리기에 최신 속성을 알려 줍니다.
  useEffect(() => {
    pan.update({ max, disabled, onCommit, onPreview });
  });
  const clamp = (v: number) => Math.min(max, Math.max(0, v));

  // 끄는 중이면 임시 값을, 아니면 실제 값을 막대에 보여 줍니다.
  const shown = drag ?? value;
  const percent = max > 0 ? `${Math.min(100, (shown / max) * 100)}%` : '0%';
  // 키보드와 화면 낭독기가 값을 조금씩 옮길 때 씁니다.
  const nudge = (delta: number) => !disabled && onCommit(clamp(value + delta));

  // 웹에서만 받는 키보드 속성이라 React Native 타입에는 없습니다. 방향키로 한 단계씩, Home·End로 처음과 끝으로 갑니다.
  const webProps: Record<string, unknown> =
    Platform.OS === 'web'
      ? {
          tabIndex: disabled ? -1 : 0,
          onKeyDown: (e: { key: string; preventDefault: () => void }) => {
            const actions: Record<string, () => void> = {
              ArrowRight: () => nudge(step),
              ArrowUp: () => nudge(step),
              ArrowLeft: () => nudge(-step),
              ArrowDown: () => nudge(-step),
              Home: () => !disabled && onCommit(0),
              End: () => !disabled && onCommit(max),
            };
            // 우리가 처리하는 키만 기본 동작(페이지 스크롤)을 막습니다. 다른 키(Tab 등)는 그대로 둡니다.
            if (actions[e.key]) {
              e.preventDefault();
              actions[e.key]();
            }
          },
        }
      : {};

  return (
    <View
      {...pan.handlers}
      {...webProps}
      // 슬라이더 역할과 최솟값·최댓값·지금 값을 알립니다. valuetext가 있으면 화면 낭독기는 숫자 대신 그 글자를 읽습니다.
      role="slider"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={Math.round(max)}
      aria-valuenow={Math.round(shown)}
      aria-valuetext={valueText}
      aria-disabled={disabled || undefined}
      // 앱(VoiceOver·TalkBack)에서는 위아래로 쓸어 값을 올리고 내립니다. 그 동작을 받습니다.
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={(e: AccessibilityActionEvent) => nudge(e.nativeEvent.actionName === 'increment' ? step : -step)}
      // 화면에 놓인 뒤의 실제 너비를 처리기에 알려, 위치를 값으로 바꿀 수 있게 합니다.
      onLayout={(e: LayoutChangeEvent) => pan.setWidth(e.nativeEvent.layout.width)}
      style={styles.hit}
    >
      {/* 막대와 손잡이는 터치를 받지 않게 해, 누른 위치(locationX)가 항상 바깥 상자 기준이 되게 합니다. */}
      <View style={styles.track} pointerEvents="none">
        <View style={[styles.fill, { width: percent as `${number}%` }]} />
      </View>
      <View style={[styles.thumb, { left: percent as `${number}%` }]} pointerEvents="none" />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  // 막대는 4px이지만 누르는 영역은 44px입니다.
  hit: { height: 44, justifyContent: 'center' },
  track: { height: 4, backgroundColor: theme.colors.stage.surface, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: theme.colors.stage.accent },
  thumb: {
    position: 'absolute',
    width: 4,
    height: 18,
    marginLeft: -2,
    backgroundColor: theme.colors.stage.text,
  },
}));
