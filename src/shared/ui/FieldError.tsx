// 입력 칸 아래의 오류 문구입니다.

import { AppText } from './AppText';
import { LiveRegion } from './LiveRegion';

type Props = {
  /** 입력 칸의 aria-describedby·aria-errormessage가 가리키는 id입니다. 이 연결로 화면 낭독기가 칸과 오류를 함께 읽습니다. */
  id: string;
  message: string;
};

/** 알림 영역(LiveRegion)은 처음부터 두고 문구만 바꿉니다. 영역이 문구와 함께 새로 생기면 읽지 않는 화면 낭독기가 있습니다. */
export function FieldError({ id, message }: Props) {
  return (
    <LiveRegion role="alert">
      {message ? <AppText nativeID={id} variant="caption" tone="danger">{message}</AppText> : null}
    </LiveRegion>
  );
}
