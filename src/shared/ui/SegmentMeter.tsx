// 칸을 나눠 켜는 막대 계기입니다. 홈의 Hi-Res 비율에 씁니다.

import { View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

type Props = {
  /** 0에서 1 사이의 값입니다. */
  value: number;
  /** 칸 수입니다. */
  segments?: number;
  /** 켜진 칸의 색입니다. 지정하지 않으면 글자색입니다. */
  color?: string;
};

/** 같은 값을 글자로도 보여 주는 곳에 꾸밈으로 둡니다(그래서 aria-hidden). */
export function SegmentMeter({ value, segments = 32, color }: Props) {
  const { theme } = useUnistyles();
  // 값을 0~1로 가둔 뒤 켤 칸 수로 바꿉니다.
  const lit = Math.round(Math.max(0, Math.min(1, value)) * segments);
  return (
    <View aria-hidden style={styles.row} testID="segment-meter">
      {/* 길이만 정한 빈 배열을 만들어 칸을 그립니다. 순서가 바뀌지 않는 고정 목록이라 인덱스를 key로 써도 됩니다. */}
      {Array.from({ length: segments }, (_, i) => (
        <View key={i} style={[styles.cell, i < lit && { backgroundColor: color ?? theme.colors.text }]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', gap: 2, height: 12, width: '100%' },
  cell: { flex: 1, backgroundColor: theme.colors.surfaceStrong },
}));
