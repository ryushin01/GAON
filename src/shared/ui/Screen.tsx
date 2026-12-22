// 화면 한 장의 바깥 틀입니다. 모든 화면이 이것으로 본문을 감쌉니다.

import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { DotGrid } from './DotGrid';
import { PageFade } from './PageFade';
import { usePullRefresh, type Refresh } from './Refresh';
import { useMainRegion } from './useMainRegion';

type Props = {
  children: ReactNode;
  /** 본문을 스크롤 영역으로 감쌉니다. 긴 목록(FlatList)을 직접 넣는 화면은 false로 꺼서 스크롤이 겹치지 않게 합니다. */
  scroll?: boolean;
  /** scroll이 false일 때 본문 너비를 제한하지 않습니다. */
  fullBleed?: boolean;
  /** 본문을 아래로 당기면 다시 받습니다(scroll이 켜져 있을 때). */
  refresh?: Refresh;
};

/** 화면의 본문 영역입니다. 상태 표시줄을 피하고 넓은 화면에서는 너비를 제한합니다. */
export function Screen({ children, scroll = true, fullBleed = false, refresh }: Props) {
  // 지금 보이는 화면에만 본문 표식(id="main")을 달고, 화면을 옮기면 초점을 본문으로 옮깁니다.
  const { ref, nativeID } = useMainRegion();
  const refreshControl = usePullRefresh(refresh);
  return (
    // role="main"은 "여기가 본문"이라는 표식입니다. tabIndex={-1}은 Tab으로는 닿지 않지만 코드로 초점을 줄 수 있게 합니다.
    <View ref={ref} role="main" nativeID={nativeID} tabIndex={-1} style={styles.root}>
      <DotGrid />
      <PageFade>
        {scroll ? (
          <ScrollView contentContainerStyle={styles.content} refreshControl={refreshControl}>{children}</ScrollView>
        ) : (
          <View style={fullBleed ? styles.fullBleed : styles.inner}>{children}</View>
        )}
      </PageFade>
    </View>
  );
}

// 두 번째 인자 rt(runtime)에는 기기 정보가 들어 있습니다. insets.top은 상태 표시줄·노치 높이입니다.
const styles = StyleSheet.create((theme, rt) => ({
  root: { flex: 1, backgroundColor: theme.colors.bg, paddingTop: rt.insets.top },
  inner: { flex: 1, width: '100%', maxWidth: 1100, alignSelf: 'center' },
  fullBleed: { flex: 1, width: '100%' },
  content: { width: '100%', maxWidth: 1100, alignSelf: 'center', paddingBottom: theme.spacing.xxl },
}));
