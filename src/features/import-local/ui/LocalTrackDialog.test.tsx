import { fireEvent, render, screen } from '@testing-library/react-native';

import type { Track } from '@/entities/music';

import { LocalTrackDialog } from './LocalTrackDialog';

const track: Track = {
  id: 'local-a',
  source: 'local',
  title: '새벽 산책',
  artists: ['유신'],
  featuring: [],
  albumTitle: '내 FLAC',
  genre: '재즈',
  lyricists: [],
  composers: [],
  arrangers: [],
  durationSec: 185,
  format: { sampleRate: 96000, bitDepth: 24, channels: 2 },
  uri: '',
  lyrics: [],
};

const setup = async (props: Partial<Parameters<typeof LocalTrackDialog>[0]> = {}) => {
  const onSave = jest.fn();
  const onCancel = jest.fn();
  await render(<LocalTrackDialog visible heading="곡 정보 입력" track={track} genres={['재즈', '시티팝']} onSave={onSave} onCancel={onCancel} {...props} />);
  return { onSave, onCancel };
};

describe('LocalTrackDialog', () => {
  it('FLAC에서 읽은 정보로 칸을 미리 채우고 음질을 보여 줍니다', async () => {
    await setup({ step: '1 / 2' });
    expect(screen.getByRole('heading', { name: '곡 정보 입력' })).toBeTruthy();
    expect(screen.getByLabelText('제목').props.value).toBe('새벽 산책');
    expect(screen.getByLabelText('가수').props.value).toBe('유신');
    // 태그에 앨범이 없어 넣은 기본 글자는 빈칸으로 보여 줍니다.
    expect(screen.getByLabelText('앨범').props.value).toBe('');
    expect(screen.getByLabelText('장르').props.value).toBe('재즈');
    expect(screen.getByText('1 / 2 · FLAC 24bit/96kHz · 3:05')).toBeTruthy();
  });

  it('장르를 목록에서 고르거나 직접 적어 저장합니다', async () => {
    const { onSave } = await setup();
    // 고른 장르에는 체크 아이콘이 함께 그려져 이름을 정규식으로 찾습니다.
    expect(screen.getByRole('button', { name: /재즈/ }).props['aria-pressed']).toBe(true);
    expect(screen.getByRole('button', { name: '시티팝' }).props['aria-pressed']).toBe(false);
    await fireEvent.press(screen.getByRole('button', { name: '시티팝' }));
    expect(screen.getByLabelText('장르').props.value).toBe('시티팝');
    await fireEvent.changeText(screen.getByLabelText('장르'), '앰비언트');
    await fireEvent.changeText(screen.getByLabelText('발매 연도'), '2026');
    await fireEvent.press(screen.getByRole('button', { name: '저장' }));
    expect(onSave).toHaveBeenCalledWith({ title: '새벽 산책', artists: '유신', albumTitle: '', genre: '앰비언트', released: '2026', trackNumber: '' });
  });

  it('제목이 비었거나 발매 연도가 틀리면 저장하지 않고 오류를 칸에 이어 알립니다', async () => {
    const { onSave } = await setup();
    await fireEvent.changeText(screen.getByLabelText('제목'), ' ');
    await fireEvent.changeText(screen.getByLabelText('발매 연도'), '26년');
    await fireEvent.press(screen.getByRole('button', { name: '저장' }));
    expect(onSave).not.toHaveBeenCalled();
    expect(screen.getByText('제목이 비어 있습니다. 곡 제목을 입력해 주세요.')).toBeTruthy();
    const released = screen.getByLabelText('발매 연도');
    expect(released.props['aria-invalid']).toBe(true);
    expect(released.props['aria-errormessage']).toBeTruthy();
    // 빈 칸은 잘못된 값이 아니라 aria-invalid를 붙이지 않습니다.
    expect(screen.getByLabelText('제목').props['aria-invalid']).toBeUndefined();
    // 고치면 오류가 사라지고 저장됩니다.
    await fireEvent.changeText(screen.getByLabelText('제목'), '밤 산책');
    await fireEvent.changeText(screen.getByLabelText('발매 연도'), '2026-12-25');
    await fireEvent.press(screen.getByRole('button', { name: '저장' }));
    expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ title: '밤 산책', released: '2026-12-25' }));
  });

  it('취소와 덧붙인 버튼을 부모에게 알리고, 저장하는 동안에는 저장을 잠급니다', async () => {
    const onRest = jest.fn();
    const { onSave, onCancel } = await setup({ extra: { label: '남은 2곡 그대로 저장', onPress: onRest }, busy: true });
    await fireEvent.press(screen.getByRole('button', { name: '취소' }));
    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: '남은 2곡 그대로 저장' })).toBeDisabled();
    await fireEvent.press(screen.getByRole('button', { name: '저장하는 중' }));
    expect(onSave).not.toHaveBeenCalled();
  });

  it('닫혀 있으면 내용을 보여 주지 않습니다', async () => {
    await setup({ visible: false });
    expect(screen.queryByLabelText('제목')).toBeNull();
  });
});
