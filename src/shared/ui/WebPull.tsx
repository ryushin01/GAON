// 웹용 터치 당김입니다(앱용 빈 구현). 같은 이름의 WebPull.web.tsx가 웹·PC 앱용입니다.

import type { Refresh } from './Refresh';

/** iOS·Android는 RefreshControl이 당김을 처리하므로 아무것도 그리지 않습니다. */
export function WebPull(_: { refresh: Refresh }) {
  return null;
}
