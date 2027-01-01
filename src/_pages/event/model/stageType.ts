// 청음 공간을 여는 통로의 모양입니다. 플랫폼마다 구현이 다릅니다(stage.ts, stage.web.ts).

/** 카탈로그의 곡 id로 원음 주소를 찾습니다. */
export type FindSource = (id: string) => string;

export type Stage = {
  /** 이 화면 안에서 공간과 견줘 듣기를 열 수 있는지입니다. */
  inApp: boolean;
  /** 공간에 들어갑니다. 파일을 받지 못하면 실패합니다. onLeave는 안에서 나가기를 눌렀을 때 부릅니다. */
  enter: (find: FindSource, onLeave: () => void) => Promise<void>;
  /** 곡 하나를 일반 음질과 원음으로 견줘 듣는 창을 엽니다. */
  compare: (key: string, find: FindSource, onClose: () => void) => Promise<void>;
  /** 열려 있는 공간이나 창을 닫고 소리·그리기를 모두 거둡니다. */
  close: () => void;
};
