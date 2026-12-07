// 검색어가 맞은 자리를 찾습니다. 검색 화면에서 맞은 글자를 강조할 때만 써서, 공용(shared/lib)이 아닌 이 화면에 둡니다.
// (공용에 두면 모든 화면이 함께 받는 첫 묶음에 들어가 번들 예산을 넘습니다.)

import { matchesSearch } from '@/shared/lib';

/**
 * 대상 글에서 검색어가 처음 맞은 자리를 찾습니다. 맞지 않으면 null입니다.
 * 맞는지 판단은 matchesSearch에 그대로 맡겨(띄어쓰기·대소문자 무시, 초성 검색), 검색과 강조의 규칙이 어긋나지 않게 합니다.
 * 돌려주는 start·end는 대상 글(NFC로 맞춘 글)에서의 위치라, 그 부분만 잘라 강조할 수 있습니다.
 */
export function matchRange(target: string, query: string): { start: number; end: number } | null {
  const text = target.normalize('NFC');
  if (!matchesSearch(text, query)) return null;
  // 1) 앞에서부터 한 글자씩 늘려, 검색어가 처음으로 다 들어가는 끝(end)을 찾습니다.
  let end = 1;
  while (!matchesSearch(text.slice(0, end), query)) end += 1;
  // 2) 그 끝에서 거꾸로 한 글자씩 넓혀, 검색어가 들어가는 가장 짧은 시작(start)을 찾습니다.
  // 제목·가사 한 줄은 짧아(수십 자) 이렇게 여러 번 불러도 빠릅니다.
  let start = end - 1;
  while (!matchesSearch(text.slice(start, end), query)) start -= 1;
  return { start, end };
}
