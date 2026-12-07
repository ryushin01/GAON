// 앱의 REST 요청이 모두 지나가는 창구입니다. 실제 요청은 Apollo Client(apolloClient.ts)가 보내고,
// 이 파일은 그 큰 묶음을 "처음 요청할 때" 받도록 미루는 얇은 문입니다.

import type { OperationVariables } from '@apollo/client';

import { onceAsync } from '../lib/onceAsync';

/** 요청에 딸려 보내는 것입니다. variables는 쿼리의 `$변수`에 들어갈 값, headers는 HTTP 머리말입니다. */
export type RestRequest<TVariables extends OperationVariables> = {
  variables?: TVariables;
  headers?: Record<string, string>;
};

/**
 * Apollo Client와 GraphQL 파서(gzip 약 200KB)는 첫 묶음에 넣지 않고 처음 요청할 때 받습니다.
 * 웹·PC 앱에서도 앱에 든 파일이라 인터넷이 끊겨도 받습니다.
 */
/**
 * Apollo Client와 GraphQL 파서(gzip 약 200KB)는 첫 묶음에 넣지 않고 처음 요청할 때 받습니다.
 * `import('./apolloClient')`처럼 함수로 부르는 import(동적 import)는 그 파일을 별도 묶음으로 떼어 냅니다.
 * 웹·PC 앱에서도 앱에 든 파일이라 인터넷이 끊겨도 받습니다. onceAsync가 한 번만 받게 해 줍니다.
 */
/**
 * Apollo Client와 GraphQL 파서(gzip 약 200KB)는 첫 묶음에 넣지 않고 처음 요청할 때 받습니다.
 * `import('./apolloClient')`처럼 함수로 부르는 import(동적 import)는 그 파일을 별도 묶음으로 떼어 냅니다.
 * 웹·PC 앱에서도 앱에 든 파일이라 인터넷이 끊겨도 받습니다. onceAsync가 한 번만 받게 해 줍니다.
 */
const loadClient = onceAsync(() => import('./apolloClient'));

/**
 * GraphQL 쿼리(@rest)로 REST 주소를 읽습니다. 없는 자원(404)이면 그 필드가 null입니다.
 * 결과의 모양(TData)은 쿼리의 선택과 맞춰 부르는 쪽이 정합니다.
 */
/**
 * GraphQL 쿼리(@rest)로 REST 주소를 읽습니다. 없는 자원(404)이면 그 필드가 null입니다.
 * 결과의 모양(TData)은 쿼리의 선택과 맞춰 부르는 쪽이 정합니다. `<TData, TVariables>`는 부를 때 타입을 정하는 제네릭입니다.
 */
/**
 * GraphQL 쿼리(@rest)로 REST 주소를 읽습니다. 없는 자원(404)이면 그 필드가 null입니다.
 * 결과의 모양(TData)은 쿼리의 선택과 맞춰 부르는 쪽이 정합니다. `<TData, TVariables>`는 부를 때 타입을 정하는 제네릭입니다.
 */
export async function restQuery<TData, TVariables extends OperationVariables = Record<string, never>>(
  source: string,
  request: RestRequest<TVariables> = {},
): Promise<TData | undefined> {
  // 처음이면 여기서 Apollo 묶음을 받고, 두 번째부터는 받아 둔 것을 바로 씁니다.
  const { runQuery } = await loadClient();
  return runQuery<TData>(source, request);
}

/** GraphQL 뮤테이션(@rest의 POST·PATCH 등)으로 REST 주소에 씁니다. */
/** GraphQL 뮤테이션(@rest의 POST·PATCH 등)으로 REST 주소에 씁니다. */
/** GraphQL 뮤테이션(@rest의 POST·PATCH 등)으로 REST 주소에 씁니다. */
export async function restMutate<TData, TVariables extends OperationVariables = Record<string, never>>(
  source: string,
  request: RestRequest<TVariables> = {},
): Promise<TData | undefined> {
  const { runMutation } = await loadClient();
  return runMutation<TData>(source, request);
}

/** RestLink가 낸 서버 오류의 HTTP 상태입니다. 연결 실패처럼 응답이 없으면 undefined입니다. */
export function restErrorStatus(error: unknown): number | undefined {
  // catch가 주는 error는 unknown입니다. 객체인지, statusCode가 있는지 한 단계씩 확인하며 타입을 좁힙니다.
  if (typeof error !== 'object' || error === null || !('statusCode' in error)) return undefined;
  return typeof error.statusCode === 'number' ? error.statusCode : undefined;
}
