// 카탈로그를 읽는 GraphQL 쿼리 문서입니다. GraphQL 서버는 없고, RestLink가 이 쿼리를 catalog.json 요청으로 바꿉니다.

// 카탈로그를 읽는 GraphQL 쿼리 문서입니다. GraphQL 서버는 없고, RestLink가 이 쿼리를 catalog.json 요청으로 바꿉니다.

/**
 * 음악 카탈로그(가수·앨범·곡·가사)의 모양입니다. GraphQL 서버 없이 catalog.json을 RestLink로 받아 이 선택대로 읽습니다.
 * catalog.json에 필드를 더하면 여기에도 더해야 화면에 들어옵니다.
 */
/**
 * 음악 카탈로그(가수·앨범·곡·가사)의 모양입니다. GraphQL 서버 없이 catalog.json을 RestLink로 받아 이 선택대로 읽습니다.
 * catalog.json에 필드를 더하면 여기에도 더해야 화면에 들어옵니다(적지 않은 필드는 버려집니다).
 */
/**
 * 음악 카탈로그(가수·앨범·곡·가사)의 모양입니다. GraphQL 서버 없이 catalog.json을 RestLink로 받아 이 선택대로 읽습니다.
 * catalog.json에 필드를 더하면 여기에도 더해야 화면에 들어옵니다(적지 않은 필드는 버려집니다).
 */
const CATALOG_FIELDS = `
  artists {
    name
    role
  }
  albums {
    id
    title
    artists
    albumType
    genre
    agency
    released
    artPath
    discPath
    trackIds
  }
  tracks {
    id
    albumId
    title
    artists
    featuring
    albumTitle
    genre
    released
    trackNumber
    isTitleTrack
    lyricists
    composers
    arrangers
    durationSec
    sampleRate
    bitDepth
    channels
    fileSize
    audioPath
    artPath
    discPath
    likes
    lyrics {
      t
      text
    }
    rank
    isNew
    rankChange
  }
`;

/** 형식은 parseRawCatalog가 확인하므로 받은 값은 unknown으로 둡니다. 없는 파일(404)이면 null입니다. */
export type CatalogData = { catalog: unknown };

/** 공개 미디어의 카탈로그입니다. `${CATALOG_FIELDS}`로 위의 필드 목록을 끼워 넣습니다. */
export const REMOTE_CATALOG = /* GraphQL */ `
  query RemoteCatalog {
    catalog @rest(type: "Catalog", path: "/catalog.json", endpoint: "media") {
      ${CATALOG_FIELDS}
    }
  }
`;

/** 웹·PC 앱 빌드에 든 데모 카탈로그입니다. 빌드에 음원까지 든 곡의 경로(bundledAudio)를 함께 읽습니다. */
export const SNAPSHOT_CATALOG = /* GraphQL */ `
  query SnapshotCatalog($url: String!) {
    catalog(url: $url) @rest(type: "Catalog", path: "{args.url}") {
      ${CATALOG_FIELDS}
      bundledAudio
    }
  }
`;
