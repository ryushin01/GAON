// 계정을 바꾸는 사이에 끝난 동기화와, 두 기기가 동시에 저장하는 경우를 검사합니다.

import { useLibraryStore } from '@/entities/library';
import { setOwnerSession, startSession, useSessionStore } from '@/entities/session';

import { startLibrarySync, stopLibrarySync, syncNow, useSyncStatus } from './sync';

const mockRead = jest.fn();
const mockWrite = jest.fn();
// 가짜 Supabase 서버의 보관함 한 줄과, 읽기가 끝난 직후(다른 기기가 끼어드는 때) 부를 함수입니다.
type Row = { data: { likedIds: string[]; likedAt?: Record<string, number>; recentIds: string[]; playlists: [] }; updated_at: string };
const mockServer: { row: Row | null; afterPull: (() => void) | null; tick: number } = { row: null, afterPull: null, tick: 0 };

// 조건부 저장을 흉내 냅니다. 읽은 때의 저장 시각(base)이 그대로일 때만 고치고, 줄이 이미 있으면 새로 만들지 못합니다.
const mockClient = {
  from: () => ({
    select: () => ({
      eq: () => ({
        maybeSingle: async () => {
          const row = mockServer.row ? { ...mockServer.row } : null;
          mockServer.afterPull?.();
          mockServer.afterPull = null;
          return { data: row, error: null };
        },
      }),
    }),
    update: (value: { data: Row['data'] }) => ({
      eq: () => ({
        eq: (_column: string, base: string) => ({
          select: async () => {
            if (mockServer.row?.updated_at !== base) return { data: [], error: null };
            mockServer.row = { data: value.data, updated_at: `2026-12-25T00:00:0${(mockServer.tick += 1)}Z` };
            return { data: [{ updated_at: mockServer.row.updated_at }], error: null };
          },
        }),
      }),
    }),
    insert: (value: { data: Row['data'] }) => ({
      select: () => ({
        single: async () => {
          if (mockServer.row) return { data: null, error: { code: '23505', message: 'duplicate key' } };
          mockServer.row = { data: value.data, updated_at: `2026-12-25T00:00:0${(mockServer.tick += 1)}Z` };
          return { data: { updated_at: mockServer.row.updated_at }, error: null };
        },
      }),
    }),
  }),
};

jest.mock('@/shared/api', () => ({
  getSupabase: async () => mockClient,
  forgetLibraryGist: jest.fn(),
  readLibraryGist: (...args: unknown[]) => mockRead(...args),
  writeLibraryGist: (...args: unknown[]) => mockWrite(...args),
}));

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

describe('보관함 동기화 (계정 전환·동시 저장)', () => {
  beforeAll(async () => {
    startSession();
    startLibrarySync();
    await flush();
  });

  afterAll(() => stopLibrarySync());

  beforeEach(() => {
    mockRead.mockReset();
    mockWrite.mockReset();
    useLibraryStore.setState({ likedIds: [], likedAt: {}, unlikedAt: {}, recentIds: [], playlists: [], deletedPlaylistAt: {} });
  });

  it('계정을 바꾸는 사이에 끝난 이전 계정의 동기화 결과를 새 계정의 보관함에 넣지 않습니다', async () => {
    let releaseA: (value: unknown) => void = () => undefined;
    // A 계정(token a)의 읽기는 늦게 끝나고, B 계정(token b)의 서버에는 아직 보관함이 없습니다.
    mockRead.mockImplementation((token: string) => (token === 'a' ? new Promise((resolve) => (releaseA = resolve)) : Promise.resolve(null)));
    mockWrite.mockResolvedValue('2026-12-25T01:00:00Z');

    await setOwnerSession({ login: 'account-a', token: 'a' });
    await flush();
    expect(mockRead).toHaveBeenCalledWith('a');
    // A의 응답을 기다리는 사이에 B로 바꿉니다.
    await setOwnerSession({ login: 'account-b', token: 'b' });
    const syncB = syncNow();
    releaseA({ data: { likedIds: ['a-only-song'], likedAt: { 'a-only-song': 1 }, recentIds: [], playlists: [] }, updatedAt: '2026-12-25T00:30:00Z' });
    await syncB;
    await flush();

    expect(useLibraryStore.getState().likedIds).not.toContain('a-only-song');
    // B의 동기화는 A의 것을 기다리기만 하지 않고 B의 서버를 따로 읽습니다.
    expect(mockRead).toHaveBeenCalledWith('b');
    for (const [, data] of mockWrite.mock.calls) expect((data as { likedIds: string[] }).likedIds).not.toContain('a-only-song');
    expect(useSyncStatus.getState().state).toBe('synced');
    await setOwnerSession(null);
  });

  it('읽은 뒤에 다른 기기가 먼저 저장했으면 덮어쓰지 않고 다시 받아 합쳐 올립니다', async () => {
    const now = Date.now();
    mockServer.row = { data: { likedIds: ['shared'], recentIds: [], playlists: [] }, updated_at: '2026-12-25T00:00:00Z' };
    // 이 기기가 서버를 읽은 직후, 다른 기기가 새 좋아요를 담아 먼저 저장합니다.
    mockServer.afterPull = () => {
      mockServer.row = { data: { likedIds: ['other-device', 'shared'], likedAt: { 'other-device': now }, recentIds: [], playlists: [] }, updated_at: '2026-12-25T00:00:00.5Z' };
    };
    useLibraryStore.setState({ likedIds: ['this-device'], likedAt: { 'this-device': now } });
    useSessionStore.setState({ session: { kind: 'supabase', userId: 'user-1', name: '사용자', provider: 'github' }, ready: true });
    await syncNow();
    await flush();

    expect(useSyncStatus.getState().state).toBe('synced');
    // 서버와 이 기기 모두 두 기기의 변경을 갖습니다.
    expect(mockServer.row?.data.likedIds).toEqual(expect.arrayContaining(['shared', 'other-device', 'this-device']));
    expect(useLibraryStore.getState().likedIds).toEqual(expect.arrayContaining(['shared', 'other-device', 'this-device']));
    useSessionStore.setState({ session: null });
  });
});
