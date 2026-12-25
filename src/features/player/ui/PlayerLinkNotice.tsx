// 밖에서 온 재생 요청(PC 앱의 gaon://player/…)을 들어주지 못한 까닭을 화면 위에 알리는 띠입니다.

import { StyleSheet } from 'react-native-unistyles';

import { useSessionStore } from '@/entities/session';
import { AppText, LiveRegion } from '@/shared/ui';

import { usePlayerLink } from '../model/playerLink';
import { usePlayerStore } from '../model/playerStore';

export function PlayerLinkNotice() {
  const refused = usePlayerLink((s) => s.refused);
  const signedIn = useSessionStore((s) => s.session != null);
  const hasQueue = usePlayerStore((s) => s.queue.length > 0);
  // 로그인하거나 곡을 재생해 까닭이 풀리면 스스로 사라집니다.
  let message = '';
  if (refused === 'signed-out' && !signedIn) message = '로그인하지 않아 재생하지 않았습니다. 설정에서 로그인한 뒤 다시 요청해 주세요.';
  if (refused === 'empty' && !hasQueue) message = '재생할 곡이 없습니다. 곡을 한 번 재생하면 다음 요청부터 그 목록을 이어 듣습니다.';
  return (
    <LiveRegion role="status" style={styles.root}>
      {message ? <AppText variant="caption" style={styles.text}>{message}</AppText> : null}
    </LiveRegion>
  );
}

const styles = StyleSheet.create((theme) => ({
  // 「오프라인 데모」 안내 띠와 같은 모양입니다.
  root: {
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    backgroundColor: theme.colors.panel,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
  },
  text: { color: theme.colors.text },
}));
