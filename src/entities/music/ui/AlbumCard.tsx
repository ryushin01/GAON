// 앨범 한 장을 디스크와 글자로 보여 주는 카드입니다. 누르면 앨범 화면으로 갑니다.

import { Pressable, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { formatDate } from '@/shared/lib';
import { AppText, Disc, VisuallyHidden } from '@/shared/ui';

import type { Album } from '../model/types';

type Props = {
  album: Album;
  size?: number;
  onPress: () => void;
  /** false면 이미지를 아직 받지 않습니다. 첫 화면의 중요한 이미지를 먼저 받을 때 씁니다. */
  artReady?: boolean;
};

// 화면 이동은 부모가 정하도록 onPress로 받습니다. 엔티티는 "어디로 가는지" 모릅니다.
export function AlbumCard({ album, size = 196, onPress, artReady = true }: Props) {
  const artists = album.artists.join(', ');
  return (
    <Pressable
      // 다른 화면으로 가는 것이라 링크 역할입니다. 이름은 안의 글자(제목, 가수)에서 나옵니다.
      role="link"
      onPress={onPress}
      style={({ pressed }) => [styles.card, { width: size }, pressed && styles.pressed]}
    >
      {/* CD 라벨이 있으면 라벨을, 없으면 커버를 디스크에 입힙니다. */}
      <Disc uri={artReady ? (album.discUri ?? album.artUri) : undefined} size={size} />
      <View style={styles.text}>
        {/* 유형과 발매 연도는 눈으로 보는 줄임 표기라 숨기고, 아래 VisuallyHidden으로 풀어 쓴 글을 대신 읽게 합니다. */}
        <AppText variant="label" tone="muted" aria-hidden numberOfLines={1}>{`${album.albumType} · ${album.released.slice(0, 4)}`}</AppText>
        <AppText variant="subheading" numberOfLines={1}>{album.title}</AppText>
        <AppText variant="caption" tone="muted" numberOfLines={1}>{artists}</AppText>
        <VisuallyHidden>앨범, {formatDate(album.released)} 발매</VisuallyHidden>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create((theme) => ({
  card: { gap: theme.spacing.sm },
  text: { gap: 2, paddingTop: theme.spacing.sm, borderTopWidth: 1, borderTopColor: theme.colors.border },
  pressed: { opacity: 0.7 },
}));
