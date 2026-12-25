// 어드민에서 고른 음원(FLAC)을 이 기기의 브라우저 저장소에만 두는 곳입니다. 앱의 「내 FLAC」 저장 코드(IndexedDB)를 그대로 씁니다.
// 서버나 클라우드로 보내지 않습니다(2026-12-25 대표 결정).

import { deleteLocalFile, keepStoredFiles, listAudioIds, releaseAudioUris, resolveAudioUri, saveLocalFile } from '../../../../src/entities/library/lib/localStorage.web';

/**
 * 곡 id 앞에 붙이는 말입니다. 앱 웹과 어드민이 같은 주소(origin)에 있으면 저장소도 하나라, 앱이 오프라인 저장한 같은 곡을
 * 덮어쓰거나 지우지 않게 나눕니다. 곡 id에는 `:`을 쓸 수 없어 겹치지 않습니다.
 */
const PREFIX = 'admin:';

/** 받는 파일의 최대 크기(500MB)입니다. 192kHz/24bit 스테레오 10분쯤이라 한 곡으로는 넉넉합니다. */
export const AUDIO_MAX_BYTES = 500 * 1024 * 1024;

const NO_SPACE = '이 기기의 저장 공간이 부족해 음원을 저장하지 못했습니다. 공간을 비우거나 더 작은 파일을 골라 주세요.';

/** 곡의 음원을 이 기기에 저장합니다. 이미 있으면 바꿉니다. 실패하면 화면에 그대로 보여 줄 수 있는 문구로 던지고, 전에 있던 음원은 남습니다. */
export async function saveTrackAudio(trackId: string, file: File): Promise<void> {
  // 남은 공간을 알려 주는 브라우저면 쓰기 전에 봅니다. 알 수 없으면 쓰다가 나는 오류로 압니다.
  const { quota, usage } = (await navigator.storage?.estimate?.()) ?? {};
  if (quota != null && usage != null && quota - usage < file.size) throw new Error(NO_SPACE);
  try {
    await saveLocalFile(PREFIX + trackId, { uri: '', name: file.name, file });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'QuotaExceededError') throw new Error(NO_SPACE);
    throw new Error('이 기기에 음원을 저장하지 못했습니다. 브라우저의 사이트 데이터 저장이 막혀 있는지 확인해 주세요.');
  }
  // 바꾸기 전 파일로 만들어 둔 재생 주소를 놓아, 다음에 들을 때 새 파일로 만들게 합니다.
  releaseAudioUris([]);
  await keepStoredFiles();
}

/** 이 기기에 저장한 음원의 재생 주소(blob:)입니다. 없으면 오류를 던집니다. */
export const trackAudioUrl = (trackId: string) => resolveAudioUri(PREFIX + trackId);

/** 이 기기에 저장한 음원을 지웁니다. 곡 정보는 그대로입니다. */
export async function removeTrackAudio(trackId: string): Promise<void> {
  await deleteLocalFile(PREFIX + trackId);
}

/** 이 기기에 음원을 저장한 곡의 id 목록입니다. 앱이 저장한 곡은 넣지 않습니다. */
export async function listTrackAudio(): Promise<string[]> {
  return (await listAudioIds()).filter((id) => id.startsWith(PREFIX)).map((id) => id.slice(PREFIX.length));
}

/** 어드민이 저장한 음원을 모두 지웁니다(데모 데이터 초기화). 앱이 저장한 곡은 건드리지 않습니다. */
export async function clearTrackAudio(): Promise<void> {
  for (const id of await listTrackAudio()) await removeTrackAudio(id);
}
