// 가사 패널입니다. 재생 위치에 맞는 줄을 강조하고 따라 스크롤합니다.

import { useEffect, useRef, type ComponentRef } from 'react';
import { ScrollView, View, type LayoutChangeEvent } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import type { LyricLine } from '@/entities/music';
import { usePlayerStore } from '@/features/player';
import { AppText } from '@/shared/ui';

// 지금 줄을 맨 위에 붙이지 않고 이만큼 아래에 두어, 앞 줄도 조금 보이게 합니다.
const LYRIC_TOP_MARGIN = 80;

// 지금 시각에 부르는 줄의 위치를 찾습니다. 시작 시각이 지금보다 이르거나 같은 줄 중 마지막 줄입니다. 없으면 -1입니다.
export function activeLyricIndex(lines: LyricLine[], time: number): number {
  let active = -1;
  lines.forEach((line, i) => {
    if (line.t >= 0 && line.t <= time) active = i;
  });
  return active;
}

export function LyricsPanel({ lines }: { lines: LyricLine[] }) {
  // 선택자 안에서 줄 번호를 계산합니다. 재생 위치는 계속 바뀌지만 줄 번호가 바뀔 때만 다시 그립니다.
  const active = usePlayerStore((s) => activeLyricIndex(lines, s.currentTime));
  // 스크롤 영역을 가리키는 ref와, 줄마다의 세로 위치를 적어 두는 ref입니다.
  const scroller = useRef<ComponentRef<typeof ScrollView>>(null);
  const offsets = useRef<number[]>([]);

  const scrollToLine = (y: number) => scroller.current?.scrollTo({ y: Math.max(0, y - LYRIC_TOP_MARGIN), animated: true });

  // 곡이 바뀌면 처음부터 보여 줍니다.
  useEffect(() => {
    scroller.current?.scrollTo({ y: 0, animated: false });
  }, [lines]);

  useEffect(() => {
    // 지금 부르는 줄이 늘 보이도록 따라갑니다.
    const y = offsets.current[active];
    if (y != null) scroller.current?.scrollTo({ y: Math.max(0, y - LYRIC_TOP_MARGIN), animated: true });
  }, [active]);

  if (!lines.length) {
    return (
      <View style={styles.empty}>
        <AppText tone="onStageMuted">가사 정보가 없는 곡입니다.</AppText>
      </View>
    );
  }
  return (
    <ScrollView ref={scroller} contentContainerStyle={styles.content}>
      {lines.map((line, i) => (
        <AppText
          // 같은 가사가 여러 번 나올 수 있어 순서와 글을 함께 key로 씁니다.
          key={`${i}-${line.text}`}
          variant="subheading"
          tone={i === active ? 'onStage' : 'onStageMuted'}
          aria-current={i === active || undefined}
          // 줄이 화면에 놓이면 세로 위치를 적어 둡니다. 현재 줄의 위치가 뒤늦게 측정되면 그때 맞춥니다.
          onLayout={(e: LayoutChangeEvent) => {
            const { y } = e.nativeEvent.layout;
            offsets.current[i] = y;
            if (i === active) scrollToLine(y);
          }}
          style={[styles.line, i === active && styles.lineActive]}
        >
          {line.text}
        </AppText>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create((theme) => ({
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 200 },
  content: { gap: theme.spacing.md, paddingVertical: theme.spacing.lg },
  line: { textAlign: 'center' },
  lineActive: { fontWeight: '700' },
}));
