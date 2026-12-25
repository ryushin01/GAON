// 내 FLAC의 id 규칙입니다.

/**
 * 내 FLAC의 id 앞머리입니다. 내 FLAC과 오프라인 저장한 스트리밍 곡은 같은 자리에 id를 이름으로 저장하므로,
 * 이 앞머리로 시작하는 id의 스트리밍 곡은 저장하지 않아 내 FLAC 파일을 덮어쓰거나 지우지 않게 합니다.
 */
export const LOCAL_ID_PREFIX = 'local-';

/** 음악 폴더(PC 앱)에서 찾은 곡의 id 앞머리입니다. 뒤는 소리의 지문이라 파일 이름이나 자리가 바뀌어도 같습니다(electron/music-folder.cjs). */
const FOLDER_ID_PREFIX = `${LOCAL_ID_PREFIX}folder-`;

export const isFolderTrack = (id: string) => id.startsWith(FOLDER_ID_PREFIX);

// 음악 폴더의 음원·그림을 내주는 주소입니다. PC 앱의 메인 프로세스가 이 경로를 받아 원본 파일을 읽어 보냅니다.
const FOLDER_PATH = '/__folder/';

/** 폴더 곡의 음원이나 그림 주소입니다. version을 주면 그림이 바뀌었을 때 새로 받습니다. */
export function folderUri(kind: 'audio' | 'art', id: string, version?: string): string {
  return `${window.location.origin}${FOLDER_PATH}${kind}/${id}${version ? `?v=${version}` : ''}`;
}

export const isFolderUri = (uri: string) => uri.includes(FOLDER_PATH);
