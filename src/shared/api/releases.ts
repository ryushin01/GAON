// PC 앱이 "새 버전이 나왔는지" 확인할 때 읽는 GitHub Release 정보입니다.

import { restErrorStatus, restQuery } from './rest';

// 응답에서 쓰는 두 필드입니다. 바깥에서 온 값이라 unknown으로 받고 아래에서 글자인지 확인합니다.
type ReleaseData = { release: { tag_name?: unknown; html_url?: unknown } | null };

/** PC 설치본을 공개하는 저장소의 최신 Release입니다. 공개한 것이 없으면(404) release가 null입니다. */
const LATEST_RELEASE = /* GraphQL */ `
  query LatestRelease {
    release @rest(type: "Release", path: "/repos/ryushin01/GAON/releases/latest", endpoint: "github") {
      tag_name
      html_url
    }
  }
`;

// 화면이 쓰는 모양입니다. 버전은 `v`를 뗀 숫자, url은 내려받는 페이지입니다.
export type LatestRelease = { version: string; url: string };

/** 가장 최근에 공개한 설치본의 버전(v 없이)과 내려받는 페이지 주소입니다. 공개한 것이 없으면 null입니다. */
export async function fetchLatestRelease(): Promise<LatestRelease | null> {
  let release: ReleaseData['release'] | undefined;
  try {
    const data = await restQuery<ReleaseData>(LATEST_RELEASE, { headers: { Accept: 'application/vnd.github+json' } });
    release = data?.release;
  } catch (error) {
    const status = restErrorStatus(error);
    if (status === undefined) throw error;
    throw new Error(`최신 버전을 확인하지 못했습니다. (${status})`);
  }
  // 값이 없거나 글자가 아니면 "알 수 없음"으로 끝냅니다. 바깥 응답을 믿고 바로 쓰지 않습니다.
  if (!release || typeof release.tag_name !== 'string' || typeof release.html_url !== 'string') return null;
  return { version: release.tag_name.replace(/^v/, ''), url: release.html_url };
}
