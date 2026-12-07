import { readFileSync } from 'node:fs';
import path from 'node:path';

import { darkTheme, lightTheme } from './theme';

describe('PC 앱 창의 바탕색', () => {
  it('화면을 받기 전에 보이는 창 바탕색이 테마의 바탕색과 같습니다', () => {
    const main = readFileSync(path.join(__dirname, '../../../electron/main.cjs'), 'utf8');
    const match = /backgroundColor: nativeTheme\.shouldUseDarkColors \? '(#[0-9A-Fa-f]{6})' : '(#[0-9A-Fa-f]{6})'/.exec(main);
    expect(match?.[1]).toBe(darkTheme.colors.bg);
    expect(match?.[2]).toBe(lightTheme.colors.bg);
  });
});
