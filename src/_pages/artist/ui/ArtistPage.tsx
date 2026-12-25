// 가수 상세 화면입니다. 가수 소개, 앨범, 참여한 곡을 보여 줍니다.

import { router, useLocalSearchParams } from 'expo-router';
import { useMemo } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { AlbumCard, useCatalog } from '@/entities/music';
import { AppText, Rail, RefreshButton, Screen, ScreenHeader, Section, StateView, useRefresh } from '@/shared/ui';
import { TrackList } from '@/widgets/track-list';

export function ArtistPage() {
  const params = useLocalSearchParams<{ name: string }>();
  // 주소에 넣을 때 바꿨던 이름을 원래 글자로 되돌립니다.
  const name = decodeURIComponent(params.name ?? '');
  const { data: catalog, isPending, refetch } = useCatalog();
  // 당김과 제목 줄의 새로 고침 버튼이 같은 동작을 씁니다.
  const refresh = useRefresh(refetch);
  const artist = catalog?.artists.find((a) => a.name === name);
  // 이 가수의 앨범과 곡을 카탈로그에서 걸러 냅니다. 카탈로그가 없으면 빈 배열입니다.
  const albums = useMemo(() => catalog?.albums.filter((a) => a.artists.includes(name)) ?? [], [catalog, name]);
  // 피처링으로 참여한 곡도 함께 보여 줍니다.
  const tracks = useMemo(
    () => catalog?.tracks.filter((t) => t.artists.includes(name) || t.featuring.includes(name)) ?? [],
    [catalog, name],
  );

  if (isPending) return <Screen><StateView loading /></Screen>;
  if (!artist) {
    return (
      <Screen>
        <ScreenHeader eyebrow="GAON / ARTIST" title="가수" back />
        <StateView title="가수를 찾을 수 없습니다" />
      </Screen>
    );
  }

  return (
    <Screen scroll={false}>
      <TrackList
        tracks={tracks}
        refresh={refresh}
        header={
          <View>
            {/* 머리말 아래에 소개, 앨범 레일, "곡" 제목을 두고 그 아래로 곡 목록이 이어집니다. */}
            <ScreenHeader eyebrow="GAON / ARTIST" title={artist.name} back trailing={<RefreshButton refresh={refresh} />} />
            <AppText tone="muted" style={styles.role}>{artist.role}</AppText>
            <Section eyebrow="DISCOGRAPHY" title="앨범">
              <Rail>
                {albums.map((album) => (
                  <AlbumCard key={album.id} album={album} size={130} onPress={() => router.push(`/album/${album.id}`)} />
                ))}
              </Rail>
            </Section>
            <View style={styles.headingRow}>
              <View aria-hidden style={styles.mark} />
              <AppText variant="heading" role="heading" aria-level={2}>곡</AppText>
            </View>
          </View>
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create((theme) => ({
  role: { paddingHorizontal: theme.spacing.lg },
  headingRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm, marginHorizontal: theme.spacing.lg, marginTop: theme.spacing.xl, paddingBottom: theme.spacing.sm, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  mark: { width: 8, height: 8, backgroundColor: theme.colors.text },
}));
