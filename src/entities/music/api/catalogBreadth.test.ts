import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { chartTracks, matchesQuery, parseRawCatalog, toCatalog } from './catalog';

/**
 * 넓힌 데모 카탈로그(public/offline-media/catalog.json, 공개 카탈로그의 스냅숏)가
 * 장르·앨범 형태·연도를 고르게 담고, TOP 100이 100곡으로 차며, 앨범마다 고유한 그림을 쓰는지 봅니다.
 */
const ROOT = 'public/offline-media';
const raw = parseRawCatalog(JSON.parse(readFileSync(join(ROOT, 'catalog.json'), 'utf8')));
const catalog = toCatalog(raw, 'https://media.test');

describe('넓힌 데모 카탈로그', () => {
  it('가수 80명·앨범 100장·곡 300곡 이상입니다', () => {
    expect(raw.artists.length).toBeGreaterThanOrEqual(80);
    expect(raw.albums.length).toBeGreaterThanOrEqual(100);
    expect(raw.tracks.length).toBeGreaterThanOrEqual(300);
    // 앨범·곡에 적힌 가수는 모두 가수 목록에 있습니다.
    const names = new Set(raw.artists.map((a) => a.name));
    expect(raw.albums.flatMap((a) => a.artists).filter((name) => !names.has(name))).toEqual([]);
  });

  it('장르·앨범 형태·발매 연도가 고르게 섞여 있습니다', () => {
    const genres = new Set(raw.albums.map((a) => a.genre));
    for (const genre of ['발라드', '록', '힙합', 'R&B', '재즈', '클래식', '일렉트로닉', '인디', 'OST']) expect(genres).toContain(genre);
    expect(new Set(raw.albums.map((a) => a.albumType))).toEqual(new Set(['정규', '미니', '싱글', 'OST', '라이브']));
    const years = new Set(raw.albums.map((a) => Number(a.released.slice(0, 4))));
    for (let year = 2008; year <= 2026; year += 1) expect(years).toContain(year);
  });

  it('TOP 100은 1위부터 100위까지 빈자리 없이 100곡이고, 1위는 「빛 (The Light)」입니다', () => {
    const chart = chartTracks(catalog);
    expect(chart.map((t) => t.rank)).toEqual(Array.from({ length: 100 }, (_, i) => i + 1));
    expect(chart[0].id).toBe('bit-1');
    expect(new Set(chart.map((t) => t.genre)).size).toBeGreaterThanOrEqual(10);
  });

  it('앨범마다 커버와 디스크 그림이 서로 다른 파일입니다(기본 그림을 함께 쓰지 않음)', () => {
    const digest = (path: string) => createHash('sha1').update(readFileSync(join(ROOT, path))).digest('hex');
    const arts = raw.albums.map((a) => digest(a.artPath));
    const discs = raw.albums.map((a) => digest(a.discPath ?? ''));
    expect(new Set(arts).size).toBe(raw.albums.length);
    expect(new Set(discs).size).toBe(raw.albums.length);
  });

  it('Hi-Res 음질(24bit, 88.2·96·192kHz)만 담습니다', () => {
    expect(new Set(raw.tracks.map((t) => t.bitDepth))).toEqual(new Set([24]));
    expect([...new Set(raw.tracks.map((t) => t.sampleRate))].sort()).toEqual([192000, 88200, 96000].sort());
  });

  it('새 가수·곡도 초성과 띄어쓰기 없이 찾습니다', () => {
    const track = catalog.tracks.find((t) => t.artists.includes('붉은 활주로'));
    expect(track).toBeDefined();
    if (!track) return;
    expect(matchesQuery(track, 'ㅂㅇㅎㅈㄹ')).toBe(true);
    expect(matchesQuery(track, '붉은활주로')).toBe(true);
  });

  it('가사가 있는 곡의 가사 시각은 곡 길이 안에 있고 차례대로입니다', () => {
    const bad = raw.tracks.filter((t) => t.lyrics.some((line, i) => line.t < 0 || line.t > t.durationSec || (i > 0 && line.t < t.lyrics[i - 1].t)));
    expect(bad.map((t) => t.id)).toEqual([]);
  });
});
