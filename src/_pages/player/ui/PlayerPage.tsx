// 전체 화면 플레이어입니다. 넓은 화면은 왼쪽에 앨범 아트와 조작, 오른쪽에 가사와 재생 목록을 함께 보여 줍니다.

import { router, type Href } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { artistLine, displayTitle, QualityBadge, type Track } from '@/entities/music';
import { OutputBadge, PlaybackError, SeekBar, TransportControls, useCurrentTrack, usePlayerStore, VolumeControl } from '@/features/player';
import { WIDE_LAYOUT_MIN_WIDTH } from '@/shared/config';
import { goBackOr } from '@/shared/lib';
import { AppText, Disc, DotGrid, IconButton, PageFade, StatusDot, useMainRegion } from '@/shared/ui';
import { TrackActions } from '@/widgets/track-list';

import { canShrinkWindow } from '../model/miniWindow';
import { LyricsPanel } from './LyricsPanel';
import { LyricsSyncDialog } from './LyricsSyncDialog';
import { MiniPlayer } from './MiniPlayer';
import { QueuePanel } from './QueuePanel';
import { SleepTimerButton } from './SleepTimerButton';

// 좁은 화면에서 앨범 아트 자리에 보여 줄 것입니다.
type Panel = 'art' | 'lyrics' | 'queue';

/** 낮은 창에서도 조작 버튼이 보이도록 넓은 화면의 앨범 아트 크기를 창 높이에 맞춥니다. */
const WIDE_CONTROLS_HEIGHT = 440;
const MIN_WIDE_ART = 160;

/** 플레이어를 닫고 그 화면으로 갑니다. 갈 곳이 없으면 글자만 그립니다. */
function StageLink({ href, children }: { href?: Href; children: string }) {
  const label = <AppText tone="onStageMuted" numberOfLines={1} style={href ? styles.link : undefined}>{children}</AppText>;
  if (!href) return <View style={styles.credit}>{label}</View>;
  return (
    <Pressable
      role="link"
      style={styles.credit}
      onPress={() => {
        goBackOr();
        router.push(href);
      }}
    >
      {label}
    </Pressable>
  );
}

export function PlayerPage() {
  const { theme } = useUnistyles();
  // 이 화면은 공용 Screen을 쓰지 않아 본문 표식과 초점 옮기기를 직접 답니다.
  const { ref, nativeID } = useMainRegion();
  const { width, height } = useWindowDimensions();
  const track = useCurrentTrack();
  const playing = usePlayerStore((s) => s.playing);
  const [panel, setPanel] = useState<Panel>('art');
  // 가사를 맞추는 중인 곡입니다. 맞추는 사이 다음 곡으로 넘어가도 바뀌지 않게 곡째로 갖고 있습니다.
  const [syncing, setSyncing] = useState<Track | null>(null);
  // PC 앱에서 작은 창으로 보는 중인지입니다.
  const [mini, setMini] = useState(false);
  const wide = width >= WIDE_LAYOUT_MIN_WIDTH;
  const { text, textMuted, accent } = theme.colors.stage;

  useEffect(() => {
    // 마지막 곡을 지워 재생할 곡이 없어지면 플레이어를 닫습니다.
    if (!track) goBackOr();
  }, [track]);

  // 닫히는 동안 잠깐 빈 바탕만 그립니다.
  if (!track) return <View style={styles.root} />;

  const title = displayTitle(track);
  // 시각을 맞출 수 있는 것은 내 FLAC뿐입니다(카탈로그의 가사는 이미 맞춰져 있음).
  const lyrics = <LyricsPanel key={track.id} lines={track.lyrics} onSync={track.source === 'local' ? () => setSyncing(track) : undefined} />;
  const art = <Disc uri={track.discUri ?? track.artUri} label={`${track.albumTitle} 앨범 아트`} spinning={playing} />;
  // 앨범 아트와 조작부입니다. 넓은 화면의 왼쪽과 좁은 화면 전체에서 같은 내용을 씁니다.
  const artAndControls = (
    <View style={styles.column}>
      {/* 좁은 화면에서는 앨범 아트 자리에 가사와 재생 목록을 바꿔 가며 보여 줍니다. */}
      {(wide || panel === 'art') && (
        <View style={[styles.artFrame, wide && { maxWidth: Math.max(MIN_WIDE_ART, height - WIDE_CONTROLS_HEIGHT) }]}>
          {/* 넓은 화면은 가사가 늘 옆에 보여 누를 필요가 없습니다. */}
          {wide ? art : <Pressable role="button" aria-label="가사 보기" onPress={() => setPanel('lyrics')}>{art}</Pressable>}
        </View>
      )}
      {!wide && panel === 'lyrics' && (
        // 가사를 누르면 앨범 아트로 돌아갑니다. 같은 동작을 아래 버튼이 하므로 보조 기술에서는 뺍니다.
        <Pressable accessible={false} style={styles.panel} onPress={() => setPanel('art')}>
          {lyrics}
        </Pressable>
      )}
      {!wide && panel === 'queue' && <View style={styles.panel}><QueuePanel /></View>}

      <View style={styles.meta}>
        <View style={styles.metaText}>
          <AppText variant="display" tone="onStage" numberOfLines={2} role="heading" aria-level={1} style={styles.title}>{title}</AppText>
          {/* 가수와 앨범은 그 화면으로 가는 링크입니다. 카탈로그에 없는 것(내 FLAC)은 글자로만 보여 줍니다. */}
          <View style={styles.credits}>
            <StageLink href={track.source === 'stream' ? `/artist/${encodeURIComponent(track.artists[0])}` : undefined}>{artistLine(track)}</StageLink>
            <AppText aria-hidden tone="onStageMuted">·</AppText>
            <StageLink href={track.albumId ? `/album/${track.albumId}` : undefined}>{track.albumTitle}</StageLink>
          </View>
          <QualityBadge format={track.format} onStage />
          <OutputBadge format={track.format} />
        </View>
        <TrackActions track={track} color={text} size={26} onLeavePlayer={() => goBackOr()} />
      </View>
      <PlaybackError />
      <SeekBar />
      <TransportControls />
      <VolumeControl />
      {!wide && (
        <View style={styles.tools}>
          <IconButton
            icon="reader-outline"
            label={panel === 'lyrics' ? '가사 닫기' : '가사 보기'}
            // 켜고 끄는 버튼임을 알리고, 이름도 지금 누르면 무엇이 되는지로 바꿉니다.
            aria-pressed={panel === 'lyrics'}
            color={panel === 'lyrics' ? accent : textMuted}
            onPress={() => setPanel(panel === 'lyrics' ? 'art' : 'lyrics')}
          />
          <IconButton
            icon="list"
            label={panel === 'queue' ? '재생 목록 닫기' : '재생 목록 보기'}
            aria-pressed={panel === 'queue'}
            color={panel === 'queue' ? accent : textMuted}
            onPress={() => setPanel(panel === 'queue' ? 'art' : 'queue')}
          />
          {/* 보여 줄 정보가 있는 곡만 곡 정보 버튼을 그립니다. 플레이어를 닫고 곡 정보로 갑니다. */}
          {track.source === 'stream' || track.lyricists.length > 0 ? (
            <IconButton
              icon="information-circle-outline"
              label="곡 정보"
              color={textMuted}
              onPress={() => {
                goBackOr();
                router.push(`/track/${track.id}`);
              }}
            />
          ) : null}
        </View>
      )}
    </View>
  );

  if (mini) {
    return (
      <View ref={ref} role="main" nativeID={nativeID} tabIndex={-1} style={styles.root}>
        <MiniPlayer track={track} onRestore={() => setMini(false)} />
      </View>
    );
  }

  return (
    // 본문 영역입니다. tabIndex={-1}로 코드에서 초점을 줄 수 있게 합니다.
    <View ref={ref} role="main" nativeID={nativeID} tabIndex={-1} style={styles.root}>
      <DotGrid />
      <PageFade>
        <View style={styles.header}>
          <IconButton icon="chevron-down" label="플레이어 닫기" color={text} onPress={() => goBackOr()} />
          {/* 재생 버튼의 이름이 같은 상태를 알려 주므로 꾸밈으로 둡니다. */}
          <View aria-hidden style={styles.state}>
            <StatusDot tone={playing ? 'live' : 'idle'} />
            <AppText variant="label" tone="onStageMuted">{playing ? 'NOW PLAYING' : 'PAUSED'}</AppText>
          </View>
          {/* 잠들기 타이머입니다. 켜져 있으면 멈출 시각을 단추 옆에 보여 줍니다. */}
          <View style={styles.state}>
            {canShrinkWindow() && <IconButton icon="square-outline" label="작은 창으로" size={20} color={text} onPress={() => setMini(true)} />}
            <SleepTimerButton color={text} />
          </View>
        </View>
        {wide ? (
          <View style={styles.wide}>
            <ScrollView style={styles.wideLeft} contentContainerStyle={styles.wideLeftContent}>{artAndControls}</ScrollView>
            <View style={styles.wideRight}>
              <AppText variant="label" tone="onStage" role="heading" aria-level={2} style={styles.panelTitle}>가사</AppText>
              <View style={styles.flex}>{lyrics}</View>
              <AppText variant="label" tone="onStage" role="heading" aria-level={2} style={styles.panelTitle}>재생 목록</AppText>
              <View style={styles.flex}><QueuePanel /></View>
            </View>
          </View>
        ) : (
          <ScrollView contentContainerStyle={styles.narrow}>{artAndControls}</ScrollView>
        )}
      </PageFade>
      {syncing && <LyricsSyncDialog key={syncing.id} track={syncing} onClose={() => setSyncing(null)} />}
    </View>
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  // 상태 표시줄과 홈 표시줄을 피합니다(안전 영역).
  root: { flex: 1, backgroundColor: theme.colors.stage.bg, paddingTop: rt.insets.top, paddingBottom: rt.insets.bottom },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: theme.spacing.sm, paddingRight: theme.spacing.lg },
  state: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm },
  title: { fontSize: { xs: 34, md: 44 }, lineHeight: { xs: 40, md: 50 } },
  flex: { flex: 1, minHeight: 0 },
  panelTitle: { paddingTop: theme.spacing.sm, borderTopWidth: 1, borderTopColor: theme.colors.border },
  column: { width: '100%', maxWidth: 480, alignSelf: 'center', gap: theme.spacing.md },
  artFrame: { width: '100%', maxWidth: 400, alignSelf: 'center' },
  panel: { height: 340 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm },
  metaText: { flex: 1, minWidth: 0, gap: 4 },
  credits: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm },
  // 이름이 길면 한 줄 안에서 줄이고, 누르는 높이는 24px 이상으로 둡니다.
  credit: { flexShrink: 1, minHeight: 28, justifyContent: 'center' },
  link: { textDecorationLine: 'underline' },
  tools: { flexDirection: 'row', justifyContent: 'center', gap: theme.spacing.xl },
  narrow: { flexGrow: 1, justifyContent: 'center', padding: theme.spacing.xl, paddingTop: 0 },
  wide: { flex: 1, minHeight: 0, flexDirection: 'row', gap: theme.spacing.xxl, padding: theme.spacing.xl, paddingTop: 0 },
  wideLeft: { flex: 1, minWidth: 0 },
  wideLeftContent: { flexGrow: 1, justifyContent: 'center' },
  wideRight: { flex: 1, minWidth: 0, gap: theme.spacing.sm },
}));
