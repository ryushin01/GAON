import { restErrorStatus, restQuery } from './rest';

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
  if (!release || typeof release.tag_name !== 'string' || typeof release.html_url !== 'string') return null;
  return { version: release.tag_name.replace(/^v/, ''), url: release.html_url };
}
