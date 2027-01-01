// 보관함 화면입니다. 좋아요·최근 재생·플레이리스트·내 FLAC·오프라인 다섯 탭이 있습니다.

import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { deleteLocalFile, isFolderTrack, useLibraryStore, useLocalTracks } from '@/entities/library';
import { totalFileSize, useCatalog, type Track } from '@/entities/music';
import { usePlaylistNameField } from '@/features/create-playlist';
import { EditLocalTrackDialog, ImportFlacButton, MusicFolderPanel } from '@/features/import-local';
import { forgetTrack, updateTrackInfo } from '@/features/player';
import { removeOffline, SaveOfflineButton } from '@/features/save-offline';
import { formatFileSize } from '@/shared/lib';
import { AppButton, AppText, Chip, ChoiceButton, ConfirmDialog, FieldError, IconButton, RefreshButton, Screen, ScreenHeader, StateView, useRefresh } from '@/shared/ui';
import { TrackList, useTrackArrange, useTrackLookup } from '@/widgets/track-list';

// 탭의 이름과 보이는 글자입니다.
type Tab = 'liked' | 'recent' | 'top' | 'playlists' | 'local' | 'offline';
// 많이 들은 곡 탭에 보여 줄 곡 수의 한도입니다.
const TOP_LIMIT = 50;
const TABS: { id: Tab; label: string }[] = [
  { id: 'liked', label: '좋아요' },
  { id: 'recent', label: '최근 재생' },
  { id: 'top', label: '많이 들은 곡' },
  { id: 'playlists', label: '플레이리스트' },
  { id: 'local', label: '내 FLAC' },
  { id: 'offline', label: '오프라인' },
];

// 탭마다 곡이 없을 때 보여 줄 안내입니다. 플레이리스트 탭은 곡 목록이 아니라서 Exclude로 뺐습니다.
const EMPTY: Record<Exclude<Tab, 'playlists'>, { title: string; description: string }> = {
  liked: { title: '좋아요한 곡이 없습니다', description: '곡 목록에서 마음에 드는 곡을 찾아보세요.' },
  recent: { title: '최근 들은 곡이 없습니다', description: '곡 목록에서 마음에 드는 곡을 찾아보세요.' },
  top: { title: '아직 들은 곡이 없습니다', description: '곡 목록에서 마음에 드는 곡을 찾아보세요.' },
  local: { title: '가져온 FLAC이 없습니다', description: '위 버튼으로 기기에 있는 FLAC 파일을 가져오세요.' },
  offline: { title: '오프라인으로 저장한 곡이 없습니다', description: '좋아요 탭이나 플레이리스트에서 오프라인 저장을 누르면 인터넷 없이 들을 수 있습니다.' },
};

// 플레이리스트 목록의 순서입니다.
type PlaylistOrder = 'created' | 'updated' | 'name';
const PLAYLIST_ORDERS: { value: PlaylistOrder; label: string }[] = [
  { value: 'created', label: '최근 만든 순' },
  { value: 'updated', label: '최근 고친 순' },
  { value: 'name', label: '가나다순' },
];

// 플레이리스트 탭의 내용입니다. 이름을 입력해 만들고, 목록에서 고르면 그 화면으로 갑니다.
function Playlists() {
  const saved = useLibraryStore((s) => s.playlists);
  const [order, setOrder] = useState<PlaylistOrder>('created');
  const playlists = useMemo(() => {
    if (order === 'name') return [...saved].sort((a, b) => a.name.localeCompare(b.name, 'ko'));
    // 고친 시각이 없는 옛 기록은 만든 시각으로 견줍니다.
    if (order === 'updated') return [...saved].sort((a, b) => (b.updatedAt ?? b.createdAt) - (a.updatedAt ?? a.createdAt));
    return saved;
  }, [saved, order]);
  const field = usePlaylistNameField();
  const create = () => {
    field.create();
  };
  return (
    <View style={styles.pane}>
      {/* 보이는 레이블입니다. 입력 칸에는 같은 글이 aria-label로 달려 있어 여기서는 숨깁니다(두 번 읽지 않게). */}
      <AppText variant="label" tone="muted" aria-hidden>새 플레이리스트 이름</AppText>
      <View style={styles.form}>
        {/* Enter(onSubmitEditing)로도, 버튼으로도 만들 수 있습니다. */}
        <TextInput aria-label="새 플레이리스트 이름" {...field.inputProps} onSubmitEditing={create} style={styles.input} />
        <AppButton label="만들기" onPress={create} />
      </View>
      <FieldError id={field.errorId} message={field.error} />
      {saved.length > 1 && (
        <View style={styles.actions}>
          <ChoiceButton name="정렬" value={order} choices={PLAYLIST_ORDERS} onChange={setOrder} />
        </View>
      )}
      <View role="list">
        {playlists.map((p) => (
          <View role="listitem" key={p.id}>
            <Pressable role="link" style={styles.playlist} onPress={() => router.push(`/playlist/${p.id}`)}>
              <AppText variant="subheading" numberOfLines={1} style={styles.flex}>{p.name}</AppText>
              <AppText variant="caption" tone="muted">{p.trackIds.length}곡</AppText>
            </Pressable>
          </View>
        ))}
      </View>
      {!playlists.length && <StateView title="플레이리스트가 없습니다" description="이름을 입력해 첫 플레이리스트를 만들어 보세요." />}
    </View>
  );
}

// 내 FLAC을 지웁니다. 보관함에서 먼저 빼 화면에서 바로 사라지게 합니다.
function deleteLocal(track: Track) {
  useLibraryStore.getState().removeLocalTrack(track.id);
  // 재생 목록에서 먼저 빼고(올리던 큐가 있으면 그 뒤에), 빠진 뒤에 파일을 지웁니다.
  void forgetTrack(track.id).then(() => deleteLocalFile(track.id));
}

export function LibraryPage() {
  // 지금 탭입니다.
  // 홈의 「내 음악 폴더 전체 보기」는 /library?tab=local로 와서 그 탭을 엽니다.
  const { tab: asked } = useLocalSearchParams<{ tab?: string }>();
  const [tab, setTab] = useState<Tab>(asked === 'local' ? 'local' : 'liked');
  const [seen, setSeen] = useState(asked);
  if (asked !== seen) {
    setSeen(asked);
    if (asked === 'local') setTab('local');
  }
  // 보관함에서 필요한 조각만 따로 구독합니다. 다른 조각이 바뀌어도 이 화면은 다시 그리지 않습니다.
  const likedIds = useLibraryStore((s) => s.likedIds);
  const recentIds = useLibraryStore((s) => s.recentIds);
  // 곡마다 이 기기에서 재생을 시작한 횟수입니다(많이 들은 곡 탭).
  const playCounts = useLibraryStore((s) => s.playCounts);
  const offlineTracks = useLibraryStore((s) => s.offlineTracks);
  const local = useLocalTracks();
  const { resolve } = useTrackLookup();
  // 보관함은 곡 id만 갖고 있고 곡 정보는 카탈로그에서 오므로, 새로 고침은 카탈로그를 다시 받습니다.
  const refresh = useRefresh(useCatalog().refetch);
  // 확인 창에 쓰는 상태입니다. 지우려는 곡(없으면 null)과 "모두 삭제" 확인 창이 열렸는지입니다.
  const [deleting, setDeleting] = useState<Track | null>(null);
  // 곡 정보를 고치려는 내 FLAC입니다(없으면 null).
  const [editing, setEditing] = useState<Track | null>(null);
  const [clearingOffline, setClearingOffline] = useState(false);

  // 탭에 맞는 곡 목록입니다. 보관함은 id만 갖고 있어 resolve로 곡 정보를 찾습니다.
  const listed = useMemo(() => {
    if (tab === 'liked') return resolve(likedIds);
    if (tab === 'recent') return resolve(recentIds);
    // 많이 들은 곡: [곡 id, 횟수] 쌍을 횟수가 큰 순서로 늘어놓고 앞의 50곡만 씁니다. 횟수가 같으면 원래 순서를 지킵니다(sort는 안정 정렬).
    if (tab === 'top') return resolve(Object.entries(playCounts).sort((a, b) => b[1] - a[1]).slice(0, TOP_LIMIT).map(([id]) => id));
    if (tab === 'offline') return resolve(offlineTracks.map((t) => t.id));
    return tab === 'local' ? local : [];
  }, [tab, likedIds, recentIds, playCounts, offlineTracks, local, resolve]);
  // 좋아요·내 FLAC·오프라인은 정렬과 가수 거르기를 씁니다. 최근 재생과 많이 들은 곡은 탭 자체가 순서입니다.
  const sortable = tab === 'liked' || tab === 'local' || tab === 'offline';
  const arrange = useTrackArrange(listed, tab === 'local' ? '기본 순서' : '최근 담은 순');
  const tracks = sortable ? arrange.tracks : listed;
  // 오프라인 저장한 곡의 전체 크기입니다.
  const offlineBytes = useMemo(() => totalFileSize(offlineTracks), [offlineTracks]);
  // 들은 횟수를 모두 더합니다. reduce는 배열을 하나의 값으로 줄입니다(0에서 시작해 하나씩 더함).
  const totalPlays = useMemo(() => Object.values(playCounts).reduce((sum, count) => sum + count, 0), [playCounts]);

  // 화면 머리말과 탭, 탭마다 다른 안내·버튼입니다. 곡 목록의 머리말로 넣어 함께 스크롤되게 합니다.
  const tabs = (
    <View>
      <ScreenHeader eyebrow="GAON / ARCHIVE" title="보관함" trailing={<><RefreshButton refresh={refresh} /><IconButton icon="settings-outline" label="설정" onPress={() => router.push('/settings')} /></>} />
      <View style={styles.tabs}>
        {TABS.map((t) => (
          <Chip key={t.id} label={t.label} selected={t.id === tab} onPress={() => setTab(t.id)} />
        ))}
      </View>
      {tab === 'local' && (
        <View style={styles.pane}>
          <MusicFolderPanel />
          <ImportFlacButton />
          <AppText variant="caption" tone="muted">가져온 곡은 앱 안에 저장되어 인터넷 없이도 재생할 수 있습니다. 가져올 때 제목·가수·앨범·장르를 정하고, 곡의 더보기에서 다시 고칠 수 있습니다.</AppText>
        </View>
      )}
      {tab === 'liked' && <SaveOfflineButton tracks={listed} style={styles.pane} />}
      {/* 많이 들은 곡은 이 기기의 기록이라는 것과 모두 몇 번 들었는지를 알려 줍니다. */}
      {tab === 'top' && tracks.length > 0 && (
        <View style={styles.pane}>
          <AppText variant="caption" tone="muted">{`이 기기에서 많이 들은 순서입니다. 모두 ${totalPlays.toLocaleString('ko-KR')}번 재생했습니다.`}</AppText>
        </View>
      )}
      {tab === 'offline' && offlineTracks.length > 0 && (
        <View style={styles.pane}>
          <AppText variant="caption" tone="muted">{`인터넷 없이 들을 수 있도록 기기에 저장한 곡입니다. ${offlineTracks.length}곡 · ${formatFileSize(offlineBytes)}`}</AppText>
          <View style={styles.actions}>
            <AppButton label="모두 삭제" variant="secondary" onPress={() => setClearingOffline(true)} />
          </View>
        </View>
      )}
      {sortable && arrange.controls}
    </View>
  );

  return (
    <Screen scroll={false}>
      {/* 플레이리스트 탭은 곡 목록이 아니라 따로 그립니다. */}
      {tab === 'playlists' ? (
        <View style={styles.flex}>
          {tabs}
          <Playlists />
        </View>
      ) : (
        <TrackList
          // key를 탭 이름으로 주어 탭을 바꾸면 목록을 새로 만듭니다. 고른 곡과 스크롤 위치가 다른 탭으로 넘어가지 않습니다.
          key={tab}
          tracks={tracks}
          header={tabs}
          refresh={refresh}
          // 내 FLAC 탭에서만 더보기 메뉴에 "곡 정보 수정"과 "보관함에서 삭제"를 더합니다. 음악 폴더의 곡은 원본이라 지우지 않습니다(폴더에서 빼면 사라짐).
          extraActions={
            tab === 'local'
              ? (t) => [{ label: '곡 정보 수정', onPress: () => setEditing(t) }, ...(isFolderTrack(t.id) ? [] : [{ label: '보관함에서 삭제', onPress: () => setDeleting(t) }])]
              : undefined
          }
          empty={<StateView {...EMPTY[tab]} />}
        />
      )}
      {/* 고친 정보는 재생 목록에 든 같은 곡에도 반영합니다. */}
      <EditLocalTrackDialog track={editing} onClose={() => setEditing(null)} onSaved={(track) => void updateTrackInfo(track)} />
      {/* 되돌릴 수 없는 삭제는 한 번 더 묻습니다(WCAG 3.3.4). */}
      <ConfirmDialog
        visible={deleting != null}
        title={`${deleting?.title ?? ''} 삭제`}
        description="앱에 저장한 파일을 지웁니다. 기기에 있는 원본 파일은 그대로 남습니다."
        confirmLabel="삭제"
        onCancel={() => setDeleting(null)}
        onConfirm={() => {
          if (deleting) deleteLocal(deleting);
          setDeleting(null);
        }}
      />
      <ConfirmDialog
        visible={clearingOffline}
        title="오프라인 저장 모두 삭제"
        description="기기에 저장한 곡 파일을 모두 지웁니다. 인터넷에 연결되어 있으면 지운 곡도 계속 스트리밍으로 들을 수 있습니다."
        confirmLabel="삭제"
        onCancel={() => setClearingOffline(false)}
        onConfirm={() => {
          setClearingOffline(false);
          void removeOffline(offlineTracks.map((t) => t.id));
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create((theme) => ({
  flex: { flex: 1 },
  tabs: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm, paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.sm, paddingBottom: theme.spacing.md },
  pane: { gap: theme.spacing.sm, paddingHorizontal: theme.spacing.lg, paddingBottom: theme.spacing.sm },
  actions: { flexDirection: 'row' },
  form: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm },
  input: { flex: 1, minWidth: 0, minHeight: 44, paddingHorizontal: theme.spacing.md, fontSize: 16, color: theme.colors.text, borderWidth: 1, borderColor: theme.colors.rule, backgroundColor: theme.colors.panel },
  playlist: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md, minHeight: 52, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
}));
