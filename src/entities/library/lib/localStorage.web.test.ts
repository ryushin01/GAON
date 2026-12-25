import 'fake-indexeddb/auto';

import {
  deleteLocalFile,
  downloadArt,
  downloadAudio,
  keepStoredFiles,
  listAudioIds,
  readHeader,
  readStoredHead,
  releaseAudioUris,
  resolveArtUri,
  resolveAudioUri,
  saveLocalFile,
} from './localStorage.web';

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

describe('웹·PC 앱의 저장 파일(IndexedDB)', () => {
  // 테스트 환경(jest-expo)의 structuredClone 대체 구현은 Blob을 복제하지 못합니다. 브라우저는 Blob을 그대로 담으므로 Blob만 그대로 넘깁니다.
  const realClone = globalThis.structuredClone;
  beforeAll(() => {
    globalThis.structuredClone = <T,>(value: T, options?: StructuredSerializeOptions): T => (value instanceof Blob ? value : realClone(value, options));
  });
  afterAll(() => {
    globalThis.structuredClone = realClone;
  });
  const realFetch = global.fetch;
  const created: string[] = [];
  const revoked: string[] = [];
  beforeAll(() => {
    let next = 0;
    jest.spyOn(URL, 'createObjectURL').mockImplementation(() => {
      next += 1;
      created.push(`blob:gaon/${next}`);
      return `blob:gaon/${next}`;
    });
    jest.spyOn(URL, 'revokeObjectURL').mockImplementation((url: string) => {
      revoked.push(url);
    });
  });
  afterEach(() => {
    global.fetch = realFetch;
    releaseAudioUris([]);
  });

  const flacFile = (bytes = 16) => new File([new Uint8Array(bytes)], 'song.flac', { type: '' });

  it('가져온 FLAC을 저장하면 다시 켜도 재생 주소와 앨범 아트 주소를 만듭니다', async () => {
    await saveLocalFile('mine', { uri: 'blob:picked', name: 'song.flac', file: flacFile() }, { mime: 'image/png', data: new Uint8Array([1, 2]) });
    const audio = await resolveAudioUri('mine');
    expect(audio).toMatch(/^blob:gaon\//);
    // 같은 곡은 같은 주소를 다시 씁니다.
    await expect(resolveAudioUri('mine')).resolves.toBe(audio);
    await expect(resolveArtUri('mine')).resolves.toMatch(/^blob:gaon\//);
  });

  it('파일이 없으면 저장·읽기를 거절하고, 없는 곡은 찾을 수 없다고 알립니다', async () => {
    await expect(saveLocalFile('x', { uri: 'blob:x', name: 'x.flac' })).rejects.toThrow('파일을 읽을 수 없습니다.');
    await expect(readHeader({ uri: 'blob:x', name: 'x.flac' })).rejects.toThrow('파일을 읽을 수 없습니다.');
    await expect(resolveAudioUri('none')).rejects.toThrow('저장된 파일을 찾을 수 없습니다.');
    await expect(resolveArtUri('none')).resolves.toBeUndefined();
  });

  it('파일 앞부분(태그)만 읽습니다', async () => {
    await expect(readHeader({ uri: 'blob:x', name: 'x.flac', file: flacFile(32) })).resolves.toHaveLength(32);
  });

  it('스트리밍 곡과 앨범 아트를 받아 저장하고 재생합니다', async () => {
    global.fetch = jest.fn(async () => new Response(new Blob([new Uint8Array(8)]), { status: 200 }));
    await downloadAudio('s1', 'https://media.test/audio/s1.flac');
    await downloadArt('s1', 'https://media.test/art/s1.webp');
    await expect(resolveAudioUri('s1')).resolves.toMatch(/^blob:gaon\//);
    await expect(resolveArtUri('s1')).resolves.toMatch(/^blob:gaon\//);
  });

  it('재생 목록에 있는 곡은 지워도 재생 주소를 놓지 않고, 큐에서 빠질 때 놓습니다', async () => {
    await saveLocalFile('q', { uri: 'blob:q', name: 'q.flac', file: flacFile() });
    const audio = await resolveAudioUri('q');
    releaseAudioUris(['q']);
    await expect(deleteLocalFile('q', { release: false })).resolves.toBe(true);
    expect(revoked).not.toContain(audio);
    await expect(resolveAudioUri('q')).resolves.toBe(audio);
    releaseAudioUris([]);
    expect(revoked).toContain(audio);
    await expect(resolveAudioUri('q')).rejects.toThrow('저장된 파일을 찾을 수 없습니다.');
  });

  it('음원이 저장된 곡의 id만 알려 주고, 지운 곡과 앨범 아트는 세지 않습니다', async () => {
    await saveLocalFile('listed', { uri: 'blob:l', name: 'l.flac', file: flacFile() }, { mime: 'image/png', data: new Uint8Array([1]) });
    expect((await listAudioIds()).filter((id) => id === 'listed')).toEqual(['listed']);
    await deleteLocalFile('listed');
    expect(await listAudioIds()).not.toContain('listed');
  });

  it('음악 폴더의 같은 곡을 알아보도록, 저장한 곡의 앞부분과 크기를 알려 줍니다', async () => {
    await saveLocalFile('head', { uri: 'blob:h', name: 'h.flac', file: flacFile(100) });
    const stored = await readStoredHead('head', 10);
    expect([stored?.head.length, stored?.size]).toEqual([10, 100]);
    await expect(readStoredHead('none', 10)).resolves.toBeNull();
  });

  it('바로 지우면 재생 주소도 바로 놓습니다', async () => {
    await saveLocalFile('d', { uri: 'blob:d', name: 'd.flac', file: flacFile() });
    const audio = await resolveAudioUri('d');
    await deleteLocalFile('d');
    expect(revoked).toContain(audio);
    expect(created.length).toBeGreaterThan(0);
  });

  it('저장 공간 유지 요청을 거절해도 실패하지 않습니다', async () => {
    const storage = { persist: jest.fn(async () => { throw new Error('denied'); }) };
    Object.defineProperty(navigator, 'storage', { value: storage, configurable: true });
    await expect(keepStoredFiles()).resolves.toBeUndefined();
    expect(storage.persist).toHaveBeenCalled();
  });
});
