import { applyPublication, publicationSchema } from '../../../../scripts/catalog-publication.mjs';
import { draftFromCatalog, seedPublicCatalog } from '../api/seed';

import { buildPublicCatalog } from './buildCatalog';

describe('배포 때 게시본 반영(scripts/catalog-publication.mjs)', () => {
  const seed = seedPublicCatalog();
  const built = buildPublicCatalog(draftFromCatalog(seed), seed.tracks.filter((t) => t.rank != null).map((t) => t.id));

  it('어드민이 만든 게시본은 배포 스크립트의 검사를 통과합니다', () => {
    expect(publicationSchema.safeParse({ id: 3, catalog: built }).success).toBe(true);
    expect(publicationSchema.safeParse({ id: 3, catalog: { ...built, version: 2 } }).success).toBe(false);
  });

  it('공개 미디어에 음원이 없는 곡은 빼고 앨범 곡 목록도 맞추며, 게시본 번호를 남깁니다', () => {
    const missing = built.tracks[0];
    const publication = publicationSchema.parse({ id: 7, catalog: built });
    const { catalog, warnings } = applyPublication(publication, { bundledAudio: ['audio/bit-1.flac'] }, (p: string) => p !== missing.audioPath);
    expect(catalog.tracks.some((t: { id: string }) => t.id === missing.id)).toBe(false);
    expect(catalog.albums.flatMap((a: { trackIds: string[] }) => a.trackIds)).not.toContain(missing.id);
    expect(catalog.publication).toBe(7);
    expect(catalog.bundledAudio).toEqual(['audio/bit-1.flac']);
    expect(warnings).toHaveLength(1);
  });
});
