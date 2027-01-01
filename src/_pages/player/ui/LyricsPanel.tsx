// 가사 패널입니다. 재생 위치에 맞는 줄을 강조하고 따라 스크롤합니다. 줄을 누르면 그 자리로 갑니다.

import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { Platform, Pressable, ScrollView, View, type LayoutChangeEvent } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { activeLyricIndex, hasTimes, type LyricLine } from '@/entities/music';
import { seekTo, usePlayerStore } from '@/features/player';
import { focusNode } from '@/shared/lib';
import { AppButton, AppText } from '@/shared/ui';

import { cycleLyricSize, LYRIC_SIZE_LABEL, usePlayerView } from '../model/playerView';

// 지금 줄을 맨 위에 붙이지 않고 이만큼 아래에 두어, 앞 줄도 조금 보이게 합니다.
const LYRIC_TOP_MARGIN = 80;
// 손으로 스크롤하면 이만큼(밀리초) 따라가지 않아, 앞뒤 가사를 훑어볼 수 있게 합니다.
const FOLLOW_PAUSE_MS = 4000;

type Props = {
  lines: LyricLine[];
  /** 가사 맞추기 창을 엽니다. 주지 않으면 단추를 보이지 않습니다. */
  onSync?: () => void;
};

export function LyricsPanel({ lines, onSync }: Props) {
  // 선택자 안에서 줄 번호를 계산합니다. 재생 위치는 계속 바뀌지만 줄 번호가 바뀔 때만 다시 그립니다.
  const active = usePlayerStore((s) => activeLyricIndex(lines, s.currentTime));
  // 스크롤 영역을 가리키는 ref와, 줄마다의 세로 위치·요소를 적어 두는 ref입니다.
  const scroller = useRef<ComponentRef<typeof ScrollView>>(null);
  const offsets = useRef<number[]>([]);
  const nodes = useRef<unknown[]>([]);
  // 손으로 스크롤해 따라가기를 멈춘 상태입니다. 숫자는 스크롤할 때마다 늘어 다시 따라갈 때를 새로 셉니다. 0이면 따라갑니다.
  const [held, setHeld] = useState(0);
  // 방향키로 옮겨 간 줄입니다. Tab으로는 줄마다 서지 않고 이 줄(없으면 지금 줄)에 한 번만 섭니다.
  const [focused, setFocused] = useState<number | null>(null);
  const size = usePlayerView((s) => s.lyricSize);

  const scrollToLine = (y: number) => scroller.current?.scrollTo({ y: Math.max(0, y - LYRIC_TOP_MARGIN), animated: true });

  useEffect(() => {
    if (held === 0) return;
    const timer = setTimeout(() => setHeld(0), FOLLOW_PAUSE_MS);
    return () => clearTimeout(timer);
  }, [held]);

  useEffect(() => {
    // 지금 부르는 줄이 늘 보이도록 따라갑니다. 가사가 바뀌거나(lines) 멈췄던 따라가기가 풀려도(held) 지금 줄로 갑니다.
    if (held > 0) return;
    const y = offsets.current[active];
    if (y != null) scroller.current?.scrollTo({ y: Math.max(0, y - LYRIC_TOP_MARGIN), animated: true });
  }, [active, lines, held]);

  if (!lines.length) {
    return (
      <View style={styles.empty}>
        <AppText tone="onStageMuted">가사 정보가 없는 곡입니다.</AppText>
      </View>
    );
  }

  const hold = () => setHeld((count) => count + 1);
  // 휠과 손가락 끌기는 웹에서만 있는 이벤트라 느슨한 객체로 펼칩니다. 앱은 아래 onScrollBeginDrag로 압니다.
  const webScroll: Record<string, unknown> = Platform.OS === 'web' ? { onWheel: hold, onTouchMove: hold } : {};
  // 누를 수 있는 줄입니다. 시각을 모르는 줄과 간주(빈 줄)는 갈 자리가 없거나 읽을 글이 없어 뺍니다.
  const pressable = lines.flatMap((line, i) => (line.t >= 0 && line.text ? [i] : []));
  const tabStop = focused ?? (pressable.includes(active) ? active : pressable[0]);
  const arrowKeys = (i: number): Record<string, unknown> =>
    Platform.OS === 'web'
      ? {
          onKeyDown: (event: { key: string; preventDefault: () => void }) => {
            const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
            const to = pressable[pressable.indexOf(i) + step];
            if (!step || to == null) return;
            event.preventDefault();
            hold();
            setFocused(to);
            focusNode(nodes.current[to]);
          },
          onBlur: () => setFocused(null),
        }
      : {};

  return (
    <View style={styles.root} {...webScroll}>
      <ScrollView ref={scroller} contentContainerStyle={styles.content} onScrollBeginDrag={hold}>
        {lines.map((line, i) => {
          // 줄이 화면에 놓이면 세로 위치를 적어 둡니다. 현재 줄의 위치가 뒤늦게 측정되면 그때 맞춥니다.
          const onLayout = (e: LayoutChangeEvent) => {
            const { y } = e.nativeEvent.layout;
            offsets.current[i] = y;
            if (i === active && held === 0) scrollToLine(y);
          };
          const text = (
            <AppText variant="subheading" tone={i === active ? 'onStage' : 'onStageMuted'} style={[styles.text, styles[size], i === active && styles.textActive]}>
              {line.text}
            </AppText>
          );
          // 같은 가사가 여러 번 나올 수 있어 순서와 글을 함께 key로 씁니다.
          const key = `${i}-${line.text}`;
          if (!pressable.includes(i)) return <View key={key} onLayout={onLayout} style={styles.line}>{text}</View>;
          return (
            // 지금 줄은 aria-current로만 알립니다. 바뀔 때마다 소리 내어 읽는 영역(aria-live)으로 만들지 않아 노래를 가리지 않습니다.
            <Pressable
              key={key}
              ref={(node) => {
                nodes.current[i] = node;
              }}
              role="button"
              aria-current={i === active || undefined}
              tabIndex={i === tabStop ? 0 : -1}
              onLayout={onLayout}
              onPress={() => {
                setHeld(0);
                seekTo(line.t);
              }}
              style={styles.line}
              {...arrowKeys(i)}
            >
              {text}
            </Pressable>
          );
        })}
      </ScrollView>
      <View style={styles.actions}>
        {/* 누를 때마다 작게·보통·크게가 차례로 바뀌고, 단추에는 지금 크기가 보입니다. */}
        <AppButton variant="secondary" label={`글자 ${LYRIC_SIZE_LABEL[size]}`} aria-label={`글자 ${LYRIC_SIZE_LABEL[size]}, 눌러서 가사 크기 바꾸기`} onPress={cycleLyricSize} />
        {onSync && <AppButton variant="secondary" label={hasTimes(lines) ? '가사 시각 고치기' : '가사 맞추기'} onPress={onSync} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  root: { flex: 1, minHeight: 0, gap: theme.spacing.sm },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 200 },
  // 줄 사이는 예전 간격(12px) 그대로이고, 누르는 높이(33px)가 되도록 줄 안쪽 여백으로 나눴습니다.
  content: { paddingVertical: theme.spacing.md },
  line: { paddingVertical: 6 },
  text: { textAlign: 'center' },
  // 가사 글자 크기입니다. 보통은 예전 크기 그대로입니다.
  small: { fontSize: 13, lineHeight: 18 },
  normal: {},
  large: { fontSize: 22, lineHeight: 30 },
  textActive: { fontWeight: '700' },
  actions: { flexDirection: 'row', justifyContent: 'center', gap: theme.spacing.sm },
}));
