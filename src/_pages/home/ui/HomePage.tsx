// 홈 화면입니다. 위에는 디스크 무대, 아래에는 최신 앨범·TOP 100·카탈로그 현황이 있습니다.

import { router, useFocusEffect, useNavigation } from 'expo-router';
import type { ComponentRef } from 'react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, View, useWindowDimensions } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { isFolderTrack, useLocalTracks } from '@/entities/library';
import { AlbumCard, chartTracks, latestAlbums, TrackRow, useCatalog } from '@/entities/music';
import { playTracks, useCurrentTrack, usePlayerStore } from '@/features/player';
import { WIDE_LAYOUT_MIN_WIDTH } from '@/shared/config';
import { focusNode, useFirstImage } from '@/shared/lib';
import { AppButton, AppText, IconButton, Rail, RefreshButton, Screen, Section, StateView, useLiveReducedMotion, useNavSlot, usePullRefresh, useRefresh, VisuallyHidden } from '@/shared/ui';
import { TrackActions } from '@/widgets/track-list';

import { CatalogStats } from './CatalogStats';
import { DiscStage } from './DiscStage';
import { HomeIntro } from './HomeIntro';

/** 첫 디스크가 오지 않아도 이 시간이 지나면 아래 구역의 이미지를 받습니다. */
const FIRST_IMAGE_WAIT_MS = 4000;

/** 첫 화면에서 넘겨 보는 순위 수입니다. */
const STAGE_TRACKS = 12;
/** 페이지 스크롤이 멈춘 뒤 이만큼 지나야 휠이 다시 디스크를 넘깁니다. 관성 스크롤이 디스크로 넘어가지 않게 합니다. */
const SCROLL_SETTLE_MS = 250;

/** 앱을 켜고 홈으로 바로 들어왔을 때 한 번만 보여 줍니다. 모듈 변수라 화면을 떠났다 돌아와도 값이 남습니다. */
let introPlayed = false;

export function HomePage() {
  const { data: catalog, isPending, isError, refetch } = useCatalog();
  // 당김과 카탈로그 현황의 새로 고침 버튼이 같은 동작을 씁니다.
  const refresh = useRefresh(refetch);
  const refreshControl = usePullRefresh(refresh);
  const current = useCurrentTrack();
  const playing = usePlayerStore((s) => s.playing);
  const { width, height } = useWindowDimensions();
  const reduced = useLiveReducedMotion();
  // 차트 곡, 무대에 올릴 앞의 12곡, 최신 앨범 12장입니다. 카탈로그가 바뀔 때만 다시 계산합니다.
  const top = useMemo(() => (catalog ? chartTracks(catalog) : []), [catalog]);
  const stageTracks = useMemo(() => top.slice(0, STAGE_TRACKS), [top]);
  const albums = useMemo(() => (catalog ? latestAlbums(catalog).slice(0, 12) : []), [catalog]);
  // 음악 폴더(PC 앱)의 곡입니다. 앱을 열면 홈에서 바로 듣게 맨 위 구역에 둡니다. 웹과 휴대폰 앱에서는 비어 있습니다.
  const local = useLocalTracks();
  const folderTracks = useMemo(() => local.filter((t) => isFolderTrack(t.id)), [local]);
  const wide = width >= WIDE_LAYOUT_MIN_WIDTH;
  // 아래 구역의 이미지는 첫 디스크를 먼저 받은 뒤에 받습니다.
  const firstImageReady = useFirstImage(FIRST_IMAGE_WAIT_MS);

  const navigation = useNavigation();
  // 인트로를 보여 줄지입니다. 이미 봤거나, 동작 줄이기이거나, 다른 화면에서 넘어온 경우에는 보여 주지 않습니다.
  const [intro, setIntro] = useState(() => !introPlayed && !reduced && !navigation.canGoBack());
  // 인트로가 끝났을 때 부를 함수입니다. useCallback으로 같은 함수를 유지해 인트로의 effect가 다시 돌지 않게 합니다.
  const finishIntro = useCallback(() => {
    introPlayed = true;
    setIntro(false);
  }, []);

  const setBooting = useNavSlot((s) => s.setBooting);
  // 카탈로그를 받지 못하면 인트로를 끝냅니다. 다시 시도하는 동안에도 메뉴를 쓸 수 있어야 합니다.
  if (isError && intro) setIntro(false);
  // 인트로가 도는 동안 상단 메뉴에 "준비 중"을 보여 주도록 알립니다.
  useEffect(() => setBooting(intro), [intro, setBooting]);

  // 이 화면이 맨 앞에 있는지입니다. useFocusEffect는 화면에 들어올 때 실행되고 떠날 때 정리 함수가 불립니다.
  const [active, setActive] = useState(true);
  useFocusEffect(
    useCallback(() => {
      setActive(true);
      return () => setActive(false);
    }, []),
  );

  // 스크롤 영역의 실제 높이입니다. 아직 재지 못했으면 창 높이를 씁니다.
  const [measured, setMeasured] = useState(0);
  const viewport = measured || height;

  // 스크롤 영역과 아래 구역을 가리키는 ref, 그리고 다시 그릴 필요 없이 기억만 하는 값들(스크롤 위치, 시각)입니다.
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const moreRef = useRef<ComponentRef<typeof View>>(null);
  const pageY = useRef(0);
  /** 아래 구역의 실제 위치입니다. 낮은 창에서는 무대 높이가 화면 높이와 다릅니다. */
  const moreY = useRef(0);
  const scrolledAt = useRef(0);
  // 페이지가 맨 위에 있고 스크롤이 멈춘 지 조금 지났을 때만 휠이 디스크를 넘기게 합니다.
  const canCapture = useCallback(() => pageY.current < 4 && Date.now() - scrolledAt.current > SCROLL_SETTLE_MS, []);
  // "건너뛰기"를 누르면 아래 구역으로 스크롤합니다.
  const showMore = useCallback(() => {
    scrollRef.current?.scrollTo({ y: moreY.current, animated: !reduced });
    // 키보드 사용자도 이어서 읽도록 초점을 옮깁니다. 초점 이동이 스크롤을 다시 옮기지 않게 합니다.
    focusNode(moreRef.current, { preventScroll: true });
  }, [reduced]);

  // 로고 줄입니다. 무대 안과 무대가 없을 때(불러오는 중·실패) 두 곳에서 씁니다.
  const header = (
    <View style={styles.brand}>
      <View style={styles.brandText}>
        {/* 넓은 화면에서는 상단 메뉴에 로고와 설정이 있습니다. */}
        {!wide && (
          <View style={styles.logoRow}>
            <View aria-hidden style={styles.logoMark} />
            <AppText variant="label" style={styles.logo}>GAON</AppText>
          </View>
        )}
        {/* 화면의 1단계 제목입니다. 눈에는 디스크가 제목 구실을 하므로 화면 낭독기에만 들려줍니다. */}
        <VisuallyHidden><AppText role="heading" aria-level={1}>Hi-Res FLAC 전용 스트리밍</AppText></VisuallyHidden>
      </View>
      {!wide && <IconButton icon="settings-outline" label="설정" onPress={() => router.push('/settings')} />}
    </View>
  );

  return (
    // 무대가 화면 너비를 다 쓰도록 너비 제한을 풀고, 스크롤은 아래의 ScrollView가 직접 맡습니다.
    <Screen scroll={false} fullBleed>
      <ScrollView
        ref={scrollRef}
        style={styles.fill}
        refreshControl={refreshControl}
        // 스크롤 이벤트를 16ms(한 프레임)마다 받아 위치와 시각을 기억합니다. ref에 적으므로 다시 그리지 않습니다.
        scrollEventThrottle={16}
        onScroll={(event) => {
          pageY.current = event.nativeEvent.contentOffset.y;
          scrolledAt.current = Date.now();
        }}
        onLayout={(event) => setMeasured(event.nativeEvent.layout.height)}
      >
        {/* 카탈로그가 없는 동안(불러오는 중·실패)에도 로고 줄은 보여 줍니다. */}
        {!catalog && header}
        {isPending && !intro && <StateView loading />}
        {isError && (
          <StateView
            title="카탈로그를 불러오지 못했습니다"
            description="인터넷 연결을 확인해 주세요. 보관함의 내 FLAC은 그대로 들을 수 있습니다."
            actionLabel="다시 시도"
            onAction={() => void refetch()}
          />
        )}
        {catalog && stageTracks.length > 0 && (
          <>
            <DiscStage
              tracks={stageTracks}
              viewport={viewport}
              active={active}
              playingId={playing ? current?.id : undefined}
              // 디스크를 누르면 그 곡부터 차트 전체를 큐로 재생합니다.
              onPlay={(track) => void playTracks(top, track.id)}
              onOpen={(track) => router.push(`/track/${track.id}`)}
              header={header}
              canCapture={canCapture}
              onMore={showMore}
            />

            {/* "건너뛰기"가 초점을 옮길 대상입니다. onLayout으로 실제 위치를 기억합니다. */}
            <View ref={moreRef} tabIndex={-1} style={styles.rest} onLayout={(event) => (moreY.current = event.nativeEvent.layout.y)}>
              {folderTracks.length > 0 && (
                <Section eyebrow="PC / FOLDER" title="내 음악 폴더" actionLabel="전체 보기" actionHint="내 음악 폴더 전체 보기" onAction={() => router.navigate({ pathname: '/library', params: { tab: 'local' } })}>
                  <View role="list">
                    {folderTracks.slice(0, 5).map((track) => (
                      <TrackRow
                        artReady={firstImageReady}
                        key={track.id}
                        track={track}
                        listItem
                        active={current?.id === track.id}
                        onPress={() => void playTracks(folderTracks, track.id)}
                        trailing={<TrackActions track={track} />}
                      />
                    ))}
                  </View>
                  <View style={styles.playAll}>
                    <AppButton variant="command" hint="Command Input" label={`내 음악 폴더 ${folderTracks.length}곡 전체 재생`} onPress={() => void playTracks(folderTracks)} />
                  </View>
                </Section>
              )}

              <Section eyebrow="01 / LATEST" title="최신 앨범">
                <Rail>
                  {albums.map((album) => (
                    <AlbumCard key={album.id} album={album} artReady={firstImageReady} onPress={() => router.push(`/album/${album.id}`)} />
                  ))}
                </Rail>
              </Section>

              <Section eyebrow="02 / CHART" title="TOP 100" actionLabel="전체 보기" actionHint="TOP 100 전체 보기" onAction={() => router.navigate('/chart')}>
                {/* 목록 역할을 주고, 줄마다 listItem을 켭니다. */}
                <View role="list">
                  {top.slice(0, 5).map((track) => (
                    <TrackRow
                      artReady={firstImageReady}
                      key={track.id}
                      track={track}
                      listItem
                      rank={track.rank ?? undefined}
                      active={current?.id === track.id}
                      onPress={() => void playTracks(top, track.id)}
                      trailing={<TrackActions track={track} />}
                    />
                  ))}
                </View>
                <View style={styles.playAll}>
                  <AppButton variant="command" hint="Command Input" label="TOP 100 전체 재생" onPress={() => void playTracks(top)} />
                </View>
              </Section>

              <Section eyebrow="03 / EVENT" title="청음 행사">
                <AppText style={styles.event}>같은 노래를 일반 음질과 원음으로 오가며 들어 보는 자리입니다.</AppText>
                <View style={styles.playAll}>
                  <AppButton variant="command" hint="Command Input" label="청음 행사 보기" onPress={() => router.push('/event')} />
                </View>
              </Section>

              <Section eyebrow="04 / STATUS" title="카탈로그 현황">
                <CatalogStats catalog={catalog} />
                {/* 당길 수 없는 환경(키보드·화면 낭독기·웹·PC 앱)을 위한 버튼입니다. */}
                <View style={styles.refresh}><RefreshButton refresh={refresh} label="카탈로그 새로 고침" /></View>
              </Section>
            </View>
          </>
        )}
        {/* 순위 곡이 없어도 카탈로그 현황은 보여 줍니다. */}
        {catalog && stageTracks.length === 0 && (
          <View style={styles.rest}>
            <Section eyebrow="STATUS" title="카탈로그 현황">
              <CatalogStats catalog={catalog} />
              <View style={styles.refresh}><RefreshButton refresh={refresh} label="카탈로그 새로 고침" /></View>
            </Section>
          </View>
        )}
      </ScrollView>
      {/* 인트로는 화면 위를 덮습니다. 첫 디스크의 그림을 넘겨 인트로와 무대의 디스크가 이어져 보이게 합니다. */}
      {intro && <HomeIntro uri={stageTracks[0]?.discUri ?? stageTracks[0]?.artUri} ready={Boolean(catalog)} onDone={finishIntro} />}
    </Screen>
  );
}

const styles = StyleSheet.create((theme) => ({
  fill: { flex: 1, minHeight: 0 },
  brand: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: theme.spacing.lg, paddingVertical: theme.spacing.xs },
  brandText: { flex: 1, minWidth: 0 },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44 },
  logoMark: { width: 8, height: 8, backgroundColor: theme.colors.text },
  logo: { fontWeight: '700', letterSpacing: 3 },
  rest: { width: '100%', maxWidth: 1100, alignSelf: 'center', paddingBottom: theme.spacing.xxl },
  refresh: { flexDirection: 'row', paddingHorizontal: theme.spacing.lg },
  event: { paddingHorizontal: theme.spacing.lg },
  playAll: { alignItems: 'stretch', paddingHorizontal: theme.spacing.lg, paddingVertical: theme.spacing.md },
}));
