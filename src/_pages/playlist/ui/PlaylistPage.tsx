// 플레이리스트 상세 화면입니다. 담은 곡을 듣고, 빼고, 통째로 지울 수 있습니다.

import { useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { useLibraryStore } from '@/entities/library';
import { SaveOfflineButton } from '@/features/save-offline';
import { goBackOr } from '@/shared/lib';
import { AppButton, ConfirmDialog, Screen, ScreenHeader, StateView } from '@/shared/ui';
import { TrackList, useTrackLookup } from '@/widgets/track-list';

export function PlaylistPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  // 주소의 id로 플레이리스트를 찾아 구독합니다.
  const playlist = useLibraryStore((s) => s.playlists.find((p) => p.id === id));
  const removeFromPlaylist = useLibraryStore((s) => s.removeFromPlaylist);
  const deletePlaylist = useLibraryStore((s) => s.deletePlaylist);
  const { resolve } = useTrackLookup();
  // 삭제 확인 창이 열렸는지입니다.
  const [confirming, setConfirming] = useState(false);
  const tracks = useMemo(() => (playlist ? resolve(playlist.trackIds) : []), [playlist, resolve]);

  // 지웠거나 없는 id면 안내를 보여 줍니다.
  if (!playlist) {
    return (
      <Screen>
        <ScreenHeader title="플레이리스트" back />
        <StateView title="플레이리스트를 찾을 수 없습니다" />
      </Screen>
    );
  }

  return (
    <Screen scroll={false}>
      <TrackList
        tracks={tracks}
        // 곡의 더보기 메뉴에 "플레이리스트에서 빼기"를 더합니다.
        extraActions={(t) => [{ label: '플레이리스트에서 빼기', onPress: () => removeFromPlaylist(playlist.id, t.id) }]}
        header={
          <View>
            <ScreenHeader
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
            <SaveOfflineButton tracks={tracks} style={styles.pane} />
          </View>
        }
        empty={<StateView title="담은 곡이 없습니다" description="곡 메뉴의 '플레이리스트에 담기'로 추가해 보세요." />}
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
}));
