import type { OperationVariables } from '@apollo/client';

import { restErrorStatus, restMutate, restQuery } from './rest';

/** 소유자 보관함을 비공개 Gist 하나에 저장합니다. 서버 없이 GitHub REST API를 Apollo Client(RestLink)로 부릅니다. */
const FILE = 'gaon-library.json';
const DESCRIPTION = 'GAON 보관함 (앱이 관리합니다)';

class GitHubError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

function messageFor(status: number): string {
  return status === 401 ? '토큰이 올바르지 않거나 만료되었습니다.' : status === 403 ? '토큰에 Gist 권한이 없습니다.' : `GitHub 요청이 실패했습니다. (${status})`;
}

type GistFile = { content?: string; truncated?: boolean; raw_url?: string };
type Gist = { id: string; updated_at: string; files: Record<string, GistFile | undefined> };

const USER = /* GraphQL */ `
  query GitHubUser {
    result @rest(type: "GitHubUser", path: "/user", endpoint: "github") {
      login
    }
  }
`;

const GISTS = /* GraphQL */ `
  query Gists($page: Int!) {
    result(page: $page) @rest(type: "Gist", path: "/gists?per_page=100&page={args.page}", endpoint: "github") {
      id
      updated_at
      files
    }
  }
`;

const GIST = /* GraphQL */ `
  query Gist($id: String!) {
    result(id: $id) @rest(type: "Gist", path: "/gists/{args.id}", endpoint: "github") {
      id
      updated_at
      files
    }
  }
`;

type GistInput = { description?: string; public?: boolean; files: Record<string, { content: string }> };

const CREATE_GIST = /* GraphQL */ `
  mutation CreateGist($input: GistInput!) {
    result(input: $input) @rest(type: "Gist", path: "/gists", method: "POST", endpoint: "github") {
      id
      updated_at
      files
    }
  }
`;

const UPDATE_GIST = /* GraphQL */ `
  mutation UpdateGist($id: String!, $input: GistInput!) {
    result(id: $id, input: $input) @rest(type: "Gist", path: "/gists/{args.id}", method: "PATCH", endpoint: "github") {
      id
      updated_at
      files
    }
  }
`;

const RAW_FILE = /* GraphQL */ `
  query GistRawFile($url: String!) {
    result(url: $url) @rest(type: "GistRawFile", path: "{args.url}", endpoint: "text") {
      content
    }
  }
`;

function headersFor(token: string) {
  return { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}`, 'X-GitHub-Api-Version': '2022-11-28' };
}

type Result<T> = { result: T | null };

/** 오류 응답은 상태에 맞는 안내로 바꿉니다. 없는 자원(404)은 RestLink가 null로 돌려주므로 같은 오류로 다룹니다. */
async function call<T, V extends OperationVariables = Record<string, never>>(
  token: string,
  operation: { query: string } | { mutation: string },
  variables?: V,
): Promise<T> {
  const request = { variables, headers: headersFor(token) };
  let result: T | null | undefined;
  try {
    const data = 'query' in operation ? await restQuery<Result<T>, V>(operation.query, request) : await restMutate<Result<T>, V>(operation.mutation, request);
    result = data?.result;
  } catch (error) {
    const status = restErrorStatus(error);
    if (status === undefined) throw error;
    throw new GitHubError(messageFor(status), status);
  }
  if (result == null) throw new GitHubError(messageFor(404), 404);
  return result;
}

/** 토큰 주인의 계정 이름입니다. */
export async function fetchGitHubLogin(token: string): Promise<string> {
  const user = await call<{ login: string }>(token, { query: USER });
  return user.login;
}

/** 보관함 Gist를 찾습니다. 없으면 null입니다. */
async function findGist(token: string): Promise<Gist | null> {
  for (let page = 1; page <= 10; page += 1) {
    const gists = await call<Gist[], { page: number }>(token, { query: GISTS }, { page });
    const found = gists.find((gist) => gist.files[FILE]);
    if (found) return call<Gist, { id: string }>(token, { query: GIST }, { id: found.id });
    if (gists.length < 100) return null;
  }
  return null;
}

let cachedId: string | null = null;

/** 저장된 보관함과 마지막 저장 시각입니다. 아직 없으면 null입니다. */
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

/** Gist는 사용자가 직접 고칠 수 있어 JSON이 아닐 수 있습니다. */
function parseJson(content: string): unknown {
  try {
    return JSON.parse(content) as unknown;
  } catch {
    throw new GitHubError('보관함 파일 내용이 올바르지 않습니다. Gist의 gaon-library.json을 확인해 주세요.', 0);
  }
}

/** 보관함을 저장하고 저장 시각을 돌려줍니다. Gist가 없으면 비공개로 만듭니다. */
export async function writeLibraryGist(token: string, data: unknown): Promise<string> {
  const files = { [FILE]: { content: JSON.stringify(data) } };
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

/** 로그아웃하면 찾아 둔 Gist를 잊습니다. */
export function forgetLibraryGist() {
  cachedId = null;
}
