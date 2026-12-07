// 확인 대화상자입니다. 삭제처럼 되돌릴 수 없는 동작 전에 띄웁니다.

import { Modal, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { AppButton } from './AppButton';
import { AppText } from './AppText';
import { Corners } from './Panel';

// visible로 여닫고, 확인과 취소를 각각 부모에게 알립니다.
type Props = {
  visible: boolean;
  title: string;
  description?: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
};

/** 되돌릴 수 없는 동작 전에 한 번 더 묻습니다. */
export function ConfirmDialog({ visible, title, description, confirmLabel, onConfirm, onCancel }: Props) {
  return (
    // Modal은 초점을 창 안에 가두고, 닫히면 열었던 곳으로 초점을 돌려줍니다.
    // onRequestClose는 Esc(웹)나 뒤로 가기(Android)를 눌렀을 때 불립니다. 취소와 같게 다룹니다.
    <Modal aria-label={title} visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <Corners />
          {/* 제목은 대화상자 안의 제목(2단계)으로 알립니다. */}
          <AppText variant="heading" role="heading" aria-level={2}>{title}</AppText>
          {description ? <AppText tone="muted">{description}</AppText> : null}
          <View style={styles.actions}>
            {/* 덜 위험한 쪽(취소)을 먼저 두어, 습관적으로 누른 첫 버튼이 삭제가 되지 않게 합니다. */}
            <AppButton label="취소" variant="secondary" onPress={onCancel} />
            <AppButton label={confirmLabel} onPress={onConfirm} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create((theme) => ({
  backdrop: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: theme.spacing.lg, backgroundColor: 'rgba(9, 9, 11, 0.7)' },
  sheet: { width: '100%', maxWidth: 360, gap: theme.spacing.md, padding: theme.spacing.xl, backgroundColor: theme.colors.panel, borderWidth: 1, borderColor: theme.colors.border },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: theme.spacing.sm },
}));
