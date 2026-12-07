// 앱에 든 데모 카탈로그를 읽습니다(웹·PC 앱용).

import { restQuery } from '@/shared/api';
import { MEDIA_BASE_URL, webAssetPath } from '@/shared/config';

import { SNAPSHOT_CATALOG, type CatalogData } from './catalogQuery';
import type { Snapshot } from './snapshotTypes';

/** 웹 빌드와 PC 앱에 함께 들어가는 데모 미디어 폴더입니다(public/offline-media). */
function snapshotBaseUrl() {
  // GitHub Pages처럼 하위 경로(/GAON)에 올린 빌드도 같은 폴더를 찾습니다.
  return `${window.location.origin}${webAssetPath('offline-media')}`;
}

/**
 * 웹·PC 앱은 카탈로그, 앨범 아트, 디스크 라벨과 일부 곡의 FLAC을 빌드에 함께 넣어 인터넷 없이도 보여 줍니다.
 * 빌드에 없는 곡은 공개 미디어 주소를 그대로 써서, 연결이 돌아오면 들을 수 있습니다.
 */
export async function readSnapshot(): Promise<Snapshot> {
  const baseUrl = snapshotBaseUrl();
  const data = await restQuery<CatalogData, { url: string }>(SNAPSHOT_CATALOG, { variables: { url: `${baseUrl}/catalog.json` } });
  const raw = data?.catalog;
  if (!raw) throw new Error('데모 카탈로그를 불러오지 못했습니다. (404)');
  // 빌드에 음원까지 든 곡의 경로를 Set으로 만들어, 곡마다 "앱 안의 주소를 쓸지"를 빠르게 물어봅니다.
  const bundled = new Set(bundledAudioOf(raw));
  return { raw, baseUrl, audioBaseFor: (audioPath) => (bundled.has(audioPath) ? baseUrl : MEDIA_BASE_URL) };
}

// 바깥에서 온 값(unknown)이라 객체인지, 그 필드가 배열인지, 글자만 들었는지 차례로 확인합니다.
function bundledAudioOf(raw: unknown): string[] {
  if (typeof raw !== 'object' || raw === null || !('bundledAudio' in raw) || !Array.isArray(raw.bundledAudio)) return [];
  return raw.bundledAudio.filter((path): path is string => typeof path === 'string');
}
