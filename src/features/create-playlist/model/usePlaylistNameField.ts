// 새 플레이리스트 이름 입력을 다루는 훅입니다. 값, 검사, 오류 문구, 접근성 연결을 한곳에 모았습니다.

import { useId, useState } from 'react';

import { useLibraryStore } from '@/entities/library';

// 이름 길이 한도와 빈 이름일 때의 오류 문구입니다. 문구에는 무엇이 문제이고 어떻게 고치는지를 함께 적습니다.
const PLAYLIST_NAME_MAX = 40;
const EMPTY_NAME = '이름이 비어 있습니다. 플레이리스트 이름을 입력해 주세요.';

/**
 * 새 플레이리스트 이름 입력입니다. 보관함과 담기 창이 같은 검사와 오류 안내를 씁니다.
 * 빈 칸은 잘못된 값이 아니라 aria-invalid를 붙이지 않고, 오류 문구만 입력 칸에 연결합니다.
 */
export function usePlaylistNameField() {
  const createPlaylist = useLibraryStore((s) => s.createPlaylist);
  // useId는 컴포넌트마다 고유한 id를 만들어 줍니다. 한 화면에 입력이 둘 있어도 id가 겹치지 않습니다.
  // 콜론(:)이 들어 있어 CSS 선택자에서 쓰기 어려우므로 떼어 냅니다.
  const errorId = `playlist-name-error-${useId().replace(/:/g, '')}`;
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const reset = () => {
    setName('');
    setError('');
  };

  /** 이름이 있으면 플레이리스트를 만들고 id를 돌려줍니다. 비어 있으면 오류를 보여 주고 null입니다. */
  const create = (trackIds: string[] = []): string | null => {
    const value = name.trim();
    if (!value) {
      setError(EMPTY_NAME);
      return null;
    }
    const id = createPlaylist(value, trackIds);
    reset();
    return id;
  };

  // TextInput에 그대로 펼쳐 넣을 속성 묶음입니다. 다시 입력하기 시작하면 오류를 지웁니다.
  const inputProps = {
    value: name,
    maxLength: PLAYLIST_NAME_MAX,
    onChangeText: (value: string) => {
      setName(value);
      if (error) setError('');
    },
    // 오류가 있을 때만 오류 문구의 id를 연결합니다. 화면 낭독기가 입력 칸에서 오류를 함께 읽습니다.
    'aria-describedby': error ? errorId : undefined,
    'aria-errormessage': error ? errorId : undefined,
  };

  return { inputProps, error, errorId, create, reset };
}
