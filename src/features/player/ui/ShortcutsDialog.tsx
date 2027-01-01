// 키보드 단축키 안내 창입니다. 웹·PC 앱에서 `?` 키나 설정 화면의 단추로 엽니다.
// 줄마다 「바꾸기」를 누른 뒤 새 키를 누르면 그 단축키의 키가 바뀌고 기기에 저장됩니다.

import { useEffect, useState } from 'react';
import { Modal, ScrollView, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { AppButton, AppText, LiveRegion } from '@/shared/ui';

import { useShortcutHelp } from '../model/shortcutHelp';
import {
  BINDABLE_ACTIONS,
  bindingLabel,
  DEFAULT_BINDINGS,
  isBindableCode,
  rebind,
  useShortcutKeys,
  type BindableAction,
} from '../model/shortcutKeys';
import { listenShortcuts } from '../model/shortcuts';

const close = () => useShortcutHelp.setState({ open: false });
// 안내 글에 쓸 단축키 이름입니다(예: toggle → 재생·일시 정지).
const labelOf = (action: BindableAction) => BINDABLE_ACTIONS.find((a) => a.action === action)?.label ?? action;

/**
 * 단축키 리스너를 달고 안내 창을 그립니다. ui/lazy.tsx의 ShortcutsDialog가 웹에서만 이 파일을 받아 그립니다.
 * `export default`인 까닭: React.lazy는 기본 내보내기(default)를 그릴 컴포넌트로 씁니다.
 */
export default function ShortcutsDialog() {
  const open = useShortcutHelp((s) => s.open);
  const bindings = useShortcutKeys((s) => s.bindings);
  // 새 키를 기다리는 단축키입니다. null이면 기다리지 않습니다.
  const [capturing, setCapturing] = useState<BindableAction | null>(null);
  // 화면 낭독기에도 읽히는 안내입니다(키를 바꿨는지, 쓸 수 없는 키인지).
  const [message, setMessage] = useState('');

  // 빈 배열([])이라 처음 그릴 때 한 번 달고, 사라질 때 돌려준 정리 함수로 뗍니다. 웹에서만 그려지므로(ui/lazy.tsx) 여기서는 따로 가리지 않습니다.
  useEffect(() => listenShortcuts(), []);

  // 키를 기다리는 동안에만 창 전체의 키 입력을 먼저(capture 단계) 받습니다. 다른 리스너와 Esc로 창 닫기보다 앞섭니다.
  useEffect(() => {
    if (!capturing) return;
    const listener = (event: KeyboardEvent) => {
      // Tab은 초점 이동에 쓰도록 두고, Shift만 누른 것은 다음 키를 기다립니다.
      if (event.code === 'Tab' || event.key === 'Shift') return;
      // 누른 키가 재생 단축키나 Esc로 창 닫기로 이어지지 않게 여기서 끝냅니다.
      event.preventDefault();
      event.stopImmediatePropagation();
      const name = labelOf(capturing);
      if (event.code === 'Escape') {
        setMessage(`「${name}」 키 바꾸기를 취소했습니다.`);
      } else if (event.ctrlKey || event.metaKey || event.altKey) {
        setMessage('Ctrl·Cmd·Alt 조합은 브라우저 단축키와 겹쳐 쓸 수 없습니다. 다른 키를 누르세요.');
        return;
      } else if (!isBindableCode(event.code)) {
        setMessage('글자, 숫자, 방향키, Space만 쓸 수 있습니다. 다른 키를 누르세요.');
        return;
      } else {
        const binding = { code: event.code, shift: event.shiftKey };
        const current = useShortcutKeys.getState().bindings;
        // 그 키를 쓰던 다른 단축키가 있으면 키를 맞바꿉니다(rebind).
        const swapped = BINDABLE_ACTIONS.find(({ action }) => action !== capturing && current[action].code === binding.code && current[action].shift === binding.shift);
        useShortcutKeys.setState({ bindings: rebind(current, capturing, binding) });
        setMessage(`「${name}」을 ${bindingLabel(binding)}(으)로 바꿨습니다.${swapped ? ` 「${swapped.label}」은 ${bindingLabel(current[capturing])}(으)로 맞바꿨습니다.` : ''}`);
      }
      // 바꿨거나 취소했으면 기다리기를 마칩니다(쓸 수 없는 키는 위에서 return해 계속 기다림).
      setCapturing(null);
    };
    window.addEventListener('keydown', listener, true);
    return () => window.removeEventListener('keydown', listener, true);
  }, [capturing]);

  // 창을 닫을 때는 기다리던 키 바꾸기와 안내 글도 함께 지웁니다.
  const onClose = () => {
    setCapturing(null);
    setMessage('');
    close();
  };

  return (
    <Modal aria-label="키보드 단축키" visible={open} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <AppText variant="heading" role="heading" aria-level={2}>키보드 단축키</AppText>
          <AppText variant="caption" tone="muted">글자를 치는 칸에 있을 때와 창이 열려 있을 때는 쓰지 않습니다. 「바꾸기」를 누른 뒤 새 키를 누르면 바뀝니다.</AppText>
          {/* 키와 하는 일을 짝지은 목록입니다. 줄마다 "키, 하는 일, 바꾸기" 순서로 읽힙니다. */}
          {/* 낮은 창에서도 아래 단추가 보이도록 목록만 스크롤합니다. */}
          <ScrollView style={styles.list}>
            <View role="list">
              {BINDABLE_ACTIONS.map(({ action, label }) => (
                <View role="listitem" key={action} style={styles.row}>
                  <AppText variant="mono" style={styles.keys}>{capturing === action ? '키를 누르세요' : bindingLabel(bindings[action])}</AppText>
                  <AppText style={styles.action}>{label}</AppText>
                  <AppButton
                    // 줄마다 이름이 같지 않도록 보이는 글자(바꾸기) 앞에 단축키 이름을 붙입니다.
                    aria-label={`${label} 키 바꾸기`}
                    aria-pressed={capturing === action}
                    label="바꾸기"
                    variant="secondary"
                    onPress={() => {
                      setCapturing(action);
                      setMessage(`「${label}」에 쓸 키를 누르세요. Esc를 누르면 취소합니다.`);
                    }}
                  />
                </View>
              ))}
              <View role="listitem" style={styles.row}>
                <AppText variant="mono" style={styles.keys}>?</AppText>
                <AppText style={styles.action}>단축키 안내 열기(바꿀 수 없음)</AppText>
              </View>
            </View>
          </ScrollView>
          <LiveRegion role="status">{message ? <AppText variant="caption">{message}</AppText> : null}</LiveRegion>
          <View style={styles.actions}>
            <AppButton
              label="기본값으로"
              variant="secondary"
              onPress={() => {
                setCapturing(null);
                useShortcutKeys.setState({ bindings: DEFAULT_BINDINGS });
                setMessage('단축키를 기본값으로 되돌렸습니다.');
              }}
            />
            <AppButton label="닫기" variant="secondary" onPress={onClose} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create((theme) => ({
  backdrop: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: theme.spacing.lg, backgroundColor: 'rgba(9, 9, 11, 0.7)' },
  sheet: { width: '100%', maxWidth: 480, maxHeight: '92%', gap: theme.spacing.md, padding: theme.spacing.xl, backgroundColor: theme.colors.panel, borderWidth: 1, borderColor: theme.colors.border },
  list: { flexGrow: 0, flexShrink: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md, minHeight: 52, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  // 키 칸의 너비를 맞춰 하는 일이 한 줄로 가지런히 놓이게 합니다.
  keys: { width: 120 },
  action: { flex: 1 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: theme.spacing.sm },
}));
