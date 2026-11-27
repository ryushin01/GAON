import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { chartTracks, fetchCatalog, genresOf, latestAlbums, matchesQuery, prefetchCatalog, toCatalog, useCatalog, type RawCatalog } from './catalog';

const raw: RawCatalog = {
  artists: [{ name: '유신', role: '싱어송라이터' }],
  albums: [
    { id: 'a', title: '옛 앨범', artists: ['윤슬'], albumType: 'EP', genre: '포크', agency: '달빛 뮤직', released: '2024-01-01', artPath: 'art/a.jpg', trackIds: ['t2'] },
    { id: 'b', title: '빛 (The Light)', artists: ['유신'], albumType: '싱글', genre: '발라드', agency: '가온 레코즈', released: '2026-10-24', artPath: 'art/b.jpg', discPath: 'disc/b.webp', trackIds: ['t1'] },
  ],
  tracks: [
    { id: 't1', title: '빛 (The Light)', artists: ['유신'], featuring: [], albumId: 'b', albumTitle: '빛 (The Light)', genre: '발라드', lyricists: ['유신'], composers: ['유신'], arrangers: ['한결'], durationSec: 30, sampleRate: 96000, bitDepth: 24, channels: 2, audioPath: 'audio/t1.flac', artPath: 'art/b.jpg', lyrics: [], rank: 1 },
    { id: 't2', title: '창가의 편지', artists: ['윤슬'], featuring: ['유신'], albumId: 'a', albumTitle: '옛 앨범', genre: '포크', lyricists: [], composers: [], arrangers: [], durationSec: 30, sampleRate: 88200, bitDepth: 24, channels: 2, audioPath: 'audio/t2.flac', artPath: 'art/a.jpg', lyrics: [], rank: null },
  ],
};

describe('catalog', () => {
  const catalog = toCatalog(raw, 'https://media.test');

  it('상대 경로를 공개 주소로 바꿉니다', () => {
    expect(catalog.tracks[0].uri).toBe('https://media.test/audio/t1.flac');
    expect(catalog.albums[0].artUri).toBe('https://media.test/art/a.jpg');
    // 라벨이 있는 앨범만 discUri가 있습니다.
    expect(catalog.albums[0].discUri).toBeUndefined();
    expect(catalog.albums.find((a) => a.id === 'b')?.discUri).toBe('https://media.test/disc/b.webp');
    expect(catalog.tracksById.get('t1')?.format).toEqual({ sampleRate: 96000, bitDepth: 24, channels: 2 });
  });
  it('차트에는 순위가 있는 곡만 나옵니다', () => expect(chartTracks(catalog).map((t) => t.id)).toEqual(['t1']));
  it('앨범은 최신순입니다', () => expect(latestAlbums(catalog)[0].id).toBe('b'));
  it('장르를 중복 없이 모읍니다', () => expect(genresOf(catalog.tracks)).toEqual(['발라드', '포크']));
  it('피처링과 크레딧으로도 찾습니다', () => {
    expect(matchesQuery(catalog.tracks[1], '유신')).toBe(true);
    expect(matchesQuery(catalog.tracks[0], 'the light')).toBe(true);
    expect(matchesQuery(catalog.tracks[0], '   ')).toBe(false);
  });
});

describe('오프라인 대체', () => {
  const realFetch = global.fetch;
  afterEach(() => {
    global.fetch = realFetch;
  });

  it('공개 미디어에 닿지 못하면 앱에 든 데모 카탈로그를 씁니다', async () => {
    global.fetch = jest.fn().mockRejectedValue(new TypeError('Failed to fetch'));
    const catalog = await fetchCatalog();
    expect(catalog.snapshot).toBe(true);
    expect(catalog.tracks.find((t) => t.rank === 1)?.title).toBe('빛 (The Light)');
    expect(catalog.tracks.filter((t) => t.rank != null)).toHaveLength(100);
  });

  it('서버가 오류로 답해도 데모 카탈로그로 넘어갑니다', async () => {
    global.fetch = jest.fn().mockResolvedValue(new Response('', { status: 503 }));
    expect((await fetchCatalog()).snapshot).toBe(true);
  });

  it('공개 미디어를 받으면 데모 표시가 없습니다', async () => {
    global.fetch = jest.fn().mockResolvedValue(new Response(JSON.stringify(raw), { status: 200 }));
    const catalog = await fetchCatalog();
    expect(catalog.snapshot).toBeUndefined();
    expect(catalog.tracks[0].uri).toMatch(/\/audio\/t1\.flac$/);
  });

  it('카탈로그 파일이 없어도(404) 데모 카탈로그로 넘어갑니다', async () => {
    global.fetch = jest.fn().mockResolvedValue(new Response('Not Found', { status: 404 }));
    expect((await fetchCatalog()).snapshot).toBe(true);
  });

  it('형식이 어긋난 카탈로그를 받으면 데모 카탈로그로 넘어갑니다', async () => {
    global.fetch = jest.fn().mockResolvedValue(new Response(JSON.stringify({ artists: [] }), { status: 200 }));
    expect((await fetchCatalog()).snapshot).toBe(true);
  });

  it('공개 미디어가 8초 안에 답하지 않으면 데모 카탈로그로 넘어갑니다', async () => {
    jest.useFakeTimers();
    try {
      global.fetch = jest.fn().mockReturnValue(new Promise<Response>(() => undefined));
      const pending = fetchCatalog();
      await jest.advanceTimersByTimeAsync(8000);
      expect((await pending).snapshot).toBe(true);
    } finally {
      jest.useRealTimers();
    }
  });

  it('받은 카탈로그에 없는 선택 필드는 비워 둡니다', async () => {
    global.fetch = jest.fn().mockResolvedValue(new Response(JSON.stringify(raw), { status: 200 }));
    const catalog = await fetchCatalog();
    expect(catalog.albumsById.get('a')?.discUri).toBeUndefined();
    const track = catalog.tracksById.get('t1');
    // catalog.json에 없는 발매일·좋아요 수는 null이 아니라 없는 값입니다.
    expect(track && 'released' in track).toBe(false);
    expect(track && 'likes' in track).toBe(false);
    expect(track?.lyrics).toEqual([]);
  });

  it('음원 기준 주소를 곡마다 정할 수 있습니다', () => {
    const mixed = toCatalog(raw, 'app://offline', (path) => (path === 'audio/t1.flac' ? 'app://offline' : 'https://media.test'));
    expect(mixed.tracksById.get('t1')?.uri).toBe('app://offline/audio/t1.flac');
    expect(mixed.tracksById.get('t2')?.uri).toBe('https://media.test/audio/t2.flac');
    expect(mixed.albums[0].artUri).toBe('app://offline/art/a.jpg');
  });
});

describe('화면이 쓰는 카탈로그(useCatalog)', () => {
  const realFetch = global.fetch;
  afterEach(() => {
    global.fetch = realFetch;
  });

  function wrapper() {
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    return function Providers({ children }: { children: ReactNode }) {
      return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
    };
  }

  it('앱을 켤 때 미리 받은 카탈로그를 화면이 이어받아 다시 요청하지 않습니다', async () => {
    global.fetch = jest.fn().mockResolvedValue(new Response(JSON.stringify(raw), { status: 200 }));
    prefetchCatalog();
    // 두 번 불러도 한 번만 받습니다.
    prefetchCatalog();
    const { result } = await renderHook(() => useCatalog(), { wrapper: wrapper() });
    await waitFor(() => expect(result.current.data?.tracks).toHaveLength(2));
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  it('미리 받지 않았으면 화면이 처음 찾을 때 받고, 연결이 끊겼으면 데모 카탈로그를 보여 줍니다', async () => {
    global.fetch = jest.fn().mockRejectedValue(new TypeError('Failed to fetch'));
    const { result } = await renderHook(() => useCatalog(), { wrapper: wrapper() });
    await waitFor(() => expect(result.current.data?.snapshot).toBe(true));
  });
});
