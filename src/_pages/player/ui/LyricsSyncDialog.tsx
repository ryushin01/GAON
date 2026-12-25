// 가사 맞추기 창입니다. 노래를 들으며 줄이 시작될 때마다 단추나 스페이스 바를 누르면 그 줄에 시각이 적힙니다.

import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { Modal, Platform, Pressable, ScrollView, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { displayTitle, hasTimes, type LyricLine, type Track } from '@/entities/music';
import { saveLyrics } from '@/features/import-local';
import { currentPosition, playTracks, seekTo, togglePlay, updateTrackInfo, useCurrentTrack, usePlayerStore } from '@/features/player';
import { focusNode } from '@/shared/lib';
import { AppButton, AppText, ConfirmDialog, LiveRegion } from '@/shared/ui';

import { nudgeLine, restartSync, stampLine, startSync, undoLine } from '../model/lyricsSync';

// 되돌리거나 줄을 다시 들을 때 이만큼(초) 앞에서부터 들려줍니다. 바로 그 자리에서 시작하면 누를 틈이 없습니다.
const LEAD_IN_SEC = 2;
const NUDGE_SEC = 0.1;
const LINE_TOP_MARGIN = 96;

/** `1:02.5`처럼 분:초.십분의 일로 적습니다. 시각을 모르면 줄표입니다. */
export function timeLabel(t: number): string {
  if (t < 0) return '–:––.–';
  const tenths = Math.round(t * 10);
  return `${Math.floor(tenths / 600)}:${String(Math.floor(tenths / 10) % 60).padStart(2, '0')}.${tenths % 10}`;
}

const nameOf = (line: LyricLine) => line.text || '간주';

/** 지금 재생 위치입니다. 이 글자만 자주 바뀌게 따로 두어 가사 줄까지 다시 그리지 않습니다. */
function Clock() {
  const time = usePlayerStore((s) => s.currentTime);
  return <AppText variant="mono">{timeLabel(time)}</AppText>;
}

/** 한 줄의 시각을 0.1초 옮기는 작은 단추입니다. 이름은 보이는 글자(±0.1)를 품고 어느 줄인지 앞에 붙입니다. */
function Nudge({ label, line, onPress }: { label: string; line: string; onPress: () => void }) {
  return (
    <Pressable role="button" aria-label={`${line} ${label}초`} onPress={onPress} style={styles.nudge}>
      <AppText variant="mono">{label}</AppText>
    </Pressable>
  );
}

export function LyricsSyncDialog({ track, onClose }: { track: Track; onClose: () => void }) {
  const [state, setState] = useState(() => startSync(track.lyrics));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  // 저장하지 않은 채 닫으려 할 때 한 번 더 묻습니다.
  const [leaving, setLeaving] = useState(false);
  const playing = usePlayerStore((s) => s.playing);
  // 노래가 끝나 다음 곡으로 넘어가면 다른 곡의 시각을 적지 않게 막습니다.
  const isCurrent = useCurrentTrack()?.id === track.id;
  const changed = state.lines !== track.lyrics;
  const done = state.next >= state.lines.length;
  const canStamp = isCurrent && !done && !saving;

  const scroller = useRef<ComponentRef<typeof ScrollView>>(null);
  const offsets = useRef<number[]>([]);
  const stampButton = useRef<ComponentRef<typeof View>>(null);

  // 다음에 적을 줄이 늘 보이게 따라갑니다.
  useEffect(() => {
    const y = offsets.current[Math.min(state.next, state.lines.length - 1)];
    if (y != null) scroller.current?.scrollTo({ y: Math.max(0, y - LINE_TOP_MARGIN), animated: true });
  }, [state.next, state.lines.length]);

  // 누른 순간의 시각을 먼저 읽습니다. 화면을 다시 그리는 시간이 섞이지 않습니다.
  const stamp = () => {
    const time = currentPosition();
    if (canStamp) setState((current) => stampLine(current, time));
  };

  // 스페이스 바는 떼는 순간이 아니라 누르는 순간에 적어야 늦지 않으므로 직접 듣습니다.
  // 키보드로 다른 단추에 옮겨 가 있을 때는 그 단추를 누르는 키로 두고, 마우스로 단추를 누른 뒤에는 다시 가사 맞추기에 씁니다.
  const latest = useRef(stamp);
  useEffect(() => {
    latest.current = stamp;
  });
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    let byPointer = true;
    const isStampKey = (event: KeyboardEvent) => {
      if (event.code !== 'Space' || document.querySelector('[data-testid="lyrics-sync"]') == null) return false;
      const button = event.target instanceof Element ? event.target.closest('[role="button"]') : null;
      // 웹에서 ref는 화면의 실제 요소(DOM)입니다.
      const stampElement: unknown = stampButton.current;
      return byPointer || button == null || button === stampElement;
    };
    const onPointer = () => {
      byPointer = true;
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Tab') byPointer = false;
      if (!isStampKey(event)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      // 누르고 있으면 되풀이되는 입력은 세지 않습니다.
      if (!event.repeat) latest.current();
    };
    // 키를 뗄 때 초점이 있는 단추가 또 눌리지 않게 합니다.
    const onKeyUp = (event: KeyboardEvent) => {
      if (isStampKey(event)) event.stopImmediatePropagation();
    };
    window.addEventListener('pointerdown', onPointer, true);
    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('keyup', onKeyUp, true);
    return () => {
      window.removeEventListener('pointerdown', onPointer, true);
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('keyup', onKeyUp, true);
    };
  }, []);

  const playFrom = (time: number) => {
    seekTo(Math.max(0, time));
    if (!usePlayerStore.getState().playing) togglePlay();
  };

  const undo = () => {
    const back = state.lines[state.next - 1];
    setState(undoLine(state));
    if (back.t >= 0) seekTo(Math.max(0, back.t - LEAD_IN_SEC));
  };

  const save = async () => {
    setSaving(true);
    setError('');
    try {
      // 저장이 끝난 가사를 재생 목록에도 넣어, 닫자마자 강조되게 합니다.
      const { lyrics } = await saveLyrics(track, state.lines);
      const queued = usePlayerStore.getState().queue.find((t) => t.id === track.id);
      if (queued) await updateTrackInfo({ ...queued, lyrics });
      onClose();
    } catch (cause) {
      console.warn('가사 저장 실패', cause);
      setError('가사를 저장하지 못했습니다. 곡이 음악 폴더에 있는지, 폴더에 쓸 수 있는지 확인한 뒤 다시 저장해 주세요.');
      setSaving(false);
    }
  };

  const close = () => (changed ? setLeaving(true) : onClose());

  return (
    <>
      <Modal aria-label="가사 맞추기" visible={!leaving} transparent animationType="fade" onRequestClose={close} onShow={() => focusNode(stampButton.current)}>
        <View style={styles.backdrop}>
          <View style={styles.sheet} testID="lyrics-sync">
            <View style={styles.header}>
              <View style={styles.titles}>
                <AppText variant="heading" role="heading" aria-level={2}>가사 맞추기</AppText>
                <AppText variant="caption" tone="muted" numberOfLines={1}>{displayTitle(track)}</AppText>
              </View>
              <Clock />
            </View>
            <AppText variant="caption" tone="muted">
              노래를 들으며 표시된 줄이 시작될 때마다 「지금 시작」이나 스페이스 바를 누르세요. 줄을 누르면 그 줄부터 다시 맞춥니다.
            </AppText>
            <ScrollView ref={scroller} style={styles.scroll}>
              <View role="list" aria-label="가사 줄">
                {state.lines.map((line, i) => (
                  <View
                    role="listitem"
                    key={`${i}-${line.text}`}
                    aria-current={i === state.next || undefined}
                    onLayout={(e) => {
                      offsets.current[i] = e.nativeEvent.layout.y;
                    }}
                    style={[styles.row, i === state.next && styles.rowNext]}
                  >
                    <Pressable
                      role="button"
                      onPress={() => {
                        setState({ ...state, next: i });
                        if (isCurrent && line.t >= 0) playFrom(line.t - LEAD_IN_SEC);
                      }}
                      style={styles.line}
                    >
                      <AppText variant="mono" tone={line.t < 0 ? 'muted' : 'default'} style={styles.time}>{timeLabel(line.t)}</AppText>
                      <AppText variant={i === state.next ? 'subheading' : 'body'} tone={line.text ? 'default' : 'muted'} style={styles.text}>{nameOf(line)}</AppText>
                    </Pressable>
                    {line.t >= 0 && (
                      <>
                        <Nudge label="-0.1" line={nameOf(line)} onPress={() => setState(nudgeLine(state, i, -NUDGE_SEC))} />
                        <Nudge label="+0.1" line={nameOf(line)} onPress={() => setState(nudgeLine(state, i, NUDGE_SEC))} />
                      </>
                    )}
                  </View>
                ))}
              </View>
            </ScrollView>
            {!isCurrent && <AppText variant="caption" tone="danger">다른 곡이 재생되고 있습니다. 「이 곡 다시 듣기」를 눌러 이어서 맞추세요.</AppText>}
            <LiveRegion role="alert">{error ? <AppText variant="caption" tone="danger">{error}</AppText> : null}</LiveRegion>
            <View style={styles.actions}>
              {isCurrent ? (
                <AppButton variant="secondary" icon={playing ? 'pause' : 'play'} label={playing ? '멈춤' : '재생'} onPress={() => togglePlay()} />
              ) : (
                <AppButton variant="secondary" icon="play" label="이 곡 다시 듣기" onPress={() => void playTracks(usePlayerStore.getState().queue, track.id)} />
              )}
              <AppButton variant="secondary" label="한 줄 되돌리기" disabled={state.next === 0 || saving} onPress={undo} />
              <AppButton
                variant="secondary"
                label="처음부터 다시"
                disabled={saving}
                onPress={() => {
                  setState(restartSync(state));
                  if (isCurrent) playFrom(0);
                }}
              />
            </View>
            <View style={styles.actions}>
              <AppButton variant="secondary" label="취소" disabled={saving} onPress={close} />
              <AppButton variant="secondary" label={saving ? '저장하는 중' : '저장'} disabled={saving || !changed || !hasTimes(state.lines)} onPress={() => void save()} />
              <AppButton ref={stampButton} label={done ? '모두 맞췄습니다' : '지금 시작'} disabled={!canStamp} onPress={stamp} />
            </View>
          </View>
        </View>
      </Modal>
      <ConfirmDialog
        visible={leaving}
        title="맞춘 가사를 버릴까요?"
        description="저장하지 않고 닫으면 이번에 맞춘 시각이 사라집니다."
        confirmLabel="버리기"
        onConfirm={onClose}
        onCancel={() => setLeaving(false)}
      />
    </>
  );
}

const styles = StyleSheet.create((theme) => ({
  // 뒤 화면을 가리는 반투명 막입니다(테마 토큰에 없는 색이라 직접 적습니다. ConfirmDialog와 같은 값).
  backdrop: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: theme.spacing.lg, backgroundColor: 'rgba(9, 9, 11, 0.7)' },
  sheet: { width: '100%', maxWidth: 560, maxHeight: '96%', gap: theme.spacing.md, padding: theme.spacing.lg, backgroundColor: theme.colors.panel, borderWidth: 1, borderColor: theme.colors.border },
  header: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md },
  titles: { flex: 1, minWidth: 0 },
  // 줄이 많으면 줄만 스크롤하고 제목과 단추는 늘 보이게 둡니다.
  scroll: { flexGrow: 0, flexShrink: 1, borderTopWidth: 1, borderBottomWidth: 1, borderColor: theme.colors.border },
  row: { flexDirection: 'row', alignItems: 'center', minHeight: 44 },
  rowNext: { backgroundColor: theme.colors.primaryMuted },
  line: { flex: 1, minWidth: 0, minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm, paddingHorizontal: theme.spacing.sm, paddingVertical: theme.spacing.xs },
  time: { width: 60 },
  text: { flex: 1, minWidth: 0 },
  nudge: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  actions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-end', gap: theme.spacing.sm },
}));
