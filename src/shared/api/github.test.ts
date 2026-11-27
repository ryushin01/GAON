import { fetchGitHubLogin, forgetLibraryGist, readLibraryGist, writeLibraryGist } from './github';

const json = (body: unknown, status = 200) => Promise.resolve(new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } }));

describe('GitHub 보관함', () => {
  const fetchMock = jest.fn();
  beforeEach(() => {
    forgetLibraryGist();
    fetchMock.mockReset();
    global.fetch = fetchMock;
  });

  it('토큰 주인의 계정 이름을 확인합니다', async () => {
    fetchMock.mockReturnValueOnce(json({ login: 'ryushin01' }));
    await expect(fetchGitHubLogin('t')).resolves.toBe('ryushin01');
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('https://api.github.com/user');
    expect(new Headers(init.headers).get('Authorization')).toBe('Bearer t');
  });

  it('잘못된 토큰이면 이유를 알려 줍니다', async () => {
    fetchMock.mockReturnValueOnce(json({}, 401));
    await expect(fetchGitHubLogin('t')).rejects.toThrow('토큰이 올바르지 않거나 만료되었습니다.');
  });

  it('보관함 Gist가 없으면 null이고, 저장하면 비공개로 만듭니다', async () => {
    fetchMock.mockReturnValueOnce(json([]));
    await expect(readLibraryGist('t')).resolves.toBeNull();
    fetchMock.mockReturnValueOnce(json([])).mockReturnValueOnce(json({ id: 'g1', updated_at: '2026-11-10T00:00:00Z', files: {} }));
    await expect(writeLibraryGist('t', { likedIds: ['a'] })).resolves.toBe('2026-11-10T00:00:00Z');
    const [url, init] = fetchMock.mock.calls[2];
    expect(url).toBe('https://api.github.com/gists');
    expect(JSON.parse(init.body).public).toBe(false);
  });

  it('찾은 Gist를 읽고 그 Gist에 덮어씁니다', async () => {
    fetchMock
      .mockReturnValueOnce(json([{ id: 'g1', updated_at: 'x', files: { 'gaon-library.json': {} } }]))
      .mockReturnValueOnce(json({ id: 'g1', updated_at: '2026-11-10T01:00:00Z', files: { 'gaon-library.json': { content: '{"likedIds":["b"]}' } } }));
    await expect(readLibraryGist('t')).resolves.toEqual({ data: { likedIds: ['b'] }, updatedAt: '2026-11-10T01:00:00Z' });
    fetchMock.mockReturnValueOnce(json({ id: 'g1', updated_at: '2026-11-10T02:00:00Z', files: {} }));
    await writeLibraryGist('t', {});
    expect(fetchMock.mock.calls[2][0]).toBe('https://api.github.com/gists/g1');
    expect(fetchMock.mock.calls[2][1].method).toBe('PATCH');
  });

  it('1MB가 넘어 잘린 파일은 원본(raw_url)을 따로 받아 읽습니다', async () => {
    fetchMock
      .mockReturnValueOnce(json([{ id: 'g1', updated_at: 'x', files: { 'gaon-library.json': {} } }]))
      .mockReturnValueOnce(
        json({
          id: 'g1',
          updated_at: '2026-11-13T00:00:00Z',
          files: { 'gaon-library.json': { content: '{"likedIds":["a"', truncated: true, raw_url: 'https://gist.example/raw' } },
        }),
      )
      .mockReturnValueOnce(Promise.resolve(new Response('{"likedIds":["a","b"]}', { status: 200 })));
    await expect(readLibraryGist('t')).resolves.toEqual({ data: { likedIds: ['a', 'b'] }, updatedAt: '2026-11-13T00:00:00Z' });
    expect(fetchMock.mock.calls[2][0]).toBe('https://gist.example/raw');
  });

  it('사용자가 고쳐 JSON이 깨졌으면 이해할 수 있는 오류를 냅니다', async () => {
    fetchMock
      .mockReturnValueOnce(json([{ id: 'g1', updated_at: 'x', files: { 'gaon-library.json': {} } }]))
      .mockReturnValueOnce(json({ id: 'g1', updated_at: 'x', files: { 'gaon-library.json': { content: '{oops' } } }));
    await expect(readLibraryGist('t')).rejects.toThrow('보관함 파일 내용이 올바르지 않습니다.');
  });

  it('잘린 파일의 원본을 받지 못하면 상태와 함께 알립니다', async () => {
    fetchMock
      .mockReturnValueOnce(json([{ id: 'g1', updated_at: 'x', files: { 'gaon-library.json': {} } }]))
      .mockReturnValueOnce(json({ id: 'g1', updated_at: 'x', files: { 'gaon-library.json': { truncated: true, raw_url: 'https://gist.example/raw' } } }))
      .mockReturnValueOnce(Promise.resolve(new Response('', { status: 500 })));
    await expect(readLibraryGist('t')).rejects.toThrow('보관함 파일을 받지 못했습니다. (500)');
  });

  it('찾아 둔 Gist가 지워졌으면(404) 요청 실패로 알립니다', async () => {
    fetchMock
      .mockReturnValueOnce(json([{ id: 'g1', updated_at: 'x', files: { 'gaon-library.json': {} } }]))
      .mockReturnValueOnce(json({ id: 'g1', updated_at: 'x', files: { 'gaon-library.json': { content: '{}' } } }));
    await readLibraryGist('t');
    fetchMock.mockReturnValueOnce(json({ message: 'Not Found' }, 404));
    await expect(readLibraryGist('t')).rejects.toThrow('GitHub 요청이 실패했습니다. (404)');
  });

  it('권한이 없는 토큰이면 저장하지 못한 이유를 알려 줍니다', async () => {
    fetchMock.mockReturnValueOnce(json({}, 403));
    await expect(writeLibraryGist('t', {})).rejects.toThrow('토큰에 Gist 권한이 없습니다.');
  });
});
