import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { createDemoRepository, setRepository } from '@admin/shared/api';

import { flacBytes } from '../../testing/flacBytes';

import { App } from './App';

describe('어드민 데모 흐름', () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState(null, '', '/');
    setRepository(createDemoRepository(localStorage));
  });

  it('입장 화면에 데모 안내와 초기화 안내가 있고, 관리자로 둘러보기로 대시보드에 들어갑니다', async () => {
    const user = userEvent.setup({ delay: null });
    render(<App />);
    const enter = await screen.findByRole('button', { name: '관리자로 둘러보기' });
    expect(screen.getByText('데모 안내')).toBeInTheDocument();
    expect(screen.getByText('데이터 초기화')).toBeInTheDocument();
    await user.click(enter);
    expect(await screen.findByRole('heading', { level: 1, name: /오늘의 카탈로그/ })).toBeInTheDocument();
    expect(document.title).toBe('대시보드 - GAON 어드민');
    expect(screen.getByRole('link', { name: '대시보드' })).toHaveAttribute('aria-current', 'page');
    expect(await screen.findByText('공개 곡')).toBeInTheDocument();
  });

  it('곡 폼은 빈 칸과 잘못된 FLAC 경로를 알리고 첫 오류 칸으로 초점을 옮깁니다', async () => {
    const user = userEvent.setup({ delay: null });
    await createDemoRepository(localStorage).signIn();
    setRepository(createDemoRepository(localStorage));
    window.history.replaceState(null, '', '/catalog/');
    render(<App />);
    await user.click(await screen.findByRole('button', { name: '곡 추가' }));
    const dialog = await screen.findByRole('dialog', { name: '곡 추가' });
    await user.clear(within(dialog).getByLabelText('음원 경로'));
    await user.type(within(dialog).getByLabelText('음원 경로'), 'audio/new.mp3');
    await user.click(within(dialog).getByRole('button', { name: '저장' }));
    const id = within(dialog).getByLabelText('곡 ID');
    await waitFor(() => expect(id).toHaveAttribute('aria-invalid', 'true'));
    expect(await within(dialog).findByText('audio/파일이름.flac 모양으로 적어 주세요(FLAC만 받습니다).')).toBeInTheDocument();
    expect(within(dialog).getByLabelText('음원 경로')).toHaveAccessibleDescription(/FLAC만 받습니다/);
    // 초점은 다음 프레임에 옮겨집니다. 한 프레임만 기다리면 병렬 실행이 느릴 때 놓치므로 옮겨질 때까지 기다립니다.
    await waitFor(() => expect(id).toHaveFocus());
    // 검사에 걸려도 적어 둔 값은 지워지지 않습니다.
    expect(within(dialog).getByLabelText('음원 경로')).toHaveValue('audio/new.mp3');
  });

  it('FLAC 파일을 고르면 메타데이터로 곡 폼을 채우고, 장르 등을 고쳐 카탈로그에 등록합니다', async () => {
    const user = userEvent.setup({ delay: null });
    await createDemoRepository(localStorage).signIn();
    setRepository(createDemoRepository(localStorage));
    window.history.replaceState(null, '', '/catalog/');
    render(<App />);
    await user.click(await screen.findByRole('button', { name: '곡 추가' }));
    const dialog = await screen.findByRole('dialog', { name: '곡 추가' });
    const picker = within(dialog).getByLabelText('음원 파일(FLAC)');

    // FLAC이 아닌 파일은 칸을 건드리지 않고 오류를 파일 칸에 이어 알립니다.
    await user.upload(picker, new File(['not a flac'], 'memo.flac', { type: 'audio/flac' }));
    expect(await within(dialog).findByText('FLAC 파일이 아니거나 읽을 수 없습니다. .flac 파일을 골라 주세요.')).toBeInTheDocument();
    expect(picker).toHaveAttribute('aria-invalid', 'true');
    expect(within(dialog).getByLabelText('곡 제목')).toHaveValue('');

    await user.upload(picker, new File([flacBytes()], 'Night-Drive-1.flac', { type: 'audio/flac' }));
    await waitFor(() => expect(within(dialog).getByLabelText('곡 제목')).toHaveValue('밤의 드라이브'));
    expect(picker).not.toHaveAttribute('aria-invalid');
    expect(within(dialog).getByLabelText('곡 ID')).toHaveValue('night-drive-1');
    expect(within(dialog).getByLabelText('가수')).toHaveValue('유신, 윤슬');
    expect(within(dialog).getByLabelText('장르')).toHaveValue('시티팝');
    expect(within(dialog).getByLabelText('트랙 번호')).toHaveValue('4');
    expect(within(dialog).getByLabelText('음원 경로')).toHaveValue('audio/night-drive-1.flac');
    expect(within(dialog).getByLabelText('길이(초)')).toHaveValue('90');
    expect(within(dialog).getByLabelText('샘플레이트')).toHaveValue('192000');
    expect(within(dialog).getByLabelText('비트 깊이')).toHaveValue('24');
    expect(screen.getAllByText(/Night-Drive-1\.flac」에서 곡 정보를 읽어 칸을 채웠습니다/).length).toBeGreaterThan(0);

    // 공개 데모는 흉내만 냅니다. 저장하지 않는다고 알리고, 고른 파일을 물리면 초점이 파일 칸으로 돌아갑니다.
    expect(picker).toHaveAccessibleDescription(/데모에서는 파일을 저장하지 않습니다.*공개 음원은 생기지 않습니다/);
    expect(within(dialog).getByRole('status')).toHaveTextContent(/고른 파일: Night-Drive-1\.flac .*데모에서는 파일을 저장하지 않습니다/);
    expect(within(dialog).getByRole('button', { name: '듣기 Night-Drive-1.flac' })).toBeInTheDocument();

    // 운영자가 장르를 고치고 앨범을 골라 저장하면 카탈로그에 들어갑니다.
    await user.clear(within(dialog).getByLabelText('장르'));
    await user.type(within(dialog).getByLabelText('장르'), '신스웨이브');
    const album = within(dialog).getByLabelText('앨범');
    await user.selectOptions(album, within(album).getAllByRole('option')[1]);
    await user.click(within(dialog).getByRole('button', { name: '저장' }));
    expect((await screen.findAllByText('「밤의 드라이브」 곡을 저장했습니다. 데모에서는 파일을 저장하지 않습니다.')).length).toBeGreaterThan(0);
    const saved = (await createDemoRepository(localStorage).getCatalog()).tracks.find((t) => t.item.id === 'night-drive-1');
    expect(saved?.item).toMatchObject({ title: '밤의 드라이브', genre: '신스웨이브', artists: ['유신', '윤슬'], sampleRate: 192000, bitDepth: 24, channels: 2, durationSec: 90, audioPath: 'audio/night-drive-1.flac' });
    // 목록에는 들을 음원이 없고, 저장 창구(IndexedDB)를 열지 않았습니다(jsdom에는 없어, 열었으면 저장 실패 알림이 떴음).
    expect(screen.queryByRole('button', { name: /^듣기/ })).not.toBeInTheDocument();
  });

  it('곡을 숨기면 공개 상태가 숨김으로 바뀌고 안내합니다', async () => {
    const user = userEvent.setup({ delay: null });
    await createDemoRepository(localStorage).signIn();
    setRepository(createDemoRepository(localStorage));
    window.history.replaceState(null, '', '/catalog/');
    render(<App />);
    const toggle = await screen.findByRole('button', { name: '숨김 빛 (The Light)' });
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await user.click(toggle);
    expect(await screen.findByRole('button', { name: '숨김 빛 (The Light)', pressed: true })).toBeInTheDocument();
    expect(screen.getAllByText(/빛 \(The Light\)을\(를\) 숨겼습니다/).length).toBeGreaterThan(0);
  });
});
