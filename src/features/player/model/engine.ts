// 재생 엔진입니다. 화면의 버튼이 부르는 함수(재생, 다음 곡, 셔플…)가 모두 여기 있고, 실제 소리는 재생기(expo-audio 또는 PC 앱의 비트 퍼펙트 재생기)가 냅니다.
// 이 파일이 어려운 까닭은 "기다림" 때문입니다. 곡 주소를 구하는 동안(await) 사용자가 다른 곡을 누르거나 멈출 수 있어,
// 늦게 끝난 옛 작업이 새 작업을 덮지 않게 번호표(ticket)와 한 줄 서기(serial)로 순서를 지킵니다.

import { createAudioPlaylist, setAudioModeAsync, type AudioPlaylistStatus } from 'expo-audio';
import { Platform } from 'react-native';

import { isStoredOffline, releaseAudioUris, resolveAudioUri, useLibraryStore } from '@/entities/library';
import { artistLine, displayTitle, type Track } from '@/entities/music';
import { onceAsync, shuffled } from '@/shared/lib';

import { createNativePlaylist, getAudioBridge, type PlaylistLike } from './nativePlaylist';
import { usePlayerStore, type RepeatMode } from './playerStore';

/** 이 시간 이상 재생했으면 '이전'은 곡의 처음으로 돌아갑니다. */
const RESTART_THRESHOLD_SEC = 3;
// 앱의 반복 설정 이름을 재생기가 쓰는 이름으로 바꾸는 표입니다.
const LOOP = { off: 'none', all: 'all', one: 'single' } as const;

// 아래는 모듈 변수입니다. 컴포넌트 밖에 있어 앱이 켜져 있는 동안 하나만 있고, 바뀌어도 화면을 다시 그리지 않습니다.
// 화면에 보여야 하는 값은 스토어(usePlayerStore)에, 엔진만 아는 값은 여기에 둡니다.
// playlist는 재생기입니다. 처음 재생할 때 만듭니다(null이면 아직 없음: 앱을 다시 켜 복원한 큐).
let playlist: PlaylistLike | null = null;
/** 셔플을 끌 때 돌아갈 원래 순서입니다. */
let baseQueue: Track[] = [];
/** 지금 큐의 순서가 어느 셔플 설정으로 만들어졌는지입니다. null이면 저장된 설정을 따릅니다(복원한 큐). */
let orderShuffled: boolean | null = null;
// 잠금 화면(제어 센터, 미디어 키)에 재생 정보를 올렸는지입니다.
let lockScreenActive = false;
/** 큐를 바꾸는 동안 나오는 곡 변경 이벤트는 무시합니다. */
let rebuilding = false;
/** 재생을 요청한 곡을 아직 불러오지 못했습니다. 웹에서 불러오기 실패를 알아차리는 데 씁니다. */
let awaitingLoad = false;
/** 지금 재생기가 웹 재생기(expo-audio)인지입니다. 비트 퍼펙트 재생기는 오류를 직접 알립니다(onError). */
let webPlayer = false;

/** 인터넷이 끊겨 곡 파일을 받지 못했을 때 알리는 문구입니다. */
export const LOAD_FAILED_MESSAGE = '곡을 불러오지 못했습니다. 인터넷 연결을 확인해 주세요.';

/**
 * 큐를 바꾸는 작업(새 큐 올리기, 셔플 재배치, 곡 더하기·빼기)은 한 줄로 세워 하나씩 실행합니다.
 * 곡 주소를 구하느라 기다리는 동안 다른 작업이 끼어들어 큐를 덮는 일이 없어, 작업 사이의 경쟁을 따로 막지 않아도 됩니다.
 * 멈춤(stop)만 바로 처리하고, 줄을 선 작업은 멈춤 번호(stops)를 보고 그만둡니다.
 * tail은 "줄의 맨 끝 작업"의 Promise입니다. 새 작업은 그 뒤에 이어 붙입니다.
 */
let tail: Promise<void> = Promise.resolve();
/** 새 큐 요청마다 늘어납니다. 아직 실행하지 않았거나 주소를 구하는 중인 앞 요청은 버려, 마지막에 고른 곡이 재생됩니다. */
let request = 0;
/** 재생을 멈출 때마다 늘어납니다. 멈추기 전에 줄을 선 곡 더하기·빼기를 그만두게 합니다. */
let stops = 0;
/** 새 큐를 올리거나 멈출 때마다 늘어납니다. 옛 큐에서 고른 곡 빼기가 새 큐에 적용되지 않게 합니다. */
let loads = 0;
/** 줄을 서 있거나 실행 중인 새 큐 요청 수입니다. */
let pendingStarts = 0;

// 작업을 줄 끝에 세웁니다. `tail.then(task)`는 "앞 작업이 끝나면 task를 실행"하는 새 Promise를 만듭니다.
// 작업이 실패해도 줄이 끊기지 않도록 catch로 받아 오류 문구만 남기고, 그 Promise를 새 줄 끝으로 삼습니다.
function serial(task: () => Promise<void> | void): Promise<void> {
  const run = tail.then(task).catch((error: unknown) => {
    usePlayerStore.setState({ error: error instanceof Error ? error.message : '재생 목록을 바꾸지 못했습니다.' });
  });
  tail = run;
  return run;
}

// 잠금 화면에 보여 줄 곡 정보입니다. 기기 안의 그림 주소(blob, 파일)는 운영체제가 읽지 못해 http 주소만 넘깁니다.
const lockMetadata = (track: Track) => ({
  title: displayTitle(track),
  artist: artistLine(track),
  albumTitle: track.albumTitle,
  artworkUrl: track.artUri?.startsWith('http') ? track.artUri : undefined,
});

// 잠금 화면의 곡 정보를 지금 곡에 맞춥니다. 처음에는 조작(이전·다음)을 켜며 올리고, 그 뒤로는 정보만 바꿉니다.
function syncLockScreen(track: Track | undefined) {
  if (!playlist || !track) return;
  if (lockScreenActive) {
    playlist.updateLockScreenMetadata(lockMetadata(track));
  } else {
    playlist.setActiveForLockScreen(true, lockMetadata(track), { showNextTrack: true, showPreviousTrack: true });
    lockScreenActive = true;
  }
}

/**
 * 웹 재생기(expo-audio)는 곡 파일을 받지 못해도 오류 없이 멈춘 상태만 보냅니다.
 * 재생을 요청한 뒤 재생도, 받기도, 불러오기도 아닌 상태가 오면 불러오기 실패로 알립니다(인터넷이 끊겨 앱에 없는 곡을 고른 경우 등).
 */
function detectLoadFailure(status: AudioPlaylistStatus) {
  if (!awaitingLoad || !webPlayer) return;
  if (status.isLoaded) {
    awaitingLoad = false;
  } else if (!status.playing && !status.isBuffering) {
    awaitingLoad = false;
    usePlayerStore.setState({ error: LOAD_FAILED_MESSAGE });
  }
}

// 재생기가 주기적으로(0.25초) 보내는 상태를 스토어에 옮깁니다. 화면은 스토어를 구독해 다시 그립니다.
function handleStatus(status: AudioPlaylistStatus) {
  detectLoadFailure(status);
  usePlayerStore.setState({
    playing: status.playing,
    buffering: status.isBuffering,
    currentTime: status.currentTime,
    duration: status.duration,
  });
}

// 재생기가 다음 곡으로 넘어갔을 때 불립니다. 스토어의 곡 위치를 옮기고, 최근 재생에 더하고, 잠금 화면을 맞춥니다.
function handleTrackChanged(currentIndex: number) {
  // 우리가 큐를 갈아 끼우는 중에 나온 이벤트는 실제 곡 변경이 아니므로 무시합니다.
  if (rebuilding) return;
  const { queue } = usePlayerStore.getState();
  usePlayerStore.setState({ index: currentIndex, currentTime: 0, error: null });
  awaitingLoad = true;
  const track = queue[currentIndex];
  if (track) {
    useLibraryStore.getState().addRecent(track.id);
    syncLockScreen(track);
  }
}

// 설정에 맞는 재생기를 만듭니다. PC 앱에서 독점 출력을 켰으면 비트 퍼펙트 재생기, 아니면 expo-audio입니다.
function createPlaylist(): PlaylistLike {
  const { exclusive, repeat } = usePlayerStore.getState();
  const bridge = getAudioBridge();
  // bridge는 PC 앱(Electron)이 window에 심어 준 재생기 조작 통로입니다. 웹과 모바일 앱에는 없습니다.
  if (exclusive && bridge) {
    webPlayer = false;
    return createNativePlaylist(
      bridge,
      {
        onOutput: (output) => usePlayerStore.setState({ output }),
        onError: (error) => usePlayerStore.setState({ error }),
        // 미디어 키도 화면의 버튼과 같은 규칙(오류 지우기, 3초 뒤 이전은 처음으로, 반복 재생의 처음으로 돌아가기)을 따릅니다.
        onMediaPlay: () => resume(),
        onMediaNext: () => next(),
        onMediaPrevious: () => previous(),
      },
      LOOP[repeat],
    );
  }
  webPlayer = Platform.OS === 'web';
  // expo-audio의 재생 목록은 우리가 쓰는 기능을 모두 갖고 있지만 타입 이름이 달라, 공통 모양(PlaylistLike)으로 맞춰 씁니다.
  return createAudioPlaylist({ updateInterval: 250, loop: LOOP[repeat] }) as unknown as PlaylistLike;
}

/** 지금 음량을 재생기에 알립니다. 귀는 작은 소리의 차이를 더 크게 느껴, 막대의 값을 제곱해 고르게 커지게 합니다. */
function applyVolume() {
  if (!playlist) return;
  const { volume, muted } = usePlayerStore.getState();
  playlist.volume = muted ? 0 : (volume / 100) ** 2;
}

/** 음량(0~100)을 바꿉니다. 소리를 키우거나 줄이면 음소거는 풀립니다. */
export function setVolume(value: number) {
  usePlayerStore.setState({ volume: Math.round(Math.min(100, Math.max(0, value))), muted: false });
  applyVolume();
}

/** 음소거를 켜고 끕니다. 음량이 0이면 들리도록 절반으로 올립니다. */
export function toggleMute() {
  const { volume, muted } = usePlayerStore.getState();
  if (volume === 0) return setVolume(50);
  usePlayerStore.setState({ muted: !muted });
  applyVolume();
}

// 재생기가 없으면 만들고 이벤트를 연결합니다. 있으면 그대로 돌려줍니다(게으른 초기화).
function ensurePlaylist(): PlaylistLike {
  if (!playlist) {
    playlist = createPlaylist();
    applyVolume();
    playlist.addListener('playlistStatusUpdate', handleStatus);
    playlist.addListener('trackChanged', ({ currentIndex }) => handleTrackChanged(currentIndex));
  }
  return playlist;
}

/**
 * 잠금 화면 조작을 쓰려면 다른 앱 소리와 섞이지 않는 모드여야 합니다. 한 번만 설정하고,
 * 실패하면 기억하지 않아 다음 재생에서 다시 시도합니다(전에는 앱을 다시 켤 때까지 재생이 안 됐습니다).
 */
const ensureAudioMode = onceAsync(() =>
  setAudioModeAsync({
    playsInSilentMode: true,
    shouldPlayInBackground: true,
    interruptionMode: 'doNotMix',
  }),
);

/** 내 FLAC과 오프라인 저장한 곡은 기기에 저장한 파일로 재생합니다. 저장한 파일을 찾지 못하면 스트리밍합니다. */
async function playableUri(track: Track): Promise<string> {
  if (track.source === 'local') return resolveAudioUri(track.id);
  // 저장한 파일이 지워졌으면 오류가 나는데, 그때는 조용히 넘어가 스트리밍 주소를 씁니다.
  if (isStoredOffline(track.id)) {
    try {
      return await resolveAudioUri(track.id);
    } catch {
    }
  }
  return track.uri;
}

/**
 * 저장소에 지금 큐의 곡을 알리고, 큐에 없는 곡의 저장 파일 재생 주소를 놓습니다. 웹에서는 파일 데이터를 붙잡는 blob 주소입니다.
 * 큐에 있는 곡은 오프라인 저장을 지웠어도 재생기가 그 주소(앱은 파일)를 쓰고 있을 수 있어, 큐에서 빠질 때 놓고 지웁니다.
 * 작업을 하나씩 실행하므로, 다른 작업이 쓰려고 만든 주소를 놓는 일은 없습니다.
 */
function releaseUnused() {
  const { queue } = usePlayerStore.getState();
  releaseAudioUris(queue.map((t) => t.id));
}

/** base가 queue의 원래 순서인지(같은 곡들인지) 봅니다. */
function describes(base: Track[], queue: Track[]) {
  return base.length === queue.length && queue.every((t) => base.some((b) => b.id === t.id));
}

/** 큐의 원래 순서입니다. 기억한 순서가 지금 큐와 맞지 않으면(복원한 큐) 지금 큐를 씁니다. */
const baseFor = (queue: Track[]) => (describes(baseQueue, queue) ? baseQueue : queue);

// 지금 큐가 섞인 순서인지입니다. 모르면(null) 저장된 셔플 설정을 믿습니다.
const currentOrderShuffled = () => orderShuffled ?? usePlayerStore.getState().shuffle;

// 새 큐를 올릴 때 필요한 재료입니다.
type Start = {
  queue: Track[];
  index: number;
  /** 셔플 전의 원래 순서입니다. */
  base: Track[];
  /** 큐를 만들 때의 셔플 설정입니다. */
  shuffledWith: boolean;
};

/**
 * 새 큐를 올리도록 줄을 세웁니다. build는 실행할 차례가 왔을 때의 상태(셔플 설정, 복원한 큐)로 큐를 만들고,
 * 그사이 더 새 요청이 있었으면 실행하지 않습니다.
 */
function requestStart(build: () => Start | null): Promise<void> {
  // 번호표를 뽑습니다. 차례가 왔을 때 번호가 최신(request)과 다르면 더 새 요청이 있었다는 뜻이라 그만둡니다.
  // 곡을 빠르게 연달아 눌러도 마지막에 누른 곡만 재생되는 까닭입니다.
  const ticket = ++request;
  pendingStarts += 1;
  return serial(async () => {
    try {
      if (ticket !== request) return;
      const start = build();
      if (start) await load(ticket, start);
    } finally {
      pendingStarts -= 1;
    }
  });
}

/** 큐를 재생기에 올리고 index의 곡부터 재생합니다. */
async function load(ticket: number, { queue, index, base, shuffledWith }: Start): Promise<void> {
  const first = queue[index];
  try {
    await ensureAudioMode();
    // 큐의 모든 곡 주소를 동시에 구합니다. 이 await 동안 다른 요청이나 멈춤이 끼어들 수 있습니다.
    const uris = await Promise.all(queue.map(playableUri));
    // 주소를 구하는 사이에 더 새 요청이나 멈춤이 있었습니다. 이번에 만든 주소 중 지금 큐에 없는 것을 놓습니다.
    if (ticket !== request) {
      releaseUnused();
      return;
    }
    const list = ensurePlaylist();
    // 여기부터 재생기의 큐를 갈아 끼웁니다. 그동안 나오는 곡 변경 이벤트는 무시하게 표시합니다.
    rebuilding = true;
    list.clear();
    uris.forEach((uri) => list.add({ uri }));
    if (index > 0) list.skipTo(index);
    rebuilding = false;
    // 재생기에 다 올린 뒤에 엔진의 기억과 스토어를 새 큐로 바꿉니다(실패하면 옛 상태가 남게).
    baseQueue = base;
    orderShuffled = shuffledWith;
    loads += 1;
    usePlayerStore.setState({ queue, index, currentTime: 0, duration: first.durationSec, error: null });
    releaseUnused();
    useLibraryStore.getState().addRecent(first.id);
    syncLockScreen(first);
    // 재생을 시작하고, 웹에서 불러오기 실패를 알아챌 수 있게 "불러오기를 기다리는 중"으로 표시합니다.
    list.play();
    awaitingLoad = true;
  } catch (error) {
    // 실패하면 표시를 되돌리고 주소를 정리합니다. 더 새 요청이 있었다면 그쪽이 알릴 것이므로 오류를 띄우지 않습니다.
    rebuilding = false;
    releaseUnused();
    if (ticket !== request) return;
    usePlayerStore.setState({ error: error instanceof Error ? error.message : '곡을 재생하지 못했습니다.' });
  }
}

/** 지금의 셔플 설정으로 곡 목록의 큐를 만듭니다. */
function buildStart(tracks: Track[], startId?: string): Start {
  const { shuffle } = usePlayerStore.getState();
  // 시작 곡: 고른 곡이 있으면 그 곡, 없으면 셔플일 때는 아무 곡, 아니면 첫 곡입니다.
  const first = tracks.find((t) => t.id === startId) ?? (shuffle ? shuffled(tracks)[0] : tracks[0]);
  // 셔플이면 시작 곡을 맨 앞에 두고 나머지를 섞습니다. 고른 곡이 바로 재생되어야 하기 때문입니다.
  const queue = shuffle ? [first, ...shuffled(tracks.filter((t) => t.id !== first.id))] : tracks;
  return { queue, index: queue.indexOf(first), base: tracks, shuffledWith: shuffle };
}

/** 곡 목록을 큐로 만들고 지정한 곡부터 재생합니다. */
export function playTracks(tracks: Track[], startId?: string): Promise<void> {
  if (!tracks.length) return Promise.resolve();
  return requestStart(() => buildStart(tracks, startId));
}

/** 앱을 다시 켜 복원한 큐를 그대로 재생기에 올립니다. targetId가 있으면 그 곡부터 재생합니다. */
function startRestored(targetId?: string): Promise<void> {
  return requestStart(() => {
    const { queue, index } = usePlayerStore.getState();
    const at = targetId ? queue.findIndex((t) => t.id === targetId) : Math.min(index, queue.length - 1);
    if (at < 0 || !queue[at]) return null;
    return { queue, index: at, base: baseFor(queue), shuffledWith: currentOrderShuffled() };
  });
}

// 재생·일시정지 버튼이 부릅니다.
export function togglePlay() {
  // 복원한 큐는 재생기가 없으니, 누르면 그 곡부터 이어 듣습니다. 이미 올리는 중이면 기다립니다.
  if (!playlist) {
    if (!pendingStarts && usePlayerStore.getState().queue.length) void startRestored();
    return;
  }
  if (playlist.playing) pause();
  else resume();
}

/** 재생 중이 아니면 재생합니다. 이미 재생 중이면 그대로 둡니다(밖에서 온 「재생」 요청이 멈춤으로 뒤집히지 않게). */
export function play() {
  if (!playlist?.playing) resume();
}

/** 재생 중이면 멈춥니다. 이미 멈췄으면 그대로 둡니다. */
export function pause() {
  if (!playlist?.playing) return;
  awaitingLoad = false;
  playlist.pause();
}

/** 다시 재생합니다. 앞서 난 오류는 지우고, 또 실패하면 재생기가 다시 알립니다. */
function resume() {
  if (!playlist) {
    togglePlay();
    return;
  }
  usePlayerStore.setState({ error: null });
  playlist.play();
  awaitingLoad = true;
}

/** 복원한 큐에서 재생기 없이 곡만 옮깁니다. 새 큐를 올리는 중이면 올린 뒤에 조작합니다. */
function moveRestored(index: number) {
  if (pendingStarts) return;
  const track = usePlayerStore.getState().queue[index];
  if (track) usePlayerStore.setState({ index, currentTime: 0, duration: track.durationSec });
}

// 다음 곡으로 갑니다. 마지막 곡에서는 반복이 켜져 있을 때만 처음으로 돌아갑니다.
export function next() {
  const { index, queue, repeat } = usePlayerStore.getState();
  if (!queue.length) return;
  if (!playlist) {
    moveRestored(index < queue.length - 1 ? index + 1 : repeat === 'off' ? index : 0);
    return;
  }
  if (index >= queue.length - 1) {
    if (repeat === 'off') return;
    playlist.skipTo(0);
  } else {
    playlist.next();
  }
}

// 이전 곡으로 갑니다. 3초 넘게 들었거나 첫 곡이면 곡의 처음으로 돌아갑니다(흔한 플레이어의 관례).
export function previous() {
  const { index, currentTime, queue } = usePlayerStore.getState();
  if (!queue.length) return;
  if (!playlist) {
    moveRestored(Math.max(0, index - 1));
    return;
  }
  if (currentTime > RESTART_THRESHOLD_SEC || index === 0) {
    void playlist.seekTo(0);
  } else {
    playlist.previous();
  }
}

// 재생 위치를 옮깁니다. 스토어를 먼저 바꿔 막대가 바로 따라오게 하고, 재생기에 알립니다.
export function seekTo(seconds: number) {
  usePlayerStore.setState({ currentTime: seconds });
  void playlist?.seekTo(seconds);
}

// 재생 목록에서 고른 곡으로 건너뜁니다.
export function skipToIndex(index: number) {
  if (playlist) {
    playlist.skipTo(index);
    return;
  }
  // 복원한 큐의 목록에서 고른 곡부터 재생합니다. 올리는 중인 요청보다 나중에 고른 것이 이깁니다.
  const target = usePlayerStore.getState().queue[index];
  if (target) void startRestored(target.id);
}

// 반복을 끔 → 전체 → 한 곡 순으로 돌립니다. `%`(나머지)로 끝에서 처음으로 돌아갑니다.
export function cycleRepeat() {
  const order: RepeatMode[] = ['off', 'all', 'one'];
  const { repeat } = usePlayerStore.getState();
  const value = order[(order.indexOf(repeat) + 1) % order.length];
  usePlayerStore.setState({ repeat: value });
  if (playlist) playlist.loop = LOOP[value];
}

/** 지금 듣는 곡은 끊지 않고 나머지 곡의 순서만 바꿉니다. 바꿨으면 true입니다. */
async function reorder(order: Track[]): Promise<boolean> {
  // 재생기가 아직 없으면(복원한 큐) 순서만 바꿉니다.
  if (!playlist) {
    const { queue, index } = usePlayerStore.getState();
    usePlayerStore.setState({ queue: order, index: order.findIndex((t) => t.id === queue[index]?.id) });
    return true;
  }
  // 멈춤 번호를 적어 둡니다. 주소를 구하고 돌아왔을 때 번호가 달라졌으면 그사이 멈춘 것이라 그만둡니다.
  const stopTicket = stops;
  const uris = await Promise.all(order.map(playableUri));
  if (stops !== stopTicket || !playlist) return false;
  // 주소를 구하는 사이에 다음 곡으로 넘어갔을 수 있어, 지금 듣는 곡을 다시 확인합니다.
  const { queue, index } = usePlayerStore.getState();
  const at = order.findIndex((t) => t.id === queue[index]?.id);
  if (at < 0) return false;
  const list = playlist;
  rebuilding = true;
  // 지금 곡만 남기고 모두 뺍니다. 뒤에서부터 빼야 앞쪽의 위치 번호가 밀리지 않습니다.
  for (let i = list.trackCount - 1; i >= 0; i -= 1) {
    if (i !== index) list.remove(i);
  }
  // 새 순서대로 지금 곡의 앞에는 끼워 넣고(insert), 뒤에는 덧붙입니다(add).
  order.forEach((_, i) => {
    if (i < at) list.insert({ uri: uris[i] }, i);
    else if (i > at) list.add({ uri: uris[i] });
  });
  rebuilding = false;
  usePlayerStore.setState({ queue: order, index: at });
  return true;
}

/** 셔플을 바꿉니다. 큐는 앞서 줄을 선 작업(새 큐 올리기 등)이 끝난 뒤의 큐를 그때의 설정에 맞게 늘어놓습니다. */
export function toggleShuffle(): Promise<void> {
  // 설정을 바꾸기 전에, 지금 큐의 순서가 어느 설정을 따르는지 고정해 둡니다.
  orderShuffled = currentOrderShuffled();
  usePlayerStore.setState({ shuffle: !usePlayerStore.getState().shuffle });
  return serial(async () => {
    const { shuffle: value, queue, index } = usePlayerStore.getState();
    const current = queue[index];
    // 큐가 비었거나 이미 그 설정의 순서면 할 일이 없습니다(빠르게 두 번 눌러 제자리로 온 경우).
    if (!current || value === currentOrderShuffled()) return;
    baseQueue = baseFor(queue);
    const base = baseQueue.filter((t) => queue.some((q) => q.id === t.id));
    // 켜면 지금 곡을 맨 앞에 두고 나머지를 섞고, 끄면 원래 순서로 돌립니다.
    const order = value ? [current, ...shuffled(queue.filter((t) => t.id !== current.id))] : base;
    if (await reorder(order)) orderShuffled = value;
  });
}

/** 큐 끝에 곡을 더합니다. 재생 중인 곡이 없으면 바로 재생합니다. */
export function addToQueue(tracks: Track[]): Promise<void> {
  if (!tracks.length) return Promise.resolve();
  if (!usePlayerStore.getState().queue.length && !pendingStarts) return playTracks(tracks);
  const stopTicket = stops;
  const requestTicket = request;
  return serial(async () => {
    // 그사이 재생을 멈췄으면 더하지 않습니다.
    if (stops !== stopTicket) return;
    const { queue } = usePlayerStore.getState();
    if (!queue.length) {
      // 앞서 올리던 큐가 실패해 큐가 비었습니다. 더 나중에 고른 곡이 줄을 서 있으면 그 곡이 이기게 두고,
      // 아니면 더하려던 곡으로 새로 재생합니다. 이 작업 안에서 바로 올려, 나중 요청보다 앞서지 않게 합니다.
      if (request !== requestTicket) return;
      pendingStarts += 1;
      try {
        await load(++request, buildStart(tracks));
      } finally {
        pendingStarts -= 1;
      }
      return;
    }
    // 이미 큐에 있는 곡은 다시 더하지 않습니다.
    const fresh = tracks.filter((t) => !queue.some((q) => q.id === t.id));
    if (!fresh.length) return;
    const keepBase = describes(baseQueue, queue);
    if (playlist) {
      const uris = await Promise.all(fresh.map(playableUri));
      if (stops !== stopTicket || !playlist) {
        releaseUnused();
        return;
      }
      uris.forEach((uri) => playlist?.add({ uri }));
    }
    // 재생기가 없으면(복원한 큐) 곡만 더하고, 재생을 누를 때 재생기에 올립니다.
    if (keepBase) baseQueue = [...baseQueue, ...fresh];
    usePlayerStore.setState({ queue: [...usePlayerStore.getState().queue, ...fresh] });
    // 저장소에 큐의 곡을 알려, 재생기가 쓸 파일을 지우지 않게 합니다.
    releaseUnused();
  });
}

/**
 * 곡을 지금 듣는 곡 바로 다음에 끼워 넣습니다. 이미 큐에 있으면 겹쳐 넣지 않고 그 자리로 옮기고, 큐가 비었으면 바로 재생합니다.
 * 지금 듣는 곡은 재생기에서 빼지 않아 끊기지 않습니다(순서 바꾸기와 같은 reorder를 씀).
 */
export function playNext(track: Track): Promise<void> {
  // 큐가 비었고 올리는 중인 큐도 없으면 끼워 넣을 자리가 없으므로 그 곡을 바로 재생합니다.
  if (!usePlayerStore.getState().queue.length && !pendingStarts) return playTracks([track]);
  // 멈춤 번호를 적어 둡니다. 줄을 서서 기다리는 사이에 번호가 달라졌으면 그사이 멈춘 것입니다.
  const stopTicket = stops;
  // 큐를 바꾸는 다른 작업(새 큐 올리기·셔플·순서 바꾸기)과 겹치지 않게 serial 줄을 거칩니다.
  return serial(async () => {
    // 그사이 재생을 멈췄으면 끼워 넣지 않습니다.
    if (stops !== stopTicket) return;
    const { queue, index } = usePlayerStore.getState();
    const current = queue[index];
    // 앞서 올리던 큐가 실패해 비었거나, 고른 곡이 지금 듣는 곡이면 할 일이 없습니다.
    if (!current || current.id === track.id) return;
    // 목록에서 그 곡을 빼고(이미 있었다면) 지금 곡 바로 뒤에 다시 넣습니다.
    const placed = (list: Track[]) => {
      const rest = list.filter((t) => t.id !== track.id);
      const at = rest.findIndex((t) => t.id === current.id) + 1;
      return [...rest.slice(0, at), track, ...rest.slice(at)];
    };
    // 셔플을 끌 때 돌아갈 원래 순서입니다. reorder가 큐를 바꾸기 전에 읽어 둡니다(바뀐 뒤에는 옛 큐와 맞춰 볼 수 없음).
    const base = baseFor(queue);
    const order = placed(queue);
    // 그사이 멈췄거나 듣는 곡이 큐에서 빠졌으면 reorder가 false를 돌려주므로 아무것도 바꾸지 않습니다.
    if (!(await reorder(order))) return;
    // 셔플 중이면 원래 순서에도 같은 자리에 넣어, 셔플을 꺼도 듣던 곡 다음에 남게 합니다.
    baseQueue = currentOrderShuffled() ? placed(base) : order;
    // 저장소에 큐의 곡을 알려, 재생기가 쓸 파일을 지우지 않게 합니다.
    releaseUnused();
  });
}

/** 재생 목록에서 고른 곡을 뺍니다. 그사이 새 큐가 올라왔거나 멈췄으면, 옛 큐에서 고른 곡을 새 큐에서 빼지 않습니다. */
export function removeFromQueue(trackId: string): Promise<void> {
  const loadTicket = loads;
  return serial(() => {
    if (loads === loadTicket) removeNow(trackId);
  });
}

/** 재생 목록에서 고른 여러 곡을 한 번에 뺍니다. 지금 듣는 곡이 들어 있으면 남은 곡 가운데 그 자리의 곡으로 넘어갑니다. */
export function removeManyFromQueue(trackIds: string[]): Promise<void> {
  const loadTicket = loads;
  return serial(() => {
    if (loads === loadTicket) trackIds.forEach(removeNow);
  });
}

/** 재생 목록을 모두 비우고 멈춥니다. 줄을 서 있던 곡 더하기와 새 큐 요청도 그만둡니다. */
export function emptyQueue() {
  stop();
}

/**
 * 재생 목록에서 곡 하나를 한 칸 위(step -1)나 아래(step 1)로 옮깁니다. 지금 듣는 곡은 끊기지 않습니다.
 * 큐를 바꾸는 다른 작업과 겹치지 않게 serial 줄을 거치고, 그 사이 새 큐가 올라왔으면(번호표가 달라짐) 그만둡니다.
 */
export function moveInQueue(trackId: string, step: -1 | 1): Promise<void> {
  const loadTicket = loads;
  return serial(async () => {
    if (loads !== loadTicket) return;
    // 원래 배열을 건드리지 않게 복사해서 두 곡의 자리를 맞바꿉니다.
    const order = [...usePlayerStore.getState().queue];
    const from = order.findIndex((t) => t.id === trackId);
    const to = from + step;
    // 곡이 없거나 맨 위·맨 아래라 옮길 자리가 없으면 그대로 둡니다.
    if (from < 0 || !order[to]) return;
    [order[from], order[to]] = [order[to], order[from]];
    // 셔플이 꺼져 있으면 이 순서가 "원래 순서"입니다. 나중에 셔플을 켰다 꺼도 옮긴 순서로 돌아옵니다.
    if ((await reorder(order)) && !currentOrderShuffled()) baseQueue = order;
  });
}

/**
 * 곡을 어느 큐에 있든 뺍니다. 보관함에서 지운 곡처럼 다시 재생할 수 없는 곡에 씁니다.
 * 앞서 줄을 선 큐 올리기가 끝난 뒤에 빼므로, 끝나기를 기다린 뒤 파일을 지웁니다.
 */
export function forgetTrack(trackId: string): Promise<void> {
  return serial(() => removeNow(trackId));
}

/**
 * 큐에 든 곡의 정보(제목·가수·장르 등)를 고친 것으로 갈아 끼웁니다. 재생 주소·순서·재생 위치는 그대로입니다.
 * 내 FLAC의 정보를 고쳤을 때 미니 플레이어와 재생 목록이 옛 정보를 보여 주지 않게 합니다.
 */
export function updateTrackInfo(track: Track): Promise<void> {
  // 큐를 바꾸는 다른 작업과 겹치지 않게 serial 줄을 거칩니다.
  return serial(() => {
    const { queue, index } = usePlayerStore.getState();
    if (!queue.some((t) => t.id === track.id)) return;
    const swap = (t: Track) => (t.id === track.id ? { ...t, ...track, uri: t.uri } : t);
    baseQueue = baseQueue.map(swap);
    const nextQueue = queue.map(swap);
    usePlayerStore.setState({ queue: nextQueue });
    if (queue[index]?.id === track.id) syncLockScreen(nextQueue[index]);
  });
}

/** 곡을 지금 큐에서 뺍니다. 마지막 곡을 빼면 큐를 비웁니다. */
function removeNow(trackId: string) {
  const { queue, index } = usePlayerStore.getState();
  const at = queue.findIndex((t) => t.id === trackId);
  if (at < 0) return;
  if (queue.length === 1) {
    clearQueue();
    return;
  }
  if (playlist) {
    rebuilding = true;
    playlist.remove(at);
    rebuilding = false;
  }
  baseQueue = baseQueue.filter((t) => t.id !== trackId);
  const nextQueue = queue.filter((t) => t.id !== trackId);
  // 지금 곡보다 앞의 곡을 뺐으면 위치가 한 칸 당겨집니다. 지금 곡을 뺐으면 같은 자리의 다음 곡(없으면 마지막 곡)이 됩니다.
  const nextIndex = at < index ? index - 1 : Math.min(index, nextQueue.length - 1);
  usePlayerStore.setState({ queue: nextQueue, index: nextIndex });
  if (at === index) syncLockScreen(nextQueue[nextIndex]);
  releaseUnused();
}

/** 재생을 멈추고 줄을 선 새 큐 요청과 곡 더하기도 그만두게 합니다(출력 방식을 바꿀 때). */
function stop() {
  request += 1;
  stops += 1;
  clearQueue();
}

/** 큐를 비우고 재생을 멈춥니다. 줄을 선 요청은 그대로 두어, 마지막 곡을 뺀 뒤에 고른 곡은 재생됩니다. */
function clearQueue() {
  loads += 1;
  awaitingLoad = false;
  if (playlist) {
    playlist.pause();
    playlist.clear();
    playlist.clearLockScreenControls();
    lockScreenActive = false;
  }
  baseQueue = [];
  orderShuffled = null;
  usePlayerStore.setState({ queue: [], index: 0, playing: false, buffering: false, currentTime: 0, duration: 0 });
  releaseUnused();
}

/** 출력 방식을 바꾸면 다음 재생부터 새 재생기를 씁니다. 지금 재생기는 멈추고 없앱니다. */
export function setExclusiveOutput(exclusive: boolean) {
  if (usePlayerStore.getState().exclusive === exclusive) return;
  stop();
  playlist?.destroy?.();
  playlist = null;
  usePlayerStore.setState({ exclusive, output: null });
}
