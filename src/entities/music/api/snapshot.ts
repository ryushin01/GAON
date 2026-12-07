// 앱에 든 데모 카탈로그를 읽습니다(앱용). 같은 이름의 snapshot.web.ts가 웹·PC 앱용입니다.

import { MEDIA_BASE_URL } from '@/shared/config';

// JSON 파일을 import하면 번들러가 내용을 화면 코드에 넣어 줍니다. 그래서 인터넷이 없어도 읽을 수 있습니다.
import raw from '../../../../public/offline-media/catalog.json';

import type { Snapshot } from './snapshotTypes';

/**
 * 앱에 든 데모 카탈로그(public/offline-media/catalog.json)를 읽습니다.
 * iOS·Android 앱은 화면 코드에 목록만 넣고, 앨범 아트·음원은 공개 미디어 주소를 그대로 씁니다(한 번 본 그림은 캐시에 남음).
 */
export async function readSnapshot(): Promise<Snapshot> {
  return { raw, baseUrl: MEDIA_BASE_URL, audioBaseFor: () => MEDIA_BASE_URL };
}
