// PC 앱의 비트 퍼펙트 재생기(native/gaon-audio, C로 쓴 별도 프로그램)를 expo-audio의 재생 목록과 같은 모양으로 감싸는 파일입니다.
// 엔진은 재생기가 무엇인지 몰라도 되도록 같은 함수(add, play, skipTo…)만 부릅니다. 이런 감싸개를 어댑터라고 합니다.

import type { AudioPlaylistLoopMode, AudioPlaylistStatus } from 'expo-audio';

import { isFolderUri } from '@/entities/library';

// 재생기가 알려 주는 실제 출력 상태입니다. 파일의 형식과 장치가 실제로 받은 형식을 함께 알려 줍니다.
export type OutputInfo = {
  bitPerfect: boolean;
  reason: string;
  /** 재생기가 쓰는 오디오 시스템 이름입니다(예: Core Audio, WASAPI). */
  backend: string;
  exclusive: boolean;
  fileRate: number;
  fileBits: number;
  fileChannels: number;
  deviceRate: number;
  /** 장치가 실제로 받는 샘플 형식입니다(예: s24, s32, f32). */
  deviceFormat: string;
  deviceChannels: number;
};

// 재생기가 보내는 이벤트입니다. `event` 값으로 종류를 가리는 유니온 타입이라, if로 종류를 확인하면 나머지 필드의 타입이 정해집니다.
type HelperEvent =
  | ({ event: 'output' } & OutputInfo)
  | { event: 'status'; playing: boolean; time: number; duration: number }
  | { event: 'ended' | 'ready' | 'loaded' | 'stopped' }
  /** 미리 알려 둔 다음 곡(file)을 지금 곡 뒤에 이어 붙여 재생하기 시작했습니다. */
  | { event: 'advanced'; file: string; duration: number }
  | { event: 'error'; message: string };

/** PC 앱의 preload가 window.gaonAudio로 내보내는 기능입니다. 화면(렌더러)은 이 통로로만 재생기를 조작합니다. */
export type AudioBridge = {
  prepareUrl: (url: string) => Promise<string>;
  prepareBytes: (bytes: ArrayBuffer) => Promise<string>;
  load: (name: string) => void;
  /** 지금 곡 다음에 이어 재생할 파일을 알립니다. null이면 지웁니다. 형식이 같으면 재생기가 끊김 없이 이어 붙입니다. */
  next?: (name: string | null) => void;
  play: () => void;
  pause: () => void;
  stop: () => void;
  seek: (seconds: number) => void;
  /** 소리의 배율(0~1)입니다. 1이면 원본 샘플을 그대로 보냅니다. */
  volume?: (gain: number) => void;
  onEvent: (listener: (event: HelperEvent) => void) => () => void;
};

// 통로가 있으면 돌려줍니다. 웹과 모바일 앱에는 없어 undefined입니다.
export function getAudioBridge(): AudioBridge | undefined {
  return (globalThis as { gaonAudio?: AudioBridge }).gaonAudio;
}

// 엔진이 expo-audio 재생 목록에 쓰는 것과 같은 모양입니다.
type Source = { uri: string };
type Listeners = {
  playlistStatusUpdate: (status: AudioPlaylistStatus) => void;
  trackChanged: (event: { currentIndex: number }) => void;
};

/** 엔진이 expo-audio 재생 목록에서 쓰는 기능입니다. 비트 퍼펙트 재생기도 같은 모양으로 맞춥니다. */
export type PlaylistLike = {
  loop: AudioPlaylistLoopMode;
  /** 소리의 배율(0~1)입니다. */
  volume: number;
  readonly playing: boolean;
  readonly trackCount: number;
  add: (source: Source) => void;
  insert: (source: Source, index: number) => void;
  remove: (index: number) => void;
  clear: () => void;
  skipTo: (index: number) => void;
  next: () => void;
  previous: () => void;
  play: () => void;
  pause: () => void;
  seekTo: (seconds: number) => Promise<void>;
  addListener: <K extends keyof Listeners>(name: K, listener: Listeners[K]) => unknown;
  setActiveForLockScreen: (active: boolean, metadata?: unknown, options?: unknown) => void;
  updateLockScreenMetadata: (metadata: unknown) => void;
  clearLockScreenControls: () => void;
  destroy?: () => void;
};

// 잠금 화면에 보여 줄 곡 정보입니다.
type LockMetadata = { title?: string; artist?: string; albumTitle?: string; artworkUrl?: string };

// 미디어 키·제어 센터에서 받는 동작의 이름입니다.
const MEDIA_ACTIONS = ['play', 'pause', 'previoustrack', 'nexttrack', 'seekto'] as const;

/** PC 앱 안에 든 파일(데모 곡)의 주소인지 봅니다. */
function isBundled(uri: string): boolean {
  // 앱(iOS·Android)과 테스트 환경에는 window.location이 없을 수 있습니다.
  const origin = typeof window === 'undefined' ? undefined : window.location?.origin;
  return Boolean(origin) && uri.startsWith(`${origin}/`);
}

// 브라우저의 Media Session API입니다. 운영체제의 미디어 조작(미디어 키, 제어 센터)과 이어 줍니다. 없는 환경에서는 undefined입니다.
function mediaSession(): MediaSession | undefined {
  return typeof navigator === 'undefined' ? undefined : navigator.mediaSession;
}

// 운영체제에 지금 곡의 제목·가수·그림을 알립니다.
function setMediaMetadata(metadata: unknown) {
  const session = mediaSession();
  if (!session || typeof MediaMetadata === 'undefined' || !metadata) return;
  const { title, artist, albumTitle, artworkUrl } = metadata as LockMetadata;
  session.metadata = new MediaMetadata({ title, artist, album: albumTitle, artwork: artworkUrl ? [{ src: artworkUrl }] : [] });
}

// 엔진이 넘겨주는 콜백입니다.
type Callbacks = {
  onOutput: (output: OutputInfo | null) => void;
  onError: (message: string) => void;
  /** 미디어 키의 재생입니다. 없으면 바로 재생합니다. 엔진은 앞서 난 오류를 지운 뒤 재생합니다. */
  onMediaPlay?: () => void;
  /** 미디어 키의 다음·이전입니다. 없으면 재생 목록에서 한 칸 옮깁니다. */
  onMediaNext?: () => void;
  onMediaPrevious?: () => void;
};

/**
 * 재생 목록은 화면에서 관리하고, 재생기는 지금 곡과 미리 알려 둔 다음 곡만 압니다.
 * 다음 곡은 지금 곡을 불러온 뒤 미리 받아 두고 재생기에 알려, 형식이 같으면 곡 사이 끊김 없이 이어집니다(갭리스).
 */
export function createNativePlaylist(
  bridge: AudioBridge,
  { onOutput, onError, onMediaPlay, onMediaNext, onMediaPrevious }: Callbacks,
  initialLoop: AudioPlaylistLoopMode,
): PlaylistLike {
  // 아래 변수들은 이 함수 안에만 있는 상태입니다. 돌려주는 객체의 함수들이 이 변수들을 함께 붙잡고 씁니다(클로저).
  // uris는 큐의 곡 주소, index는 지금 곡의 위치입니다.
  let uris: string[] = [];
  let index = 0;
  let loop = initialLoop;
  let gain = 1;
  // wantPlay는 "사용자가 재생을 원하는지"이고 playing은 "재생기가 실제로 소리를 내는지"입니다. 곡을 받는 동안에는 둘이 다릅니다.
  let wantPlay = false;
  let playing = false;
  // 재생기에 올라가 있는 곡의 주소입니다. null이면 다음 재생 때 다시 불러와야 합니다.
  let loadedUri: string | null = null;
  let loading = false;
  // 곡을 불러올 때마다 늘어나는 번호표입니다. 받는 사이에 다른 곡을 고르면 번호가 달라져 옛 결과를 버립니다.
  let loadToken = 0;
  let time = 0;
  let duration = 0;
  /** 재생기에 알린 다음 곡입니다. */
  let queued: { uri: string; name: string } | null = null;
  /** 다음 곡으로 받는 중인 주소입니다. */
  let preparing: string | null = null;
  /** 보낸 멈춤 중 재생기가 아직 처리하지 않은 수입니다. 그 전에 온 이벤트는 멈추기 전 곡의 것이라 버립니다. */
  let stopsPending = 0;
  // 다음 곡 맞추기를 이미 예약했는지입니다.
  let syncScheduled = false;
  const statusListeners: Listeners['playlistStatusUpdate'][] = [];
  const trackListeners: Listeners['trackChanged'][] = [];

  // 지금 상태를 엔진(구독자)과 운영체제(미디어 세션)에 알립니다.
  const publish = () => {
    const status = { playing, isBuffering: loading, currentTime: time, duration } as AudioPlaylistStatus;
    statusListeners.forEach((listener) => listener(status));
    const session = mediaSession();
    if (session?.metadata) {
      session.playbackState = playing ? 'playing' : 'paused';
      if (duration > 0 && time <= duration) session.setPositionState?.({ duration, position: time, playbackRate: 1 });
    }
  };
  // 곡이 바뀌었음을 엔진에 알립니다.
  const announceTrack = () => trackListeners.forEach((listener) => listener({ currentIndex: index }));

  // 곡을 재생기가 열 수 있게 준비하고, 재생기가 쓸 파일 이름을 돌려받습니다.
  const prepare = async (uri: string) => {
    // 내 FLAC(blob)과 앱에 든 데모 곡(같은 출처)은 화면이 읽어 넘깁니다. 재생기는 공개 미디어 주소만 직접 받습니다.
    // 음악 폴더의 곡도 같은 출처지만, 원본 파일을 재생기가 바로 읽으므로 넘기지 않습니다.
    if (uri.startsWith('blob:') || (isBundled(uri) && !isFolderUri(uri))) {
      // 기기 안의 파일이라 다시 받거나 시간을 재지 않습니다(긴 고해상도 곡도 끝까지 읽음). 오류 응답은 HTTPError로 실패합니다.
      // ky는 이 경우(PC 앱의 비트 퍼펙트 재생)에만 쓰므로 첫 묶음에 넣지 않고 처음 쓸 때 받습니다.
      const { default: ky } = await import('ky');
      const bytes = await ky.get(uri, { retry: 0, timeout: false }).arrayBuffer();
      return bridge.prepareBytes(bytes);
    }
    return bridge.prepareUrl(uri);
  };

  /** 재생기를 멈추고 다음 곡도 잊게 합니다. 멈춤을 처리했다는 알림(stopped)이 오기 전의 이벤트는 버립니다. */
  const stopHelper = () => {
    stopsPending += 1;
    queued = null;
    preparing = null;
    bridge.stop();
  };

  /** 지금 곡 다음에 재생할 곡의 위치입니다. 없으면 null입니다. 반복 설정에 따라 달라집니다. */
  const followingIndex = (): number | null => {
    if (!uris.length) return null;
    if (loop === 'single') return index;
    if (index < uris.length - 1) return index + 1;
    return loop === 'all' ? 0 : null;
  };

  /** 지금 곡이 재생기에 올라가 있을 때만 다음 곡을 미리 알립니다. */
  const wantedNext = (): string | null => {
    if (loading || !loadedUri || loadedUri !== uris[index]) return null;
    const target = followingIndex();
    return target == null ? null : uris[target];
  };

  /** 재생기에 알린 다음 곡을 지금 큐에 맞춥니다. 바뀌었으면 옛 곡을 지우고 새 곡을 받아 알립니다. */
  const syncNext = () => {
    const tell = bridge.next;
    if (!tell) return;
    const uri = wantedNext();
    // 이미 알렸거나 받는 중인 곡이면 할 일이 없습니다.
    if (uri === (queued?.uri ?? null) || (uri !== null && uri === preparing)) return;
    if (queued) {
      tell(null);
      queued = null;
    }
    preparing = uri;
    if (uri === null) return;
    prepare(uri)
      .then((name) => {
        // 받는 사이에 큐나 지금 곡이 바뀌었으면 알리지 않습니다.
        if (preparing !== uri) return;
        preparing = null;
        if (wantedNext() !== uri) return;
        queued = { uri, name };
        tell(name);
      })
      // 미리 받지 못해도 지금 곡이 끝나면 그때 다시 불러옵니다.
      .catch(() => {
        if (preparing === uri) preparing = null;
      });
  };

  /** 큐를 여러 번 바꾸는 작업(셔플 재배치 등)이 끝난 뒤 한 번만 맞춥니다. 중간 상태의 곡을 받지 않습니다. */
  const scheduleSync = () => {
    if (syncScheduled) return;
    syncScheduled = true;
    // 마이크로태스크는 "지금 실행 중인 코드가 끝난 직후"에 돕니다. 같은 흐름에서 여러 번 불러도 맨 끝에 한 번만 실행됩니다.
    queueMicrotask(() => {
      syncScheduled = false;
      syncNext();
    });
  };

  // 지금 곡을 재생기에 올립니다.
  const loadCurrent = async () => {
    const uri = uris[index];
    if (!uri) return;
    loadToken += 1;
    // 이번 불러오기의 번호표입니다.
    const token = loadToken;
    loadedUri = null;
    loading = true;
    time = 0;
    onOutput(null);
    stopHelper();
    publish();
    try {
      const name = await prepare(uri);
      // 내려받는 사이 곡을 넘겼다면 마지막에 고른 곡만 재생합니다.
      if (token !== loadToken) return;
      // 재생기가 다시 켜졌을 수도 있어 곡을 올릴 때마다 음량을 먼저 알립니다.
      bridge.volume?.(gain);
      bridge.load(name);
      loadedUri = uri;
      if (wantPlay) bridge.play();
    } catch {
      if (token === loadToken) onError('곡을 불러오지 못했습니다.');
    } finally {
      // 성공하든 실패하든, 이번 불러오기가 아직 최신일 때만 "받는 중"을 풀고 다음 곡 준비를 시작합니다.
      if (token === loadToken) {
        loading = false;
        publish();
        syncNext();
      }
    }
  };

  // 지정한 위치의 곡으로 옮깁니다. 재생을 원하는 중이면 바로 불러오고, 아니면 다음 재생 때 불러오게 표시만 합니다.
  const goTo = (target: number) => {
    index = target;
    announceTrack();
    if (wantPlay) {
      void loadCurrent();
    } else {
      loadedUri = null;
      scheduleSync();
    }
  };

  // 곡이 끝났을 때(재생기가 다음 곡을 이어 붙이지 못한 경우) 다음에 할 일을 정합니다.
  const advance = () => {
    if (loop === 'single') {
      bridge.seek(0);
      bridge.play();
    } else if (index < uris.length - 1) {
      goTo(index + 1);
    } else if (loop === 'all' && uris.length > 0) {
      goTo(0);
    } else {
      wantPlay = false;
      playing = false;
      publish();
    }
  };

  /** 재생기가 미리 알려 둔 다음 곡으로 넘어갔습니다. 그사이 큐가 바뀌어 그 곡이 다음 곡이 아니면 다음 곡을 새로 불러옵니다. */
  const advanced = (file: string, nextDuration: number) => {
    const target = followingIndex();
    const expected = queued;
    queued = null;
    if (!expected || expected.name !== file || target == null || uris[target] !== expected.uri) {
      // 큐의 끝입니다. 재생기를 멈췄으니 다시 재생하면 지금 곡을 새로 불러옵니다.
      if (target == null) {
        wantPlay = false;
        playing = false;
        loadedUri = null;
        stopHelper();
        publish();
      } else {
        goTo(target);
      }
      return;
    }
    // 한 곡 반복은 같은 곡을 이어 붙여 위치만 처음으로 돌아갑니다.
    const changed = target !== index;
    index = target;
    loadedUri = expected.uri;
    time = 0;
    duration = nextDuration;
    if (changed) announceTrack();
    publish();
    syncNext();
  };

  // 재생기가 보내는 이벤트를 받습니다. 돌려받은 함수(unsubscribe)는 destroy에서 불러 구독을 끊습니다.
  const unsubscribe = bridge.onEvent((event) => {
    if (event.event === 'stopped') {
      stopsPending = Math.max(0, stopsPending - 1);
      return;
    }
    // 재생기가 꺼졌으면 보낸 멈춤은 처리되지 않습니다. 다음 명령에 새로 켜집니다.
    if (event.event === 'error' && event.message === 'helper_stopped') stopsPending = 0;
    else if (stopsPending > 0) return;
    if (event.event === 'status') {
      // 새 곡을 받는 중에 온 상태는 앞 곡의 것이라 버립니다.
      if (loading) return;
      playing = event.playing;
      time = event.time;
      duration = event.duration;
      publish();
    } else if (event.event === 'output') {
      onOutput(event);
    } else if (event.event === 'ended') {
      advance();
    } else if (event.event === 'advanced') {
      advanced(event.file, event.duration);
    } else if (event.event === 'error') {
      wantPlay = false;
      playing = false;
      // 재생기가 다시 시작되면 불러온 곡이 없으니 다음 재생 때 다시 불러옵니다.
      loadedUri = null;
      queued = null;
      preparing = null;
      onError('재생기를 시작하지 못했습니다. 설정에서 기본 출력으로 바꿔 보세요.');
      publish();
    }
  });

  // 운영체제의 미디어 표시와 조작 연결을 모두 지웁니다.
  const clearMediaSession = () => {
    const session = mediaSession();
    if (!session) return;
    session.metadata = null;
    session.playbackState = 'none';
    MEDIA_ACTIONS.forEach((action) => session.setActionHandler(action, null));
  };

  // 엔진에 돌려주는 객체입니다. expo-audio 재생 목록과 같은 이름의 함수를 갖습니다.
  const playlist: PlaylistLike = {
    // get·set을 쓰면 `playlist.loop = 'all'`처럼 값을 넣을 때 함수가 실행됩니다. 반복이 바뀌면 다음 곡도 달라져 다시 맞춥니다.
    get volume() {
      return gain;
    },
    set volume(value) {
      gain = value;
      bridge.volume?.(value);
    },
    get loop() {
      return loop;
    },
    set loop(value) {
      loop = value;
      scheduleSync();
    },
    get playing() {
      return playing;
    },
    get trackCount() {
      return uris.length;
    },
    add: ({ uri }) => {
      uris.push(uri);
      scheduleSync();
    },
    // 지금 곡의 앞에 끼워 넣으면 지금 곡의 위치가 한 칸 밀립니다.
    insert: ({ uri }, at) => {
      uris.splice(at, 0, uri);
      if (at <= index && uris.length > 1) index += 1;
      scheduleSync();
    },
    // 지금 곡을 뺐으면 그 자리에 온 곡을 불러옵니다. 앞의 곡을 뺐으면 위치만 한 칸 당깁니다.
    remove: (at) => {
      uris.splice(at, 1);
      if (at < index) {
        index -= 1;
      } else if (at === index) {
        index = Math.min(index, Math.max(uris.length - 1, 0));
        if (wantPlay) {
          void loadCurrent();
          return;
        }
        loadedUri = null;
      }
      scheduleSync();
    },
    // 큐를 비우고 재생기를 멈춥니다. 번호표를 올려 받는 중이던 곡의 결과를 버립니다.
    clear: () => {
      uris = [];
      index = 0;
      loadedUri = null;
      loadToken += 1;
      loading = false;
      stopHelper();
      onOutput(null);
    },
    skipTo: (target) => {
      if (target < 0 || target >= uris.length) return;
      goTo(target);
    },
    next: () => {
      if (index < uris.length - 1) goTo(index + 1);
    },
    previous: () => {
      if (index > 0) goTo(index - 1);
    },
    // 이미 올라가 있는 곡이면 바로 재생하고, 아니면 불러온 뒤 재생합니다.
    play: () => {
      wantPlay = true;
      if (loadedUri && loadedUri === uris[index]) bridge.play();
      else void loadCurrent();
    },
    pause: () => {
      wantPlay = false;
      bridge.pause();
    },
    // expo-audio와 모양을 맞추려고 async입니다(Promise를 돌려줌).
    seekTo: async (seconds) => {
      if (loadedUri) bridge.seek(seconds);
    },
    addListener: (name, listener) => {
      if (name === 'playlistStatusUpdate') statusListeners.push(listener as Listeners['playlistStatusUpdate']);
      else trackListeners.push(listener as Listeners['trackChanged']);
    },
    // 재생기는 운영체제 미디어 조작(미디어 키, 제어 센터)을 Media Session으로 받습니다.
    setActiveForLockScreen: (active, metadata) => {
      const session = mediaSession();
      if (!session) return;
      if (!active) {
        clearMediaSession();
        return;
      }
      setMediaMetadata(metadata);
      session.setActionHandler('play', () => (onMediaPlay ? onMediaPlay() : playlist.play()));
      session.setActionHandler('pause', () => playlist.pause());
      session.setActionHandler('previoustrack', () => (onMediaPrevious ? onMediaPrevious() : playlist.previous()));
      session.setActionHandler('nexttrack', () => (onMediaNext ? onMediaNext() : playlist.next()));
      session.setActionHandler('seekto', (details) => {
        if (details.seekTime != null) void playlist.seekTo(details.seekTime);
      });
      publish();
    },
    updateLockScreenMetadata: (metadata) => setMediaMetadata(metadata),
    clearLockScreenControls: clearMediaSession,
    // 재생기를 더 쓰지 않을 때(출력 방식을 바꿀 때) 구독과 표시를 모두 정리합니다.
    destroy: () => {
      unsubscribe();
      loadToken += 1;
      stopHelper();
      onOutput(null);
      clearMediaSession();
    },
  };
  return playlist;
}
