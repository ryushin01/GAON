// "항목 이름 ─ 값" 한 줄입니다. 곡 정보, 앨범 정보의 표에 씁니다.

import type { ReactNode } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { AppText } from './AppText';

type Props = { label: string; children: ReactNode };

/** 가는 선 위에 고정폭 항목 이름과 값을 양 끝으로 놓는 정보 행입니다. */
export function MetaRow({ label, children }: Props) {
  return (
    <View style={styles.row}>
      <AppText variant="label" tone="muted" style={styles.label}>{label}</AppText>
      <View style={styles.value}>
        {/* 글자를 넘기면 오른쪽 정렬한 글자로 감싸고, 링크 같은 요소를 넘기면 그대로 그립니다. */}
        {typeof children === 'string' ? <AppText style={styles.text}>{children}</AppText> : children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: theme.spacing.lg, paddingVertical: 8, borderTopWidth: 1, borderTopColor: theme.colors.border },
  label: { paddingTop: 3, flexShrink: 0 },
  // minWidth: 0이 없으면 긴 값이 줄지 않고 칸을 밀어냅니다. flex 자식을 줄일 때 자주 필요한 설정입니다.
  value: { flex: 1, minWidth: 0, alignItems: 'flex-end' },
  text: { textAlign: 'right' },
}));
