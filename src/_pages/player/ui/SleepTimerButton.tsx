// 잠들기 타이머 단추와 그 설정 창입니다. 플레이어 화면 머리말에 놓입니다.

import { useState } from 'react';
import { Modal, Pressable, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { zeroPad } from '@/shared/lib';
import { AppButton, AppText, IconButton } from '@/shared/ui';

import { cancelSleepTimer, sleepAfterCurrentTrack, startSleepTimer, useSleepTimer } from '../model/sleepTimer';

// 고를 수 있는 시간(분)입니다.
const MINUTES = [15, 30, 45, 60];

// 멈출 시각을 "23:30"처럼 24시간 표기로 만듭니다.
const clock = (at: number) => {
  const date = new Date(at);
  return `${zeroPad(date.getHours())}:${zeroPad(date.getMinutes())}`;
};

/** 잠들기 타이머 단추입니다. 켜져 있으면 멈출 시각(또는 "곡 끝")을 단추 옆에 글자로 보여 줘, 색만으로 상태를 알리지 않습니다. */
export function SleepTimerButton({ color }: { color: string }) {
  const [open, setOpen] = useState(false);
  const endsAt = useSleepTimer((s) => s.endsAt);
  const untilTrack = useSleepTimer((s) => s.untilTrackId != null);
  // 단추 옆 글자입니다. 숫자·글자 배지는 IconButton이 이름에도 붙여, 화면 낭독기는 "잠들기 타이머 23:30"으로 읽습니다.
  const badge = endsAt != null ? clock(endsAt) : untilTrack ? '곡 끝' : undefined;
  const status = endsAt != null ? `${clock(endsAt)}에 멈춥니다.` : untilTrack ? '이 곡이 끝나면 멈춥니다.' : '꺼져 있습니다.';
  // 하나를 고르면 그 동작을 하고 창을 닫습니다.
  const choose = (action: () => void) => () => {
    action();
    setOpen(false);
  };
  return (
    <>
      <IconButton icon="moon-outline" label="잠들기 타이머" badge={badge} color={color} onPress={() => setOpen(true)} />
      {/* Modal이 초점을 창 안에 가두고, 닫히면 연 단추로 초점을 돌려줍니다. onRequestClose는 Esc·뒤로 가기로 닫을 때 불립니다. */}
      <Modal aria-label="잠들기 타이머" visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <View style={styles.backdrop}>
          <View style={styles.sheet}>
            <AppText variant="heading" role="heading" aria-level={2}>잠들기 타이머</AppText>
            <AppText tone="muted">{status}</AppText>
            <View role="list">
              {MINUTES.map((minutes) => (
                <View role="listitem" key={minutes}>
                  <Pressable role="button" style={styles.item} onPress={choose(() => startSleepTimer(minutes))}>
                    <AppText>{`${minutes}분 뒤`}</AppText>
                  </Pressable>
                </View>
              ))}
              <View role="listitem">
                <Pressable role="button" style={styles.item} onPress={choose(sleepAfterCurrentTrack)}>
                  <AppText>이 곡이 끝나면</AppText>
                </Pressable>
              </View>
            </View>
            <View style={styles.actions}>
              {/* 켜져 있을 때만 끄기 단추를 둡니다. */}
              {badge ? <AppButton label="타이머 끄기" variant="secondary" onPress={choose(cancelSleepTimer)} /> : null}
              <AppButton label="닫기" variant="secondary" onPress={() => setOpen(false)} />
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create((theme) => ({
  // 뒤 화면을 가리는 반투명 막입니다(ConfirmDialog와 같은 값).
  backdrop: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: theme.spacing.lg, backgroundColor: 'rgba(9, 9, 11, 0.7)' },
  sheet: { width: '100%', maxWidth: 360, gap: theme.spacing.md, padding: theme.spacing.xl, backgroundColor: theme.colors.panel, borderWidth: 1, borderColor: theme.colors.border },
  // 고르는 줄은 높이 48px로 누르기 쉽게 합니다.
  item: { minHeight: 48, justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: theme.spacing.sm },
}));
