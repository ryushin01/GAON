// 검색어가 대상 글에 들어 있는지 보는 도우미입니다. 띄어쓰기·대소문자를 무시하고 한글 초성으로도 찾습니다.

// 유니코드에서 완성형 한글 음절이 놓인 구간입니다(가 ~ 힣).
const SYLLABLE_START = 0xac00;
const SYLLABLE_END = 0xd7a3;
/** 초성 19자(한글 호환 자모). 음절 = 0xAC00 + (초성 × 21 + 중성) × 28 + 종성 */
const INITIALS = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
// 글자가 초성인지 자주 물어보므로 Set으로 만들어 둡니다. Set의 has는 배열의 includes보다 빠릅니다.
const INITIAL_SET = new Set(INITIALS);

/** 검색에서 비교할 모양으로 바꿉니다. 대소문자와 띄어쓰기를 무시합니다. */
export function normalizeSearch(text: string): string {
  // NFC 정규화: macOS에서 온 글자는 자모가 풀려 있을 수 있어(ㅎ+ㅏ+ㄴ) 한 글자(한)로 합친 뒤 비교합니다.
  return text.normalize('NFC').toLowerCase().replace(/\s+/g, '');
}

/** 한글 음절의 초성을 돌려줍니다. 한글 음절이 아니면 null입니다. */
function initialOf(char: string): string | null {
  const code = char.charCodeAt(0);
  if (code < SYLLABLE_START || code > SYLLABLE_END) return null;
  // 초성 하나에 중성 21 × 종성 28 = 588글자가 딸려 있어, 588로 나눈 몫이 초성의 순번입니다.
  return INITIALS[Math.floor((code - SYLLABLE_START) / 588)];
}

/** 검색어의 글자가 같거나, 검색어가 초성(ㅇ)이고 대상 글자의 초성이 같으면 맞습니다. */
const sameChar = (target: string, query: string) => target === query || (INITIAL_SET.has(query) && initialOf(target) === query);

/**
 * 대상 글에 검색어가 들어 있는지 봅니다. 띄어쓰기와 대소문자를 무시하고,
 * 한글은 초성으로도 찾습니다(예: 'ㅇㅅ' → 유신, '유ㅅ' → 유신).
 */
export function matchesSearch(target: string, query: string): boolean {
  // 글자 단위로 비교하려고 배열로 펼칩니다. `[...글자열]`은 이모지처럼 두 칸짜리 글자도 한 글자로 나눕니다.
  const q = [...normalizeSearch(query)];
  // 빈 검색어는 아무것도 찾지 않은 것으로 봅니다(모든 곡이 결과로 나오지 않게).
  if (!q.length) return false;
  const t = [...normalizeSearch(target)];
  // 초성이 하나도 없으면 흔한 "포함" 검사로 끝냅니다. 대부분의 검색이 이 빠른 길로 갑니다.
  if (!q.some((char) => INITIAL_SET.has(char))) return t.join('').includes(q.join(''));
  // 초성이 섞였으면 대상의 모든 시작 위치에서 한 글자씩 맞춰 봅니다.
  for (let start = 0; start + q.length <= t.length; start += 1) {
    if (q.every((char, i) => sameChar(t[start + i], char))) return true;
  }
  return false;
}
