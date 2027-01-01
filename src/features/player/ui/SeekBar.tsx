// 재생 위치 막대와 시간 글자입니다.

import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { formatTime } from '@/shared/lib';
import { AppText, Slider, VisuallyHidden } from '@/shared/ui';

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
  const showRemaining = usePlayerStore((s) => s.showRemaining);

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
        {/* 누르면 곡 길이와 남은 시간을 바꿔 보여 줍니다. 고른 쪽은 기기에 남습니다. */}
        <Pressable role="button" hitSlop={10} style={styles.toggle} onPress={() => usePlayerStore.setState({ showRemaining: !showRemaining })}>
          <AppText variant="caption" tone="onStageMuted">{showRemaining ? `-${formatTime(Math.max(0, duration - shown))}` : formatTime(duration)}</AppText>
          <VisuallyHidden>{showRemaining ? '남은 시간, 곡 길이로 바꾸기' : '곡 길이, 남은 시간으로 바꾸기'}</VisuallyHidden>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  times: { flexDirection: 'row', justifyContent: 'space-between' },
  // 글자 크기는 그대로 두고 누르는 높이만 24px 이상으로 둡니다.
  toggle: { minWidth: 44, minHeight: 24, alignItems: 'flex-end' },
});
