import type { Album } from '@admin/shared/api';
import type { FlacInfo } from '@admin/shared/lib';

import { flacToFields, slugOf, unsupportedQuality } from './flacFields';

const info: FlacInfo = { sampleRate: 96000, bitDepth: 24, channels: 2, durationSec: 201.3349, tags: {} };
const albums = [{ id: 'dawn', title: '새벽 산책' }, { id: 'glass', title: 'Glass City' }] as Album[];

describe('FLAC 메타데이터 → 곡 폼', () => {
  it('파일 이름을 곡 ID에 쓸 수 있는 글자로 바꿉니다', () => {
    expect(slugOf('Glass City_01 (Remaster).flac')).toBe('glass-city-01-remaster');
    expect(slugOf('새벽 산책.flac')).toBe('');
  });

  it('태그와 음질·길이·크기로 칸을 채우고, 같은 이름의 앨범을 고릅니다', () => {
    const fields = flacToFields(
      { name: 'Glass-City-2.flac', size: 12345678 },
      { ...info, tags: { title: '유리의 도시', artist: '유신; 윤슬', album: 'glass city ', genre: '시티팝', tracknumber: '2/9' } },
      albums,
      true,
    );
    expect(fields).toEqual({
      id: 'glass-city-2',
      title: '유리의 도시',
      albumId: 'glass',
      trackNumber: '2',
      artists: '유신, 윤슬',
      genre: '시티팝',
      audioPath: 'audio/glass-city-2.flac',
      durationSec: '201.33',
      sampleRate: '96000',
      bitDepth: '24',
      channels: '2',
      fileSize: '12345678',
    });
  });

  it('태그가 없으면 파일 이름을 제목으로 쓰고, 알 수 없는 칸은 건드리지 않습니다. 수정할 때는 곡 ID를 채우지 않습니다', () => {
    const fields = flacToFields({ name: '새벽 산책.flac', size: 10 }, info, albums, false);
    expect(fields).toEqual({ title: '새벽 산책', durationSec: '201.33', sampleRate: '96000', bitDepth: '24', channels: '2', fileSize: '10' });
  });

  it('수정할 때는 음원 경로를 바꾸지 않아, 게시해도 공개 음원을 계속 가리킵니다', () => {
    expect(flacToFields({ name: 'other.flac', size: 10 }, info, albums, false)).not.toHaveProperty('audioPath');
  });

  it('카탈로그가 받지 않는 음질이면 까닭을 알려 줍니다', () => {
    expect(unsupportedQuality(info)).toBeNull();
    expect(unsupportedQuality({ ...info, sampleRate: 384000, bitDepth: 32 })).toMatch(/32bit\/384kHz/);
  });
});
