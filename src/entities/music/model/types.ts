// 음악 데이터의 타입입니다. 화면 코드는 모두 이 모양을 기준으로 씁니다.

// 음질입니다(샘플레이트 Hz, 비트 깊이, 채널 수).
export type AudioFormat = { sampleRate: number; bitDepth: number; channels: number };
// 가사 한 줄입니다. t는 그 줄이 시작하는 시각(초)이고, 시각을 모르면 -1입니다.
export type LyricLine = { t: number; text: string };

// 곡 하나입니다. 스트리밍 곡과 내 FLAC이 같은 모양을 써서 목록·플레이어가 둘을 구분하지 않고 그립니다.
export type Track = {
  id: string;
  source: 'stream' | 'local';
  title: string;
  artists: string[];
  featuring: string[];
  albumId?: string;
  albumTitle: string;
  genre?: string;
  released?: string;
  trackNumber?: number;
  isTitleTrack?: boolean;
  lyricists: string[];
  composers: string[];
  arrangers: string[];
  durationSec: number;
  format: AudioFormat;
  fileSize?: number;
  /** 스트리밍 주소입니다. 로컬 곡은 재생 직전에 실제 주소로 바꿉니다. */
  uri: string;
  artUri?: string;
  /** CD 윗면 라벨 이미지입니다. 없으면 커버를 씁니다. */
  discUri?: string;
  likes?: number;
  lyrics: LyricLine[];
  // 차트 순위와 변동입니다. 순위에 없는 곡은 값이 없습니다.
  rank?: number | null;
  rankChange?: number;
  isNew?: boolean;
};

// 앨범 하나입니다. 곡은 id 목록(trackIds)으로만 갖고, 실제 곡은 카탈로그에서 찾습니다.
export type Album = {
  id: string;
  title: string;
  artists: string[];
  albumType: string;
  genre: string;
  agency: string;
  released: string;
  artUri: string;
  /** CD 윗면 라벨 이미지입니다. 없으면 커버를 씁니다. */
  discUri?: string;
  trackIds: string[];
};

// 가수입니다. role은 "솔로 가수", "밴드" 같은 소개 글입니다.
export type Artist = { name: string; role: string };

// 카탈로그 전체입니다. 배열 말고 Map도 함께 두어 id로 바로 찾습니다(배열을 처음부터 훑지 않음).
export type Catalog = {
  artists: Artist[];
  albums: Album[];
  /** 차트 순위순입니다. */
  tracks: Track[];
  tracksById: Map<string, Track>;
  albumsById: Map<string, Album>;
  /** 공개 미디어에 닿지 못해 앱에 든 데모 카탈로그를 보여 주는 중이면 true입니다. */
  snapshot?: boolean;
};
