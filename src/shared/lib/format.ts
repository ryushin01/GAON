// 숫자·시간·날짜를 화면에 보여 줄 글자로 바꾸는 순수 함수 모음입니다.
// 순수 함수는 같은 입력에 늘 같은 출력을 내고 바깥 상태를 건드리지 않아, 테스트하기 쉽습니다(format.test.ts).

/** 초를 `분:초`로 바꿉니다. 예: 65.9 → `1:05` */
export function formatTime(totalSeconds: number): string {
  // 길이를 아직 모르는 곡은 NaN이나 음수가 올 수 있습니다. 깨진 글자 대신 0:00을 보여 줍니다.
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return '0:00';
  // 소수점 아래를 버려 59.9초가 1:00으로 보이지 않게 합니다.
  const seconds = Math.floor(totalSeconds);
  return `${Math.floor(seconds / 60)}:${zeroPad(seconds % 60)}`;
}

/** 자릿수가 모자라면 앞을 0으로 채웁니다. 예: zeroPad(7) → `07`, zeroPad(5, 3) → `005` */
export function zeroPad(value: number, length = 2): string {
  return String(value).padStart(length, '0');
}

/** 2026-10-24 → 2026.10.24. 값이 없으면 빈 글자입니다. `/-/g`의 g는 "모두 바꾸기"입니다. */
export function formatDate(iso?: string): string {
  return iso ? iso.replace(/-/g, '.') : '';
}

/** 48000 → `48,000`. 지역(ko-KR)을 정해 두어 기기 언어가 달라도 같은 모양으로 나옵니다. */
export function formatCount(value: number): string {
  return value.toLocaleString('ko-KR');
}

/** 바이트를 MB나 GB로 바꿉니다. `1_000_000`의 밑줄은 읽기 쉽게 넣은 자릿수 구분이고 값에는 영향이 없습니다. */
export function formatFileSize(bytes: number): string {
  return bytes >= 1_000_000_000 ? `${(bytes / 1_000_000_000).toFixed(1)} GB` : `${(bytes / 1_000_000).toFixed(1)} MB`;
}

/**
 * 순서를 무작위로 섞은 새 배열을 돌려줍니다(피셔-예이츠 섞기). 원래 배열은 건드리지 않습니다.
 * random을 인자로 받는 것은 테스트에서 정해진 난수를 넣어 결과를 확인하기 위해서입니다.
 */
export function shuffled<T>(items: readonly T[], random: () => number = Math.random): T[] {
  // 넘겨받은 배열을 직접 바꾸면 부르는 쪽의 데이터가 망가지므로 복사본을 섞습니다.
  const copy = [...items];
  // 뒤에서부터 한 칸씩, 그 칸과 그 앞의 아무 칸을 맞바꿉니다. 모든 순서가 같은 확률로 나옵니다.
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    // 구조 분해 할당으로 임시 변수 없이 두 값을 맞바꿉니다.
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
