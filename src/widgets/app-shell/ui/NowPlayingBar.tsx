// 미니 플레이어입니다. 지금 곡과 재생·다음 버튼을 보여 주고, 누르면 전체 화면 플레이어를 엽니다.

import { router } from 'expo-router';
import { Pressable, useWindowDimensions, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { activeLyricIndex, artistLine, displayTitle, QualityBadge, type Track } from '@/entities/music';
import { next, PlaybackError, PlayPauseButton, useAtQueueEnd, useCurrentTrack, usePlayerStore, VolumeControl } from '@/features/player';
import { WIDE_LAYOUT_MIN_WIDTH } from '@/shared/config';
import { AppText, Disc, IconButton, StatusDot, VisuallyHidden } from '@/shared/ui';

// 재생 위치 막대만 따로 컴포넌트로 뗐습니다. 재생 위치는 1초에 네 번 바뀌는데,
// 이렇게 떼어 두면 그때마다 이 작은 막대만 다시 그리고 미니 플레이어 전체는 다시 그리지 않습니다.
function Progress() {
  // 선택자(selector)가 돌려준 값이 바뀔 때만 다시 그립니다. 스토어에서 필요한 값만 계산해 꺼냅니다.
  const percent = usePlayerStore((s) => (s.duration > 0 ? Math.min(100, (s.currentTime / s.duration) * 100) : 0));
  return (
    <View style={styles.progress} aria-hidden>
      <View style={[styles.progressFill, { width: `${percent}%` }]} />
    </View>
  );
}

/** 지금 부르는 가사 한 줄입니다. 줄이 바뀔 때만 다시 그립니다. 시각이 없는 가사나 간주에서는 자리만 비워 둡니다. */
function CurrentLyric({ track }: { track: Track }) {
  const line = usePlayerStore((s) => track.lyrics[activeLyricIndex(track.lyrics, s.currentTime)]?.text ?? '');
  return <AppText variant="caption" tone="onStageMuted" numberOfLines={1} style={styles.lyric}>{line}</AppText>;
}

/** 탭 위에 늘 떠 있는 미니 플레이어입니다. 넓은 화면에서는 하단 플레이어 바가 됩니다. */
export function NowPlayingBar() {
  const { theme } = useUnistyles();
  const { width } = useWindowDimensions();
  const track = useCurrentTrack();
  // 마지막 곡이고 반복이 꺼져 있으면 "다음 곡"으로 갈 곳이 없어 버튼을 끕니다.
  const atEnd = useAtQueueEnd();
  const playing = usePlayerStore((s) => s.playing);

  // 곡이 있든 없든 재생 오류를 같은 자리에서 알립니다(알림 영역은 늘 있어야 화면 낭독기가 읽습니다).
  if (!track) return <PlaybackError style={styles.error} />;
  const title = displayTitle(track);
  const artists = artistLine(track);
  const { text } = theme.colors.stage;

  return (
    // 이름 붙은 영역으로 만들어 화면 낭독기가 "지금 재생 중" 영역으로 건너올 수 있게 합니다.
    <View style={styles.root} role="region" aria-label="지금 재생 중">
      <Progress />
      <PlaybackError style={styles.error} />
      <View style={styles.row}>
        <Pressable
          role="button"
          // 곡 정보 영역을 누르면 플레이어 화면을 엽니다.
          onPress={() => router.push('/player')}
          style={styles.info}
        >
          <Disc uri={track.discUri ?? track.artUri} size={44} spinning={playing} />
          <View style={styles.text}>
            {/* 재생 버튼의 이름이 같은 상태를 알려 주므로 여기서는 보조 기술에서 숨깁니다. */}
            <View aria-hidden style={styles.state}>
              <StatusDot tone={playing ? 'live' : 'idle'} />
              <AppText variant="label" tone="onStageMuted">{playing ? '재생 중' : '일시정지'}</AppText>
            </View>
            <AppText variant="subheading" tone="onStage" numberOfLines={1}>{title}</AppText>
            <View style={styles.sub}>
              <AppText variant="caption" tone="onStageMuted" numberOfLines={1} style={styles.artist}>{artists}</AppText>
              <QualityBadge format={track.format} onStage compact />
            </View>
            {/* 버튼 이름 끝에 동작을 붙입니다. "제목, 가수, 플레이어 열기, 버튼"으로 읽습니다. */}
            <VisuallyHidden>플레이어 열기</VisuallyHidden>
          </View>
        </Pressable>
        {/* 좁은 화면은 제목 자리가 모자라 가사를 플레이어 화면에서만 보여 줍니다. */}
        {width >= WIDE_LAYOUT_MIN_WIDTH && <CurrentLyric track={track} />}
        <PlayPauseButton color={text} />
        <IconButton icon="play-skip-forward" label="다음 곡" color={text} disabled={atEnd} onPress={next} />
        {/* 좁은 화면은 제목 자리가 모자라 플레이어 화면에서만 조절합니다. */}
        {width >= WIDE_LAYOUT_MIN_WIDTH && <VolumeControl compact />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  root: { backgroundColor: theme.colors.panel, borderTopWidth: 1, borderTopColor: theme.colors.border },
  error: { paddingHorizontal: theme.spacing.md, paddingTop: theme.spacing.sm },
  progress: { height: 2, backgroundColor: theme.colors.surfaceStrong },
  progressFill: { height: '100%', backgroundColor: theme.colors.stage.accent },
  row: { flexDirection: 'row', alignItems: 'center', minHeight: 68, paddingHorizontal: theme.spacing.md },
  info: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md, minHeight: 44 },
  text: { flex: 1, minWidth: 0 },
  lyric: { flex: 1, minWidth: 0, textAlign: 'center' },
  state: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  sub: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm },
  artist: { flexShrink: 1 },
}));
