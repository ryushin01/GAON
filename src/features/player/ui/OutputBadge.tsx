// 플레이어 화면의 출력 상태 표시입니다. 누르면 「신호 경로」 창에서 소리가 거치는 길을 자세히 보여 줍니다.

import { useState } from 'react';
import { Platform, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import type { AudioFormat } from '@/entities/music';
import { AppText, Icon, VisuallyHidden } from '@/shared/ui';

import { getAudioBridge } from '../model/nativePlaylist';
import { usePlayerStore } from '../model/playerStore';
import { DEFAULT_OUTPUT_LABEL, outputLabel, signalPath, withVolume } from '../model/signalPath';
import { SignalPathDialog } from './lazy';

/**
 * 실제 출력 상태를 한 줄로 보여 줍니다. PC 앱의 비트 퍼펙트 재생기를 쓰면 재생기가 알려 준 실제 값을,
 * 기본 출력이면 비트 퍼펙트를 보장하지 않는다는 안내를 보여 줍니다. format은 지금 곡의 원본 형식입니다.
 */
export function OutputBadge({ format }: { format: AudioFormat }) {
  const { theme } = useUnistyles();
  const device = usePlayerStore((s) => s.output);
  const full = usePlayerStore((s) => s.volume === 100 && !s.muted);
  const output = withVolume(device, full);
  const [open, setOpen] = useState(false);
  // 한 번 연 뒤에는 창을 계속 그려 둡니다. 닫을 때 Modal이 초점을 이 단추로 돌려주게 하려는 것입니다.
  const [opened, setOpened] = useState(false);
  // 재생기 상태가 있으면 실제 값을, 없으면(기본 출력) 보장하지 않는다는 안내를 씁니다.
  const label = output ? outputLabel(output) : DEFAULT_OUTPUT_LABEL;
  const color = theme.colors.stage.textMuted;
  return (
    <>
      <Pressable
        role="button"
        // 단추의 이름은 보이는 글자에서 나오고, 누르면 무엇이 되는지는 VisuallyHidden으로 덧붙입니다.
        onPress={() => {
          setOpened(true);
          setOpen(true);
        }}
        style={styles.row}
      >
        {/* 상태를 색만으로 나타내지 않도록 아이콘 모양도 바꿉니다. */}
        <Icon aria-hidden name={output?.bitPerfect ? 'checkmark-circle' : 'alert-circle-outline'} size={14} color={color} />
        <AppText variant="caption" tone="onStageMuted" style={styles.text}>{label}</AppText>
        <VisuallyHidden>, 신호 경로 보기</VisuallyHidden>
        <Icon aria-hidden name="information-circle-outline" size={14} color={color} />
      </Pressable>
      {opened ? (
        <SignalPathDialog
          visible={open}
          // 어느 기기에서 재생하는지(웹·iOS·Android, PC 앱 여부)에 따라 해독 단계와 안내가 달라집니다.
          path={signalPath(format, output, { platform: Platform.OS === 'ios' || Platform.OS === 'android' ? Platform.OS : 'web', desktop: getAudioBridge() != null })}
          onClose={() => setOpen(false)}
        />
      ) : null}
    </>
  );
}

const styles = StyleSheet.create((theme) => ({
  // 누르는 칸의 높이를 32px로 두어 조작 크기 기준(24px)을 넘깁니다.
  row: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: theme.spacing.xs, minHeight: 32 },
  text: { flexShrink: 1 },
}));
