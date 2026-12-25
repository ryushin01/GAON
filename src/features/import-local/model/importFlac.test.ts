import type { FlacInfo } from '@/shared/lib';

import { useLibraryStore } from '@/entities/library';

import { pickFlac, registerLocal, toLocalTrack, updateLocal } from './importFlac';
import { fieldsOf } from './localFields';

const mockPick = jest.fn();
const mockSave = jest.fn(async (..._args: unknown[]) => undefined);

jest.mock('expo-document-picker', () => ({ getDocumentAsync: (...args: unknown[]) => mockPick(...args) }));
jest.mock('expo-file-system', () => ({ Directory: jest.fn(), File: jest.fn(), Paths: {} }));
// 파일 저장소는 흉내 냅니다. 파일 이름이 bad로 시작하면 FLAC이 아닌 내용을, 아니면 최소한의 FLAC 머리를 돌려줍니다.
jest.mock('@/entities/library', () => ({
  ...jest.requireActual('@/entities/library'),
  readHeader: async (ref: { name: string }) => (ref.name.startsWith('bad') ? new Uint8Array([1, 2, 3, 4]) : mockFlacHeader()),
  saveLocalFile: (...args: unknown[]) => mockSave(...args),
  resolveArtUri: async (id: string) => `blob:art-${id}`,
}));

// fLaC + STREAMINFO(96kHz, 2채널, 24bit, 96000샘플 = 1초)만 든 머리입니다.
function mockFlacHeader() {
  const info = new Array(34).fill(0);
  info[10] = (96000 >> 12) & 255;
  info[11] = (96000 >> 4) & 255;
  info[12] = ((96000 & 15) << 4) | (1 << 1) | 1;
  info[13] = (23 & 15) << 4;
  info[15] = (96000 >> 16) & 255;
  info[16] = (96000 >> 8) & 255;
  info[17] = 96000 & 255;
  return new Uint8Array([0x66, 0x4c, 0x61, 0x43, 0x80, 0, 0, 34, ...info]);
}

const info: FlacInfo = { sampleRate: 96000, bitDepth: 24, channels: 2, durationSec: 240, tags: {} };

describe('toLocalTrack', () => {
  it('태그가 없으면 파일 이름을 제목으로 씁니다', () => {
    const track = toLocalTrack('내 노래.flac', info);
    expect(track).toMatchObject({ title: '내 노래', source: 'local', albumTitle: '내 FLAC', artists: ['알 수 없는 가수'] });
    expect(track.format).toEqual({ sampleRate: 96000, bitDepth: 24, channels: 2 });
  });
  it('태그와 여러 가수를 읽습니다', () => {
    const track = toLocalTrack('a.flac', { ...info, tags: { title: '빛 (The Light)', artist: '유신, 윤슬', album: '빛 (The Light)' } });
    expect(track).toMatchObject({ title: '빛 (The Light)', artists: ['유신', '윤슬'], albumTitle: '빛 (The Light)' });
  });
  it('같은 파일은 같은 id, 다른 파일은 다른 id입니다', () => {
    expect(toLocalTrack('a.flac', info).id).toBe(toLocalTrack('a.flac', info).id);
    expect(toLocalTrack('a.flac', info).id).not.toBe(toLocalTrack('b.flac', info).id);
  });
});

describe('내 FLAC 등록과 수정', () => {
  beforeEach(() => {
    mockSave.mockClear();
    useLibraryStore.setState({ localTracks: [], localArt: {} });
  });

  it('고른 파일의 메타데이터를 읽기만 하고, FLAC이 아닌 파일은 이름을 모읍니다', async () => {
    mockPick.mockResolvedValue({ canceled: false, assets: [{ uri: 'a', name: '첫 곡.flac' }, { uri: 'b', name: 'bad.mp3' }] });
    const picked = await pickFlac();
    expect(picked?.drafts.map((d) => d.track.title)).toEqual(['첫 곡']);
    expect(picked?.drafts[0].track.format).toEqual({ sampleRate: 96000, bitDepth: 24, channels: 2 });
    expect(picked?.rejected).toEqual(['bad.mp3']);
    // 폼에서 저장하기 전에는 파일도 보관함도 건드리지 않습니다.
    expect(mockSave).not.toHaveBeenCalled();
    expect(useLibraryStore.getState().localTracks).toEqual([]);
  });

  it('파일 고르기를 취소하면 null입니다', async () => {
    mockPick.mockResolvedValue({ canceled: true, assets: null });
    expect(await pickFlac()).toBeNull();
  });

  it('폼에서 정한 장르 등으로 저장하고, 나중에 고친 정보도 보관함에 남깁니다', async () => {
    mockPick.mockResolvedValue({ canceled: false, assets: [{ uri: 'a', name: '첫 곡.flac' }] });
    const draft = (await pickFlac())!.drafts[0];
    await registerLocal(draft, { ...fieldsOf(draft.track), artists: '유신', genre: '시티팝', released: '2026' });
    const saved = useLibraryStore.getState().localTracks[0];
    expect(saved).toMatchObject({ id: draft.track.id, title: '첫 곡', artists: ['유신'], genre: '시티팝', released: '2026', source: 'local' });
    expect(mockSave).toHaveBeenCalledWith(draft.track.id, draft.ref, undefined);
    expect(useLibraryStore.getState().localArt[saved.id]).toBe(`blob:art-${saved.id}`);

    const next = updateLocal(saved, { ...fieldsOf(saved), title: '고친 제목', genre: '재즈' });
    expect(next).toMatchObject({ title: '고친 제목', genre: '재즈' });
    expect(useLibraryStore.getState().localTracks).toHaveLength(1);
    expect(useLibraryStore.getState().localTracks[0]).toMatchObject({ id: saved.id, title: '고친 제목', genre: '재즈', artists: ['유신'] });
  });

  it('같은 파일을 다시 고르면 고쳐 둔 곡 정보로 폼을 채웁니다', async () => {
    mockPick.mockResolvedValue({ canceled: false, assets: [{ uri: 'a', name: '첫 곡.flac' }] });
    const draft = (await pickFlac())!.drafts[0];
    await registerLocal(draft, { ...fieldsOf(draft.track), title: '고친 제목', artists: '유신', genre: '재즈' });

    const again = (await pickFlac())!.drafts[0];
    expect(again.track).toMatchObject({ id: draft.track.id, title: '고친 제목', artists: ['유신'], genre: '재즈' });
    await registerLocal(again, fieldsOf(again.track));
    expect(useLibraryStore.getState().localTracks).toHaveLength(1);
    expect(useLibraryStore.getState().localTracks[0]).toMatchObject({ title: '고친 제목', artists: ['유신'], genre: '재즈' });
  });
});
