import type { OperationVariables } from '@apollo/client';

import { onceAsync } from '../lib/onceAsync';

export type RestRequest<TVariables extends OperationVariables> = {
  variables?: TVariables;
  headers?: Record<string, string>;
};

/**
 * Apollo Client와 GraphQL 파서(gzip 약 200KB)는 첫 묶음에 넣지 않고 처음 요청할 때 받습니다.
 * 웹·PC 앱에서도 앱에 든 파일이라 인터넷이 끊겨도 받습니다.
 */
const loadClient = onceAsync(() => import('./apolloClient'));

/**
 * GraphQL 쿼리(@rest)로 REST 주소를 읽습니다. 없는 자원(404)이면 그 필드가 null입니다.
 * 결과의 모양(TData)은 쿼리의 선택과 맞춰 부르는 쪽이 정합니다.
 */
export async function restQuery<TData, TVariables extends OperationVariables = Record<string, never>>(
  source: string,
  request: RestRequest<TVariables> = {},
): Promise<TData | undefined> {
  const { runQuery } = await loadClient();
  return runQuery<TData>(source, request);
}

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
  if (typeof error !== 'object' || error === null || !('statusCode' in error)) return undefined;
  return typeof error.statusCode === 'number' ? error.statusCode : undefined;
}
