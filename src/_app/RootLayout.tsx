// 앱 전체를 감싸는 가장 바깥 틀입니다. 전역 준비(테마, 로그인, 동기화, 글꼴, 제목)를 하고 화면 스택을 그립니다.

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import * as Font from 'expo-font';
import { Stack, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useSyncExternalStore } from 'react';
import { Platform } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useUnistyles } from 'react-native-unistyles';

import { useLibraryStore } from '@/entities/library';
import { startSession } from '@/entities/session';
import { useThemeStore } from '@/features/change-theme';
import { restoreLocalArt, startMusicFolder, upgradeLyrics } from '@/features/import-local';
import { forgetTrack, ShortcutsDialog, startPlayerLink, startQueueArt, updateTrackInfo, usePlayerStore } from '@/features/player';
import { restoreOffline } from '@/features/save-offline';
import { startLibrarySync } from '@/features/sync-library';
import { webAssetPath } from '@/shared/config';
import { SkipLink, useLiveReducedMotion } from '@/shared/ui';

import { attachFonts } from './attachFonts';
import { FONT_SOURCES } from './fontSources';

// 아래 몇 줄은 컴포넌트 밖(모듈 최상위)이라 앱을 켤 때 한 번만 실행됩니다.
// 저장한 테마를 읽은 뒤에 첫 화면을 그립니다. 시스템 테마가 잠깐 보였다가 바뀌는 깜빡임을 막습니다.
void useThemeStore.persist.rehydrate();
// "테마를 다 읽었다"는 알림을 구독하는 함수입니다. 아래 useSyncExternalStore에 넘깁니다.
const subscribeThemeHydration = (onChange: () => void) => useThemeStore.persist.onFinishHydration(onChange);

// 로그인을 설정한 빌드에서만 저장된 로그인을 읽고 보관함 동기화를 시작합니다. 여러 번 불러도 한 번만 시작됩니다.
startSession();
startLibrarySync();

// TanStack Query의 저장소입니다. 서버에서 받은 데이터(카탈로그)를 기억하고, 실패하면 두 번 더 시도합니다.
// 컴포넌트 안에서 만들면 렌더마다 새로 생겨 캐시를 잃으므로 밖에 둡니다.
const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 2 } },
});

// 주소 → 화면 제목 표입니다. 정규식과 제목의 쌍(튜플)을 위에서부터 맞춰 봅니다.
const PAGE_TITLES: [RegExp, string][] = [
  [/^\/$/, '홈'],
  [/^\/chart/, 'TOP 100'],
  [/^\/event/, '청음 행사'],
  [/^\/search/, '검색'],
  [/^\/library/, '보관함'],
  [/^\/album\//, '앨범'],
  [/^\/artist\//, '가수'],
  [/^\/track\//, '곡 정보'],
  [/^\/playlist\//, '플레이리스트'],
  [/^\/player/, '플레이어'],
  [/^\/settings/, '설정'],
];

// 주소에 맞는 제목을 찾아 `제목 - GAON`으로 만듭니다. 맞는 것이 없으면 `GAON`만 씁니다.
function pageTitle(pathname: string): string {
  const match = PAGE_TITLES.find(([pattern]) => pattern.test(pathname));
  return match ? `${match[1]} - GAON` : 'GAON';
}

// 앱의 루트 컴포넌트입니다. app/_layout.tsx가 이것을 default로 내보냅니다.
export function RootLayout() {
  // rt는 기기·화면 정보(지금 테마 이름 등), theme은 지금 테마의 토큰입니다.
  const { rt, theme } = useUnistyles();
  // 지금 주소입니다. 화면을 옮길 때마다 바뀝니다.
  const pathname = usePathname();
  // 사용 중에 바꾼 동작 줄이기 설정도 화면 전환에 바로 반영합니다.
  const reduceMotion = useLiveReducedMotion();
  // React 밖의 값(스토어가 저장된 테마를 다 읽었는지)을 구독합니다. 다 읽으면 true가 되어 다시 그립니다.
  const themeReady = useSyncExternalStore(subscribeThemeHydration, useThemeStore.persist.hasHydrated);

  useEffect(() => {
    // 웹과 PC 앱에서 화면마다 제목이 달라야 합니다(WCAG 2.4.2). 주소가 바뀔 때마다 탭 제목을 바꿉니다.
    if (Platform.OS === 'web') document.title = pageTitle(pathname);
  }, [pathname]);

  useEffect(() => {
    // 웹의 스크롤바, 입력 컨트롤, 브라우저 주소창 색도 테마를 따르게 합니다. 테마가 바뀔 때마다 다시 맞춥니다.
    if (Platform.OS !== 'web') return;
    document.documentElement.style.colorScheme = rt.themeName ?? 'light';
    document.body.style.backgroundColor = theme.colors.bg;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.colors.bg);
  }, [rt.themeName, theme.colors.bg]);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    // 웹·PC 앱: 영문 Lato와 한글 함렛(화면 글자 파일)의 CSS를 바로 붙이고, 나머지 한글 조각은 페이지를 다 받은 뒤 붙입니다.
    // 의존성 배열이 `[]`라 화면에 처음 나타날 때 한 번만 실행됩니다.
    const add = (href: string) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      document.head.append(link);
      return link;
    };
    // GitHub Pages(/GAON)처럼 하위 경로에 올린 빌드도 그 아래의 fonts/를 찾도록 webAssetPath로 주소를 만듭니다.
    const links = [add(webAssetPath('fonts/lato.css')), add(webAssetPath('fonts/gaon-sans.css'))];
    const cancel = attachFonts(webAssetPath('fonts/gaon-sans-rest.css'));
    // 정리 함수: 틀이 사라질 때(개발 중 새로 고침 등) 붙였던 것을 떼어 냅니다.
    return () => {
      cancel();
      links.forEach((link) => link.remove());
    };
  }, []);

  useEffect(() => {
    // 글꼴을 기다리지 않고 먼저 그린 뒤, 받으면 바꿉니다(SWAP). 받지 못해도 대체 글꼴로 보입니다.
    // 웹·PC 앱은 LINE Seed(모바일 전용, 굵기마다 약 3.4MB)를 받지 않습니다.
    const sources = Object.entries(FONT_SOURCES).filter(([name]) => Platform.OS !== 'web' || !name.startsWith('GaonSans-'));
    const fonts = Object.fromEntries(sources.map(([name, uri]) => [name, { uri, display: Font.FontDisplay.SWAP }]));
    Font.loadAsync(fonts).catch(() => undefined);
  }, []);

  useEffect(() => {
    // 보관함을 다 읽은 뒤에 기기에 저장한 앨범 아트 주소를 되살리고, 지우다 만 파일을 정리합니다.
    // 이미 읽었으면 바로, 아니면 다 읽었다는 알림을 기다립니다. 돌려받은 해제 함수를 그대로 정리 함수로 씁니다.
    const restore = () => {
      upgradeLyrics();
      void restoreLocalArt();
      void restoreOffline();
    };
    if (useLibraryStore.persist.hasHydrated()) restore();
    return useLibraryStore.persist.onFinishHydration(restore);
  }, []);

  useEffect(() => {
    // PC 앱: 음악 폴더의 곡을 읽습니다. 보관함(가져온 내 FLAC·고친 정보)을 다 읽은 뒤에 시작해 겹치는 곡을 바로 가립니다.
    let stop: (() => void) | undefined;
    const start = () => {
      stop ??= startMusicFolder((ids) => {
        // 폴더에서 뺀 곡은 재생 목록에서도 뺍니다. 지금 듣는 곡은 끊지 않고 둡니다.
        const { queue, index } = usePlayerStore.getState();
        const gone = new Set(ids);
        for (const track of queue) if (gone.has(track.id) && track.id !== queue[index]?.id) void forgetTrack(track.id);
      }, (id, lyrics) => {
        // 켜 둔 채 가사 파일이 바뀌면 재생 목록에 든 곡의 가사도 바꿉니다. 그대로면 두어 가사 화면이 다시 그려지지 않게 합니다.
        const queued = usePlayerStore.getState().queue.find((track) => track.id === id);
        if (queued && JSON.stringify(queued.lyrics) !== JSON.stringify(lyrics)) void updateTrackInfo({ ...queued, lyrics });
      });
    };
    if (useLibraryStore.persist.hasHydrated()) start();
    const unsubscribe = useLibraryStore.persist.onFinishHydration(start);
    return () => {
      unsubscribe();
      stop?.();
    };
  }, []);

  // 듣던 재생 목록을 이어 열었을 때 내 FLAC·음악 폴더 곡의 앨범 그림을 되살립니다.
  useEffect(startQueueArt, []);

  // PC 앱: 밖에서 온 재생 요청(gaon://player/…)을 받습니다. 웹과 휴대폰 앱에서는 아무 일도 하지 않습니다.
  useEffect(startPlayerLink, []);

  // 저장한 테마를 읽기 전에는 아무것도 그리지 않습니다. 훅은 모두 이 줄보다 위에서 불러야 합니다(훅의 규칙).
  if (!themeReady) return null;

  return (
    // 제스처(끌기)를 쓰려면 앱 전체를 이 뷰로 감싸야 합니다.
    <GestureHandlerRootView style={{ flex: 1 }}>
      {/* 아래의 모든 화면이 같은 queryClient를 쓰게 합니다. */}
      <QueryClientProvider client={queryClient}>
        {/* 웹·PC 앱의 키보드 단축키(Space 재생 등)와 그 안내 창입니다. 휴대폰 앱에서는 아무것도 그리지 않습니다. */}
        <ShortcutsDialog />
        <SkipLink />
        {/* 상태 표시줄의 글자색을 테마와 반대로 맞춥니다(어두운 바탕에는 밝은 글자). */}
        <StatusBar style={rt.themeName === 'dark' ? 'light' : 'dark'} />
        {/* 화면 스택입니다. 머리말은 화면마다 직접 그리므로 끄고, 바탕색을 테마에 맞춰 전환 중 흰 틈이 보이지 않게 합니다. */}
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.colors.bg } }}>
          <Stack.Screen name="(tabs)" />
          {/* 플레이어는 아래에서 위로 올라오는 전체 화면입니다. 동작 줄이기에서는 움직임 없이 바로 바꿉니다. */}
          <Stack.Screen name="player" options={{ presentation: 'fullScreenModal', animation: reduceMotion ? 'none' : 'slide_from_bottom' }} />
          <Stack.Screen name="+not-found" />
        </Stack>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
