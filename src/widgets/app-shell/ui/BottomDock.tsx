// 화면 아래에 붙는 영역입니다. 미니 플레이어는 늘 있고, 하단 탭은 좁은 화면에서만 나옵니다.

import { router, usePathname } from 'expo-router';
import { View, useWindowDimensions } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { WIDE_LAYOUT_MIN_WIDTH } from '@/shared/config';

import { NavLink } from './NavLink';
import { isActive, NAV_ITEMS } from '../config/nav';
import { NowPlayingBar } from './NowPlayingBar';

export function BottomDock() {
  const { width } = useWindowDimensions();
  // 지금 주소를 읽어 어느 탭이 현재 화면인지 표시합니다.
  const pathname = usePathname();
  const wide = width >= WIDE_LAYOUT_MIN_WIDTH;

  return (
    <View>
      <NowPlayingBar />
      {!wide && (
        // 내비게이션 영역임을 알리고 이름을 붙입니다. 화면 낭독기 사용자가 "주요 메뉴"로 바로 건너올 수 있습니다.
        <View role="navigation" aria-label="주요 메뉴" style={styles.tabs}>
          {NAV_ITEMS.map((item) => (
            // navigate는 이미 그 화면이 스택에 있으면 새로 쌓지 않고 그리로 돌아갑니다(탭을 여러 번 눌러도 기록이 쌓이지 않음).
            <NavLink key={item.name} fill label={item.label} active={isActive(pathname, item.href)} onPress={() => router.navigate(item.href)} />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  tabs: {
    flexDirection: 'row',
    backgroundColor: theme.colors.panel,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    // 홈 표시줄(아이폰 아래쪽 막대)에 가리지 않게 안전 영역만큼 띄웁니다.
    paddingBottom: rt.insets.bottom,
  },
}));
