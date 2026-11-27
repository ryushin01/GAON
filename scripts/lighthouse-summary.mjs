#!/usr/bin/env node
// Lighthouse CI 결과(.lighthouseci/reports/manifest.json)의 점수를 표로 만듭니다.
// GitHub Actions에서는 $GITHUB_STEP_SUMMARY에 쓰고, 로컬에서는 화면에 찍습니다.
import { appendFileSync, existsSync, readFileSync } from 'node:fs';

const MANIFEST = '.lighthouseci/reports/manifest.json';
if (!existsSync(MANIFEST)) process.exit(0);
const runs = JSON.parse(readFileSync(MANIFEST, 'utf8'));
const KEYS = ['performance', 'accessibility', 'best-practices', 'seo'];
const LABELS = { performance: '성능', accessibility: '접근성', 'best-practices': '권장 사항', seo: 'SEO' };
const table = [
  '### Lighthouse (웹, 데스크톱)',
  '',
  `| 주소 | ${KEYS.map((k) => LABELS[k]).join(' | ')} |`,
  `|---|${KEYS.map(() => '---:').join('|')}|`,
  ...runs.map((run) => `| ${new URL(run.url).pathname} | ${KEYS.map((k) => Math.round((run.summary[k] ?? 0) * 100)).join(' | ')} |`),
  '',
].join('\n');
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, table);
console.log(table);
