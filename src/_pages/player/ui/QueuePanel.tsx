// 재생 목록 패널입니다. 곡을 눌러 건너뛰고, 순서를 바꾸고, 여러 곡을 골라 담거나 뺄 수 있습니다.

import { useEffect, useRef, useState } from 'react';
import { FlatList, Pressable, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { artistLine, displayTitle, type Track } from '@/entities/music';
import { emptyQueue, moveInQueue, removeFromQueue, removeManyFromQueue, skipToIndex, usePlayerStore } from '@/features/player';
import { formatTime } from '@/shared/lib';
import { AlbumArt, AppButton, AppText, Checkbox, ConfirmDialog, Icon, IconButton, VisuallyHidden } from '@/shared/ui';
import { AddToPlaylistDialog } from '@/widgets/track-list';

import { queueSummary } from '../model/queueSummary';

export function QueuePanel() {
  const { theme } = useUnistyles();
  const queue = usePlayerStore((s) => s.queue);
  const index = usePlayerStore((s) => s.index);
  const list = useRef<FlatList<Track>>(null);
  // 여러 곡을 고르는 중이면 고른 곡의 id, 아니면 null입니다.
  const [selected, setSelected] = useState<Set<string> | null>(null);
  // 플레이리스트에 담으려는 곡입니다(없으면 null).
  const [saving, setSaving] = useState<string[] | null>(null);
  const [emptying, setEmptying] = useState(false);
  const selecting = selected != null;
  // 고르는 사이 목록에서 빠진 곡은 자연히 세지 않습니다.
  const picked = queue.filter((track) => selected?.has(track.id)).map((track) => track.id);

  useEffect(() => {
    // 목록을 열거나 곡이 바뀌면 지금 곡이 보이게 합니다. 고르는 중에는 보던 자리를 지킵니다.
    if (selecting || index <= 0) return;
    list.current?.scrollToIndex({ index, viewPosition: 0.3, animated: false });
  }, [index, selecting]);

  const toggle = (id: string, on: boolean) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });

  return (
    <View style={styles.root}>
      <View style={styles.bar}>
        <View style={styles.status}>
          {selecting ? (
            <Checkbox
              checked={picked.length === queue.length}
              label="재생 목록 전체 선택"
              onChange={(on) => setSelected(on ? new Set(queue.map((track) => track.id)) : new Set())}
            />
          ) : null}
          {/* 고른 곡 수가 바뀌면 화면 낭독기가 읽도록 처음부터 있는 상태 영역에 둡니다. */}
          <View role="status" style={styles.summary}>
            <AppText variant="caption" tone="onStageMuted">{selecting ? `${picked.length}곡 선택` : queueSummary(queue)}</AppText>
          </View>
        </View>
        {selecting ? (
          <>
            <AppButton label="담기" variant="secondary" disabled={!picked.length} onPress={() => setSaving(picked)} />
            <AppButton
              label="빼기"
              variant="secondary"
              disabled={!picked.length}
              onPress={() => {
                setSelected(null);
                void removeManyFromQueue(picked);
              }}
            />
            <AppButton label="고르기 마침" variant="secondary" onPress={() => setSelected(null)} />
          </>
        ) : (
          <>
            <AppButton label="고르기" variant="secondary" onPress={() => setSelected(new Set())} />
            <AppButton label="모두 담기" variant="secondary" onPress={() => setSaving(queue.map((track) => track.id))} />
            <AppButton label="비우기" variant="secondary" onPress={() => setEmptying(true)} />
          </>
        )}
      </View>
      {/* 보이는 줄만 그리는 목록입니다. 목록 역할과 이름을 달아 줍니다. */}
      <FlatList
        ref={list}
        style={styles.list}
        role="list"
        aria-label="재생 목록"
        data={queue}
        // 고르기를 켜고 끄면 줄의 모양도 다시 그리게 알립니다.
        extraData={selected}
        keyExtractor={(t) => t.id}
        // 아직 그리지 않은 줄의 높이는 모르므로, 그린 줄의 평균 높이로 어림해 옮깁니다.
        onScrollToIndexFailed={({ index: at, averageItemLength }) => list.current?.scrollToOffset({ offset: at * averageItemLength, animated: false })}
        // index는 이미 쓰는 이름이라 i로 바꿔 받습니다.
        renderItem={({ item, index: i }) => {
          const title = displayTitle(item);
          const current = i === index;
          return (
            <View role="listitem" style={[styles.row, current && styles.current]}>
              {selecting ? <Checkbox checked={selected.has(item.id)} label={`${title} 선택`} onChange={(on) => toggle(item.id, on)} /> : null}
              <Pressable
                role="button"
                // 지금 곡에만 표시를 답니다. false면 속성을 아예 달지 않습니다.
                aria-current={current || undefined}
                onPress={() => (selecting ? toggle(item.id, !selected.has(item.id)) : skipToIndex(i))}
                style={styles.main}
              >
                <AlbumArt uri={item.artUri} size={44} />
                <View style={styles.text}>
                  <View style={styles.titleRow}>
                    {current && <Icon aria-hidden name="volume-high" size={16} color={theme.colors.stage.accent} />}
                    <AppText variant="subheading" tone="onStage" numberOfLines={1} style={styles.title}>{title}</AppText>
                  </View>
                  <AppText variant="caption" tone="onStageMuted" numberOfLines={1}>{artistLine(item)}</AppText>
                  <VisuallyHidden>{selecting ? '고르기' : '재생'}</VisuallyHidden>
                </View>
                <AppText variant="caption" tone="onStageMuted" style={styles.time}>{formatTime(item.durationSec)}</AppText>
              </Pressable>
              {/* 순서 바꾸기 단추입니다. 끌어 옮기기 대신 단추를 두어 키보드와 화면 낭독기로도 똑같이 옮길 수 있습니다. */}
              {/* 맨 위 곡에는 '위로', 맨 아래 곡에는 '아래로'를 두지 않습니다. 이름에 곡 제목을 넣어 어느 곡의 단추인지 알립니다. */}
              {!selecting && i > 0 && <IconButton icon="chevron-up" label={`${title} 위로 옮기기`} size={20} color={theme.colors.stage.textMuted} onPress={() => void moveInQueue(item.id, -1)} />}
              {!selecting && i < queue.length - 1 && <IconButton icon="chevron-down" label={`${title} 아래로 옮기기`} size={20} color={theme.colors.stage.textMuted} onPress={() => void moveInQueue(item.id, 1)} />}
              {/* 줄마다 같은 버튼이 있어 이름에 곡 제목을 넣습니다. */}
              {!selecting && <IconButton icon="close" label={`${title} 목록에서 빼기`} size={20} color={theme.colors.stage.textMuted} onPress={() => void removeFromQueue(item.id)} />}
            </View>
          );
        }}
      />
      <AddToPlaylistDialog
        visible={saving != null}
        trackIds={saving ?? []}
        onClose={(added) => {
          setSaving(null);
          if (added) setSelected(null);
        }}
      />
      {/* 듣던 목록이 한꺼번에 사라지므로 한 번 더 묻습니다. */}
      <ConfirmDialog
        visible={emptying}
        title="재생 목록 비우기"
        description="재생을 멈추고 목록의 곡을 모두 뺍니다. 보관함과 플레이리스트의 곡은 그대로 남습니다."
        confirmLabel="비우기"
        onCancel={() => setEmptying(false)}
        onConfirm={() => {
          setEmptying(false);
          emptyQueue();
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  root: { flex: 1, minHeight: 0 },
  bar: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: theme.spacing.sm, paddingBottom: theme.spacing.sm },
  // 좁은 화면은 곡 수를 윗줄에, 단추를 아랫줄에 나눠 둡니다.
  status: { flexDirection: 'row', alignItems: 'center', flexGrow: 1, flexBasis: { xs: '100%', md: 'auto' } },
  summary: { flexShrink: 1 },
  // 좁은 화면은 제목 자리가 모자라 곡 길이를 감춥니다(모두 듣는 시간은 위에 있음).
  time: { display: { xs: 'none', md: 'flex' } },
  list: { flex: 1, minHeight: 0 },
  row: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  current: { backgroundColor: theme.colors.stage.surface },
  main: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md, padding: theme.spacing.sm },
  text: { flex: 1, minWidth: 0 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.xs },
  title: { flexShrink: 1 },
}));
