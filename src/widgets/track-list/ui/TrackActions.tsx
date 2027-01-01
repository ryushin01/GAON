// 곡 줄 오른쪽의 좋아요와 더보기(⋮) 메뉴입니다.

import { router, type Href } from 'expo-router';
import { useState } from 'react';
import { Modal, Pressable, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { displayTitle, type Track } from '@/entities/music';
import { AddToPlaylistDialog } from './AddToPlaylistDialog';
import { addToQueue, playNext } from '@/features/player';
import { useOfflineMenuItem } from '@/features/save-offline';
import { LikeButton } from '@/features/toggle-like';
import { AppText, IconButton } from '@/shared/ui';

// 메뉴 항목 하나입니다. extra로 화면마다 항목을 더할 수 있습니다(보관함의 "삭제" 등).
type Item = { label: string; onPress: () => void };
type Props = {
  track: Track;
  extra?: Item[];
  /** 지금 듣는 곡의 메뉴(플레이어 화면)입니다. 재생 목록에 넣는 항목을 빼고, 다른 화면으로 가기 전에 이 함수로 플레이어를 닫습니다. */
  onLeavePlayer?: () => void;
  color?: string;
  size?: number;
};

const ADD_LABEL = '플레이리스트에 담기';

/**
 * 열린 메뉴의 내용입니다. 메뉴를 연 동안만 그려, 오프라인 저장 상태를 곡 목록의 행마다 구독하지 않으면서도
 * 메뉴를 연 사이에 저장이 끝나면 항목이 바뀝니다.
 */
function TrackMenu({ track, title, items, onClose }: { track: Track; title: string; items: Item[]; onClose: () => void }) {
  const offline = useOfflineMenuItem(track);
  // 오프라인 저장 항목은 플레이리스트에 담기 바로 뒤에 둡니다.
  const after = items.findIndex((item) => item.label === ADD_LABEL) + 1;
  const all = offline ? [...items.slice(0, after), offline, ...items.slice(after)] : items;
  return (
    <View style={styles.backdrop}>
      <View style={styles.menu}>
        <AppText variant="subheading" numberOfLines={1} style={styles.menuTitle}>{title}</AppText>
        {all.map((item) => (
          <Pressable
            key={item.label}
            role="button"
            style={styles.item}
            onPress={() => {
              // 메뉴를 먼저 닫고 동작을 실행합니다. 동작이 다른 창을 열 때 두 창이 겹치지 않게 합니다.
              onClose();
              item.onPress();
            }}
          >
            <AppText>{item.label}</AppText>
          </Pressable>
        ))}
        <Pressable role="button" style={styles.item} onPress={onClose}>
          <AppText tone="muted">닫기</AppText>
        </Pressable>
      </View>
    </View>
  );
}

export function TrackActions({ track, extra = [], onLeavePlayer, color, size }: Props) {
  const { theme } = useUnistyles();
  // 메뉴와 담기 창이 열렸는지입니다. 줄마다 따로 갖습니다.
  const [menu, setMenu] = useState(false);
  const [dialog, setDialog] = useState(false);
  const title = displayTitle(track);

  const go = (href: Href) => {
    onLeavePlayer?.();
    router.push(href);
  };

  // 조건에 따라 항목을 넣고 뺍니다. `...(조건 ? [항목] : [])`은 조건이 참일 때만 배열에 끼워 넣는 흔한 방법입니다.
  const items: Item[] = [
    // 지금 듣는 곡 바로 뒤에 끼워 넣습니다(아래 항목은 목록 맨 끝에 더함).
    ...(onLeavePlayer
      ? []
      : [
          { label: '바로 다음에 재생', onPress: () => void playNext(track) },
          { label: '다음에 듣기 목록에 추가', onPress: () => void addToQueue([track]) },
        ]),
    { label: ADD_LABEL, onPress: () => setDialog(true) },
    { label: '곡 정보', onPress: () => go(`/track/${track.id}`) },
    ...(track.albumId ? [{ label: '앨범으로 이동', onPress: () => go(`/album/${track.albumId}`) }] : []),
    // 가수 이름은 주소에 들어가므로 encodeURIComponent로 한글·빈칸을 안전한 글자로 바꿉니다.
    ...(track.source === 'stream' ? [{ label: '가수 정보', onPress: () => go(`/artist/${encodeURIComponent(track.artists[0])}`) }] : []),
    ...extra,
  ];

  return (
    <View style={styles.row}>
      <LikeButton trackId={track.id} title={title} color={color} size={size} />
      {/* 줄마다 같은 "더보기" 버튼이 있으므로 이름에 곡 제목을 넣어 구분합니다. */}
      <IconButton icon="ellipsis-vertical" label={`${title} 더보기`} size={size ?? 20} color={color ?? theme.colors.textMuted} onPress={() => setMenu(true)} />
      <Modal aria-label={`${title} 메뉴`} visible={menu} transparent animationType="fade" onRequestClose={() => setMenu(false)}>
        <TrackMenu track={track} title={title} items={items} onClose={() => setMenu(false)} />
      </Modal>
      <AddToPlaylistDialog visible={dialog} trackIds={[track.id]} onClose={() => setDialog(false)} />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center' },
  backdrop: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: theme.spacing.lg, backgroundColor: 'rgba(10, 10, 10, 0.55)' },
  menu: { width: '100%', maxWidth: 360, padding: theme.spacing.sm, backgroundColor: theme.colors.panel, borderWidth: 1, borderColor: theme.colors.border },
  menuTitle: { padding: theme.spacing.md },
  item: { minHeight: 48, justifyContent: 'center', paddingHorizontal: theme.spacing.md },
}));
