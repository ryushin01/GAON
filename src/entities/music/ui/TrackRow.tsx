// 곡 목록의 한 줄입니다. 순위, 앨범 아트, 제목·가수, 음질 배지를 보여 주고 누르면 재생합니다.

import type { ReactNode } from 'react';
import { Pressable, View, useWindowDimensions } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { MONO_FONT, WIDE_LAYOUT_MIN_WIDTH } from '@/shared/config';
import { AlbumArt, AppText, Icon, VisuallyHidden } from '@/shared/ui';

import { artistLine, displayTitle } from '../model/format';
import type { Track } from '../model/types';
import { QualityBadge } from './QualityBadge';
import { RankChange } from './RankChange';

type Props = {
  track: Track;
  rank?: number;
  active?: boolean;
  onPress: () => void;
  /** 앞쪽 슬롯(선택 체크박스)과 뒤쪽 슬롯(좋아요, 더보기)입니다. 엔티티는 기능을 모르므로 자리만 내줍니다. */
  leading?: ReactNode;
  trailing?: ReactNode;
  showArt?: boolean;
  /** false면 이미지를 아직 받지 않습니다. 첫 화면의 중요한 이미지를 먼저 받을 때 씁니다. */
  artReady?: boolean;
  /** 부모가 role="list"일 때만 켭니다. 목록 밖의 listitem은 접근성 오류입니다. */
  listItem?: boolean;
  /** 제목을 어떻게 그릴지 바꿉니다(검색에서 맞은 글자 강조). 주지 않으면 제목 글자를 그대로 씁니다. */
  renderTitle?: (title: string) => ReactNode;
};

export function TrackRow({ track, rank, active = false, onPress, leading, trailing, showArt = true, listItem = false, artReady = true, renderTitle }: Props) {
  const { theme } = useUnistyles();
  const { width } = useWindowDimensions();
  const title = displayTitle(track);
  const artists = artistLine(track);
  return (
    // 줄 전체는 누르는 요소가 아닙니다. 체크박스·재생·좋아요처럼 누르는 요소가 여러 개라 버튼 안에 버튼을 넣지 않습니다.
    <View role={listItem ? 'listitem' : undefined} style={[styles.row, active && styles.rowActive]}>
      {leading ? <View style={[styles.leading, rank != null && styles.leadingByRank]}>{leading}</View> : null}
      {/* `!= null`은 null과 undefined를 함께 거릅니다. 순위 0도 숫자로 통과합니다. */}
      {rank != null && (
        <View style={styles.rankBox}>
          <AppText style={styles.rank}>{rank}</AppText>
          <RankChange change={track.rankChange} isNew={track.isNew} />
        </View>
      )}
      <Pressable
        // 이 영역을 누르면 재생합니다. aria-current로 지금 재생 중인 곡임을 알립니다.
        role="button"
        aria-current={active || undefined}
        onPress={onPress}
        style={({ pressed }) => [styles.main, pressed && styles.pressed]}
      >
        {/* 좁은 화면에서는 앨범 아트를 조금 줄입니다. */}
        {showArt && <AlbumArt uri={artReady ? track.artUri : undefined} size={width < WIDE_LAYOUT_MIN_WIDTH ? 44 : 52} />}
        <View style={styles.text}>
          <View style={styles.titleRow}>
            {/* 색만으로 구분하지 않도록 재생 중 표시(스피커 아이콘)를 함께 보여 줍니다. */}
            {active && <Icon aria-hidden name="volume-high" size={16} color={theme.colors.primary} />}
            <AppText variant="subheading" tone={active ? 'primary' : 'default'} numberOfLines={1} style={styles.title}>{renderTitle ? renderTitle(title) : title}</AppText>
          </View>
          <AppText variant="caption" tone="muted" numberOfLines={1}>{artists} · {track.albumTitle}</AppText>
          <QualityBadge format={track.format} compact />
          {/* 버튼 이름 끝에 "재생"을 붙여 화면 낭독기가 "제목, 가수…, 재생, 버튼"으로 읽게 합니다. */}
          <VisuallyHidden>재생</VisuallyHidden>
        </View>
      </Pressable>
      {trailing ? <View style={styles.trailing}>{trailing}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center', minHeight: 72, marginHorizontal: theme.spacing.lg, gap: theme.spacing.xs, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  // 좁은 화면에서는 바탕을 좌우 8px 넓혀, 가장자리로 옮긴 체크박스와 더보기 아이콘이 바탕 끝에 붙어 보이지 않게 합니다.
  rowActive: { backgroundColor: theme.colors.primaryMuted, marginHorizontal: { xs: theme.spacing.sm, sm: theme.spacing.lg }, paddingHorizontal: { xs: theme.spacing.sm, sm: 0 } },
  // 좁은 화면에서 제목 칸을 넓힙니다. 44px 누르는 영역은 그대로 두고, 아이콘 둘레의 빈 자리만 화면 여백과 순위·제목 쪽으로 겹칩니다.
  leading: { marginLeft: { xs: -theme.spacing.sm, sm: 0 } },
  leadingByRank: { marginRight: { xs: -theme.spacing.sm, sm: 0 } },
  trailing: { marginLeft: { xs: -theme.spacing.sm, sm: 0 }, marginRight: { xs: -theme.spacing.md, sm: 0 } },
  // 순위는 누르는 요소가 아니라, 겹쳐 놓인 체크박스가 끝까지 눌리게 누름을 통과시킵니다.
  rankBox: { width: { xs: 34, md: 44 }, alignItems: 'center', pointerEvents: 'none' },
  // 좁은 칸에서도 세 자리 순위가 넘치지 않게 합니다. tabular-nums는 숫자 너비를 똑같이 맞춥니다.
  rank: { textAlign: 'center', color: theme.colors.text, fontFamily: MONO_FONT, fontSize: { xs: 15, md: 17 }, lineHeight: 22, fontWeight: '700', fontVariant: ['tabular-nums'] },
  main: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: { xs: theme.spacing.sm, md: theme.spacing.md }, paddingVertical: theme.spacing.sm, paddingHorizontal: { xs: 0, md: theme.spacing.xs } },
  text: { flex: 1, minWidth: 0, gap: 2 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.xs },
  title: { flexShrink: 1 },
  pressed: { opacity: 0.6 },
}));
