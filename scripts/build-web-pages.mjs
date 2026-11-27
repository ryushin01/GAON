#!/usr/bin/env node
// GitHub Pages 배포(deploy-media.yml)와 같은 기본 경로(/GAON)로 웹을 빌드합니다. 글꼴 등 하위 경로 E2E용입니다.
// app.json의 experiments.baseUrl을 잠시 바꾸고, 빌드가 끝나면(실패해도) 원래대로 돌려 놓습니다.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const outDir = process.argv[2] ?? 'dist-pages';
const basePath = process.argv[3] ?? '/GAON';
const original = readFileSync('app.json', 'utf8');
const config = JSON.parse(original);
config.expo.experiments = { ...config.expo.experiments, baseUrl: basePath };
writeFileSync('app.json', `${JSON.stringify(config, null, 2)}\n`);
try {
  execFileSync('pnpm', ['exec', 'expo', 'export', '--platform', 'web', '--output-dir', outDir], { stdio: 'inherit' });
} finally {
  writeFileSync('app.json', original);
}
