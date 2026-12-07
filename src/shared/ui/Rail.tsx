// 카드 여러 장을 한 줄로 늘어놓는 레일입니다.

import type { ReactNode } from 'react';
import { ScrollView, View, useWindowDimensions } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { WIDE_LAYOUT_MIN_WIDTH } from '../config';

/** 좁은 화면에서는 가로로 밀어 보고, 마우스를 쓰는 넓은 화면에서는 줄을 바꿔 모두 보여 줍니다. */
export function Rail({ children }: { children: ReactNode }) {
  // 창 너비를 읽습니다. 창 크기가 바뀌면 이 컴포넌트가 다시 그려집니다.
  const { width } = useWindowDimensions();
  // 마우스로는 가로 스크롤이 불편해 넓은 화면에서는 줄바꿈(flexWrap)합니다.
  if (width >= WIDE_LAYOUT_MIN_WIDTH) return <View style={styles.wrap}>{children}</View>;
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create((theme) => ({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.lg, paddingHorizontal: theme.spacing.lg },
  row: { gap: theme.spacing.lg, paddingHorizontal: theme.spacing.lg },
}));
