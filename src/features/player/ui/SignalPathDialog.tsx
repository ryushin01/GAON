// 「신호 경로」 창입니다. 소리가 원본 파일에서 장치까지 거치는 단계와, 원본 그대로 닿는지(비트 퍼펙트)를 보여 줍니다.

import { Modal, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { zeroPad } from '@/shared/lib';
import { AppButton, AppText, Icon } from '@/shared/ui';

import type { SignalPath, SignalVerdict } from '../model/signalPath';

type Props = { visible: boolean; path: SignalPath; onClose: () => void };

// 결과를 색만으로 나타내지 않도록 아이콘과 글을 함께 씁니다(WCAG 1.4.1).
const VERDICTS: Record<SignalVerdict, { title: string; icon: 'checkmark-circle' | 'alert-circle-outline' }> = {
  bitPerfect: { title: '비트 퍼펙트', icon: 'checkmark-circle' },
  converted: { title: '변환을 거침', icon: 'alert-circle-outline' },
  unverified: { title: '비트 퍼펙트 보장 안 됨', icon: 'alert-circle-outline' },
};

/**
 * ui/lazy.tsx가 처음 열 때 이 파일을 받아 그립니다.
 * `export default`인 까닭: React.lazy는 기본 내보내기(default)를 그릴 컴포넌트로 씁니다.
 */
export default function SignalPathDialog({ visible, path, onClose }: Props) {
  const { theme } = useUnistyles();
  // 결과 종류(비트 퍼펙트 등)에 맞는 제목과 아이콘입니다.
  const verdict = VERDICTS[path.verdict];
  return (
    // Modal은 초점을 창 안에 가두고, 닫히면 열었던 단추로 초점을 돌려줍니다. Esc(웹)·뒤로 가기(Android)는 onRequestClose로 닫습니다.
    <Modal aria-label="신호 경로" visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <AppText variant="heading" role="heading" aria-level={2}>신호 경로</AppText>
          {/* 단계마다 "번호, 이름, 내용" 순서로 읽힙니다. */}
          <View role="list">
            {path.steps.map((step, i) => (
              <View role="listitem" key={step.title} style={styles.step}>
                {/* 단계 번호를 01, 02처럼 두 자리로 보여 줍니다. */}
                <AppText variant="mono" tone="muted" style={styles.number}>{zeroPad(i + 1)}</AppText>
                <View style={styles.stepText}>
                  <AppText variant="label">{step.title}</AppText>
                  <AppText>{step.detail}</AppText>
                </View>
              </View>
            ))}
          </View>
          <View style={styles.result}>
            <Icon aria-hidden name={verdict.icon} size={18} color={theme.colors.text} />
            <View style={styles.stepText}>
              <AppText variant="label">결과: {verdict.title}</AppText>
              <AppText tone="muted">{path.summary}</AppText>
            </View>
          </View>
          <View style={styles.actions}>
            <AppButton label="닫기" variant="secondary" onPress={onClose} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create((theme) => ({
  // 창 뒤 화면을 어둡게 덮고 창을 가운데 놓습니다(다른 대화상자와 같은 값).
  backdrop: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: theme.spacing.lg, backgroundColor: 'rgba(9, 9, 11, 0.7)' },
  // 넓은 화면에서도 읽기 좋은 너비를 넘지 않게 합니다.
  sheet: { width: '100%', maxWidth: 440, gap: theme.spacing.md, padding: theme.spacing.xl, backgroundColor: theme.colors.panel, borderWidth: 1, borderColor: theme.colors.border },
  step: { flexDirection: 'row', gap: theme.spacing.md, paddingVertical: theme.spacing.sm, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  // 번호 칸의 너비를 맞춰 단계 글이 가지런히 놓이게 합니다.
  number: { width: 24 },
  stepText: { flex: 1, gap: 2 },
  result: { flexDirection: 'row', gap: theme.spacing.md, alignItems: 'flex-start' },
  actions: { flexDirection: 'row', justifyContent: 'flex-end' },
}));
