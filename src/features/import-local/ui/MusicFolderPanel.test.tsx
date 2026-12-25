import { fireEvent, render, screen } from '@testing-library/react-native';

import { useMusicFolder } from '../model/musicFolder';

import { MusicFolderPanel } from './MusicFolderPanel';

const bridge = { start: jest.fn(), choose: jest.fn(async () => undefined), reset: jest.fn(async () => undefined), open: jest.fn(async () => undefined), identify: jest.fn(), onUpdate: jest.fn() };
const state = { dir: '/음악/GAON', isDefault: true, missing: false, count: 12, skipped: { notFlac: 0, broken: 0 } };

describe('음악 폴더 안내', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    Object.assign(globalThis, { gaonFolder: bridge });
  });
  afterEach(() => {
    Reflect.deleteProperty(globalThis, 'gaonFolder');
  });

  it('폴더 위치와 곡 수, 건너뛴 파일을 까닭과 함께 알립니다', async () => {
    useMusicFolder.setState({ ...state, skipped: { notFlac: 2, broken: 1 } });
    await render(<MusicFolderPanel />);
    expect(screen.getByText('/음악/GAON')).toBeOnTheScreen();
    expect(screen.getByText('폴더에서 12곡을 읽었습니다. 건너뛴 파일이 있습니다: FLAC이 아닌 파일 2개, 읽을 수 없는 파일 1개.')).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: '기본 폴더로' })).toBeNull();
  });

  it('폴더를 열고 바꾸고, 바꾼 폴더에서는 기본 폴더로 되돌릴 수 있습니다', async () => {
    useMusicFolder.setState({ ...state, isDefault: false, missing: true, count: 0 });
    await render(<MusicFolderPanel />);
    expect(screen.getByText(/음악 폴더를 찾을 수 없습니다/)).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: '다른 폴더 고르기' }));
    await fireEvent.press(screen.getByRole('button', { name: '기본 폴더로' }));
    expect(bridge.choose).toHaveBeenCalledTimes(1);
    expect(bridge.reset).toHaveBeenCalledTimes(1);
    bridge.open.mockRejectedValueOnce(new Error('open_failed'));
    await fireEvent.press(screen.getByRole('button', { name: '폴더 열기' }));
    expect(await screen.findByText(/폴더를 열거나 바꾸지 못했습니다/)).toBeOnTheScreen();
  });

  it('휴대폰 앱에는 보이지 않습니다', async () => {
    Reflect.deleteProperty(globalThis, 'gaonFolder');
    await render(<MusicFolderPanel />);
    expect(screen.queryByRole('button')).toBeNull();
  });
});
