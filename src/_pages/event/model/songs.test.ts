// 화면의 목록과 공간(public/event/content.js)이 같은 곡과 같은 질문을 쓰는지 확인합니다.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';

import { EVENT_SONGS } from './songs';

type SpaceTrack = { id: string; ask: [string, string] };

function spaceTracks(): Record<string, SpaceTrack> {
  const window: { GaonEvent: { lang: string; content?: { TRACKS: Record<string, SpaceTrack> } } } = { GaonEvent: { lang: 'ko' } };
  runInNewContext(readFileSync(join(process.cwd(), 'public/event/content.js'), 'utf8'), { window });
  return window.GaonEvent.content?.TRACKS ?? {};
}

describe('청음 행사의 곡', () => {
  it('화면과 공간이 같은 아홉 곡과 같은 질문을 씁니다', () => {
    const fromSpace = Object.entries(spaceTracks()).map(([key, { id, ask }]) => ({ key, id, ask: ask[0] }));
    expect(EVENT_SONGS).toHaveLength(9);
    expect([...EVENT_SONGS]).toEqual(fromSpace);
  });
});
