// 재생 위치 막대와 시간 글자입니다.

import { useState } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { formatTime } from '@/shared/lib';
import { AppText, Slider } from '@/shared/ui';

import { seekTo } from '../model/engine';
import { usePlayerStore, useCurrentTrack } from '../model/playerStore';

export function SeekBar() {
  const currentTime = usePlayerStore((s) => s.currentTime);
  // 재생기가 알려 준 길이입니다. 아직 모르면(0) 카탈로그에 적힌 길이를 씁니다.
  const reported = usePlayerStore((s) => s.duration);
  const track = useCurrentTrack();
  // 끄는 동안의 임시 위치입니다. 손을 떼기 전에도 시간 글자가 따라 움직입니다.
  const [preview, setPreview] = useState<number | null>(null);
  const duration = reported > 0 ? reported : (track?.durationSec ?? 0);
  const shown = preview ?? currentTime;

  return (
    <View>
      <Slider
        label="재생 위치"
        value={currentTime}
        max={duration}
        valueText={`${formatTime(shown)} / ${formatTime(duration)}`}
        // 끄는 동안은 글자만 바꾸고(onPreview), 손을 뗐을 때 실제로 위치를 옮깁니다(onCommit).
        onPreview={setPreview}
        onCommit={seekTo}
        disabled={!track}
      />
      <View style={styles.times}>
        <AppText variant="caption" tone="onStage">{formatTime(shown)}</AppText>
        <AppText variant="caption" tone="onStageMuted">{formatTime(duration)}</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  times: { flexDirection: 'row', justifyContent: 'space-between' },
});
