// 재생 목록 패널입니다. 곡을 눌러 건너뛰고, 목록에서 뺄 수 있습니다.

import { FlatList, Pressable, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { artistLine, displayTitle } from '@/entities/music';
import { moveInQueue, removeFromQueue, skipToIndex, usePlayerStore } from '@/features/player';
import { AlbumArt, AppText, Icon, IconButton, VisuallyHidden } from '@/shared/ui';

export function QueuePanel() {
  const { theme } = useUnistyles();
  const queue = usePlayerStore((s) => s.queue);
  const index = usePlayerStore((s) => s.index);

  return (
    // 보이는 줄만 그리는 목록입니다. 목록 역할과 이름을 달아 줍니다.
    <FlatList
      role="list"
      aria-label="재생 목록"
      data={queue}
      keyExtractor={(t) => t.id}
      // index는 이미 쓰는 이름이라 i로 바꿔 받습니다.
      renderItem={({ item, index: i }) => {
        const title = displayTitle(item);
        const current = i === index;
        return (
          <View role="listitem" style={[styles.row, current && styles.current]}>
            <Pressable
              role="button"
              // 지금 곡에만 표시를 답니다. false면 속성을 아예 달지 않습니다.
              aria-current={current || undefined}
              onPress={() => skipToIndex(i)}
              style={styles.main}
            >
              <AlbumArt uri={item.artUri} size={44} />
              <View style={styles.text}>
                <View style={styles.titleRow}>
                  {current && <Icon aria-hidden name="volume-high" size={16} color={theme.colors.stage.accent} />}
                  <AppText variant="subheading" tone="onStage" numberOfLines={1} style={styles.title}>{title}</AppText>
                </View>
                <AppText variant="caption" tone="onStageMuted" numberOfLines={1}>{artistLine(item)}</AppText>
                <VisuallyHidden>재생</VisuallyHidden>
              </View>
            </Pressable>
            {/* 순서 바꾸기 단추입니다. 끌어 옮기기 대신 단추를 두어 키보드와 화면 낭독기로도 똑같이 옮길 수 있습니다. */}
            {/* 맨 위 곡에는 '위로', 맨 아래 곡에는 '아래로'를 두지 않습니다. 이름에 곡 제목을 넣어 어느 곡의 단추인지 알립니다. */}
            {i > 0 && <IconButton icon="chevron-up" label={`${title} 위로 옮기기`} size={20} color={theme.colors.stage.textMuted} onPress={() => void moveInQueue(item.id, -1)} />}
            {i < queue.length - 1 && <IconButton icon="chevron-down" label={`${title} 아래로 옮기기`} size={20} color={theme.colors.stage.textMuted} onPress={() => void moveInQueue(item.id, 1)} />}
            {/* 줄마다 같은 버튼이 있어 이름에 곡 제목을 넣습니다. */}
            <IconButton icon="close" label={`${title} 목록에서 빼기`} size={20} color={theme.colors.stage.textMuted} onPress={() => void removeFromQueue(item.id)} />
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  current: { backgroundColor: theme.colors.stage.surface },
  main: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md, padding: theme.spacing.sm },
  text: { flex: 1, minWidth: 0 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.xs },
  title: { flexShrink: 1 },
}));
