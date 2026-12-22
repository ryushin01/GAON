// TOP 100 화면입니다. 장르로 거를 수 있습니다.

import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { chartTracks, genresOf, useCatalog } from '@/entities/music';
import { AppText, Chip, Rail, RefreshButton, Screen, ScreenHeader, StateView, useRefresh } from '@/shared/ui';
import { TrackList } from '@/widgets/track-list';

// "거르지 않음"을 뜻하는 칩의 이름입니다.
const ALL = '전체';

export function ChartPage() {
  const { data: catalog, isPending, isError, refetch } = useCatalog();
  // 당김과 제목 줄의 새로 고침 버튼이 같은 동작을 씁니다.
  const refresh = useRefresh(refetch);
  // 고른 장르입니다. 화면 안에서만 쓰는 값이라 컴포넌트 상태로 둡니다.
  const [genre, setGenre] = useState(ALL);
  // 차트 곡 → 장르 목록 → 거른 곡 순으로 앞의 결과를 재료로 삼아 계산합니다. 각각 재료가 바뀔 때만 다시 계산합니다.
  const chart = useMemo(() => (catalog ? chartTracks(catalog, 100) : []), [catalog]);
  const genres = useMemo(() => [ALL, ...genresOf(chart)], [chart]);
  const tracks = useMemo(() => (genre === ALL ? chart : chart.filter((t) => t.genre === genre)), [chart, genre]);

  return (
    <Screen scroll={false}>
      {/* 불러오는 중·실패·성공을 차례로 그립니다. 실패하면 다시 시도 버튼(refetch)을 보여 줍니다. */}
      {isPending && <StateView loading />}
      {isError && <StateView title="차트를 불러오지 못했습니다" description="인터넷 연결을 확인해 주세요." actionLabel="다시 시도" onAction={() => void refetch()} />}
      {catalog && (
        <TrackList
          tracks={tracks}
          showRank
          refresh={refresh}
          header={
            <View>
              <ScreenHeader eyebrow="GAON / CHART" title="TOP 100" trailing={<RefreshButton refresh={refresh} />} />
              {/* 가상 데이터임을 화면에 밝혀 둡니다. */}
              <AppText variant="mono" tone="muted" style={styles.note}>모든 순위와 변동은 데모용 가상 데이터입니다.</AppText>
              <View style={styles.chips}>
                <Rail>
                  {genres.map((g) => (
                    <Chip key={g} label={g} selected={g === genre} onPress={() => setGenre(g)} />
                  ))}
                </Rail>
              </View>
            </View>
          }
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create((theme) => ({
  note: { paddingHorizontal: theme.spacing.lg },
  chips: { paddingTop: theme.spacing.lg, paddingBottom: theme.spacing.xs },
}));
