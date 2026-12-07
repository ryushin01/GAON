// 홈의 첫 화면인 디스크 무대입니다. 순위별 디스크가 대각선으로 늘어서 있고 휠·끌기·방향키·누르기로 넘깁니다.
// 움직임은 Reanimated의 공유 값(progress)으로 그립니다. 공유 값은 애니메이션 스레드가 직접 읽어, 넘기는 동안 React가 다시 그리지 않습니다.

import type { ComponentRef, ReactNode } from 'react';
import { useCallback, useEffect, useEffectEvent, useMemo, useRef, useState } from 'react';
import { Platform, Pressable, Text, View, useWindowDimensions } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Extrapolation,
  FadeInDown,
  interpolate,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  type SharedValue,
} from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { scheduleOnRN, scheduleOnUI } from 'react-native-worklets';

import { displayTitle, formatQualityShort, type Track } from '@/entities/music';
import { MONO_FONT, sansFont, WIDE_LAYOUT_MIN_WIDTH } from '@/shared/config';
import { focusNode, formatCount, markFirstImage, useFirstImage, zeroPad } from '@/shared/lib';
import { AppText, Disc, Icon, MetaRow, Panel, useLiveReducedMotion, useNavSlot, VisuallyHidden } from '@/shared/ui';

import { nearby, withNearby } from '../lib/loadedDiscs';
import { snapIndex, wheelPixels } from '../lib/wheel';
import { TrackIndex } from './TrackIndex';

type Props = {
  tracks: Track[];
  /** 스테이지의 높이입니다. */
  viewport: number;
  /** 다른 화면이 위에 있으면 꺼서 키보드 입력을 가로채지 않습니다. */
  active: boolean;
  playingId?: string;
  onPlay: (track: Track) => void;
  onOpen: (track: Track) => void;
  /** 무대 왼쪽 위에 놓을 머리말입니다(로고). */
  header: ReactNode;
  /** 휠로 디스크를 넘겨도 되는지 묻습니다. 페이지가 아래로 스크롤된 동안에는 페이지가 휠을 씁니다. */
  canCapture?: () => boolean;
  /** 아래의 최신 앨범과 TOP 100으로 내려갑니다. */
  onMore?: () => void;
};

/** 디스크 하나를 넘기는 데 드는 휠 거리입니다. */
const WHEEL_STEP = 560;
/** 동작 줄이기에서는 이만큼 굴리면 한 칸만 넘어갑니다. */
const REDUCED_WHEEL_STEP = 100;
// 휠이 이 시간 동안 멈추면 가장 가까운 순위에 붙입니다.
const SNAP_DELAY_MS = 160;
/** 가운데 디스크가 오지 않아도 이 시간이 지나면 나머지 이미지를 받습니다. */
const FIRST_IMAGE_WAIT_MS = 4000;

// 스프링 애니메이션의 성질입니다. damping이 클수록 덜 출렁이고, stiffness가 클수록 빨리 붙습니다.
const SPRING = { damping: 26, stiffness: 130, mass: 1 };
/** 이보다 낮은 창은 한 화면에 담기 어려워 세로로 스크롤합니다. */
const MIN_STAGE_HEIGHT = 560;

/**
 * 디스크가 놓이는 대각선입니다. 왼쪽은 멀고 작게, 오른쪽은 가깝고 크게 보입니다.
 * OFFSETS는 "가운데에서 몇 칸 떨어졌는지"이고, 아래 배열들은 그 자리에서의 가로·세로 위치(디스크 크기의 배수), 크기, 투명도입니다.
 */
const OFFSETS = [-3, -2, -1, 0, 1, 2];
const X = [-2.6, -1.78, -0.9, 0, 1.08, 2.2];
const Y = [0.3, 0.29, 0.21, 0, -0.34, -0.6];
const SCALE = [0.45, 0.6, 0.8, 1, 1.06, 1.1];
const OPACITY = [0, 1, 1, 1, 1, 0];

// 무대의 디스크 한 장이 받는 속성입니다.
type DiscProps = { track: Track; position: number; progress: SharedValue<number>; size: number; spinning: boolean; load: boolean; important: boolean };

// 디스크 한 장입니다. 자기 순위(position)와 지금 진행 값(progress)의 차이로 놓일 자리를 계산합니다.
function StageDisc({ track, position, progress, size, spinning, load, important }: DiscProps) {
  // 이 함수는 애니메이션 스레드에서 프레임마다 돕니다. interpolate는 표(OFFSETS → X 등)의 사이 값을 채워 주고,
  // CLAMP는 표의 범위를 벗어나면 끝 값에 머물게 합니다.
  const style = useAnimatedStyle(() => {
    const offset = position - progress.get();
    return {
      opacity: interpolate(offset, OFFSETS, OPACITY, Extrapolation.CLAMP),
      transform: [
        { translateX: interpolate(offset, OFFSETS, X, Extrapolation.CLAMP) * size },
        { translateY: interpolate(offset, OFFSETS, Y, Extrapolation.CLAMP) * size },
        { scale: interpolate(offset, OFFSETS, SCALE, Extrapolation.CLAMP) },
        { rotate: `${offset * 7}deg` },
      ],
    };
  });
  return (
    <Animated.View style={[stageDiscStyle, style]}>
      {/* load가 꺼져 있으면 주소를 주지 않아 이미지를 받지 않습니다. 가운데 디스크는 높은 우선순위로 받고, 다 받으면 신호를 보냅니다. */}
      <Disc uri={load ? (track.discUri ?? track.artUri) : undefined} size={size} tilted spinning={spinning} priority={important ? 'high' : 'normal'} onLoad={important ? markFirstImage : undefined} />
    </Animated.View>
  );
}

/** 긴 크레딧을 사람마다 한 줄로 보여 줍니다. 작사·작곡·편곡에 겹치는 이름은 한 번만 남깁니다. */
function credits(track: Track) {
  return [...new Set([...track.lyricists, ...track.composers, ...track.arrangers])];
}

/** 곡마다 다른 인용구 두 개입니다. 가사가 있는 곡만 보여 줍니다. 첫 줄과 마지막 줄을 씁니다. */
function quotesOf(track: Track) {
  const lines = track.lyrics.map((line) => line.text).filter(Boolean);
  if (lines.length === 0) return [];
  const first = { stat: formatQualityShort(track.format), source: track.lyricists[0] ?? track.artists[0], text: lines[0] };
  const last = lines[lines.length - 1];
  return last === lines[0]
    ? [first]
    : [first, { stat: track.likes != null ? `좋아요 ${formatCount(track.likes)}` : track.albumTitle, source: track.artists[0], text: last }];
}

/** 순위별 디스크를 대각선으로 늘어놓고 휠, 끌기, 방향키, 양옆 디스크로 넘기는 한 화면입니다. */
export function DiscStage({ tracks, viewport, active, playingId, onPlay, onOpen, header, canCapture, onMore }: Props) {
  const { theme } = useUnistyles();
  const { width } = useWindowDimensions();
  const reduced = useLiveReducedMotion();
  // 창이 충분히 높아 무대를 한 화면에 담을 수 있는지와, 넓은 배치를 쓸지입니다.
  const fits = viewport >= MIN_STAGE_HEIGHT;
  const wide = width >= WIDE_LAYOUT_MIN_WIDTH && fits;
  const last = tracks.length - 1;

  // 지금 가운데에 온 순위(React 상태)입니다. 곡 정보 글자를 바꾸는 데 씁니다.
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  // progress는 지금 그려지는 위치(소수: 1.4면 1위와 2위 사이), target은 가려는 순위, panStart는 끌기를 시작했을 때의 위치입니다.
  const progress = useSharedValue(0);
  const target = useSharedValue(0);
  const panStart = useSharedValue(0);
  // 휠 처리에 쓰는 값입니다. ref에 두어 바뀌어도 다시 그리지 않고, 다음 이벤트에서 이어서 씁니다.
  const wheelRest = useRef(0);
  const wheelStart = useRef<number | null>(null);
  // 실제 요소를 가리키는 ref입니다. 휠 이벤트를 걸거나(rootRef) 초점을 되돌리는 데(toggleRef) 씁니다.
  const rootRef = useRef<ComponentRef<typeof View>>(null);
  const toggleRef = useRef<ComponentRef<typeof View>>(null);
  const setNavNode = useNavSlot((s) => s.setNode);

  // 공유 값의 변화를 지켜보는 훅입니다. progress를 반올림한 값이 바뀌면(다른 순위가 가운데에 오면)
  // scheduleOnRN으로 React 쪽의 setIndex를 불러 곡 정보를 바꿉니다. 애니메이션 스레드에서 React 함수를 직접 부를 수는 없습니다.
  useAnimatedReaction(
    () => Math.round(progress.get()),
    (current, previous) => {
      if (current !== previous) scheduleOnRN(setIndex, current);
    },
  );

  // 지정한 순위로 옮깁니다. 범위를 넘지 않게 가두고, 스프링으로 부드럽게(동작 줄이기에서는 바로) 옮깁니다.
  const moveTo = useCallback(
    (value: number) => {
      const next = Math.max(0, Math.min(last, value));
      target.set(next);
      progress.set(reduced ? Math.round(next) : withSpring(next, SPRING));
    },
    [last, progress, reduced, target],
  );

  /**
   * 지금 목표에서 한 칸씩 옮깁니다. 앱에서는 목표 값이 애니메이션 스레드에 있어,
   * 빠르게 두 번 누를 때 같은 값을 읽지 않도록 그 스레드에서 읽고 바꾸기를 한 번에 합니다.
   */
  const moveBy = useCallback(
    (step: number) => {
      scheduleOnUI(() => {
        // 이 표시가 있는 함수(워클릿)는 애니메이션 스레드에서 실행됩니다.
        'worklet';
        const next = Math.max(0, Math.min(last, Math.round(target.get()) + step));
        target.set(next);
        progress.set(reduced ? next : withSpring(next, SPRING));
      });
    },
    [last, progress, reduced, target],
  );

  // 순위 목록을 닫고 초점을 "목록" 버튼으로 돌려줍니다. 초점이 사라진 채 남지 않게 합니다.
  const closeIndex = useCallback(() => {
    setOpen(false);
    focusNode(toggleRef.current);
  }, []);

  useEffect(() => {
    // 휠은 디스크를 넘깁니다. 첫 곡이나 마지막 곡에 닿으면 페이지를 스크롤합니다. 웹에서만, 무대가 한 화면에 담길 때만 겁니다.
    if (Platform.OS !== 'web' || !fits) return;
    const element = rootRef.current as unknown as HTMLElement | null;
    if (!element) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onWheel = (event: WheelEvent) => {
      // Ctrl+휠과 핀치는 브라우저의 화면 확대에 맡깁니다.
      if (open || event.ctrlKey) return;
      if (canCapture && !canCapture()) return;
      const delta = wheelPixels(event, viewport);
      const position = target.get();
      // 끝에 닿은 뒤 같은 방향의 휠은 관성이 남아 있어도 바로 페이지에 넘깁니다.
      if ((delta > 0 && position >= last - 0.001) || (delta < 0 && position <= 0.001)) {
        clearTimeout(timer);
        wheelStart.current = null;
        wheelRest.current = 0;
        return;
      }
      // 여기부터는 우리가 휠을 씁니다. 기본 동작(페이지 스크롤)을 막습니다.
      event.preventDefault();
      // 동작 줄이기에서는 따라 움직이지 않고, 일정량이 쌓이면 한 칸씩만 넘깁니다.
      if (reduced) {
        wheelRest.current += delta;
        if (Math.abs(wheelRest.current) >= REDUCED_WHEEL_STEP) {
          moveTo(Math.round(target.get()) + Math.sign(wheelRest.current));
          wheelRest.current = 0;
        }
        return;
      }
      // 휠을 굴리기 시작한 순위를 기억해 두고, 굴린 만큼 따라 움직입니다. 잠깐 멈추면 가장 가까운 순위에 붙입니다.
      wheelStart.current ??= Math.round(target.get());
      moveTo(target.get() + delta / WHEEL_STEP);
      clearTimeout(timer);
      timer = setTimeout(() => {
        moveTo(snapIndex(wheelStart.current ?? Math.round(target.get()), target.get(), last));
        wheelStart.current = null;
      }, SNAP_DELAY_MS);
    };
    // passive: false여야 preventDefault로 페이지 스크롤을 막을 수 있습니다.
    element.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      clearTimeout(timer);
      element.removeEventListener('wheel', onWheel);
      // 멈추기 전에 끊긴 휠은 바로 제자리를 찾아, 다음 휠에 옛 시작점이 남지 않게 합니다.
      if (wheelStart.current != null) {
        moveTo(snapIndex(wheelStart.current, target.get(), last));
        wheelStart.current = null;
      }
    };
  }, [canCapture, fits, last, moveTo, open, reduced, target, viewport]);

  // 방향키로 넘기고, 목록은 Esc로 닫습니다.
  // useEffectEvent는 "effect 안에서 부르지만 effect를 다시 걸게 하지는 않는" 함수를 만듭니다.
  // 이 함수는 언제 불려도 가장 최근 렌더의 값(open, fits, last…)을 읽습니다. 그래서 아래 effect는 active가 바뀔 때만 리스너를 다시 답니다.
  const onKey = useEffectEvent((event: KeyboardEvent) => {
    // 다른 곳에서 이미 처리했거나 조합 키(Alt·Ctrl·Cmd)와 함께 누른 것은 브라우저 단축키일 수 있어 건드리지 않습니다.
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    if (open) {
      if (event.key === 'Escape') closeIndex();
      return;
    }
    // 입력 칸이나 슬라이더에서 누른 방향키는 그쪽의 것입니다.
    if (event.target instanceof Element && event.target.closest('input, textarea, select, [role="slider"]')) return;
    const current = Math.round(target.get());
    // 낮은 창은 세로로 스크롤하므로 세로 이동 키를 남겨 둡니다(좌우 키만 씁니다).
    const sideways: Record<string, number> = { ArrowRight: current + 1, ArrowLeft: current - 1 };
    const keys: Record<string, number> = fits ? { ...sideways, ArrowDown: current + 1, PageDown: current + 1, ArrowUp: current - 1, PageUp: current - 1, Home: 0, End: last } : sideways;
    // 우리가 다루는 키일 때만 기본 동작을 막고 옮깁니다.
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    moveTo(keys[event.key]);
  });

  useEffect(() => {
    if (Platform.OS !== 'web' || !active) return;
    // 창 전체에서 키 입력을 듣습니다. 이 화면이 맨 앞일 때만(active) 듣고, 정리 함수에서 떼어 냅니다.
    const listener = (event: KeyboardEvent) => onKey(event);
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, [active]);

  // 디스크 크기입니다. 넓은 화면은 창 높이·너비에 맞추되 640px을 넘지 않고, 좁은 화면은 너비의 68%를 넘지 않습니다.
  const size = wide ? Math.min(viewport * 0.6, width * 0.42, 640) : Math.min(width * 0.68, Math.max(170, viewport * 0.36));

  // 가로로 끌어서 넘깁니다. 세로로 밀면 페이지를 스크롤합니다(failOffsetY).
  // 제스처의 콜백(onStart 등)은 애니메이션 스레드에서 돌아, 손가락을 따라오는 움직임이 끊기지 않습니다.
  const pan = useMemo(() => {
    const gesture = Gesture.Pan()
      .enabled(!open)
      .minDistance(12)
      .onStart(() => {
        panStart.set(progress.get());
      })
      .onUpdate((event) => {
        const travel = event.translationX / (size * 1.2);
        progress.set(Math.max(0, Math.min(last, panStart.get() - travel)));
      })
      // 손을 떼면 놓는 속도(velocityX)를 보태 가장 가까운 순위에 붙입니다. 세게 밀면 한 칸 더 갑니다.
      .onEnd((event) => {
        const landed = Math.max(0, Math.min(last, Math.round(progress.get() - event.velocityX / 2600)));
        progress.set(reduced ? landed : withSpring(landed, SPRING));
        target.set(landed);
      });
    return gesture.activeOffsetX([-14, 14]).failOffsetY([-14, 14]);
  }, [last, open, panStart, progress, reduced, size, target]);

  // 곡 수가 줄어도 범위를 넘지 않게 가둔 지금 순위입니다.
  const position = Math.min(index, last);
  // 화면에 보이는 가까운 디스크만 이미지를 받고, 넘기면서 다음 것을 받습니다. 한 번 받은 것은 그대로 둡니다.
  // 목록에서 멀리 건너뛰어도 건너뛴 디스크는 받지 않도록, 실제로 가까이 온 순위만 기록합니다.
  const [loaded, setLoaded] = useState<ReadonlySet<number>>(() => new Set(nearby(0, last)));
  const firstImageReady = useFirstImage(FIRST_IMAGE_WAIT_MS);
  const nextLoaded = withNearby(loaded, position, last);
  // 렌더 중에 상태를 바꾸는 드문 패턴입니다. "다른 값에서 계산되는 상태"를 effect 없이 맞추는 React의 권장 방법이고,
  // 같은 집합이면 부르지 않으므로 끝없이 되풀이하지 않습니다.
  if (nextLoaded !== loaded) setLoaded(nextLoaded);
  const track = tracks[position];
  const title = displayTitle(track);
  const names = credits(track);
  const quotes = quotesOf(track).slice(0, wide ? 2 : 1);
  // 곡 정보가 바뀔 때 아래에서 떠오르는 등장 효과입니다. 동작 줄이기에서는 주지 않습니다.
  const enter = reduced ? undefined : FadeInDown.duration(360);

  // "목록" 버튼입니다. 넓은 화면에서는 상단 메뉴에 맡기므로(아래 effect) 요소를 기억해 두고 필요할 때만 새로 만듭니다.
  const toggle = useMemo(
    () => (
      <Pressable ref={toggleRef} role="button" aria-expanded={open} onPress={() => (open ? closeIndex() : setOpen(true))} style={styles.toggle}>
        <Text style={styles.toggleLabel}>목록</Text>
        <Icon aria-hidden name={open ? 'chevron-up' : 'chevron-down'} size={14} color={theme.colors.text} />
      </Pressable>
    ),
    [closeIndex, open, theme.colors.text],
  );

  // 넓은 화면에서 이 화면이 맨 앞일 때 "목록" 버튼을 상단 메뉴 끝에 넣고, 사라질 때 뺍니다.
  useEffect(() => {
    setNavNode(wide && active ? toggle : null);
    return () => setNavNode(null);
  }, [active, setNavNode, toggle, wide]);

  // 표시할 순위입니다. 데이터에 순위가 없으면 놓인 순서를 씁니다.
  const rankNo = track.rank ?? position + 1;
  const info = (
    <View style={wide ? styles.infoWide : styles.info}>
      {/* key가 바뀌면 React는 요소를 새로 만듭니다. 곡이 바뀔 때마다 등장 효과가 다시 돕니다. */}
      <Animated.View key={track.id} entering={enter}>
        {/* 순위·음질 머리말은 아래 표와 같은 내용이라 보조 기술에서 숨깁니다. */}
        <View aria-hidden style={styles.eyebrow}>
          <AppText variant="label" tone="muted">{`TOP ${zeroPad(rankNo)} / ${zeroPad(tracks.length)}`}</AppText>
          <AppText variant="label" tone="signal">{formatQualityShort(track.format)}</AppText>
        </View>
        <Pressable role="link" onPress={() => onOpen(track)}>
          <Text role="heading" aria-level={2} numberOfLines={2} style={styles.title}>{title}</Text>
        </Pressable>
        <MetaRow label="가수">{track.artists.join(', ')}</MetaRow>
        <MetaRow label="발매">{track.released?.slice(0, 4) ?? '-'}</MetaRow>
        <MetaRow label="순위">{`${rankNo}위`}</MetaRow>
        {names.length > 0 && (
          <MetaRow label="참여">
            <AppText numberOfLines={wide ? 4 : 1} style={styles.credits}>{names.join(wide ? '\n' : ', ')}</AppText>
          </MetaRow>
        )}
      </Animated.View>
    </View>
  );

  // 가사 인용구입니다. 가사가 없는 곡은 그리지 않습니다.
  const quoteRow = quotes.length > 0 && (
    <View style={wide ? styles.quotesWide : styles.quotes}>
      {quotes.map((quote) => (
        <Animated.View key={`${track.id}-${quote.stat}`} entering={enter} style={styles.quote}>
          <View style={styles.quoteHead}>
            <AppText variant="label" tone="signal">{quote.stat}</AppText>
            <AppText variant="label" tone="muted">{`// ${quote.source}`}</AppText>
          </View>
          <Text numberOfLines={2} style={styles.quoteText}>“{quote.text}”</Text>
        </Animated.View>
      ))}
    </View>
  );

  // 디스크를 하나씩 넘기지 않고 아래의 최신 앨범과 TOP 100으로 바로 갑니다.
  const skip = onMore && (
    <Pressable role="button" onPress={onMore} style={styles.skip}>
      <Text aria-hidden style={styles.skipLabel}>{'>'}</Text>
      <Text style={styles.skipLabel}>건너뛰기</Text>
      <VisuallyHidden> 최신 앨범과 TOP 100으로</VisuallyHidden>
      <Icon aria-hidden name="arrow-down" size={14} color={theme.colors.text} />
    </Pressable>
  );

  // 한 화면에 담길 때만 높이를 정합니다. 낮은 창에서는 내용만큼 늘어나 세로로 스크롤됩니다.
  const stageHeight = fits ? viewport : undefined;
  const discBand = wide ? styles.discsWide : [styles.discs, { minHeight: size * 1.04 }];

  // 가운데 디스크를 누르면 재생하고, 양옆 디스크를 누르면 그쪽으로 넘어갑니다.
  // 넘어가는 중에 또 눌러도 한 칸씩 더 가도록 화면의 순위가 아니라 목표 순위를 기준으로 합니다.
  // zone은 누르는 영역의 왼쪽 위치와 너비를 화면 밖으로 나가지 않게 계산합니다.
  const zone = (center: number, zoneSize: number) => {
    const left = Math.max(0, center - zoneSize / 2);
    return { left, width: Math.min(width, center + zoneSize / 2) - left };
  };
  const discs = (
    <View style={discBand}>
      {/* 디스크 그림은 꾸밈이라 누르기와 보조 기술에서 빼고, 누르는 영역은 아래의 투명한 버튼이 맡습니다. */}
      <View pointerEvents="none" aria-hidden style={styles.discLayer}>
        {tracks.map((item, i) => (
          <StageDisc
            key={item.id}
            track={item}
            position={i}
            progress={progress}
            size={size}
            spinning={playingId === item.id && i === position}
            // 가운데 디스크를 혼자 먼저 받고, 옆 디스크는 그 다음에 받습니다.
            load={loaded.has(i) && (i === position || firstImageReady)}
            important={i === position}
          />
        ))}
      </View>
      {/* 투명한 버튼 세 개입니다(이전 순위, 듣기, 다음 순위). 화면 낭독기와 키보드는 이 버튼으로 조작합니다. */}
      <View style={[styles.hitRow, { height: size }]}>
        {position > 0 && (
          <Pressable role="button" aria-label="이전 순위" onPress={() => moveBy(-1)} style={[styles.hit, zone(width / 2 - 0.9 * size, size * 0.8)]} />
        )}
        <Pressable role="button" aria-label={`${title} 듣기`} onPress={() => onPlay(track)} style={[styles.hit, styles.hitRound, zone(width / 2, size)]} />
        {position < last && (
          <Pressable role="button" aria-label="다음 순위" onPress={() => moveBy(1)} style={[styles.hit, zone(width / 2 + 1.08 * size, size)]} />
        )}
      </View>
    </View>
  );

  // 넓은 화면은 디스크를 바탕에 깔고 정보 패널·건너뛰기·인용구를 그 위에 띄웁니다. 좁은 화면은 위에서 아래로 쌓습니다.
  const body = wide ? (
    <View style={styles.flex}>
      {discs}
      <View style={styles.leftWide}>
        {header}
        <Panel style={styles.infoPanel}>{info}</Panel>
      </View>
      {skip && <View style={styles.skipWide}>{skip}</View>}
      {quoteRow}
    </View>
  ) : (
    <View style={[styles.column, fits && styles.flex]}>
      <View style={styles.headerRow}>
        <View style={styles.flex}>{header}</View>
        {skip}
        {toggle}
      </View>
      {info}
      <View style={[styles.flexMin, !fits && { minHeight: size * 1.1 }]}>{discs}</View>
      {quoteRow}
    </View>
  );

  return (
    // 이 안의 영역에서 끌기 제스처를 받습니다.
    <GestureDetector gesture={pan}>
      <View ref={rootRef} style={[styles.root, stageHeight ? { height: stageHeight } : undefined]}>
        {/* 넘길 때마다 정보 영역 전체를 읽지 않고 순위와 제목, 가수만 짧게 알립니다. */}
        <View role="status" accessibilityLiveRegion={Platform.OS === 'android' ? 'polite' : undefined} style={styles.announce}>
          <VisuallyHidden>{`${rankNo}위 ${title}, ${track.artists.join(', ')}`}</VisuallyHidden>
        </View>
        {open && <TrackIndex tracks={tracks} current={position} wide={wide} onSelect={(i) => { moveTo(i); closeIndex(); }} onClose={closeIndex} />}
        {body}
      </View>
    </GestureDetector>
  );
}

// Animated.View는 Unistyles가 다루는 기본 컴포넌트가 아니라, 바뀌지 않는 값을 일반 객체로 넘깁니다.
const stageDiscStyle = { position: 'absolute' } as const;

const styles = StyleSheet.create((theme) => ({
  root: { overflow: 'hidden', width: '100%' },
  announce: { position: 'absolute', width: 1, height: 1, overflow: 'hidden' },
  flex: { flex: 1, minWidth: 0 },
  flexMin: { flex: 1, minHeight: 0 },
  column: { gap: theme.spacing.xs, paddingBottom: theme.spacing.sm },
  headerRow: { flexDirection: 'row', alignItems: 'center', paddingRight: theme.spacing.sm },
  discs: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  discsWide: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center' },
  discLayer: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center' },
  hitRow: { width: '100%' },
  hit: { position: 'absolute', top: 0, bottom: 0 },
  hitRound: { borderRadius: 9999 },
  leftWide: { position: 'absolute', top: theme.spacing.lg, left: theme.spacing.lg, width: 336 },
  infoPanel: { paddingVertical: theme.spacing.lg, paddingHorizontal: theme.spacing.md },
  info: { paddingHorizontal: theme.spacing.lg },
  infoWide: { paddingHorizontal: theme.spacing.sm },
  eyebrow: { flexDirection: 'row', justifyContent: 'space-between', gap: theme.spacing.sm, paddingBottom: theme.spacing.xs },
  title: { ...sansFont('300', true), color: theme.colors.text, fontSize: { xs: 30, md: 40 }, lineHeight: { xs: 36, md: 46 }, letterSpacing: { xs: -1.2, md: -2 }, paddingBottom: theme.spacing.sm },
  credits: { textAlign: 'right' },
  quotes: { alignItems: 'center', paddingHorizontal: theme.spacing.lg },
  quotesWide: { position: 'absolute', left: 0, right: 0, bottom: theme.spacing.xl, flexDirection: 'row', justifyContent: 'center', gap: 56, pointerEvents: 'none' },
  quote: { width: 300, maxWidth: '100%', gap: 4, paddingLeft: theme.spacing.md, borderLeftWidth: 1, borderLeftColor: theme.colors.border },
  quoteHead: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm },
  quoteText: { ...sansFont('300'), color: theme.colors.text, fontSize: 19, lineHeight: 26, letterSpacing: -0.6 },
  toggle: { flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 44, minWidth: 44, justifyContent: 'center', paddingHorizontal: theme.spacing.sm },
  skip: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44, minWidth: 44, justifyContent: 'center', paddingHorizontal: theme.spacing.md, borderWidth: 1, borderColor: theme.colors.rule, backgroundColor: theme.colors.panel },
  skipWide: { position: 'absolute', right: theme.spacing.lg, bottom: 112 },
  skipLabel: { color: theme.colors.text, fontFamily: MONO_FONT, fontSize: 12, fontWeight: '700', letterSpacing: 0.6 },
  toggleLabel: { color: theme.colors.text, fontFamily: MONO_FONT, fontSize: 12, fontWeight: '500', letterSpacing: 1.2 },
}));
