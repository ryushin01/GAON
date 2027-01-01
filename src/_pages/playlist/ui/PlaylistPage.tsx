// 플레이리스트 상세 화면입니다. 담은 곡을 듣고, 빼고, 통째로 지울 수 있습니다.

import { useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { useLibraryStore } from '@/entities/library';
import { useCatalog } from '@/entities/music';
import { SaveOfflineButton } from '@/features/save-offline';
import { goBackOr } from '@/shared/lib';
import { AppButton, ConfirmDialog, RefreshButton, Screen, ScreenHeader, StateView, useRefresh } from '@/shared/ui';
import { TrackList, useTrackArrange, useTrackLookup } from '@/widgets/track-list';

import { swapPlaylistTracks } from '../model/playlistEdits';
import { RenamePlaylistDialog } from './RenamePlaylistDialog';

// 시각 기록이 없는 옛 플레이리스트에 씁니다. 그릴 때마다 새 객체를 만들지 않게 밖에 둡니다.
const NO_STAMPS = {};

export function PlaylistPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  // 주소의 id로 플레이리스트를 찾아 구독합니다.
  const playlist = useLibraryStore((s) => s.playlists.find((p) => p.id === id));
  const removeFromPlaylist = useLibraryStore((s) => s.removeFromPlaylist);
  const deletePlaylist = useLibraryStore((s) => s.deletePlaylist);
  const renamePlaylist = useLibraryStore((s) => s.renamePlaylist);
  const { resolve } = useTrackLookup();
  // 담은 곡의 정보는 카탈로그에서 오므로, 새로 고침은 카탈로그를 다시 받습니다.
  const refresh = useRefresh(useCatalog().refetch);
  // 삭제 확인 창이 열렸는지입니다.
  const [confirming, setConfirming] = useState(false);
  // 이름 바꾸기 창이 열려 있는지입니다.
  const [renaming, setRenaming] = useState(false);
  const saved = useMemo(() => (playlist ? resolve(playlist.trackIds) : []), [playlist, resolve]);
  const { tracks, controls, arranged } = useTrackArrange(saved, '담은 순서', playlist?.trackAddedAt ?? NO_STAMPS);

  // 지웠거나 없는 id면 안내를 보여 줍니다.
  if (!playlist) {
    return (
      <Screen>
        <ScreenHeader eyebrow="GAON / PLAYLIST" title="플레이리스트" back />
        <StateView title="플레이리스트를 찾을 수 없습니다" />
      </Screen>
    );
  }

  return (
    <Screen scroll={false}>
      <TrackList
        tracks={tracks}
        refresh={refresh}
        // 곡의 더보기 메뉴에 "플레이리스트에서 빼기"를 더합니다.
        extraActions={(t) => {
          // 이 곡이 화면의 몇 번째 줄인지 찾아, 바로 위·아래 곡과 자리를 바꾸는 항목을 만듭니다. 맨 위·맨 아래에서는 그 방향 항목을 빼 둡니다.
          // 정렬하거나 걸러 보는 중에는 보이는 이웃이 저장된 이웃이 아니어서 옮기기를 두지 않습니다.
          const at = tracks.findIndex((x) => x.id === t.id);
          const above = arranged ? undefined : tracks[at - 1];
          const below = arranged ? undefined : tracks[at + 1];
          return [
            ...(above ? [{ label: '위로 옮기기', onPress: () => swapPlaylistTracks(playlist.id, t.id, above.id) }] : []),
            ...(below ? [{ label: '아래로 옮기기', onPress: () => swapPlaylistTracks(playlist.id, t.id, below.id) }] : []),
            { label: '플레이리스트에서 빼기', onPress: () => removeFromPlaylist(playlist.id, t.id) },
          ];
        }}
        header={
          <View>
            <ScreenHeader
              eyebrow="GAON / PLAYLIST"
              title={playlist.name}
              back
              trailing={
                <AppButton
                  label="삭제"
                  variant="secondary"
                  onPress={() => setConfirming(true)}
                />
              }
            />
            {/* 이름 바꾸기는 제목 줄이 아니라 그 아래에 둡니다. 좁은 화면에서 제목이 버튼에 밀려 잘리지 않게 하려는 것입니다. */}
            <View style={styles.tools}>
              <AppButton label="이름 바꾸기" variant="secondary" onPress={() => setRenaming(true)} />
              <RefreshButton refresh={refresh} />
            </View>
            <SaveOfflineButton tracks={saved} style={styles.pane} />
            {controls}
          </View>
        }
        empty={<StateView title="담은 곡이 없습니다" description="곡 메뉴의 '플레이리스트에 담기'로 추가해 보세요." />}
      />
      <RenamePlaylistDialog
        visible={renaming}
        name={playlist.name}
        onCancel={() => setRenaming(false)}
        onRename={(name) => {
          setRenaming(false);
          renamePlaylist(playlist.id, name);
        }}
      />
      <ConfirmDialog
        visible={confirming}
        title={`${playlist.name} 삭제`}
        description="플레이리스트를 지웁니다. 담겨 있던 곡은 그대로 들을 수 있습니다."
        confirmLabel="삭제"
        onCancel={() => setConfirming(false)}
        onConfirm={() => {
          setConfirming(false);
          deletePlaylist(playlist.id);
          // 주소로 바로 들어오면 돌아갈 화면이 없습니다. 그때는 보관함으로 갑니다.
          goBackOr('/library');
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create((theme) => ({
  pane: { paddingHorizontal: theme.spacing.lg, paddingBottom: theme.spacing.sm },
  // 버튼이 줄 전체로 늘어나지 않고 왼쪽에 제 크기로 놓이게 합니다.
  tools: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: theme.spacing.lg, paddingVertical: theme.spacing.sm },
}));
