// 화면 안의 한 구역(제목 + 내용)입니다.

import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { AppText } from './AppText';

type Props = {
  title: string;
  /** 제목 위에 작게 붙는 고정폭 머리말입니다. 예: `01 / CATALOG` */
  eyebrow?: string;
  /** 제목 오른쪽의 링크 글자입니다(예: 전체 보기). */
  actionLabel?: string;
  /** 링크의 접근성 이름입니다. "전체 보기"만으로는 무엇을 보는지 알 수 없을 때 자세히 적습니다. */
  actionHint?: string;
  onAction?: () => void;
  children: ReactNode;
};

/** 관제 화면의 한 구역입니다. 네모 표시와 가는 선으로 머리를 나눕니다. */
export function Section({ title, eyebrow, actionLabel, actionHint, onAction, children }: Props) {
  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <View style={styles.titleBox}>
          {eyebrow ? <AppText variant="label" tone="muted">{eyebrow}</AppText> : null}
          <View style={styles.titleRow}>
            <View aria-hidden style={styles.mark} />
            {/* 구역 제목은 2단계 제목입니다. 화면 낭독기 사용자는 제목만 골라 건너뛰며 훑습니다. */}
            <AppText variant="heading" role="heading" aria-level={2} style={styles.title}>{title}</AppText>
          </View>
        </View>
        {actionLabel && (
          // 다른 화면으로 가는 것이라 버튼이 아니라 링크 역할입니다.
          <Pressable role="link" aria-label={actionHint ?? actionLabel} onPress={onAction} style={styles.action}>
            <AppText variant="mono">{`${actionLabel} >`}</AppText>
          </Pressable>
        )}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  root: { marginTop: 48, gap: theme.spacing.lg },
  header: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: theme.spacing.md, marginHorizontal: theme.spacing.lg, minHeight: 44, paddingBottom: theme.spacing.sm, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  titleBox: { flexShrink: 1, gap: 2 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm },
  mark: { width: 8, height: 8, backgroundColor: theme.colors.text },
  title: { flexShrink: 1 },
  action: { minHeight: 44, minWidth: 44, alignItems: 'flex-end', justifyContent: 'center' },
}));
