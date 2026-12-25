import 'fake-indexeddb/auto';

import { deleteLocalFile, resolveAudioUri, saveLocalFile } from '../../../../src/entities/library/lib/localStorage.web';

import { clearTrackAudio, listTrackAudio, removeTrackAudio, saveTrackAudio, trackAudioUrl } from './localAudio';

const flac = (bytes: number) => new File([new Uint8Array(bytes)], 'song.flac');
const setStorage = (value: unknown) => Object.defineProperty(navigator, 'storage', { value, configurable: true });

describe('어드민 음원의 이 기기 저장', () => {
  // jsdom에는 structuredClone이 없습니다. 브라우저는 Blob을 그대로 담으므로 그대로 넘깁니다.
  const realClone = globalThis.structuredClone;
  const sizes = new Map<string, number>();
  beforeAll(() => {
    globalThis.structuredClone = (value) => value;
    let next = 0;
    jest.spyOn(URL, 'createObjectURL').mockImplementation((blob) => {
      next += 1;
      sizes.set(`blob:admin/${next}`, blob instanceof Blob ? blob.size : -1);
      return `blob:admin/${next}`;
    });
  });
  afterAll(() => {
    globalThis.structuredClone = realClone;
  });
  afterEach(async () => {
    setStorage(undefined);
    await clearTrackAudio();
  });

  it('곡 id로 저장하고, 바꾸면 새 파일의 주소를 주고, 빼면 목록에서 사라집니다', async () => {
    await saveTrackAudio('bit-1', flac(10));
    expect(await listTrackAudio()).toEqual(['bit-1']);
    expect(sizes.get(await trackAudioUrl('bit-1'))).toBe(10);
    await saveTrackAudio('bit-1', flac(20));
    expect(await listTrackAudio()).toEqual(['bit-1']);
    expect(sizes.get(await trackAudioUrl('bit-1'))).toBe(20);
    await removeTrackAudio('bit-1');
    expect(await listTrackAudio()).toEqual([]);
    await expect(trackAudioUrl('bit-1')).rejects.toThrow('저장된 파일을 찾을 수 없습니다.');
  });

  it('같은 저장소를 쓰는 앱의 오프라인 저장 곡은 덮어쓰지도, 목록에 넣지도, 지우지도 않습니다', async () => {
    await saveLocalFile('bit-1', { uri: '', name: 'app.flac', file: flac(7) });
    await saveTrackAudio('bit-1', flac(10));
    expect(await listTrackAudio()).toEqual(['bit-1']);
    await clearTrackAudio();
    expect(await listTrackAudio()).toEqual([]);
    expect(sizes.get(await resolveAudioUri('bit-1'))).toBe(7);
    await deleteLocalFile('bit-1');
  });

  it('남은 공간보다 큰 파일은 저장하지 않고 공간이 부족하다고 알리며, 전에 있던 음원은 남깁니다', async () => {
    await saveTrackAudio('bit-1', flac(10));
    setStorage({ estimate: async () => ({ quota: 100, usage: 95 }), persist: async () => true });
    await expect(saveTrackAudio('bit-1', flac(20))).rejects.toThrow(/저장 공간이 부족해/);
    expect(sizes.get(await trackAudioUrl('bit-1'))).toBe(10);
  });

  it('쓰다가 공간이 모자라거나 저장이 막혀 있으면 까닭에 맞는 문구로 실패합니다', async () => {
    const put = jest.spyOn(IDBObjectStore.prototype, 'put');
    put.mockImplementationOnce(() => {
      throw new DOMException('full', 'QuotaExceededError');
    });
    await expect(saveTrackAudio('bit-1', flac(10))).rejects.toThrow(/저장 공간이 부족해/);
    put.mockImplementationOnce(() => {
      throw new Error('blocked');
    });
    await expect(saveTrackAudio('bit-1', flac(10))).rejects.toThrow(/사이트 데이터 저장이 막혀/);
    put.mockRestore();
    expect(await listTrackAudio()).toEqual([]);
  });
});
