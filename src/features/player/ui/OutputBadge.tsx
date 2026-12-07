// 플레이어 화면의 출력 상태 표시입니다(PC 앱의 비트 퍼펙트 재생).

import { View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { formatKhz } from '@/entities/music';
import { AppText, Icon } from '@/shared/ui';

import type { OutputInfo } from '../model/nativePlaylist';
import { usePlayerStore } from '../model/playerStore';

// 재생기가 알려 준 상태를 사람이 읽을 글로 바꿉니다. 비트 퍼펙트가 아니면 그 까닭을 알려 줍니다.
export function outputLabel(output: OutputInfo): string {
  if (output.bitPerfect) return `비트 퍼펙트 · ${formatKhz(output.deviceRate)}, ${output.fileBits}bit`;
  const file = formatKhz(output.fileRate);
  const device = formatKhz(output.deviceRate);
  // 까닭 코드 → 안내 글 표입니다. 재생기(C 코드)가 보내는 코드와 맞춥니다.
  const reasons: Record<string, string> = {
    rate_unsupported: `장치가 ${file}를 지원하지 않아 ${device}로 변환 중`,
    device_busy: '다른 앱이 장치를 쓰는 중이라 공유 모드로 재생 중',
    exclusive_not_allowed: '소리 설정에서 독점 모드가 꺼져 있어 공유 모드로 재생 중',
    exclusive_unavailable: '독점 모드를 쓸 수 없어 공유 모드로 재생 중',
    rate_converted: `장치 형식이 ${device}라 ${file}를 변환 중`,
    format_truncated: `장치가 ${output.fileBits}bit를 그대로 받지 못해 변환 중`,
    simulated: '시험 출력',
  };
  // 표에 없는 코드가 와도 빈 글자 대신 일반 안내를 보여 줍니다.
  return reasons[output.reason] ?? '변환을 거쳐 재생 중';
}

/** 재생기가 알려 준 실제 출력 상태를 그대로 보여 줍니다. 설정한 값이 아니라 실제 값이라는 점이 중요합니다. */
export function OutputBadge() {
  const { theme } = useUnistyles();
  const output = usePlayerStore((s) => s.output);
  // 기본 출력이거나 아직 상태를 받지 못했으면 아무것도 그리지 않습니다.
  if (!output) return null;
  return (
    <View style={styles.row}>
      <Icon aria-hidden name={output.bitPerfect ? 'checkmark-circle' : 'alert-circle-outline'} size={14} color={theme.colors.stage.textMuted} />
      <AppText variant="caption" tone="onStageMuted" style={styles.text}>{outputLabel(output)}</AppText>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.xs },
  text: { flexShrink: 1 },
}));
