// 음소거 단추와 음량 막대입니다. 웹과 PC 앱에서 플레이어 화면과 하단 플레이어 바에 놓입니다.

import { Platform, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { AppText, IconButton, Slider } from '@/shared/ui';

import { setVolume, toggleMute } from '../model/engine';
import { usePlayerStore } from '../model/playerStore';

/**
 * 휴대폰과 태블릿은 기기의 음량 단추를 씁니다. iOS 브라우저는 앱이 음량을 바꾸는 것을 막기도 해서,
 * 마우스나 트랙패드가 있는 웹·PC 앱에서만 보여 줍니다.
 */
export function canSetVolume(): boolean {
  return Platform.OS === 'web' && typeof window !== 'undefined' && window.matchMedia?.('(any-pointer: fine)').matches === true;
}

/** compact는 하단 플레이어 바에 넣는 짧은 모양입니다(숫자를 뺌). */
export function VolumeControl({ compact = false }: { compact?: boolean }) {
  const { theme } = useUnistyles();
  const volume = usePlayerStore((s) => s.volume);
  const muted = usePlayerStore((s) => s.muted);
  if (!canSetVolume()) return null;
  const silent = muted || volume === 0;
  const shown = muted ? 0 : volume;
  return (
    <View role="group" aria-label="음량" style={[styles.row, compact && styles.compact]}>
      <IconButton
        icon={silent ? 'volume-mute' : volume < 50 ? 'volume-low' : 'volume-high'}
        label={silent ? '음소거 풀기' : '음소거'}
        color={silent ? theme.colors.stage.accent : theme.colors.stage.text}
        onPress={toggleMute}
      />
      <View style={styles.bar}>
        <Slider
          label="음량 조절"
          value={shown}
          max={100}
          valueText={muted ? '음소거' : `${volume}%`}
          // 재생 위치와 달리 끄는 동안에도 소리가 바로 따라옵니다.
          onPreview={(value) => value !== null && setVolume(value)}
          onCommit={setVolume}
        />
      </View>
      {!compact && <AppText aria-hidden variant="caption" tone="onStageMuted" style={styles.value}>{muted ? '음소거' : `${volume}%`}</AppText>}
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm },
  compact: { width: 168 },
  bar: { flex: 1, minWidth: 0 },
  // 숫자가 바뀌어도 막대 길이가 흔들리지 않게 자리를 정해 둡니다.
  value: { width: 44, textAlign: 'right' },
}));
