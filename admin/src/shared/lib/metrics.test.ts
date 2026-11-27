import { draftFromCatalog, seedMembers, seedPublicCatalog } from '../api/seed';

import { computeMetrics, syncStateOf } from './metrics';

const NOW = Date.parse('2026-11-27T09:00:00Z');

describe('대시보드 지표', () => {
  const seed = seedPublicCatalog();
  const members = seedMembers(
    seed.tracks.map((t) => t.id),
    NOW,
  );

  it('동기화 상태는 하루 안이면 최근, 그보다 오래되면 지연, 없으면 안 함입니다', () => {
    const base = members[0];
    expect(syncStateOf({ ...base, syncedAt: new Date(NOW - 3600_000).toISOString() }, NOW)).toBe('recent');
    expect(syncStateOf({ ...base, syncedAt: new Date(NOW - 3 * 86400_000).toISOString() }, NOW)).toBe('stale');
    expect(syncStateOf({ ...base, syncedAt: null }, NOW)).toBe('never');
  });

  it('좋아요는 카탈로그 누적과 보관함을 더하고, 재생은 최근 재생 목록을 셉니다', () => {
    const metrics = computeMetrics(draftFromCatalog(seed), members, NOW);
    const likedInLibraries = members.reduce((sum, m) => sum + (m.library?.likedIds.length ?? 0), 0);
    expect(metrics.memberLikes).toBe(likedInLibraries);
    expect(metrics.catalogLikes).toBe(seed.tracks.reduce((sum, t) => sum + t.likes, 0));
    expect(metrics.members).toBe(24);
    expect(metrics.neverSynced).toBe(6);
    expect(metrics.topLiked).toHaveLength(8);
    expect(metrics.topLiked[0].value).toBeGreaterThanOrEqual(metrics.topLiked[1].value);
  });
});
