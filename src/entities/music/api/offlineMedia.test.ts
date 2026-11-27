import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * 앱에 든 데모 미디어(public/offline-media)는 공개 미디어(pnpm media:generate)의 스냅숏입니다.
 * 앨범마다 커버(art)와 디스크 라벨(disc)이 빠짐없이 이어져 있고, 커버가 디스크와 같은 디자인을 따르는지 봅니다.
 */
const ROOT = 'public/offline-media';
type RawAlbum = { id: string; title: string; artPath: string; discPath?: string; trackIds: string[] };
type RawTrack = { id: string; albumId: string; artPath: string; discPath?: string; audioPath: string };
const catalog: { albums: RawAlbum[]; tracks: RawTrack[]; bundledAudio: string[] } = JSON.parse(readFileSync(join(ROOT, 'catalog.json'), 'utf8'));

describe('앱에 든 데모 미디어', () => {
  it('앨범마다 커버와 디스크 그림 파일이 있고, 곡은 앨범의 그림을 씁니다', () => {
    const albums = new Map(catalog.albums.map((album) => [album.id, album]));
    const missing = catalog.albums.flatMap((album) =>
      [album.artPath, album.discPath].filter((path) => !path || !existsSync(join(ROOT, path))).map((path) => `${album.id}: ${path ?? '(없음)'}`),
    );
    expect(missing).toEqual([]);
    const mismatched = catalog.tracks.filter((track) => {
      const album = albums.get(track.albumId);
      return !album || track.artPath !== album.artPath || track.discPath !== album.discPath || !album.trackIds.includes(track.id);
    });
    expect(mismatched.map((track) => track.id)).toEqual([]);
    expect(catalog.bundledAudio.filter((path) => !existsSync(join(ROOT, path)))).toEqual([]);
  });

  it('「빛」 커버는 디스크 라벨과 같은 흑백 블랙홀 디자인입니다(기본 그라디언트 커버가 아님)', () => {
    // 흑백(채도 낮음)·어두운 바탕·밝게 빛나는 고리가 있는지 잽니다.
    const script = [
      'import json, sys',
      'import numpy as np',
      'from PIL import Image',
      'img = Image.open(sys.argv[1]).convert("RGB").resize((256, 256))',
      'hsv = np.asarray(img.convert("HSV"), np.float32) / 255',
      'gray = np.asarray(img.convert("L"), np.float32)',
      'print(json.dumps({"saturation": float(hsv[..., 1].mean()), "brightness": float(gray.mean()), "peak": float(np.percentile(gray, 99.5))}))',
    ].join('\n');
    const art = catalog.albums.find((album) => album.id === 'bit')?.artPath ?? '';
    const measured: { saturation: number; brightness: number; peak: number } = JSON.parse(
      execFileSync(process.env.PYTHON ?? 'python3', ['-c', script, join(ROOT, art)], { encoding: 'utf8' }),
    );
    expect(measured.saturation).toBeLessThan(0.12);
    expect(measured.brightness).toBeLessThan(70);
    expect(measured.peak).toBeGreaterThan(200);
  });
});
