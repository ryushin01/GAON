import { downloadArt, downloadAudio } from './localStorage.web';

describe('웹·PC 앱의 오프라인 저장 받기(ky)', () => {
  const realFetch = global.fetch;
  afterEach(() => {
    global.fetch = realFetch;
  });

  it('오류 응답이면 상태 번호와 함께 실패하고 다시 받지 않습니다', async () => {
    global.fetch = jest.fn(async () => new Response('', { status: 503 }));
    await expect(downloadAudio('t1', 'https://media.test/audio/t1.flac')).rejects.toThrow('파일을 받지 못했습니다. (503)');
    expect(global.fetch).toHaveBeenCalledTimes(1);
    await expect(downloadArt('t1', 'https://media.test/art/t1.webp')).rejects.toThrow('파일을 받지 못했습니다. (503)');
  });

  it('취소하면 AbortError로 멈춥니다', async () => {
    global.fetch = jest.fn(
      (_input: RequestInfo | URL, init?: RequestInit) =>
        new Promise<Response>((_resolve, reject) => {
          const signal = init?.signal ?? (_input instanceof Request ? _input.signal : undefined);
          // 실제 fetch처럼 이미 취소된 요청은 바로 실패합니다.
          if (signal?.aborted) reject(signal.reason);
          signal?.addEventListener('abort', () => reject(signal.reason));
        }),
    );
    const job = new AbortController();
    const pending = downloadAudio('t1', 'https://media.test/audio/t1.flac', job.signal);
    job.abort();
    await expect(pending).rejects.toMatchObject({ name: 'AbortError' });
  });
});
