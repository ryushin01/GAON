import { draftFromCatalog, seedPublicCatalog } from '../api/seed';

import { buildPublicCatalog, countChanges } from './buildCatalog';

describe('게시용 catalog.json 만들기', () => {
  const seed = seedPublicCatalog();

  it('고치지 않으면 앱에 든 카탈로그와 같은 곡·순위를 만듭니다', () => {
    const chart = seed.tracks.filter((t) => t.rank != null).map((t) => t.id);
    const built = buildPublicCatalog(draftFromCatalog(seed), chart, seed.bundledAudio);
    expect(built.tracks.map((t) => [t.id, t.rank])).toEqual(seed.tracks.map((t) => [t.id, t.rank ?? null]));
    expect(countChanges(seed, built).tracks).toEqual({ added: 0, changed: expect.any(Number), removed: 0 });
  });

  it('숨긴 앨범의 곡은 빠지고, 순위는 남은 곡으로 다시 매겨 rankChange를 셉니다', () => {
    const draft = draftFromCatalog(seed);
    const first = seed.tracks[0];
    draft.albums = draft.albums.map((a) => (a.item.id === first.albumId ? { ...a, hidden: true } : a));
    const chart = seed.tracks.filter((t) => t.rank != null).map((t) => t.id);
    const built = buildPublicCatalog(draft, chart);
    expect(built.albums.some((a) => a.id === first.albumId)).toBe(false);
    expect(built.tracks.some((t) => t.albumId === first.albumId)).toBe(false);
    const top = built.tracks[0];
    expect(top.rank).toBe(1);
    // 앞서 2위 이하였던 곡이 1위로 올랐습니다.
    expect(top.rankChange).toBeGreaterThan(0);
  });

  it('곡 제목을 고치면 수정 1건, 새 곡은 앨범 곡 목록에 트랙 번호 순서로 들어갑니다', () => {
    const draft = draftFromCatalog(seed);
    const album = seed.albums[0];
    const base = seed.tracks.find((t) => t.albumId === album.id);
    if (!base) throw new Error('시드에 곡이 없습니다');
    draft.tracks = [
      ...draft.tracks.map((t) => (t.item.id === base.id ? { ...t, item: { ...t.item, title: '새 제목' } } : t)),
      { item: { ...base, id: 'new-song-1', title: '새 곡', trackNumber: 99, rank: null }, hidden: false },
    ];
    const built = buildPublicCatalog(draft, []);
    const changes = countChanges(buildPublicCatalog(draftFromCatalog(seed), []), built);
    expect(changes.tracks).toEqual({ added: 1, changed: 1, removed: 0 });
    expect(built.albums.find((a) => a.id === album.id)?.trackIds.at(-1)).toBe('new-song-1');
    expect(built.tracks.every((t) => t.rank === null)).toBe(true);
  });
});
