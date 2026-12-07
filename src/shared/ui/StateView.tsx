// 불러오는 중·비어 있음·오류를 알리는 안내 화면입니다.

import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { AppButton } from './AppButton';
import { AppText } from './AppText';
import { Cursor } from './Cursor';

type Props = {
  loading?: boolean;
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
};

/** 불러오는 중, 비어 있음, 오류 안내를 명령줄 기록처럼 같은 모양으로 보여 줍니다. */
export function StateView({ loading, title, description, actionLabel, onAction }: Props) {
  return (
    // 불러오는 중일 때만 진행 표시 역할과 이름을 달아 화면 낭독기가 "불러오는 중"이라고 읽게 합니다.
    <View style={styles.root} role={loading ? 'progressbar' : undefined} aria-label={loading ? '불러오는 중' : undefined}>
      {loading && (
        <View style={styles.line}>
          <AppText variant="mono" tone="muted" aria-hidden>{'> 불러오는 중'}</AppText>
          <Cursor shape="block" />
        </View>
      )}
      {title && <AppText variant="heading" style={styles.center}>{title}</AppText>}
      {description && <AppText tone="muted" style={styles.center}>{description}</AppText>}
      {/* 라벨과 동작이 둘 다 있을 때만 버튼을 그립니다(예: 다시 시도). */}
      {actionLabel && onAction && <AppButton label={actionLabel} onPress={onAction} />}
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  root: { alignItems: 'center', justifyContent: 'center', gap: theme.spacing.md, padding: theme.spacing.xxl, minHeight: 200 },
  line: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  center: { textAlign: 'center' },
}));
