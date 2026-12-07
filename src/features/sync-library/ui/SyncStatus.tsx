// 설정 화면의 동기화 상태 안내입니다.

import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { useSessionStore } from '@/entities/session';
import { AppButton, AppText, LiveRegion } from '@/shared/ui';

import { syncNow, useSyncStatus } from '../model/sync';

// 상태 → 안내 글 표입니다. 오류는 아래에서 따로 그려 빈 글자입니다.
const LABEL = { idle: '아직 동기화하지 않았습니다.', syncing: '보관함을 맞추는 중입니다.', synced: '보관함이 이 계정과 맞춰져 있습니다.', error: '' } as const;

/** 보관함 동기화 상태를 보여 주고, 실패하면 다시 시도하게 합니다. */
export function SyncStatus() {
  const { state, error } = useSyncStatus();
  const kind = useSessionStore((s) => s.session?.kind);
  if (kind === 'demo') return <AppText variant="caption" tone="muted">데모 로그인은 동기화하지 않고, 보관함은 이 기기에만 저장됩니다.</AppText>;
  return (
    <View style={styles.root}>
      {/* 진행 안내는 status, 실패는 alert로 나눠 알립니다. 두 영역 모두 처음부터 둡니다. */}
      <LiveRegion role="status">{state !== 'error' ? <AppText variant="caption" tone="muted">{LABEL[state]}</AppText> : null}</LiveRegion>
      <LiveRegion role="alert">{state === 'error' ? <AppText tone="danger">보관함을 동기화하지 못했습니다. {error}</AppText> : null}</LiveRegion>
      {state === 'error' && (
        <View style={styles.action}>
          <AppButton variant="secondary" label="다시 동기화" onPress={() => void syncNow()} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  root: { gap: theme.spacing.sm },
  action: { alignItems: 'flex-start' },
}));
