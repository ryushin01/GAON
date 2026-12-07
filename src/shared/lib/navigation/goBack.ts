// "뒤로 가기" 도우미입니다. 뒤로 버튼, 플레이어 닫기, 플레이리스트 삭제 뒤 이동이 같은 규칙을 씁니다.

import { router, type Href } from 'expo-router';

/**
 * 돌아갈 화면이 있으면 뒤로 가고, 없으면 fallback으로 바꿉니다.
 * 주소를 직접 쳐서 들어오면(웹의 새 탭, 공유 링크) 지나온 화면이 없어 뒤로 가기가 아무 일도 하지 않기 때문입니다.
 * replace는 지금 화면을 기록에 남기지 않고 갈아 끼웁니다.
 */
export function goBackOr(fallback: Href = '/'): void {
  if (router.canGoBack()) router.back();
  else router.replace(fallback);
}
