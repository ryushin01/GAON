// 앨범 상세 화면입니다. 위에는 앨범 정보와 디스크, 아래에는 수록곡 목록이 있습니다.

import { router, useLocalSearchParams } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { useCatalog, type Track } from '@/entities/music';
import { formatDate, goBackOr } from '@/shared/lib';
import { AppText, Disc, IconButton, MetaRow, RefreshButton, Screen, ScreenHeader, StateView, useRefresh } from '@/shared/ui';
import { TrackList } from '@/widgets/track-list';

export function AlbumPage() {
  // 주소(`/album/앨범id`)의 id 자리 값을 읽습니다. 파일 이름이 [id].tsx라서 이름이 id입니다.
  const { id } = useLocalSearchParams<{ id: string }>();
  // 카탈로그를 구독합니다. isPending은 아직 한 번도 받지 못한 상태입니다.
  const { data: catalog, isPending, refetch } = useCatalog();
  // 당김과 맨 위의 새로 고침 버튼이 같은 동작을 씁니다.
  const refresh = useRefresh(refetch);
  // Map에서 id로 바로 찾습니다. 카탈로그가 아직 없으면 `?.` 덕분에 undefined가 됩니다.
  const album = catalog?.albumsById.get(id);
  // 앨범의 곡 id를 곡 정보로 바꿉니다. 카탈로그에서 찾지 못한 곡은 거릅니다. 재료가 바뀔 때만 다시 계산합니다.
  const tracks = useMemo(
    () => (album ? album.trackIds.map((t) => catalog?.tracksById.get(t)).filter((t): t is Track => Boolean(t)) : []),
    [album, catalog],
  );

  // 훅을 모두 부른 뒤에 상태별 화면을 일찍 돌려줍니다(불러오는 중 → 없음 → 정상).
  if (isPending) return <Screen><StateView loading /></Screen>;
  if (!album) {
    return (
      <Screen>
        <ScreenHeader eyebrow="GAON / ALBUM" title="앨범" back />
        <StateView title="앨범을 찾을 수 없습니다" />
      </Screen>
    );
  }

  return (
    // 목록(FlatList)이 스스로 스크롤하므로 Screen의 스크롤은 끕니다. 스크롤 영역이 겹치면 목록 가상화가 동작하지 않습니다.
    <Screen scroll={false}>
      <TrackList
        tracks={tracks}
        refresh={refresh}
        // 앨범 정보는 목록의 머리말로 넣어 곡과 함께 스크롤되게 합니다.
        header={
          <View>
            <View style={styles.back}>
              <IconButton icon="chevron-back" label="뒤로" onPress={() => goBackOr()} />
              <RefreshButton refresh={refresh} />
            </View>
            <AppText variant="label" tone="muted" style={styles.eyebrow}>{`GAON / ALBUM / ${album.albumType}`}</AppText>
            {/* 화면의 가장 큰 제목(1단계)입니다. */}
            <AppText variant="display" role="heading" aria-level={1} style={styles.title}>{album.title}</AppText>
            <View style={styles.info}>
              <MetaRow label="가수">
                {album.artists.map((name) => (
                  // 가수 이름은 가수 화면으로 가는 링크입니다. 주소에 넣을 이름은 encodeURIComponent로 안전한 글자로 바꿉니다.
                  <Pressable key={name} role="link" style={styles.artist} onPress={() => router.push(`/artist/${encodeURIComponent(name)}`)}>
                    <AppText>{name}</AppText>
                  </Pressable>
                ))}
              </MetaRow>
              <MetaRow label="유형">{album.albumType}</MetaRow>
              <MetaRow label="발매일">{formatDate(album.released)}</MetaRow>
              <MetaRow label="장르">{album.genre}</MetaRow>
              <MetaRow label="기획사">{album.agency}</MetaRow>
            </View>
            <View style={styles.art}>
              {/* 여기서는 디스크가 앨범을 대표하는 그림이라 대체 텍스트(label)를 줍니다. */}
              <Disc uri={album.discUri ?? album.artUri} label={`${album.title} 앨범 아트`} />
            </View>
          </View>
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create((theme) => ({
  back: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: theme.spacing.sm },
  eyebrow: { paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.sm },
  title: { paddingHorizontal: theme.spacing.lg, paddingBottom: theme.spacing.md },
  info: { paddingHorizontal: theme.spacing.lg },
  art: { width: '100%', maxWidth: 320, alignSelf: 'center', paddingHorizontal: theme.spacing.xl, paddingVertical: theme.spacing.xl },
  // 표 행 높이를 지키면서 누르는 영역은 44px 이상으로 둡니다(음수 여백으로 위아래를 겹침).
  artist: { minHeight: 44, justifyContent: 'center', marginVertical: -11 },
}));
