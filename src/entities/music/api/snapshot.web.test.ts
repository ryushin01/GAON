import { MEDIA_BASE_URL } from '@/shared/config';

import { readSnapshot } from './snapshot.web';

describe('웹·PC 앱의 데모 카탈로그', () => {
  const realFetch = global.fetch;
  const origin = 'https://app.test';
  beforeAll(() => {
    Object.defineProperty(window, 'location', { configurable: true, value: { origin } });
  });
  afterEach(() => {
    global.fetch = realFetch;
  });

  it('빌드에 든 catalog.json을 읽고, 음원이 든 곡만 앱 안의 주소를 씁니다', async () => {
    const raw = { artists: [], albums: [], tracks: [], bundledAudio: ['audio/t1.flac'] };
    global.fetch = jest.fn().mockResolvedValue(new Response(JSON.stringify(raw), { status: 200 }));
    const snapshot = await readSnapshot();
    expect(jest.mocked(global.fetch).mock.calls[0][0]).toBe(`${origin}/offline-media/catalog.json`);
    expect(snapshot.baseUrl).toBe(`${origin}/offline-media`);
    expect(snapshot.audioBaseFor('audio/t1.flac')).toBe(`${origin}/offline-media`);
    expect(snapshot.audioBaseFor('audio/t2.flac')).toBe(MEDIA_BASE_URL);
  });

  it('데모 카탈로그도 받지 못하면 실패합니다', async () => {
    global.fetch = jest.fn().mockResolvedValue(new Response('', { status: 404 }));
    await expect(readSnapshot()).rejects.toThrow('데모 카탈로그를 불러오지 못했습니다.');
  });
});
