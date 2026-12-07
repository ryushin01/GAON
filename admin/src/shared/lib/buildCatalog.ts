import type { CatalogDraft, PublicCatalog, Track } from '../api/schema';

/**
 * 어드민 데이터로 앱이 읽는 catalog.json을 만듭니다.
 * - 숨긴 가수·앨범·곡은 빠지고, 숨긴 앨범의 곡도 함께 빠집니다.
 * - 곡의 앨범 이름·발매일·그림은 앨범을 따릅니다.
 * - TOP 100 순서(chart)대로 rank를 매기고, 앞서 게시한 순위와 비교해 rankChange를 다시 셉니다.
 * - 앱의 TOP 100은 rank가 있는 곡을 앞에서부터 읽으므로 순위 순서로 정렬합니다.
 */
export function buildPublicCatalog(draft: CatalogDraft, chart: string[], bundledAudio: string[] = []): PublicCatalog {
  const albums = new Map(draft.albums.filter((a) => !a.hidden).map(({ item }) => [item.id, item]));
  const visible = draft.tracks.filter(({ item, hidden }) => !hidden && albums.has(item.albumId));
  const visibleIds = new Set(visible.map(({ item }) => item.id));
  const ranks = new Map(chart.filter((id) => visibleIds.has(id)).slice(0, 100).map((id, index) => [id, index + 1]));

  const tracks: Track[] = visible.map(({ item }, order) => {
    const album = albums.get(item.albumId);
    const rank = ranks.get(item.id) ?? null;
    const before = item.rank ?? null;
    const rankChange = rank == null ? 0 : before == null ? 0 : before - rank;
    return {
      ...item,
      albumTitle: album?.title ?? item.albumTitle,
      released: album?.released ?? item.released,
      artPath: album?.artPath ?? item.artPath,
      ...(album?.discPath ? { discPath: album.discPath } : {}),
      rank,
      rankChange,
      // 정렬 기준을 잃지 않도록 잠시 들고 있다가 아래에서 지웁니다.
      _order: order,
    };
  });
  tracks.sort((a, b) => (a.rank ?? 10_000) - (b.rank ?? 10_000) || Number(a._order) - Number(b._order));
  const cleaned = tracks.map(({ _order: _, ...track }) => track);

  const trackIdsByAlbum = new Map<string, Track[]>();
  for (const track of cleaned) {
    const list = trackIdsByAlbum.get(track.albumId);
    if (list) list.push(track);
    else trackIdsByAlbum.set(track.albumId, [track]);
  }
  const audio = new Set(cleaned.map((t) => t.audioPath));

  return {
    version: 1,
    artists: draft.artists.filter((a) => !a.hidden).map(({ item }) => item),
    albums: [...albums.values()].map((album) => ({
      ...album,
      trackIds: (trackIdsByAlbum.get(album.id) ?? []).sort((a, b) => a.trackNumber - b.trackNumber).map((t) => t.id),
    })),
    tracks: cleaned,
    bundledAudio: bundledAudio.filter((path) => audio.has(path)),
  };
}

/** 앞서 게시한 카탈로그와 견줘 바뀐 항목 수를 셉니다(게시 화면의 요약). */
export function countChanges(before: PublicCatalog | null, after: PublicCatalog) {
  // 순위 변동(rankChange·isNew)은 게시할 때마다 다시 세는 값이라 견주지 않습니다.
  const key = (value: object) => JSON.stringify(value, (name, field) => (name === 'rankChange' || name === 'isNew' ? undefined : field));
  const diff = <T extends object>(prev: T[], next: T[], id: (value: T) => string) => {
    const old = new Map(prev.map((value) => [id(value), key(value)]));
    const now = new Map(next.map((value) => [id(value), key(value)]));
    let added = 0;
    let changed = 0;
    for (const [k, v] of now) {
      if (!old.has(k)) added += 1;
      else if (old.get(k) !== v) changed += 1;
    }
    const removed = [...old.keys()].filter((k) => !now.has(k)).length;
    return { added, changed, removed };
  };
  return {
    artists: diff(before?.artists ?? [], after.artists, (a) => a.name),
    albums: diff(before?.albums ?? [], after.albums, (a) => a.id),
    tracks: diff(before?.tracks ?? [], after.tracks, (t) => t.id),
  };
}
