import 'fake-indexeddb/auto';

import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent, { type UserEvent } from '@testing-library/user-event';

import { createDemoRepository, setRepository } from '@admin/shared/api';
import { AUDIO_MAX_BYTES, clearTrackAudio, listTrackAudio } from '@admin/shared/lib';

import { flacBytes } from '../../testing/flacBytes';

import { App } from './App';

// 공개 데모가 아닌 어드민(pnpm admin:local, 운영)처럼 음원을 이 기기에 저장하게 켭니다.
jest.mock('@admin/shared/config', () => ({ ...jest.requireActual('@admin/shared/config'), KEEP_AUDIO: true }));

const flacFile = (name: string, title?: string) => new File([flacBytes(title)], name, { type: 'audio/flac' });

async function openCatalog() {
  await createDemoRepository(localStorage).signIn();
  setRepository(createDemoRepository(localStorage));
  window.history.replaceState(null, '', '/catalog/');
  render(<App />);
  await screen.findByRole('button', { name: '곡 추가' });
}

/** 곡 추가 창에서 FLAC을 골라 저장합니다. */
async function addTrack(user: UserEvent) {
  await user.click(screen.getByRole('button', { name: '곡 추가' }));
  const dialog = await screen.findByRole('dialog', { name: '곡 추가' });
  await user.upload(within(dialog).getByLabelText('음원 파일(FLAC)'), flacFile('Night-Drive-1.flac'));
  await waitFor(() => expect(within(dialog).getByLabelText('곡 제목')).toHaveValue('밤의 드라이브'));
  const album = within(dialog).getByLabelText('앨범');
  await user.selectOptions(album, within(album).getAllByRole('option')[1]);
  await user.click(within(dialog).getByRole('button', { name: '저장' }));
  return dialog;
}

// 새 곡은 목록 끝에 있어 검색해야 보입니다.
async function findRow(user: UserEvent) {
  const search = screen.getByRole('searchbox', { name: '곡 검색' });
  await user.clear(search);
  await user.type(search, 'night-drive-1');
}

describe('어드민 음원 올리기(이 기기에만 저장)', () => {
  const realClone = globalThis.structuredClone;
  const realFetch = globalThis.fetch;
  const fetchSpy = jest.fn();
  const xhrSpy = jest.spyOn(XMLHttpRequest.prototype, 'send');
  const play = jest.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(async () => undefined);
  const pause = jest.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => undefined);
  const beacon = jest.fn();

  beforeAll(() => {
    // jsdom에는 structuredClone이 없습니다. 브라우저는 Blob을 그대로 담습니다.
    globalThis.structuredClone = (value) => value;
    globalThis.fetch = fetchSpy;
    Object.defineProperty(navigator, 'sendBeacon', { value: beacon, configurable: true });
  });
  afterAll(() => {
    globalThis.structuredClone = realClone;
    globalThis.fetch = realFetch;
  });
  beforeEach(async () => {
    localStorage.clear();
    await clearTrackAudio();
    jest.clearAllMocks();
  });
  afterEach(() => {
    // 어느 흐름에서도 밖으로 나간 요청이 없어야 합니다.
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(xhrSpy).not.toHaveBeenCalled();
    expect(beacon).not.toHaveBeenCalled();
  });

  it('곡과 함께 저장하면 목록에서 듣고 멈추고, 게시하기 전에 공개되지 않는다고 알립니다', async () => {
    const user = userEvent.setup({ delay: null });
    await openCatalog();
    await user.click(screen.getByRole('button', { name: '곡 추가' }));
    const hint = within(await screen.findByRole('dialog', { name: '곡 추가' })).getByLabelText('음원 파일(FLAC)');
    expect(hint).toHaveAccessibleDescription(/이 기기에만 저장되며 다른 기기와 앱 이용자에게는 들리지 않습니다.*게시해도 공개 음원은 생기지 않습니다/);
    await user.click(screen.getByRole('button', { name: '취소' }));

    await addTrack(user);
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(await listTrackAudio()).toEqual(['night-drive-1']);
    await findRow(user);
    expect(await screen.findByText(/이 기기에 음원 있음/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '듣기 밤의 드라이브' }));
    await waitFor(() => expect(play).toHaveBeenCalledTimes(1));
    pause.mockClear();
    await user.click(screen.getByRole('button', { name: '멈춤 밤의 드라이브' }));
    expect(pause).toHaveBeenCalled();

    await user.click(screen.getByRole('link', { name: '게시' }));
    const publish = await screen.findByRole('button', { name: /^바뀐 \d+건 게시$/ });
    await waitFor(() => expect(publish).toHaveAccessibleDescription(/이 기기에만 있는 음원 1곡.*「밤의 드라이브」.*공개 음원이 생기지 않습니다/));
  });

  it('수정 창에서 음원을 바꾸거나 뺄 수 있고, 저장하지 않고 닫으면 그대로 남습니다', async () => {
    const user = userEvent.setup({ delay: null });
    await openCatalog();
    await addTrack(user);
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await findRow(user);

    // 바꾸기: 새 파일을 고르면 바꾼다고 알리고, 음원 경로는 그대로 둡니다.
    await user.click(await screen.findByRole('button', { name: '수정 밤의 드라이브' }));
    let dialog = await screen.findByRole('dialog', { name: /곡 수정/ });
    expect(within(dialog).getByRole('status')).toHaveTextContent('이 기기에 저장한 음원이 있습니다.');
    await user.upload(within(dialog).getByLabelText('음원 파일(FLAC)'), flacFile('other.flac', '새벽의 드라이브'));
    await waitFor(() => expect(within(dialog).getByRole('status')).toHaveTextContent('이 파일로 바꿉니다'));
    expect(within(dialog).getByLabelText('음원 경로')).toHaveValue('audio/night-drive-1.flac');
    await user.click(within(dialog).getByRole('button', { name: '고른 파일 취소' }));
    expect(within(dialog).getByLabelText('음원 파일(FLAC)')).toHaveFocus();
    await user.upload(within(dialog).getByLabelText('음원 파일(FLAC)'), flacFile('other.flac', '새벽의 드라이브'));
    await waitFor(() => expect(within(dialog).getByRole('status')).toHaveTextContent('이 파일로 바꿉니다'));
    await user.click(within(dialog).getByRole('button', { name: '저장' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(await listTrackAudio()).toEqual(['night-drive-1']);

    // 빼기: 취소하면 남고, 저장하면 지웁니다.
    for (const button of ['취소', '저장']) {
      await user.click(await screen.findByRole('button', { name: '수정 새벽의 드라이브' }));
      dialog = await screen.findByRole('dialog', { name: /곡 수정/ });
      await user.click(within(dialog).getByRole('button', { name: '음원 빼기' }));
      expect(within(dialog).getByRole('button', { name: '음원 빼기', pressed: true })).toBeInTheDocument();
      expect(within(dialog).getByRole('status')).toHaveTextContent('저장하면 이 기기에서 음원을 지웁니다.');
      await user.click(within(dialog).getByRole('button', { name: button }));
      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
      expect(await listTrackAudio()).toEqual(button === '취소' ? ['night-drive-1'] : []);
    }
    await waitFor(() => expect(screen.queryByRole('button', { name: /^듣기/ })).not.toBeInTheDocument());
  });

  it('저장 공간이 부족하면 창을 열어 둔 채 파일 칸에 알리고, 다시 저장하면 같은 곡에 이어 저장합니다', async () => {
    const user = userEvent.setup({ delay: null });
    await openCatalog();
    Object.defineProperty(navigator, 'storage', { value: { estimate: async () => ({ quota: 10, usage: 10 }) }, configurable: true });
    const dialog = await addTrack(user);
    const picker = within(dialog).getByLabelText('음원 파일(FLAC)');
    await waitFor(() => expect(picker).toHaveAccessibleDescription(/곡 정보는 저장했습니다\. 이 기기의 저장 공간이 부족해/));
    expect(picker).toHaveAttribute('aria-invalid', 'true');
    await waitFor(() => expect(picker).toHaveFocus());
    expect(await listTrackAudio()).toEqual([]);

    Object.defineProperty(navigator, 'storage', { value: undefined, configurable: true });
    await user.click(within(dialog).getByRole('button', { name: '저장' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(await listTrackAudio()).toEqual(['night-drive-1']);
    expect((await createDemoRepository(localStorage).getCatalog()).tracks.filter((t) => t.item.id === 'night-drive-1')).toHaveLength(1);
  });

  it('너무 큰 파일은 읽지 않고 한도를 알립니다', async () => {
    const user = userEvent.setup({ delay: null });
    await openCatalog();
    await user.click(screen.getByRole('button', { name: '곡 추가' }));
    const dialog = await screen.findByRole('dialog', { name: '곡 추가' });
    const big = flacFile('big.flac');
    Object.defineProperty(big, 'size', { value: AUDIO_MAX_BYTES + 1 });
    const picker = within(dialog).getByLabelText('음원 파일(FLAC)');
    await user.upload(picker, big);
    await waitFor(() => expect(picker).toHaveAccessibleDescription(/500\.0MB까지 고를 수 있습니다/));
    expect(within(dialog).getByLabelText('곡 제목')).toHaveValue('');
    expect(within(dialog).queryByRole('button', { name: /^듣기/ })).not.toBeInTheDocument();
  });

  it('데모 데이터 초기화는 이 기기에 저장한 음원도 함께 지웁니다', async () => {
    const user = userEvent.setup({ delay: null });
    await openCatalog();
    await addTrack(user);
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await user.click(screen.getByRole('button', { name: '데모 데이터 초기화' }));
    const dialog = await screen.findByRole('dialog', { name: '데모 데이터를 초기화할까요?' });
    expect(dialog).toHaveTextContent('음원 파일');
    await user.click(within(dialog).getByRole('button', { name: '초기화' }));
    await waitFor(async () => expect(await listTrackAudio()).toEqual([]));
  });
});
