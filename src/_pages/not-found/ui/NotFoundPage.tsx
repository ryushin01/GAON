// 맞는 주소가 없을 때의 화면입니다. 홈으로 가는 길을 줍니다.

import { router } from 'expo-router';

import { Screen, ScreenHeader, StateView } from '@/shared/ui';

export function NotFoundPage() {
  return (
    <Screen>
      <ScreenHeader eyebrow="GAON / NOT FOUND" title="페이지 없음" />
      {/* replace로 홈으로 바꿉니다. 없는 주소가 기록에 남아 뒤로 가기로 다시 오지 않게 합니다. */}
      <StateView title="찾을 수 없는 페이지입니다" actionLabel="홈으로" onAction={() => router.replace('/')} />
    </Screen>
  );
}
