// 당겨서 새로 고침과, 같은 일을 하는 "새로 고침" 버튼입니다.
// 당기는 제스처는 iOS·Android(RefreshControl)와 웹·PC 앱의 터치 화면(WebPull)에서 되고, 키보드·화면 낭독기·마우스는 버튼으로 같은 기능을 씁니다.

import { useRef, useState } from 'react';
import { AccessibilityInfo, Platform, RefreshControl } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { AppButton } from './AppButton';
import { IconButton } from './IconButton';
import { LiveRegion } from './LiveRegion';
import { VisuallyHidden } from './VisuallyHidden';
import { WebPull } from './WebPull';

export type Refresh = {
  /** 사용자가 당기거나 버튼을 눌러 다시 받는 동안만 true입니다. */
  refreshing: boolean;
  onRefresh: () => void;
  /** 화면 낭독기에 알릴 진행·결과 문구입니다. */
  status: string;
};

/** 다시 받기(TanStack Query의 refetch)를 당김과 버튼이 함께 쓰는 모양으로 감쌉니다. */
export function useRefresh(refetch: () => Promise<{ isError: boolean }>): Refresh {
  const [refreshing, setRefreshing] = useState(false);
  const [status, setStatus] = useState('');
  // 상태는 다음 렌더에야 바뀌므로, 같은 렌더 안의 두 번째 당김·누름은 ref로 막습니다.
  const busy = useRef(false);

  const say = (message: string) => {
    setStatus(message);
    // iOS(VoiceOver)는 바뀐 status 영역을 읽지 않아 직접 알립니다. Android·웹은 LiveRegion이 읽습니다.
    if (Platform.OS === 'ios') AccessibilityInfo.announceForAccessibility(message);
  };

  const onRefresh = () => {
    if (busy.current) return;
    busy.current = true;
    setRefreshing(true);
    say('새로 고치는 중입니다.');
    void refetch()
      // refetch는 실패해도 던지지 않고 isError로 알립니다. 화면의 오류 안내(다시 시도)는 그대로 뜹니다.
      .then((result) => say(result.isError ? '새로 고치지 못했습니다.' : '새로 고쳤습니다.'))
      .catch(() => say('새로 고치지 못했습니다.'))
      .finally(() => {
        busy.current = false;
        setRefreshing(false);
      });
  };

  return { refreshing, onRefresh, status };
}

/**
 * ScrollView·FlatList의 refreshControl에 넣을 요소입니다. 돌림표는 테마의 글자색을 씁니다.
 * 웹(react-native-web)의 RefreshControl은 당김을 처리하지 않아 넣지 않습니다(웹·PC 앱은 버튼과 WebPull이 대신합니다).
 */
export function usePullRefresh(refresh?: Refresh) {
  const { theme } = useUnistyles();
  if (!refresh || Platform.OS === 'web') return undefined;
  return (
    <RefreshControl
      refreshing={refresh.refreshing}
      onRefresh={refresh.onRefresh}
      tintColor={theme.colors.text}
      colors={[theme.colors.text]}
      progressBackgroundColor={theme.colors.surface}
    />
  );
}

type ButtonProps = {
  refresh: Refresh;
  /** 글자가 보이는 버튼으로 그립니다(제목 줄이 없는 홈). 주지 않으면 아이콘 버튼입니다. */
  label?: string;
};

/** 당기는 제스처와 같은 일을 하는 버튼입니다. 다시 받는 동안에는 눌리지 않고, 진행·결과를 status 영역으로 알립니다. */
export function RefreshButton({ refresh, label }: ButtonProps) {
  return (
    <>
      {label ? (
        <AppButton label={label} icon="refresh" variant="secondary" aria-busy={refresh.refreshing} disabled={refresh.refreshing} onPress={refresh.onRefresh} />
      ) : (
        <IconButton icon="refresh" label="새로 고침" aria-busy={refresh.refreshing} disabled={refresh.refreshing} onPress={refresh.onRefresh} />
      )}
      {/* 웹·PC 앱의 터치 화면에서 당김을 듣고 진행 표시를 그립니다(iOS·Android에서는 null). */}
      <WebPull refresh={refresh} />
      {/* 영역은 처음부터 두고 글자만 바꿉니다. 흐름 밖에 두어 제목 줄의 간격을 바꾸지 않습니다. */}
      <LiveRegion role="status" style={styles.status}>
        <VisuallyHidden>{refresh.status}</VisuallyHidden>
      </LiveRegion>
    </>
  );
}

const styles = StyleSheet.create({
  status: { position: 'absolute', width: 1, height: 1, overflow: 'hidden' },
});
