// 화면을 그리다 오류가 났을 때 Expo Router가 대신 보여 주는 화면입니다(오류 경계).

import { router, type ErrorBoundaryProps } from 'expo-router';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { AppButton, StateView } from '@/shared/ui';

/** 화면을 그리다 오류가 나면 빈 화면 대신 다시 시도하거나 홈으로 갈 수 있게 합니다. */
export function RouteError({ error, retry }: ErrorBoundaryProps) {
  // 개발 중에만 콘솔에 오류를 남깁니다. `__DEV__`는 개발 빌드에서만 true인 전역 값입니다.
  if (__DEV__) console.error(error);
  // 경계는 retry로만 오류 상태를 지웁니다. 주소만 바꾸면 이 화면이 그대로 남아, 홈으로 옮긴 뒤 다시 그립니다.
  // finally에 두어 주소 바꾸기가 실패해도 retry는 꼭 부릅니다.
  const goHome = () => {
    try {
      router.replace('/');
    } finally {
      void retry();
    }
  };
  return (
    // 오류는 바로 알아야 하는 내용이라 alert 역할로 화면 낭독기가 즉시 읽게 합니다.
    <View role="alert" style={styles.root}>
      <StateView
        title="화면을 보여 주지 못했습니다"
        description="잠시 뒤 다시 시도해 주세요. 계속되면 앱을 다시 켜 주세요."
        actionLabel="다시 시도"
        onAction={() => void retry()}
      />
      <AppButton variant="secondary" label="홈으로" onPress={goHome} />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: theme.spacing.md, backgroundColor: theme.colors.bg, padding: theme.spacing.lg },
}));
