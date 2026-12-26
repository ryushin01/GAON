// 설정 화면의 오디오 출력 고르기입니다.

import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { AppText, Chip } from '@/shared/ui';

import { setExclusiveOutput } from '../model/engine';
import { getAudioBridge } from '../model/nativePlaylist';
import { usePlayerStore } from '../model/playerStore';

/** 독점 출력은 재생기가 들어 있는 PC 앱에서만 고를 수 있습니다. 웹과 모바일 앱에서는 아무것도 그리지 않습니다. */
export function OutputModeSelector() {
  const exclusive = usePlayerStore((s) => s.exclusive);
  if (!getAudioBridge()) return null;
  return (
    <View style={styles.root}>
      <View role="group" aria-label="오디오 출력" style={styles.row}>
        <Chip label="기본" selected={!exclusive} onPress={() => setExclusiveOutput(false)} />
        <Chip label="비트 퍼펙트" selected={exclusive} onPress={() => setExclusiveOutput(true)} />
      </View>
      <AppText variant="caption" tone="muted">
        운영체제가 형식을 바꾸지 않게 장치를 곡에 맞춰 바로 보냅니다. 일시정지하면 장치를 원래대로 돌려놓습니다. 곡과 곡 사이는 이어서 재생하지만, 형식이 다른 곡으로 바꿀 때는 잠깐 끊길 수 있습니다. 키보드 미디어 키로도 조작할 수 있습니다.
      </AppText>
      <AppText variant="caption" tone="muted">
        실제 상태는 플레이어 화면에 표시됩니다. 플레이어의 음량이 100%일 때 원본 그대로 나가고, 낮추면 그만큼 샘플을 줄여 보냅니다. Mac에서는 재생 중에도 음량 키로 조절할 수 있고, 다른 앱이 소리를 내면 함께 섞입니다. Windows와 음량 조절이 없는 장치는 GAON이 혼자 써서 컴퓨터의 음량 키가 듣지 않을 수 있습니다.
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  root: { gap: theme.spacing.sm },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm },
}));
