// 옛 한국어 인코딩(CP949)을 읽는 표입니다. 휴대폰 앱의 TextDecoder는 이 인코딩을 모를 수 있어 직접 읽습니다. 표준 표에서 뽑은 데이터라 고치지 않습니다.
// CP949의 한글은 두 묶음입니다. 자주 쓰는 2,350자(KS X 1001)는 0xB0A1부터, 나머지 8,822자는 0x8141부터 둘 다 가나다순이라,
// 어느 글자가 앞 묶음인지만 알면 모두 계산할 수 있습니다. 한자와 드문 기호는 가사에 거의 없어 읽지 않습니다(물음표 마름모로 바뀜).

/** 가(0xAC00)부터 힣까지 11,172자가 앞 묶음에 드는지를 비트로 적은 값입니다(base64). */
const COMMON_BITS = 'kwf/PhGwAxMBKBARAACTBXseEbADlwE7EhGgAJOVazBRsAIRATIwEbACEQEKMHm4BhMBMBAAgAATAQsQEQAAkwMrEAAAAJMFa3RRsCMTATswEAAAAAAAcBGwAxMAKRARgCEBAAAwFbAOAwEwMAAAAhEBIxAAAAATgWsQEAADEwETEBEwAAEAADBVuCIAAAAwEbAClwf7OhGwAxMBIQAAAAAbDTs4EbADEwEzEQEAABMFKxwRAAEAAAAQEbAAEwEqMBmwAgEAEBAAAAARAQMwEDACEwdrFBEAABMFK3T5uI8TATsQAAAAAAAAcNmwShMBOxARAAMRAAAwWbEqEQEAEAAAAREBCxAAAAATASsQAAABAQAgEBGgAhEBITBZsAIBAAAwGbAHEwE7OBGwAwAAAAAAAAATDTs4EbADAQAQAAAAABMBIBAQAAABAAAQAQAAAAAAMBEYAgAAABAAAAARASMAAAAAkwELEBEwABEBKzARsMcTATswAYACAAAAMBGwgxMBKzARsAMRAAowEbACEQAgAAAAAREBKxARoAITASsQAAABAQAAMBGQAhMBKzARsGYAAAAwEbAC0wdrOhGwBwMBIAAAAAATBWs4EbADEwG4EAAAABsFKxABAAMAAAAQEaACEQEKcHmwohEBChAAAAARAQAQEZAAEQEJAAAAAJMFu/L5sCITATsyASAAAAAAMFmwBpMBOzARoCMRAABwEbACEQAQEAAAARMBAxABAACTBysWEAABAQAAMBEAAhEBKTARsAAAAAAwUbAOEwU7OBGwAwMAAQAAAACTATkQAAACAwA7AAAAABMBIwAAAAAAAAAQAAAAAQAgMBGQAgAAAAAAAAAAAAAQAAACEQEDAAAAABMBK7B5sCMTATswEbACEQEh8NmwQxMBOzARsAMRASBwUbAiEwEgEBGQAREBCzARsAKTAasWAAABEwEhMBGwAgMBKTAxsAIAAAAwGbhCGwEzOBEwAwAAIAAAAAATBTMQEQAAAAAAAAEAAJMFIzABAAEBABAQETAAAQAAMBEwAgEAEBAAAAARAAAAAAACE4UDEBEQABMBKzB3uGMTATswkbCiEQECMHvwVxMBK3DR8OMRARswcbkKEwE7MAGQAhMBKzARsAITByswETADEwEjMBGwAhMBqzARtP4RAQkwcbhH0wV7MBGwA1MBIRARAAATBWswEbACEQEzEAAAABMF6zgQoAIBADAQEbACEwAgMHGwAgEAEBAAAAATAQsQERAAEwErAAAAAJMFazaVsAMTATsQAQACAAAAMBGwAwEAIBAAAAEAAAAwEbAKAwEQEAAAAREBAwAAAAITASMQAAADAAAAEAAAAAEAABAAkAIAAAAwETCGUwF7MBGwA1EBIQAAAAATATswEbACEQAQEAEAAhMBKxARAAIAAAAQEbACAQABMBGwAgEAEBABAAARASsQERACEwErAAAAAJMDKzARsAITATswAAACAAAAMBmwAxMBKxARsAMBAAAwEbACEwEhEAAAAgEBABAAAAATASsQEQACAQAgMBGwAhEBATARMAIAAAAwEbACEwM7MBGwAwEAIAAAAAATBTswEbACEQAQEAEAABMBKxQBAAABAAAQAYACAQAAMBGwAgEAEBAAAAATASMQERACkwULEBEwABMBK3BRsCMTATswAAAAAAAAMBGwAxMBKxARMAMBAQowEbACAQAgAAAAABEAABARoACTBSsQAAACAAAAEBGQABEBKRARsAAAAAAwEbACEyErMBGwAwEAIAAAAAATBSswEbACEwE7EBEgABMhKzIRgAITACgwEaACEQEKMBGSAhEBITARAAITASswEZAC0wMrEhEwAhMBKwA=';
/** 기호 두 줄(0xA1·0xA2)의 유니코드 번호입니다(글자마다 16진수 네 자리). */
const SYMBOLS = ['30003001300200b72025202600a8300300ad20152225ff3c223c20182019201c201d3014301530083009300a300b300c300d300e300f3010301100b100d700f7226022642265221e223400b0203220332103212bffe0ffe1ffe526422640222022a52312220222072261225200a7203b2606260525cb25cf25ce25c725c625a125a025b325b225bd25bc219221902191219321943013226a226b221a223d221d2235222b222c2208220b2286228722822283222a222922272228ffe2', '21d221d42200220300b4ff5e02c702d802dd02da02d900b802db00a100bf02d0222e2211220f00a42109203025c125c025b725b6266426602661266526672663229925c825a325d025d1259225a425a525a825a725a625a92668260f260e261c261e00b62020202121952197219921962198266d2669266a266c327f321c211633c7212233c233d8212120ac00aefffdfffdfffdfffdfffdfffdfffdfffdfffdfffdfffdfffdfffdfffdfffdfffdfffdfffdfffdfffdfffdfffdfffd'];

const HANGUL_FIRST = 0xac00;
const HANGUL_COUNT = 11172;
const UNKNOWN = '\ufffd';

/** 앞 묶음과 뒤 묶음의 글자를 차례대로 모읍니다. */
function hangulTables(): [common: string[], extended: string[]] {
  const bits = atob(COMMON_BITS);
  const common: string[] = [];
  const extended: string[] = [];
  for (let i = 0; i < HANGUL_COUNT; i += 1) {
    ((bits.charCodeAt(i >> 3) >> (i & 7)) & 1 ? common : extended).push(String.fromCharCode(HANGUL_FIRST + i));
  }
  return [common, extended];
}

/** 뒤 묶음에서 둘째 바이트가 쓰는 자리(A~Z, a~z, 0x81~)의 순서입니다. 쓰지 않는 값이면 -1입니다. */
function extendedColumn(trail: number): number {
  if (trail >= 0x41 && trail <= 0x5a) return trail - 0x41;
  if (trail >= 0x61 && trail <= 0x7a) return trail - 0x61 + 26;
  return trail >= 0x81 && trail <= 0xfe ? trail - 0x81 + 52 : -1;
}

let tables: ReturnType<typeof hangulTables> | null = null;

function decodePair(lead: number, trail: number): string {
  // 처음 읽을 때 한 번만 만듭니다.
  tables ??= hangulTables();
  const [common, extended] = tables;
  const cell = trail - 0xa1;
  if (cell >= 0 && lead >= 0xb0 && lead <= 0xc8) return common[(lead - 0xb0) * 94 + cell] ?? UNKNOWN;
  if (cell >= 0 && (lead === 0xa1 || lead === 0xa2)) return String.fromCharCode(Number.parseInt(SYMBOLS[lead - 0xa1].slice(cell * 4, cell * 4 + 4), 16));
  // 전각 영문·숫자와 한글 낱자입니다. 역슬래시 자리에는 원 기호, 물결 자리에는 윗줄이 있습니다.
  if (cell >= 0 && lead === 0xa3) return String.fromCharCode(trail === 0xdc ? 0xffe6 : trail === 0xfe ? 0xffe3 : 0xff01 + cell);
  if (cell >= 0 && lead === 0xa4) return String.fromCharCode(0x3131 + cell);
  const column = extendedColumn(trail);
  // 뒤 묶음은 0x81~0xA0 줄에 178자씩, 0xA1~0xC6 줄에 84자씩(0xA0까지) 들어 있습니다.
  if (column >= 0 && lead >= 0x81 && lead <= 0xa0) return extended[(lead - 0x81) * 178 + column] ?? UNKNOWN;
  if (column >= 0 && column < 84 && lead >= 0xa1 && lead <= 0xc6) return extended[32 * 178 + (lead - 0xa1) * 84 + column] ?? UNKNOWN;
  return UNKNOWN;
}

export function decodeCp949(bytes: Uint8Array): string {
  let text = '';
  for (let i = 0; i < bytes.length; i += 1) {
    if (bytes[i] < 0x80) text += String.fromCharCode(bytes[i]);
    else if (i + 1 < bytes.length) {
      text += decodePair(bytes[i], bytes[i + 1]);
      i += 1;
    } else text += UNKNOWN;
  }
  return text;
}
