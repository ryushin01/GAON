// 곡 목록입니다. 차트, 앨범, 가수, 플레이리스트, 보관함이 모두 이 위젯을 씁니다.

import { useMemo, useState, type ReactElement } from 'react';
import { FlatList, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { TrackRow, type Track } from '@/entities/music';
import { AddToPlaylistDialog } from './AddToPlaylistDialog';
import { addToQueue, playTracks, useCurrentTrack } from '@/features/player';
import { AppButton, AppText, Checkbox, usePullRefresh, VisuallyHidden, type Refresh } from '@/shared/ui';

import { TrackActions } from './TrackActions';

type Props = {
  tracks: Track[];
  showRank?: boolean;
  /** 목록 위에 들어갈 화면 머리말입니다. 목록과 함께 스크롤됩니다. */
  header?: ReactElement;
  /** 곡이 없을 때 보여 줄 안내입니다. */
  empty?: ReactElement;
  /** 곡마다 더보기 메뉴에 더할 항목입니다. */
  extraActions?: (track: Track) => { label: string; onPress: () => void }[];
  /** 목록을 아래로 당기면 다시 받습니다. */
  refresh?: Refresh;
};

/** 전체 재생, 셔플, 선택 재생, 담기를 지원하는 곡 목록입니다. */
export function TrackList({ tracks, showRank = false, header, empty, extraActions, refresh }: Props) {
  const refreshControl = usePullRefresh(refresh);
  const current = useCurrentTrack();
  // 고른 곡의 id입니다. `() => new Set()`처럼 함수로 넘기면 처음 한 번만 만듭니다.
  const [selected, setSelected] = useState<Set<string>>(() => new Set());
  const [dialog, setDialog] = useState(false);

  // 고른 곡을 목록 순서대로 뽑습니다. 목록이 바뀌어 사라진 곡은 자연히 빠집니다.
  const picked = useMemo(() => tracks.filter((t) => selected.has(t.id)), [tracks, selected]);
  const allChecked = tracks.length > 0 && picked.length === tracks.length;

  // Set을 직접 고치지 않고 복사본을 고쳐 새 Set을 넣습니다. 같은 Set을 넣으면 React가 바뀐 것을 모릅니다.
  const toggle = (id: string, on: boolean) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });

  // 목록 맨 위에 붙는 부분입니다. 화면 머리말 아래에 전체 선택·전체 재생·곡 수를 둡니다.
  const listHeader = (
    <View>
      {header}
      {tracks.length > 0 && (
        <View style={styles.bar}>
          <Checkbox
            checked={allChecked}
            label="전체 선택"
            onChange={(on) => setSelected(on ? new Set(tracks.map((t) => t.id)) : new Set())}
          />
          <AppButton label="전체 재생" icon="play" onPress={() => void playTracks(tracks)} />
          <AppText variant="caption" tone="muted" style={styles.count}>{tracks.length}곡</AppText>
        </View>
      )}
    </View>
  );

  return (
    <View style={styles.root}>
      {/* FlatList는 화면에 보이는 줄만 그리는 목록입니다(가상화). 곡이 수백 개여도 가볍습니다. */}
      <FlatList
        data={tracks}
        // 줄마다 고유한 key입니다. 순서가 바뀌어도 React가 같은 줄을 알아봅니다.
        keyExtractor={(t) => t.id}
        ListHeaderComponent={listHeader}
        ListEmptyComponent={empty}
        refreshControl={refreshControl}
        // 처음에 20줄만 그리고, 스크롤하면 이어서 그립니다.
        initialNumToRender={20}
        renderItem={({ item }) => (
          <TrackRow
            track={item}
            rank={showRank && item.rank != null ? item.rank : undefined}
            active={current?.id === item.id}
            // 누른 곡부터 이 목록 전체를 큐로 재생합니다. `void`는 Promise를 일부러 기다리지 않는다는 표시입니다.
            onPress={() => void playTracks(tracks, item.id)}
            leading={
              <Checkbox
                checked={selected.has(item.id)}
                label={`${item.title} 선택`}
                onChange={(on) => toggle(item.id, on)}
              />
            }
            trailing={<TrackActions track={item} extra={extraActions?.(item)} />}
          />
        )}
      />
      {/* 선택한 곡 수는 처음부터 있는 상태 영역에서 알려야 화면 낭독기가 읽습니다. */}
      <View role="status" style={styles.announce}>
        <VisuallyHidden>{picked.length > 0 ? `${picked.length}곡 선택` : ''}</VisuallyHidden>
      </View>
      {picked.length > 0 && (
        // 곡을 고르면 아래에 동작 막대가 나타납니다. 듣기·추가를 누르면 선택을 풉니다.
        <View style={styles.selection} role="toolbar" aria-label={`${picked.length}곡 선택됨`}>
          <AppText aria-hidden variant="subheading" style={styles.selectionCount}>{picked.length}곡 선택</AppText>
          <AppButton label="듣기" icon="play" onPress={() => { void playTracks(picked); setSelected(new Set()); }} />
          <AppButton label="추가" variant="secondary" onPress={() => { void addToQueue(picked); setSelected(new Set()); }} />
          <AppButton label="담기" variant="secondary" onPress={() => setDialog(true)} />
        </View>
      )}
      <AddToPlaylistDialog
        visible={dialog}
        trackIds={picked.map((t) => t.id)}
        onClose={(added) => {
          setDialog(false);
          // 담았을 때만 선택을 풉니다. 그냥 닫았으면 고른 곡을 그대로 둡니다.
          if (added) setSelected(new Set());
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  root: { flex: 1 },
  announce: { position: 'absolute', width: 1, height: 1, overflow: 'hidden' },
  bar: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm, paddingHorizontal: theme.spacing.sm, paddingVertical: theme.spacing.sm },
  count: { marginLeft: 'auto', paddingRight: theme.spacing.md },
  selection: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: theme.spacing.sm,
    padding: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  selectionCount: { flexGrow: 1, paddingHorizontal: theme.spacing.sm },
}));
