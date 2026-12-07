// 소유자 보관함을 비공개 Gist 하나에 저장합니다. 서버 없이 GitHub REST API를 Apollo Client(RestLink)로 부릅니다.
// Gist는 GitHub의 작은 파일 보관함입니다. 소유자의 토큰만 있으면 다른 기기에서도 같은 보관함을 읽고 씁니다.

import type { OperationVariables } from '@apollo/client';

import { restErrorStatus, restMutate, restQuery } from './rest';

// Gist 안의 파일 이름과 설명입니다. 파일 이름으로 "우리 보관함 Gist"를 찾아냅니다.
const FILE = 'gaon-library.json';
const DESCRIPTION = 'GAON 보관함 (앱이 관리합니다)';

/** GitHub 요청의 실패입니다. HTTP 상태를 함께 담습니다. 생성자 인자의 `readonly status`는 받자마자 속성으로 저장하는 줄임 문법입니다. */
class GitHubError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

/** 상태 코드를 사용자가 읽을 문구로 바꿉니다. 401은 토큰 문제, 403은 권한 문제입니다. */
function messageFor(status: number): string {
  return status === 401 ? '토큰이 올바르지 않거나 만료되었습니다.' : status === 403 ? '토큰에 Gist 권한이 없습니다.' : `GitHub 요청이 실패했습니다. (${status})`;
}

// GitHub가 돌려주는 Gist의 모양 중 우리가 쓰는 부분만 적은 타입입니다.
type GistFile = { content?: string; truncated?: boolean; raw_url?: string };
type Gist = { id: string; updated_at: string; files: Record<string, GistFile | undefined> };

// 아래는 GraphQL처럼 생겼지만 실제로는 REST 요청입니다. `@rest(path: …)`가 부를 주소를 정하고, 중괄호 안이 받을 필드입니다.
// `/* GraphQL */`은 편집기가 이 글자를 GraphQL로 색칠하게 하는 표시입니다.
// 아래는 GraphQL처럼 생겼지만 실제로는 REST 요청입니다. `@rest(path: …)`가 부를 주소를 정하고, 중괄호 안이 받을 필드입니다.
// `/* GraphQL */`은 편집기가 이 글자를 GraphQL로 색칠하게 하는 표시입니다.
const USER = /* GraphQL */ `
  query GitHubUser {
    result @rest(type: "GitHubUser", path: "/user", endpoint: "github") {
      login
    }
  }
`;

// 내 Gist 목록을 100개씩 읽습니다. `{args.page}` 자리에 변수 page가 들어갑니다.
const GISTS = /* GraphQL */ `
  query Gists($page: Int!) {
    result(page: $page) @rest(type: "Gist", path: "/gists?per_page=100&page={args.page}", endpoint: "github") {
      id
      updated_at
      files
    }
  }
`;

// Gist 하나를 id로 읽습니다. 목록 응답에는 파일 내용이 없어 따로 읽어야 합니다.
const GIST = /* GraphQL */ `
  query Gist($id: String!) {
    result(id: $id) @rest(type: "Gist", path: "/gists/{args.id}", endpoint: "github") {
      id
      updated_at
      files
    }
  }
`;

// Gist를 만들거나 고칠 때 보내는 본문입니다.
type GistInput = { description?: string; public?: boolean; files: Record<string, { content: string }> };

// 새 Gist를 만듭니다(POST). input이 요청 본문이 됩니다.
const CREATE_GIST = /* GraphQL */ `
  mutation CreateGist($input: GistInput!) {
    result(input: $input) @rest(type: "Gist", path: "/gists", method: "POST", endpoint: "github") {
      id
      updated_at
      files
    }
  }
`;

// 있는 Gist를 고칩니다(PATCH).
const UPDATE_GIST = /* GraphQL */ `
  mutation UpdateGist($id: String!, $input: GistInput!) {
    result(id: $id, input: $input) @rest(type: "Gist", path: "/gists/{args.id}", method: "PATCH", endpoint: "github") {
      id
      updated_at
      files
    }
  }
`;

// 잘린 파일의 원본을 글자로 받습니다. 주소 전체를 경로로 넘기고 text 엔드포인트(asText)로 읽습니다.
const RAW_FILE = /* GraphQL */ `
  query GistRawFile($url: String!) {
    result(url: $url) @rest(type: "GistRawFile", path: "{args.url}", endpoint: "text") {
      content
    }
  }
`;

/** GitHub API가 요구하는 머리말입니다. 토큰은 Authorization에 Bearer로 넣고, API 버전을 고정해 응답 모양이 바뀌지 않게 합니다. */
function headersFor(token: string) {
  return { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}`, 'X-GitHub-Api-Version': '2022-11-28' };
}

// 위 쿼리들은 모두 `result`라는 이름으로 값을 받습니다. 그 겉모양입니다.
type Result<T> = { result: T | null };

/**
 * 요청 하나를 보내고 결과를 꺼냅니다. 오류 응답은 상태에 맞는 안내로 바꿉니다.
 * 없는 자원(404)은 RestLink가 null로 돌려주므로 같은 오류로 다룹니다.
 */
async function call<T, V extends OperationVariables = Record<string, never>>(
  token: string,
  operation: { query: string } | { mutation: string },
  variables?: V,
): Promise<T> {
  const request = { variables, headers: headersFor(token) };
  let result: T | null | undefined;
  try {
    // `'query' in operation`으로 읽기인지 쓰기인지 가립니다. 이 확인 뒤에는 TypeScript가 operation의 모양을 알아봅니다.
    const data = 'query' in operation ? await restQuery<Result<T>, V>(operation.query, request) : await restMutate<Result<T>, V>(operation.mutation, request);
    result = data?.result;
  } catch (error) {
    const status = restErrorStatus(error);
    // HTTP 상태가 없으면 연결 실패 같은 다른 오류입니다. 그대로 올려 보냅니다.
    if (status === undefined) throw error;
    throw new GitHubError(messageFor(status), status);
  }
  if (result == null) throw new GitHubError(messageFor(404), 404);
  return result;
}

/** 토큰 주인의 계정 이름입니다. 소유자 로그인에서 "이 토큰이 정말 소유자의 것인지" 확인하는 데 씁니다. */
export async function fetchGitHubLogin(token: string): Promise<string> {
  const user = await call<{ login: string }>(token, { query: USER });
  return user.login;
}

/** 보관함 Gist를 찾습니다. 없으면 null입니다. 100개씩 최대 10쪽(1,000개)까지 넘겨 가며 찾습니다. */
async function findGist(token: string): Promise<Gist | null> {
  for (let page = 1; page <= 10; page += 1) {
    const gists = await call<Gist[], { page: number }>(token, { query: GISTS }, { page });
    const found = gists.find((gist) => gist.files[FILE]);
    if (found) return call<Gist, { id: string }>(token, { query: GIST }, { id: found.id });
    // 100개보다 적게 왔다면 마지막 쪽입니다. 더 찾지 않습니다.
    if (gists.length < 100) return null;
  }
  return null;
}

// 한 번 찾은 Gist의 id를 기억해, 다음부터는 목록을 훑지 않고 바로 읽습니다.
let cachedId: string | null = null;

/** 저장된 보관함과 마지막 저장 시각입니다. 아직 없으면 null입니다. data가 unknown인 것은 받는 쪽(동기화)이 모양을 검사하기 때문입니다. */
export async function readLibraryGist(token: string): Promise<{ data: unknown; updatedAt: string } | null> {
  const gist = cachedId ? await call<Gist, { id: string }>(token, { query: GIST }, { id: cachedId }) : await findGist(token);
  if (!gist) return null;
  cachedId = gist.id;
  const file = gist.files[FILE];
  const content = await fileContent(file);
  if (!content) return null;
  return { data: parseJson(content), updatedAt: gist.updated_at };
}

/**
 * GitHub API는 1MB가 넘는 파일을 잘라서(truncated) 보냅니다. 잘렸으면 원본(raw_url)을 따로 받습니다.
 * 잘린 내용을 그대로 읽으면 JSON이 깨지거나 보관함 일부를 잃습니다.
 */
async function fileContent(file: GistFile | undefined): Promise<string | undefined> {
  // 잘리지 않았으면 받은 내용을 그대로 씁니다. `?.`는 file이 없을 때 오류 대신 undefined를 돌려줍니다.
  if (!file?.truncated) return file?.content;
  if (!file.raw_url) throw new GitHubError('보관함 파일이 너무 커서 읽지 못했습니다.', 0);
  let result: { content: string } | null | undefined;
  let status: number | undefined;
  try {
    result = (await restQuery<Result<{ content: string }>, { url: string }>(RAW_FILE, { variables: { url: file.raw_url } }))?.result;
  } catch (error) {
    status = restErrorStatus(error);
    if (status === undefined) throw error;
  }
  if (result == null) {
    const failed = status ?? 404;
    throw new GitHubError(`보관함 파일을 받지 못했습니다. (${failed})`, failed);
  }
  return result.content;
}

/** Gist는 사용자가 직접 고칠 수 있어 JSON이 아닐 수 있습니다. 깨졌으면 어디를 확인할지 알려 줍니다. */
function parseJson(content: string): unknown {
  try {
    return JSON.parse(content) as unknown;
  } catch {
    throw new GitHubError('보관함 파일 내용이 올바르지 않습니다. Gist의 gaon-library.json을 확인해 주세요.', 0);
  }
}

/** 보관함을 저장하고 저장 시각을 돌려줍니다. Gist가 없으면 비공개로 만듭니다. */
export async function writeLibraryGist(token: string, data: unknown): Promise<string> {
  // `[FILE]`처럼 대괄호로 감싸면 변수의 값을 키 이름으로 씁니다(계산된 속성 이름).
  const files = { [FILE]: { content: JSON.stringify(data) } };
  // 아직 찾은 적이 없으면 먼저 찾아봅니다. 찾지 않고 만들면 Gist가 기기마다 하나씩 생깁니다.
  if (!cachedId) {
    const existing = await findGist(token);
    cachedId = existing?.id ?? null;
  }
  const gist = cachedId
    ? await call<Gist, { id: string; input: GistInput }>(token, { mutation: UPDATE_GIST }, { id: cachedId, input: { files } })
    : await call<Gist, { input: GistInput }>(token, { mutation: CREATE_GIST }, { input: { description: DESCRIPTION, public: false, files } });
  cachedId = gist.id;
  return gist.updated_at;
}

/** 로그아웃하면 찾아 둔 Gist를 잊습니다. 다른 계정으로 로그인했을 때 옛 계정의 Gist에 쓰지 않게 합니다. */
export function forgetLibraryGist() {
  cachedId = null;
}
