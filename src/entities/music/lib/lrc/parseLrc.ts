// 시각이 적힌 가사(LRC)를 읽고 씁니다. 한 줄은 `[01:02.50]가사` 모양이고, 글이 없는 줄은 간주입니다.

import type { LyricLine } from '../../model/types';

// 줄 앞의 시각 하나입니다. 분:초, 분:초.백분의 일, 분:초.천분의 일. 초와 소수 사이에 쌍점을 쓰는 파일도 있습니다.
const TIME = /^\s*\[(\d{1,3}):([0-5]?\d)(?:[.:](\d{1,3}))?\]/;
// `[ar:가수]`처럼 곡 정보를 적는 머리 태그입니다. `[Verse 1]`처럼 쌍점이 없는 것은 가사로 봅니다.
const HEADER = /^\s*\[\s*(#|[a-z][a-z_]*)\s*:(.*)\]\s*$/i;
// 낱말마다 시각을 적는 확장 형식(`<01:02.50>`)의 표시입니다. 줄 단위로만 강조하므로 지웁니다.
const WORD_TIME = /<\d{1,3}:[0-5]?\d(?:[.:]\d{1,3})?>\s?/g;

export const hasTimes = (lines: LyricLine[]) => lines.some((line) => line.t >= 0);

/**
 * 가사 글을 줄로 나눕니다. 시각이 하나도 없으면 빈 줄을 뺀 모든 줄의 t가 -1입니다.
 * 시각이 있는 글에 시각 없는 줄이나 모양이 틀린 줄이 섞여 있으면 버리지 않고 앞줄 바로 뒤에 글로 둡니다.
 */
export function parseLrc(text: string): LyricLine[] {
  let offset = 0;
  // 시각이 있는 줄과, 그 뒤에 딸린 시각 없는 줄을 한 묶음으로 두어 시각순으로 늘어놓아도 자리가 이어지게 합니다.
  const groups: LyricLine[][] = [[]];
  for (const raw of text.split(/\r\n|\r|\n/)) {
    const header = HEADER.exec(raw);
    if (header) {
      // 양수면 가사를 그만큼(밀리초) 앞당깁니다. 그 밖의 머리 태그는 쓰지 않습니다.
      if (header[1].toLowerCase() === 'offset') offset = Number.parseInt(header[2], 10) / 1000 || 0;
      continue;
    }
    const times: number[] = [];
    let rest = raw;
    for (let match = TIME.exec(rest); match; match = TIME.exec(rest)) {
      times.push(Number(match[1]) * 60 + Number(match[2]) + Number(`0.${match[3] ?? 0}`));
      rest = rest.slice(match[0].length);
    }
    const line = (times.length ? rest.replace(WORD_TIME, '') : rest).trim();
    // 한 줄에 시각이 여럿이면 되풀이되는 가사라 시각마다 한 줄씩 만듭니다.
    if (times.length) groups.push(...times.map((t) => [{ t, text: line }]));
    else if (line) groups[groups.length - 1].push({ t: -1, text: line });
  }
  const [head, ...timed] = groups;
  timed.sort((a, b) => a[0].t - b[0].t);
  return [...head, ...timed.flat()].map(({ t, text: line }) => ({ t: t < 0 ? t : round(Math.max(0, t - offset)), text: line }));
}

// 더하고 빼며 생긴 소수 끝자리(62.500000001)를 천분의 일 초에서 정리합니다.
const round = (seconds: number) => Math.round(seconds * 1000) / 1000;

/** 줄을 `[mm:ss.xx]가사` 글로 적습니다. 시각을 모르는 줄은 글만 적습니다. */
export function formatLrc(lines: LyricLine[]): string {
  const two = (value: number) => String(value).padStart(2, '0');
  return lines
    .map(({ t, text }) => {
      if (t < 0) return `${text}\n`;
      // 백분의 일 초로 먼저 반올림해야 59.999초가 `60.00`이 아니라 다음 분이 됩니다.
      const hundredths = Math.round(t * 100);
      return `[${two(Math.floor(hundredths / 6000))}:${two(Math.floor(hundredths / 100) % 60)}.${two(hundredths % 100)}]${text}\n`;
    })
    .join('');
}

/** FLAC 태그에서 가사를 고릅니다. 이름이 여러 개면 시각이 적힌 것을 먼저 씁니다. */
export function lyricsFromTags(tags: Partial<Record<'syncedlyrics' | 'lyrics' | 'unsyncedlyrics', string>>): LyricLine[] {
  const found = [tags.syncedlyrics, tags.lyrics, tags.unsyncedlyrics].filter((text) => text != null).map(parseLrc);
  return found.find(hasTimes) ?? found.find((lines) => lines.length > 0) ?? [];
}
