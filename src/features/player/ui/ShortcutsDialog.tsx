// 키보드 단축키 안내 창입니다. 웹·PC 앱에서 `?` 키나 설정 화면의 단추로 엽니다.

import { useEffect } from 'react';
import { Modal, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { AppButton, AppText } from '@/shared/ui';

import { useShortcutHelp } from '../model/shortcutHelp';
import { listenShortcuts, SHORTCUTS } from '../model/shortcuts';

const close = () => useShortcutHelp.setState({ open: false });

/**
 * 단축키 리스너를 달고 안내 창을 그립니다. ui/lazy.tsx의 ShortcutsDialog가 웹에서만 이 파일을 받아 그립니다.
 * `export default`인 까닭: React.lazy는 기본 내보내기(default)를 그릴 컴포넌트로 씁니다.
 */
export default function ShortcutsDialog() {
  const open = useShortcutHelp((s) => s.open);
  // 빈 배열([])이라 처음 그릴 때 한 번 달고, 사라질 때 돌려준 정리 함수로 뗍니다. 웹에서만 그려지므로(ui/lazy.tsx) 여기서는 따로 가리지 않습니다.
  useEffect(() => listenShortcuts(), []);
  return (
    <Modal aria-label="키보드 단축키" visible={open} transparent animationType="fade" onRequestClose={close}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <AppText variant="heading" role="heading" aria-level={2}>키보드 단축키</AppText>
          <AppText variant="caption" tone="muted">글자를 치는 칸에 있을 때와 창이 열려 있을 때는 쓰지 않습니다.</AppText>
          {/* 키와 하는 일을 짝지은 목록입니다. 줄마다 "키, 하는 일" 순서로 읽힙니다. */}
          <View role="list">
            {SHORTCUTS.map(({ keys, action }) => (
              <View role="listitem" key={keys} style={styles.row}>
                <AppText variant="mono" style={styles.keys}>{keys}</AppText>
                <AppText style={styles.action}>{action}</AppText>
              </View>
            ))}
          </View>
          <View style={styles.actions}>
            <AppButton label="닫기" variant="secondary" onPress={close} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create((theme) => ({
  backdrop: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: theme.spacing.lg, backgroundColor: 'rgba(9, 9, 11, 0.7)' },
  sheet: { width: '100%', maxWidth: 400, gap: theme.spacing.md, padding: theme.spacing.xl, backgroundColor: theme.colors.panel, borderWidth: 1, borderColor: theme.colors.border },
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md, minHeight: 36, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  // 키 칸의 너비를 맞춰 하는 일이 한 줄로 가지런히 놓이게 합니다.
  keys: { width: 110 },
  action: { flex: 1 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end' },
}));
