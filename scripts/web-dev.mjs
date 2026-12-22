#!/usr/bin/env node
// 웹 개발 서버(pnpm web)를 띄웁니다. 넘긴 인자는 그대로 `expo start --web`에 붙습니다.
// public/index.html의 CSP 메타는 운영 빌드(expo export)용입니다. 개발 번들은 화면 조각(지연 로딩)과 빠른 새로 고침(HMR)을
// eval로 넣어서 CSP가 있으면 첫 화면부터 멈춥니다. 그래서 개발 서버만 CSP 메타를 뺀 사본을 쓰게 합니다.
import { spawn } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const PUBLIC = resolve('public');
// Expo는 프로젝트 안의 폴더만 받으므로, git이 무시하는 .expo/ 아래에 둡니다.
mkdirSync('.expo', { recursive: true });
const dir = mkdtempSync(join(resolve('.expo'), 'web-dev-public-'));
// index.html 말고는 원본을 그대로 씁니다. 폴더는 링크(Windows는 관리자 권한이 필요 없는 junction), 파일은 복사합니다.
for (const entry of readdirSync(PUBLIC, { withFileTypes: true })) {
  if (entry.name === 'index.html') continue;
  if (entry.isDirectory()) symlinkSync(join(PUBLIC, entry.name), join(dir, entry.name), 'junction');
  else copyFileSync(join(PUBLIC, entry.name), join(dir, entry.name));
}
const html = readFileSync(join(PUBLIC, 'index.html'), 'utf8');
writeFileSync(join(dir, 'index.html'), html.replace(/\s*<meta http-equiv="Content-Security-Policy"[^>]*>/, ''));

// EXPO_PUBLIC_FOLDER는 Expo CLI가 index.html과 정적 파일을 읽는 폴더입니다(기본 public).
const child = spawn('pnpm', ['exec', 'expo', 'start', '--web', ...process.argv.slice(2)], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
  env: { ...process.env, EXPO_PUBLIC_FOLDER: dir },
});
// 자식이 끝나면 임시 폴더를 지웁니다(링크만 지우고 원본은 남음).
child.on('exit', (code) => {
  rmSync(dir, { recursive: true, force: true });
  process.exit(code ?? 0);
});
// 끝내라는 신호는 자식에게 넘기고, 자식이 끝난 뒤(위 exit) 정리합니다.
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => child.kill(signal));
