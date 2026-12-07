// Apollo Client 설정입니다. GraphQL 서버는 없고, RestLink가 GraphQL 쿼리를 REST 요청으로 바꿔 보냅니다.
// 이 파일은 rest.ts가 동적 import로만 불러, 첫 화면 묶음에 들어가지 않습니다.

// Apollo Client 설정입니다. GraphQL 서버는 없고, RestLink가 GraphQL 쿼리를 REST 요청으로 바꿔 보냅니다.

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
  // AbortController는 진행 중인 fetch를 끊는 스위치입니다. signal을 fetch에 넘겨 두고 abort()를 부르면 끊깁니다.
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  // 시간이 다 되면 실패하는 Promise입니다. `Promise<never>`는 "성공으로 끝나는 일이 없다"는 뜻입니다.
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      controller.abort();
      reject(new Error('응답 시간이 초과되었습니다.'));
    }, ms);
  });
  // 실제 내려받기입니다. 머리말만 받고 끝내지 않고 본문(text)까지 다 읽어야 "다 받았다"고 봅니다.
  // 본문은 한 번만 읽을 수 있어, 읽은 글자로 Response를 새로 만들어 돌려줍니다.
  const download = (async () => {
    const response = await fetch(uri, { ...init, signal: controller.signal });
    const body = await response.text();
    return new Response(body, { status: response.status, statusText: response.statusText, headers: response.headers });
  })();
  try {
    // race는 먼저 끝나는 쪽의 결과를 씁니다. 내려받기가 먼저면 응답, 타이머가 먼저면 시간 초과 오류입니다.
    return await Promise.race([download, timeout]);
  } finally {
    // 어느 쪽으로 끝나든 타이머를 지웁니다. 시간 초과로 끊긴 내려받기의 오류는 이미 알렸으므로 조용히 받아 둡니다
    // (받는 곳이 없는 Promise 오류는 "처리되지 않은 거부" 경고가 됩니다).
    clearTimeout(timer);
    download.catch(() => undefined);
  }
}

/** 요청할 때마다 전역 fetch를 찾습니다(테스트가 바꿔 끼운 fetch도 씁니다). 공개 미디어 요청에만 시간 제한을 겁니다. */
function customFetch(uri: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  if (typeof uri === 'string' && uri.startsWith(`${MEDIA_BASE_URL}/`)) return fetchWithTimeout(uri, init, MEDIA_TIMEOUT_MS);
  return fetch(uri, init);
}

/** 본문을 글자 그대로 돌려줍니다. 404는 null입니다. JSON이 아닌 응답(잘린 Gist 원본)을 받을 때 씁니다. */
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
/**
 * 앱의 REST 요청은 모두 Apollo Client(RestLink)로 보냅니다. GraphQL 서버는 없고, 쿼리의 @rest가 요청 주소를 정합니다.
 * - media: 공개 미디어(카탈로그 JSON)
 * - github: GitHub REST API(보관함 Gist, 최신 설치본)
 * - (endpoint 없음): 주소 전체를 경로로 받는 JSON 요청(앱에 든 데모 카탈로그)
 * - text: 주소 전체를 경로로 받아 본문을 글자로 받는 요청(잘린 Gist 원본)
 *
 * 화면마다 데이터를 다시 받는 시점은 TanStack Query가 정하므로, Apollo 캐시에는 넣지 않습니다(no-cache).
 * 캐시가 두 곳에 있으면 "어느 쪽이 최신인가"를 따져야 해서 한쪽에만 맡깁니다.
 */
/**
 * 앱의 REST 요청은 모두 Apollo Client(RestLink)로 보냅니다. GraphQL 서버는 없고, 쿼리의 @rest가 요청 주소를 정합니다.
 * - media: 공개 미디어(카탈로그 JSON)
 * - github: GitHub REST API(보관함 Gist, 최신 설치본)
 * - (endpoint 없음): 주소 전체를 경로로 받는 JSON 요청(앱에 든 데모 카탈로그)
 * - text: 주소 전체를 경로로 받아 본문을 글자로 받는 요청(잘린 Gist 원본)
 *
 * 화면마다 데이터를 다시 받는 시점은 TanStack Query가 정하므로, Apollo 캐시에는 넣지 않습니다(no-cache).
 * 캐시가 두 곳에 있으면 "어느 쪽이 최신인가"를 따져야 해서 한쪽에만 맡깁니다.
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

/** 쓰기 요청입니다. 모양은 runQuery와 같고 query 대신 mutation으로 보냅니다. */
export async function runMutation<TData>(source: string, request: RestRequest<OperationVariables>): Promise<TData | undefined> {
  const { data } = await apolloClient.mutate<TData>({ mutation: gql(source), variables: request.variables, context: { headers: request.headers ?? {} } });
  return data;
}
