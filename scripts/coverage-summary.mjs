#!/usr/bin/env node
// Jest 커버리지 요약(coverage/app, coverage/admin의 coverage-summary.json)을 표로 만듭니다.
// GitHub Actions에서는 $GITHUB_STEP_SUMMARY에 쓰고, 로컬에서는 화면에 찍습니다.
import { appendFileSync, existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const METRICS = ['statements', 'branches', 'functions', 'lines'];
const LABELS = { statements: '문장', branches: '분기', functions: '함수', lines: '줄' };
const PARTS = [
  ['앱(Expo)', 'coverage/app/coverage-summary.json'],
  ['어드민', 'coverage/admin/coverage-summary.json'],
];

const rows = [];
for (const [name, file] of PARTS) {
  if (!existsSync(file)) continue;
  const summary = JSON.parse(readFileSync(file, 'utf8'));
  rows.push([`**${name} 전체**`, ...METRICS.map((m) => `${summary.total[m].pct}%`)]);
  // 파일이 많아 80% 아래인 파일만 따로 보여 줍니다.
  const low = Object.entries(summary)
    .filter(([key, value]) => key !== 'total' && value.lines.pct < 80)
    .sort(([, a], [, b]) => a.lines.pct - b.lines.pct)
    .slice(0, 10);
  for (const [key, value] of low) rows.push([`\`${path.relative(ROOT, key)}\``, ...METRICS.map((m) => `${value[m].pct}%`)]);
}

const table = [
  '### 커버리지',
  '',
  `| 대상 | ${METRICS.map((m) => LABELS[m]).join(' | ')} |`,
  `|---|${METRICS.map(() => '---:').join('|')}|`,
  ...rows.map((row) => `| ${row.join(' | ')} |`),
  '',
  '전체 줄(lines) 기준으로 80% 아래인 파일을 10개까지 보여 줍니다. 기준은 `package.json`·`admin/jest.config.js`의 `coverageThreshold`입니다.',
  '',
].join('\n');

if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, table);
else console.log(table);
