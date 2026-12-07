// 플레이어 화면의 조작 버튼 줄입니다(셔플, 이전, 재생, 다음, 반복).

import { View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { IconButton } from '@/shared/ui';

import { cycleRepeat, next, previous, toggleShuffle } from '../model/engine';
import { useAtQueueEnd, usePlayerStore } from '../model/playerStore';
import { PlayPauseButton } from './PlayPauseButton';

// 반복 상태의 이름입니다. `as const`로 값을 고정해 키가 RepeatMode와 맞는지 검사됩니다.
const REPEAT_LABEL = { off: '반복 꺼짐', all: '전체 반복', one: '한 곡 반복' } as const;

export function TransportControls() {
  const { theme } = useUnistyles();
  const { bg, text, textMuted, accent } = theme.colors.stage;
  const repeat = usePlayerStore((s) => s.repeat);
  const shuffle = usePlayerStore((s) => s.shuffle);
  // 마지막 곡이고 반복이 꺼져 있으면 "다음 곡"을 끕니다.
  const atEnd = useAtQueueEnd();

  return (
    <View style={styles.row}>
      <IconButton
        icon={shuffle ? 'shuffle' : 'shuffle-outline'}
        label={shuffle ? '셔플 끄기' : '셔플 켜기'}
        color={shuffle ? accent : textMuted}
        // 색만으로 구분하지 않도록 켜져 있으면 점 표시를 답니다.
        badge={shuffle ? '•' : undefined}
        onPress={() => void toggleShuffle()}
      />
      <IconButton icon="play-skip-back" label="이전 곡" size={30} color={text} onPress={previous} />
      <View style={styles.play}>
        <PlayPauseButton size={38} color={bg} />
      </View>
      <IconButton icon="play-skip-forward" label="다음 곡" size={30} color={text} onPress={next} disabled={atEnd} />
      <IconButton
        icon={repeat === 'one' ? 'repeat' : 'repeat-outline'}
        // 버튼 하나가 세 상태를 돌아가므로, 이름에 지금 상태와 누르면 바뀐다는 것을 함께 적습니다.
        label={`${REPEAT_LABEL[repeat]}, 눌러서 바꾸기`}
        color={repeat === 'off' ? textMuted : accent}
        badge={repeat === 'one' ? '1' : repeat === 'all' ? '•' : undefined}
        onPress={cycleRepeat}
      />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  play: { width: 72, height: 72, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.stage.text },
}));
