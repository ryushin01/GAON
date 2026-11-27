import { ApolloClient, gql, InMemoryCache, type OperationVariables } from '@apollo/client';
import { RestLink } from 'apollo-link-rest';

import { MEDIA_BASE_URL } from '../config';

import type { RestRequest } from './rest';

/** 공개 미디어 서버가 이 시간 안에 응답 전체를 보내지 않으면 실패로 보고, 화면은 앱에 든 데모 카탈로그로 넘어갑니다. */
const MEDIA_TIMEOUT_MS = 8000;

/**
 * 응답 본문까지 정해진 시간 안에 받습니다. 넘기면 요청을 끊고 오류를 냅니다.
 * AbortError를 그대로 넘기면 RestLink가 결과 없이 끝내 버려, 알아볼 수 있는 오류로 바꿉니다.
 */
async function fetchWithTimeout(uri: RequestInfo | URL, init: RequestInit | undefined, ms: number): Promise<Response> {
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      controller.abort();
      reject(new Error('응답 시간이 초과되었습니다.'));
    }, ms);
  });
  const download = (async () => {
    const response = await fetch(uri, { ...init, signal: controller.signal });
    const body = await response.text();
    return new Response(body, { status: response.status, statusText: response.statusText, headers: response.headers });
  })();
  try {
    return await Promise.race([download, timeout]);
  } finally {
    clearTimeout(timer);
    // 시간 초과로 끊긴 요청의 오류는 이미 알렸습니다.
    download.catch(() => undefined);
  }
}

/** 요청할 때마다 전역 fetch를 찾습니다(테스트가 바꿔 끼운 fetch도 씁니다). */
function customFetch(uri: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  if (typeof uri === 'string' && uri.startsWith(`${MEDIA_BASE_URL}/`)) return fetchWithTimeout(uri, init, MEDIA_TIMEOUT_MS);
  return fetch(uri, init);
}

/** 본문을 글자 그대로 돌려줍니다. 404는 null입니다. */
async function asText(response: Response | null): Promise<{ content: string } | null> {
  return response ? { content: await response.text() } : null;
}

/**
 * 앱의 REST 요청은 모두 Apollo Client(RestLink)로 보냅니다. GraphQL 서버는 없고, 쿼리의 @rest가 요청 주소를 정합니다.
 * - media: 공개 미디어(카탈로그 JSON)
 * - github: GitHub REST API(보관함 Gist, 최신 설치본)
 * - (endpoint 없음): 주소 전체를 경로로 받는 JSON 요청(앱에 든 데모 카탈로그)
 * - text: 주소 전체를 경로로 받아 본문을 글자로 받는 요청(잘린 Gist 원본)
 *
 * 화면마다 데이터를 다시 받는 시점은 TanStack Query가 정하므로, Apollo 캐시에는 넣지 않습니다(no-cache).
 */
const apolloClient = new ApolloClient({
  cache: new InMemoryCache(),
  link: new RestLink({
    uri: '',
    endpoints: {
      media: MEDIA_BASE_URL,
      github: 'https://api.github.com',
      text: { uri: '', responseTransformer: asText },
    },
    customFetch,
  }),
  defaultOptions: {
    query: { fetchPolicy: 'no-cache' },
    mutate: { fetchPolicy: 'no-cache' },
  },
});

/** 쿼리 문서를 읽어(gql은 같은 글을 한 번만 읽음) 보냅니다. 결과 모양은 부르는 쪽이 쿼리와 함께 정합니다. */
export async function runQuery<TData>(source: string, request: RestRequest<OperationVariables>): Promise<TData | undefined> {
  const { data } = await apolloClient.query<TData>({ query: gql(source), variables: request.variables, context: { headers: request.headers ?? {} } });
  return data;
}

export async function runMutation<TData>(source: string, request: RestRequest<OperationVariables>): Promise<TData | undefined> {
  const { data } = await apolloClient.mutate<TData>({ mutation: gql(source), variables: request.variables, context: { headers: request.headers ?? {} } });
  return data;
}
