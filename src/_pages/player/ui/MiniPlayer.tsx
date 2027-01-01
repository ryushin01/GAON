// PC 앱의 작은 창에 그리는 재생기입니다. 그림, 제목, 지금 부르는 가사 한 줄, 진행 막대, 조작, 음량만 둡니다.

import { useEffect } from 'react';
import { View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { activeLyricIndex, artistLine, displayTitle, type Track } from '@/entities/music';
import { PlaybackError, SeekBar, TransportControls, usePlayerStore, VolumeControl } from '@/features/player';
import { AppText, Disc, IconButton } from '@/shared/ui';

import { setMiniWindow } from '../model/miniWindow';

export function MiniPlayer({ track, onRestore }: { track: Track; onRestore: () => void }) {
  const { theme } = useUnistyles();
  const playing = usePlayerStore((s) => s.playing);
  const line = usePlayerStore((s) => track.lyrics[activeLyricIndex(track.lyrics, s.currentTime)]?.text ?? '');
  // 이 화면이 보이는 동안만 창이 작습니다. 플레이어가 어떻게 닫혀도 창이 원래대로 돌아옵니다.
  useEffect(() => {
    setMiniWindow(true);
    return () => setMiniWindow(false);
  }, []);
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <IconButton icon="chevron-up" label="원래 창으로" color={theme.colors.stage.text} onPress={onRestore} />
      </View>
      <View style={styles.art}><Disc uri={track.discUri ?? track.artUri} size={132} spinning={playing} /></View>
      <View>
        <AppText variant="heading" tone="onStage" numberOfLines={1} role="heading" aria-level={1} style={styles.center}>{displayTitle(track)}</AppText>
        <AppText variant="caption" tone="onStageMuted" numberOfLines={1} style={styles.center}>{artistLine(track)}</AppText>
      </View>
      <PlaybackError />
      <AppText variant="caption" tone="onStage" numberOfLines={1} style={styles.center}>{line}</AppText>
      <SeekBar />
      <TransportControls />
      <VolumeControl />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  root: { flex: 1, gap: theme.spacing.xs, paddingHorizontal: theme.spacing.lg, paddingBottom: theme.spacing.sm },
  top: { flexDirection: 'row', justifyContent: 'flex-end' },
  art: { alignItems: 'center' },
  center: { textAlign: 'center' },
}));
