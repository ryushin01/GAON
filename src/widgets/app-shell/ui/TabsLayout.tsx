// 탭 묶음의 틀입니다. 위에는 상단 메뉴, 가운데는 화면, 아래에는 미니 플레이어와 하단 탭을 둡니다.

import { Stack } from 'expo-router';
import { View, useWindowDimensions } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { SnapshotNotice } from '@/entities/music';
import { WIDE_LAYOUT_MIN_WIDTH } from '@/shared/config';
import { useLiveReducedMotion } from '@/shared/ui';

import { BottomDock } from './BottomDock';
import { ShortcutsDialog } from './ShortcutsDialog';
import { TopNav } from './TopNav';

/** 어느 화면에서든 메뉴와 미니 플레이어가 보이도록 화면 스택을 감쌉니다. */
export function TabsLayout() {
  const { theme } = useUnistyles();
  const { width } = useWindowDimensions();
  // 사용 중에 바꾼 동작 줄이기 설정도 화면 전환에 바로 반영합니다(앱을 켤 때의 값에 머물지 않음).
  const reduceMotion = useLiveReducedMotion();
  return (
    <View style={styles.root}>
      {/* 넓은 화면에서만 상단 메뉴를 그립니다. 좁은 화면의 메뉴는 BottomDock 안의 하단 탭입니다. */}
      {width >= WIDE_LAYOUT_MIN_WIDTH && <TopNav />}
      {/* 웹·PC 앱의 키보드 단축키(Space 재생 등)와 `?`로 여는 안내 창입니다. 휴대폰 앱에서는 아무것도 그리지 않습니다. */}
      <ShortcutsDialog />
      {/* 오프라인 데모 안내는 어느 화면에서든 같은 자리에 보입니다. */}
      <SnapshotNotice />
      <View style={styles.main}>
        {/* 이 자리에 주소에 맞는 화면이 그려집니다. 화면 사이는 부드럽게 겹쳐 바뀌고(fade), 동작 줄이기에서는 바로 바뀝니다. */}
        <Stack screenOptions={{ headerShown: false, animation: reduceMotion ? 'none' : 'fade', contentStyle: { backgroundColor: theme.colors.bg } }} />
      </View>
      <BottomDock />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  root: { flex: 1, backgroundColor: theme.colors.bg },
  // minHeight: 0이 있어야 안쪽 목록이 넘칠 때 이 칸 안에서 스크롤됩니다(없으면 칸이 내용만큼 늘어남).
  main: { flex: 1, minHeight: 0 },
}));
