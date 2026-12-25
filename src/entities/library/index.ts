// 보관함(좋아요, 최근 재생, 플레이리스트, 기기에 저장한 파일) 엔티티의 공개 API입니다.
// 다른 층은 이 파일에서만 가져옵니다. 안쪽 파일의 위치를 바꿔도 바깥 코드는 그대로입니다.

export {
  deleteLocalFile,
  downloadArt,
  downloadAudio,
  keepStoredFiles,
  readHeader,
  readStoredHead,
  releaseAudioUris,
  resolveArtUri,
  resolveAudioUri,
  saveLocalFile,
} from './lib/localStorage';
export { folderUri, isFolderTrack, isFolderUri, LOCAL_ID_PREFIX } from './lib/localId';
export { hasStamp, pruneStamps } from './lib/stamps';
export type { Stamps } from './lib/stamps';
export type { LocalFileRef } from './lib/types';
export { isStoredOffline, useLibraryStore, useLocalTracks, useOfflineTracks } from './model/libraryStore';
export type { Playlist } from './model/libraryStore';
