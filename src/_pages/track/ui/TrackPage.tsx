// 곡 정보 화면입니다. 디스크, 제목, 상세 정보, 참여 정보, 가사를 보여 줍니다.

import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { artistLine, displayTitle, QualityBadge, useCatalog } from '@/entities/music';
import { playTracks } from '@/features/player';
import { LikeButton } from '@/features/toggle-like';
import { formatCount, formatDate, formatFileSize, formatTime } from '@/shared/lib';
import { AppButton, AppText, Disc, MetaRow, RefreshButton, Screen, ScreenHeader, Section, StateView, useRefresh } from '@/shared/ui';
import { useTrackLookup } from '@/widgets/track-list';

// 값이 있을 때만 그리는 정보 행입니다. 빈 값의 행이 표에 남지 않게 합니다.
function Row({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return <MetaRow label={label}>{value}</MetaRow>;
}

export function TrackPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { isPending, refetch } = useCatalog();
  // 당김과 제목 줄의 새로 고침 버튼이 같은 동작을 씁니다.
  const refresh = useRefresh(refetch);
  // 카탈로그 곡뿐 아니라 내 FLAC과 오프라인 저장한 곡도 id로 찾습니다.
  const { find } = useTrackLookup();
  const track = find(id);

  // 찾지 못했을 때: 카탈로그를 아직 받는 중이면 기다리고, 다 받았는데도 없으면 없다고 알립니다.
  if (!track) {
    return (
      <Screen>
        <ScreenHeader eyebrow="GAON / TRACK" title="곡 정보" back />
        {isPending ? <StateView loading /> : <StateView title="곡을 찾을 수 없습니다" />}
      </Screen>
    );
  }
  const title = displayTitle(track);

  return (
    <Screen refresh={refresh}>
      <ScreenHeader eyebrow="GAON / TRACK" title="곡 정보" back trailing={<RefreshButton refresh={refresh} />} />
      <View style={styles.summary}>
        <View style={styles.art}><Disc uri={track.discUri ?? track.artUri} label={`${track.albumTitle} 앨범 아트`} /></View>
        {/* 화면 제목("곡 정보")이 1단계이므로 곡 제목은 2단계입니다. */}
        <AppText variant="display" role="heading" aria-level={2} style={styles.centered}>{title}</AppText>
        <AppText tone="muted" style={styles.centered}>{artistLine(track)}</AppText>
        <View style={styles.badge}><QualityBadge format={track.format} /></View>
        <View style={styles.actions}>
          <AppButton label="듣기" icon="play" onPress={() => void playTracks([track])} />
          <LikeButton trackId={track.id} title={title} />
        </View>
      </View>

      <Section eyebrow="METADATA" title="상세 정보">
        <View style={styles.info}>
          {/* 앨범이 카탈로그에 있으면 앨범 화면으로 가는 링크로, 없으면(내 FLAC) 글자로만 보여 줍니다. */}
          {track.albumId ? (
            <MetaRow label="앨범">
              <Pressable role="link" style={styles.link} onPress={() => router.push(`/album/${track.albumId}`)}>
                <AppText style={styles.linkText}>{track.albumTitle}</AppText>
              </Pressable>
            </MetaRow>
          ) : (
            <Row label="앨범" value={track.albumTitle} />
          )}
          <Row label="피처링" value={track.featuring.join(', ')} />
          <Row label="발매일" value={formatDate(track.released)} />
          <Row label="장르" value={track.genre} />
          <Row label="트랙 번호" value={track.trackNumber ? `${track.trackNumber}번${track.isTitleTrack ? ' (타이틀)' : ''}` : undefined} />
          <Row label="재생 시간" value={formatTime(track.durationSec)} />
          <Row label="파일 크기" value={track.fileSize ? formatFileSize(track.fileSize) : undefined} />
          <Row label="좋아요" value={track.likes != null ? formatCount(track.likes) : undefined} />
        </View>
      </Section>

      {/* 참여 정보와 가사는 있을 때만 구역을 그립니다. */}
      {(track.lyricists.length > 0 || track.composers.length > 0 || track.arrangers.length > 0) && (
        <Section eyebrow="CREDITS" title="참여 정보">
          <View style={styles.info}>
            <Row label="작사" value={track.lyricists.join(', ')} />
            <Row label="작곡" value={track.composers.join(', ')} />
            <Row label="편곡" value={track.arrangers.join(', ')} />
          </View>
        </Section>
      )}

      {track.lyrics.length > 0 && (
        <Section eyebrow="LYRICS" title="가사">
          <View style={styles.lyrics}>
            {track.lyrics.map((line, i) => (
              <AppText key={`${i}-${line.text}`}>{line.text}</AppText>
            ))}
          </View>
        </Section>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create((theme) => ({
  summary: { alignItems: 'center', gap: theme.spacing.sm, padding: theme.spacing.lg },
  art: { width: '100%', maxWidth: 280, paddingBottom: theme.spacing.md },
  centered: { textAlign: 'center' },
  actions: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm, marginTop: theme.spacing.xs },
  badge: { alignSelf: 'center' },
  // 구역 제목의 선과 첫 행의 선이 겹쳐 한 줄로 보이게 합니다.
  info: { paddingHorizontal: theme.spacing.lg, marginTop: -(theme.spacing.lg + 1) },
  lyrics: { gap: theme.spacing.sm, marginHorizontal: theme.spacing.lg, paddingLeft: theme.spacing.md, borderLeftWidth: 1, borderLeftColor: theme.colors.border },
  link: { minHeight: 44, justifyContent: 'center', marginVertical: -11 },
  linkText: { textDecorationLine: 'underline' },
}));
