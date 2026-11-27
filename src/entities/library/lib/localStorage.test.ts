import { File } from 'expo-file-system';

import {
  deleteLocalFile,
  downloadArt,
  downloadAudio,
  keepStoredFiles,
  readHeader,
  releaseAudioUris,
  resolveArtUri,
  resolveAudioUri,
  saveLocalFile,
} from './localStorage';

/** 앱(iOS·Android)의 파일 저장소를 흉내 냅니다. 있는 파일의 경로만 기억합니다. */
const mockFiles = new Set<string>();

jest.mock('expo-file-system', () => {
  const join = (parts: unknown[]) => parts.map((p) => (typeof p === 'string' ? p : (p as { path: string }).path)).join('/');
  class Directory {
    path: string;
    constructor(...parts: unknown[]) {
      this.path = join(parts);
    }
    get exists() {
      return true;
    }
    create() {}
  }
  class File {
    path: string;
    constructor(...parts: unknown[]) {
      this.path = join(parts);
    }
    get exists() {
      return mockFiles.has(this.path);
    }
    get uri() {
      return `file:///${this.path}`;
    }
    delete() {
      mockFiles.delete(this.path);
    }
    copy(target: { path: string }) {
      mockFiles.add(target.path);
    }
    create() {
      mockFiles.add(this.path);
    }
    write() {}
    open() {
      return { size: 4, readBytes: (n: number) => new Uint8Array(n), close: () => undefined };
    }
    static downloadFileAsync = async (_url: string, target: File) => {
      mockFiles.add(target.path);
      return target;
    };
  }
  return { Directory, File, Paths: { document: { path: 'doc' } } };
});

const flac = (id: string) => `doc/local-library/${id}.flac`;

beforeEach(() => {
  releaseAudioUris([]);
  mockFiles.clear();
});

describe('앱의 저장 파일 지우기', () => {
  it('재생 목록에 있는 곡 파일은 큐에서 빠질 때까지 지우지 않고, 앨범 아트는 바로 지웁니다', async () => {
    await downloadAudio('a', 'https://m/a.flac');
    mockFiles.add('doc/local-library/a.webp');
    releaseAudioUris(['a']);
    expect(await deleteLocalFile('a', { release: false })).toBe(false);
    expect(mockFiles.has(flac('a'))).toBe(true);
    expect(mockFiles.has('doc/local-library/a.webp')).toBe(false);
    // 재생기는 큐에 올릴 때 받은 경로로 곡을 엽니다.
    await expect(resolveAudioUri('a')).resolves.toBe(`file:///${flac('a')}`);
    releaseAudioUris([]);
    expect(mockFiles.has(flac('a'))).toBe(false);
  });

  it('재생 목록에 없는 곡 파일은 바로 지웁니다', async () => {
    await downloadAudio('a', 'https://m/a.flac');
    releaseAudioUris(['b']);
    expect(await deleteLocalFile('a', { release: false })).toBe(true);
    expect(mockFiles.has(flac('a'))).toBe(false);
    await expect(resolveAudioUri('a')).rejects.toThrow('저장된 파일을 찾을 수 없습니다.');
  });

  it('지우기를 미룬 곡을 다시 저장하면 새 파일을 나중에 지우지 않습니다', async () => {
    await downloadAudio('a', 'https://m/a.flac');
    releaseAudioUris(['a']);
    await deleteLocalFile('a', { release: false });
    await downloadAudio('a', 'https://m/a.flac');
    releaseAudioUris([]);
    expect(mockFiles.has(flac('a'))).toBe(true);
  });

  it('지우기를 미룬 곡을 다시 저장하면 남은 파일을 그대로 써, 받지 못하는 상황에서도 재생 목록의 파일이 남습니다', async () => {
    await downloadAudio('a', 'https://m/a.flac');
    releaseAudioUris(['a']);
    await deleteLocalFile('a', { release: false });
    const download = jest.spyOn(File, 'downloadFileAsync').mockRejectedValue(new Error('offline'));
    try {
      await downloadAudio('a', 'https://m/a.flac');
      expect(download).not.toHaveBeenCalled();
      expect(mockFiles.has(flac('a'))).toBe(true);
    } finally {
      download.mockRestore();
    }
  });
});

describe('앱의 내 FLAC·오프라인 저장 파일', () => {
  it('가져온 FLAC은 문서 폴더로 옮기고, 앨범 아트는 형식에 맞는 확장자로 씁니다', async () => {
    await saveLocalFile('mine', { uri: 'file:///picked/song.flac', name: 'song.flac' }, { mime: 'image/png', data: new Uint8Array([1]) });
    expect(mockFiles.has(flac('mine'))).toBe(true);
    await expect(resolveArtUri('mine')).resolves.toBe('file:///doc/local-library/mine.png');
    await expect(resolveArtUri('none')).resolves.toBeUndefined();
  });

  it('파일 앞부분(태그)만 읽습니다', async () => {
    const header = await readHeader({ uri: 'file:///picked/song.flac', name: 'song.flac' });
    expect(header).toHaveLength(4);
  });

  it('앨범 아트는 주소의 확장자로 저장하고, 모르면 jpg로 둡니다', async () => {
    await downloadArt('a', 'https://m/art/a.webp?v=1');
    await downloadArt('b', 'https://m/art/b');
    expect(mockFiles.has('doc/local-library/a.webp')).toBe(true);
    expect(mockFiles.has('doc/local-library/b.jpg')).toBe(true);
  });

  it('받다 실패하면 반쯤 쓴 파일을 지우고 실패를 알립니다', async () => {
    const download = jest.spyOn(File, 'downloadFileAsync').mockImplementation(async (_url, target) => {
      if (typeof target === 'object' && 'path' in target && typeof target.path === 'string') mockFiles.add(target.path);
      throw new Error('offline');
    });
    try {
      await expect(downloadAudio('a', 'https://m/a.flac')).rejects.toThrow('offline');
      expect(mockFiles.has(flac('a'))).toBe(false);
    } finally {
      download.mockRestore();
    }
  });

  it('앱의 문서 폴더는 운영체제가 지우지 않아 따로 요청하지 않습니다', async () => {
    await expect(keepStoredFiles()).resolves.toBeUndefined();
  });
});
