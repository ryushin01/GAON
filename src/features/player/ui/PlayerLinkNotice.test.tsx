import { act, render, screen } from '@testing-library/react-native';

import type { Track } from '@/entities/music';
import { useSessionStore } from '@/entities/session';

import { usePlayerLink } from '../model/playerLink';
import { usePlayerStore } from '../model/playerStore';

import { PlayerLinkNotice } from './PlayerLinkNotice';

jest.mock('expo-audio', () => ({ createAudioPlaylist: jest.fn(), setAudioModeAsync: jest.fn(async () => undefined) }));

describe('밖에서 온 재생 요청을 들어주지 못했을 때의 안내', () => {
  it('까닭을 상태 영역에 알리고, 그 까닭이 풀리면 사라집니다', async () => {
    usePlayerStore.setState({ queue: [] });
    useSessionStore.setState({ session: null, ready: true });
    await render(<PlayerLinkNotice />);
    expect(screen.queryByText(/./)).toBeNull();
    await act(async () => usePlayerLink.setState({ refused: 'signed-out' }));
    expect(screen.getByText(/로그인하지 않아 재생하지 않았습니다/)).toBeOnTheScreen();
    await act(async () => useSessionStore.setState({ session: { kind: 'demo', userId: 'demo', name: '데모', provider: 'kakao' } }));
    expect(screen.queryByText(/로그인하지 않아/)).toBeNull();
    await act(async () => usePlayerLink.setState({ refused: 'empty' }));
    expect(screen.getByText(/재생할 곡이 없습니다/)).toBeOnTheScreen();
    await act(async () => usePlayerStore.setState({ queue: [{ id: 'a' }] as Track[] }));
    expect(screen.queryByText(/재생할 곡이 없습니다/)).toBeNull();
  });
});
