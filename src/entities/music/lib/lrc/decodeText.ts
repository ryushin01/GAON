// 가사 파일의 바이트를 글로 바꿉니다. 요즘 파일은 UTF-8이고, 옛 한국어 파일은 CP949(메모장의 「ANSI」)입니다.

import { decodeCp949 } from './cp949';

export function decodeText(bytes: Uint8Array): string {
  // 맨 앞의 표식(BOM) 세 바이트는 글이 아니라 뺍니다.
  const body = bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf ? bytes.subarray(3) : bytes;
  try {
    // fatal: UTF-8로 읽을 수 없는 바이트가 하나라도 있으면 오류를 냅니다. CP949의 한글은 UTF-8 모양에 거의 맞지 않습니다.
    return new TextDecoder('utf-8', { fatal: true }).decode(body);
  } catch {
    return decodeCp949(body);
  }
}
