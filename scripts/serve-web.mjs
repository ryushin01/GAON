#!/usr/bin/env node
// 프로덕션 웹 빌드를 확인하는 정적 서버입니다. 없는 경로는 index.html로 돌려줍니다.
// 세 번째 인자로 기본 경로(예: /GAON)를 주면 GitHub Pages처럼 그 아래에서만 파일을 주고,
// 없는 파일은 404 상태로 index.html(Pages의 404.html과 같은 내용)을 돌려줍니다.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';

const root = resolve(process.argv[2] ?? 'dist');
const port = Number(process.argv[3] ?? 8081);
const basePath = (process.argv[4] ?? '').replace(/\/$/, '');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.png': 'image/png', '.ico': 'image/x-icon', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.flac': 'audio/flac' };

createServer((req, res) => {
  let pathname = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let status = 200;
  if (basePath) {
    if (pathname !== basePath && !pathname.startsWith(`${basePath}/`)) status = 404;
    pathname = pathname.slice(basePath.length) || '/';
  }
  let path = join(root, normalize(pathname));
  if (!path.startsWith(root + sep) && path !== root) return res.writeHead(403).end();
  if (status === 404 || !existsSync(path) || statSync(path).isDirectory()) {
    // 기본 경로가 있으면 화면 경로(확장자 없음)만 index.html로 받고, 없는 파일은 404입니다.
    if (basePath && (status === 404 || extname(pathname) !== '')) status = 404;
    path = join(root, 'index.html');
  }
  res.writeHead(status, { 'Content-Type': TYPES[extname(path)] ?? 'application/octet-stream' });
  createReadStream(path).pipe(res);
}).listen(port, () => console.log(`웹 빌드: http://localhost:${port}${basePath}/`));
