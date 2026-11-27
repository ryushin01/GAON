import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { createDemoRepository, setRepository } from '@admin/shared/api';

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
    expect(id).toHaveAttribute('aria-invalid', 'true');
    expect(await within(dialog).findByText('audio/파일이름.flac 모양으로 적어 주세요(FLAC만 받습니다).')).toBeInTheDocument();
    expect(within(dialog).getByLabelText('음원 경로')).toHaveAccessibleDescription(/FLAC만 받습니다/);
    await new Promise((resolve) => requestAnimationFrame(resolve));
    expect(id).toHaveFocus();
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
