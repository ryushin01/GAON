import type { FlacInfo } from '@/shared/lib';

import { useLibraryStore } from '@/entities/library';

import { pickFlac, registerLocal, toLocalTrack, updateLocal, upgradeLyrics } from './importFlac';
import { fieldsOf } from './localFields';

const mockPick = jest.fn();
const mockSave = jest.fn(async (..._args: unknown[]) => undefined);
// 이름 → 가사 파일의 내용입니다.
const mockLyricFiles: Record<string, Uint8Array> = {};

jest.mock('expo-document-picker', () => ({ getDocumentAsync: (...args: unknown[]) => mockPick(...args) }));
jest.mock('expo-file-system', () => ({ Directory: jest.fn(), File: jest.fn(), Paths: {} }));
// 파일 저장소는 흉내 냅니다. 파일 이름이 bad로 시작하면 FLAC이 아닌 내용을, 아니면 최소한의 FLAC 머리를 돌려줍니다.
jest.mock('@/entities/library', () => ({
  ...jest.requireActual('@/entities/library'),
  readHeader: async (ref: { name: string }) => mockLyricFiles[ref.name] ?? (ref.name.startsWith('bad') ? new Uint8Array([1, 2, 3, 4]) : mockFlacHeader()),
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

describe('가사', () => {
  const pickNames = (...names: string[]) => mockPick.mockResolvedValue({ canceled: false, assets: names.map((name) => ({ uri: name, name })) });
  beforeEach(() => {
    useLibraryStore.setState({ localTracks: [], localArt: {} });
    mockLyricFiles['노래.LRC'] = new TextEncoder().encode('[00:01.50]지어낸 첫 줄\n[00:03.00]지어낸 둘째 줄');
    mockLyricFiles['빈.lrc'] = new TextEncoder().encode('[ar:아무개]\n');
  });

  it('태그의 가사에 시각이 적혀 있으면 그대로 쓰고, 없으면 글만 둡니다', () => {
    expect(toLocalTrack('a.flac', { ...info, tags: { lyrics: '글만\n\n두 줄', syncedlyrics: '[00:02.00]시각' } }).lyrics).toEqual([{ t: 2, text: '시각' }]);
    expect(toLocalTrack('a.flac', { ...info, tags: { lyrics: '글만\n\n두 줄' } }).lyrics).toEqual([{ t: -1, text: '글만' }, { t: -1, text: '두 줄' }]);
  });

  it('함께 고른 .lrc를 이름이 같은 FLAC에 붙이고, 짝이 없는 가사는 따로 알립니다', async () => {
    pickNames('노래.LRC', '노래.flac', '빈.flac', '빈.lrc', '외톨이.lrc');
    mockLyricFiles['외톨이.lrc'] = new TextEncoder().encode('[00:01.00]짝 없음');
    const picked = (await pickFlac())!;
    expect(picked.drafts.map((d) => [d.track.title, d.track.lyrics])).toEqual([
      ['노래', [{ t: 1.5, text: '지어낸 첫 줄' }, { t: 3, text: '지어낸 둘째 줄' }]],
      ['빈', []],
    ]);
    expect(picked.rejected).toEqual([]);
    expect(picked.unpaired).toEqual(['외톨이.lrc']);
  });

  it('맞춰 둔 가사는 같은 파일을 다시 골라도 남고, .lrc를 함께 고르면 그것으로 바뀝니다', async () => {
    pickNames('노래.flac');
    const draft = (await pickFlac())!.drafts[0];
    await registerLocal(draft, fieldsOf(draft.track));
    useLibraryStore.getState().updateLocalTrack(draft.track.id, { lyrics: [{ t: 9, text: '손으로 맞춘 줄' }] });
    expect((await pickFlac())!.drafts[0].track.lyrics).toEqual([{ t: 9, text: '손으로 맞춘 줄' }]);
    pickNames('노래.flac', '노래.LRC');
    expect((await pickFlac())!.drafts[0].track.lyrics[0]).toEqual({ t: 1.5, text: '지어낸 첫 줄' });
  });

  it('예전 버전이 글로 저장한 시각을 앱을 켤 때 시각으로 바꾸고, 시각이 없는 가사는 그대로 둡니다', () => {
    const track = toLocalTrack('a.flac', info);
    const plain = { ...track, id: 'local-plain', lyrics: [{ t: -1, text: '글만' }] };
    useLibraryStore.setState({ localTracks: [{ ...track, lyrics: [{ t: -1, text: '[ti:제목]' }, { t: -1, text: '[00:12.00]가사' }] }, plain] });
    upgradeLyrics();
    expect(useLibraryStore.getState().localTracks.map((t) => t.lyrics)).toEqual([[{ t: 12, text: '가사' }], plain.lyrics]);
  });
});
