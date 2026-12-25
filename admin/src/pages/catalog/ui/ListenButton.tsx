// 음원 듣기·멈춤 단추입니다. 목록의 줄과 곡 창이 함께 씁니다.

import type { Listen } from '../model/useListen';

/** id는 소리를 가리는 열쇠, name은 단추 이름에 숨겨 붙이는 제목, load는 재생 주소를 구하는 함수입니다. */
type Props = { listen: Listen; id: string; name: string; load: () => Promise<string> };

export function ListenButton({ listen, id, name, load }: Props) {
  return (
    <button type="button" className="ghost-button" onClick={() => void listen.toggle(id, load)}>
      {listen.playing === id ? '멈춤' : '듣기'}
      <span className="visually-hidden"> {name}</span>
    </button>
  );
}
