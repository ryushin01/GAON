// 청음 행사 화면입니다. 공간으로 들어가는 문과, 공간에 들어가지 않고도 아홉 곡을 견줘 들을 수 있는 목록이 있습니다.

import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { artistLine, displayTitle, formatQuality, TrackRow, useCatalog } from '@/entities/music';
import { pause, play, playTracks, useCurrentTrack, usePlayerStore } from '@/features/player';
import { AppButton, AppText, LiveRegion, Screen, ScreenHeader, Section, StateView } from '@/shared/ui';

import { EVENT_SONGS } from '../model/songs';
import { stage } from '../model/stage';

const FAILED = '공간을 열지 못했습니다. 인터넷 연결을 확인하고 다시 눌러 주세요.';

export function EventPage() {
  const { data: catalog, isPending, isError, refetch } = useCatalog();
  const current = useCurrentTrack();
  const [opening, setOpening] = useState(false);
  const [failed, setFailed] = useState(false);
  // 공간에 들어가기 전에 듣던 곡이 있었으면 나올 때 이어 듣습니다.
  const wasPlaying = useRef(false);
  const release = useRef<(() => void) | null>(null);

  const songs = EVENT_SONGS.flatMap((song) => {
    const track = catalog?.tracksById.get(song.id);
    return track ? [{ ...song, track }] : [];
  });
  const find = (id: string) => catalog?.tracksById.get(id)?.uri ?? '';

  /** 공간의 소리와 겹치지 않게 듣던 곡을 멈춰 둡니다. 막 불러오던 곡은 늦게 시작되므로 나갈 때까지 지켜봅니다. */
  const hush = () => {
    const stop = () => {
      if (!usePlayerStore.getState().playing) return;
      wasPlaying.current = true;
      pause();
    };
    stop();
    release.current?.();
    release.current = usePlayerStore.subscribe(stop);
  };
  const leave = useCallback(() => {
    stage.close();
    release.current?.();
    release.current = null;
    if (wasPlaying.current) play();
    wasPlaying.current = false;
  }, []);
  // 뒤로 가기로 이 화면을 떠나도 공간과 소리를 함께 거둡니다.
  useFocusEffect(useCallback(() => leave, [leave]));

  /** 듣던 곡을 멈추고 엽니다. 멈추면 PC 앱의 독점 출력도 장치를 놓아 공간의 소리가 납니다. */
  const open = async (start: () => Promise<void>) => {
    // 여는 동안 단추를 끄면 초점이 사라져, 닫은 뒤 돌아올 자리를 잃습니다. 끄지 않고 다시 누름만 흘립니다.
    if (opening) return;
    setFailed(false);
    setOpening(true);
    if (stage.inApp) hush();
    try {
      await start();
    } catch {
      setFailed(true);
      leave();
    }
    setOpening(false);
  };

  const enterLabel = stage.inApp ? '공간으로 들어가기' : '브라우저에서 들어가기';
  return (
    <Screen>
      <ScreenHeader eyebrow="GAON / EVENT" title="청음 행사" />
      <View style={styles.intro}>
        <AppText style={styles.lead}>같은 노래를 일반 음질과 원음으로 오가며 듣는 자리입니다. 어두운 공간을 천천히 내려가며 아홉 곡을 만나고, 어느 쪽이 원음인지 맞혀 봅니다.</AppText>
        <AppText variant="caption" tone="muted">
          {stage.inApp ? '들어가면 소리가 나고 화면이 크게 움직입니다. 언제든 나갈 수 있습니다.' : '공간은 브라우저에서 열립니다. 아홉 곡의 원음은 여기서 바로 들을 수 있습니다.'}
        </AppText>
        <AppButton variant="command" label={opening ? '여는 중' : enterLabel} disabled={!catalog} onPress={() => void open(() => stage.enter(find, leave))} />
        <LiveRegion role="alert">{failed && <AppText>{FAILED}</AppText>}</LiveRegion>
      </View>
      {isPending && <StateView loading />}
      {isError && <StateView title="곡을 불러오지 못했습니다" description="인터넷 연결을 확인해 주세요." actionLabel="다시 시도" onAction={() => void refetch()} />}
      {songs.length > 0 && (
        <Section eyebrow="01 / LISTEN" title="들어 볼 아홉 곡">
          <View role="list">
            {songs.map(({ key, ask, track }) => (
              <View key={key} role="listitem" style={styles.song}>
                <TrackRow track={track} active={current?.id === track.id} onPress={() => void playTracks(songs.map((song) => song.track), track.id)} />
                <View style={styles.ask}>
                  <AppText style={styles.question}>{ask}</AppText>
                  {stage.inApp && (
                    <AppButton
                      variant="secondary"
                      label="견줘 듣기"
                      aria-label={`견줘 듣기, ${displayTitle(track)}, ${artistLine(track)}, ${formatQuality(track.format)}`}
                      onPress={() => void open(() => stage.compare(key, find, leave))}
                    />
                  )}
                </View>
              </View>
            ))}
          </View>
        </Section>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create((theme) => ({
  intro: { paddingHorizontal: theme.spacing.lg, paddingBottom: theme.spacing.lg, gap: theme.spacing.md },
  lead: { maxWidth: 640 },
  // 질문은 제 곡에 바짝 붙이고 다음 곡과는 넓게 띄워, 어느 곡의 질문인지 헷갈리지 않게 합니다.
  song: { paddingBottom: theme.spacing.xxl },
  ask: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: theme.spacing.md, paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.sm },
  question: { flexGrow: 1, flexShrink: 1, flexBasis: 220 },
}));
