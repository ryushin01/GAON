// 숫자·날짜·크기를 화면에 보여 줄 글자로 바꾸는 도우미입니다.

// Intl 포매터는 만드는 데 비용이 들어 한 번만 만들어 계속 씁니다. 시간대를 서울로 고정해 어디서 보든 같은 시각이 나옵니다.
const number = new Intl.NumberFormat('ko-KR');
const date = new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Asia/Seoul' });
const dateTime = new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Seoul' });

// 1234 → 1,234 / 날짜 → 2026년 11월 27일 / 날짜와 시각
export const formatNumber = (value: number) => number.format(value);
export const formatDate = (iso: string) => date.format(new Date(iso));
export const formatDateTime = (iso: string) => dateTime.format(new Date(iso));

// 바이트를 B·KB·MB로 줄여 씁니다.
export function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)}MB`;
  if (bytes >= 1024) return `${Math.round(bytes / 1024)}KB`;
  return `${bytes}B`;
}

// 초를 `분:초`로 씁니다.
export function formatDuration(seconds: number): string {
  const s = Math.round(seconds);
  return `${Math.floor(s / 60)}:${pad2(s % 60)}`;
}

/** 한 자리 수 앞에 0을 붙입니다. 7 → `07` */
export const pad2 = (value: number) => String(value).padStart(2, '0');

/** 96000 → 96kHz, 44100 → 44.1kHz */
export const formatRate = (hz: number) => `${Number((hz / 1000).toFixed(1))}kHz`;

/** 쉼표로 적은 이름들을 목록으로 바꿉니다(빈 칸은 뺌). */
export const splitList = (text: string) =>
  text
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);
