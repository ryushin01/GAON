import { cpSync, createReadStream, existsSync, mkdirSync, readdirSync, statSync, writeFileSync, readFileSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';

import { defineConfig, type Plugin } from 'vite';

/**
 * GAON 운영 어드민(웹)입니다. 앱(Expo)과 따로 Vite로 빌드합니다.
 * - ADMIN_BASE: 올릴 경로(GitHub Pages는 /GAON/admin/)
 * - ADMIN_DEMO=1: 시드 데이터로 도는 공개 데모 모드(로그인 서버·DB 없이 이 브라우저에만 저장)
 * - EXPO_PUBLIC_SUPABASE_URL·EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 데모가 아닐 때 쓰는 Supabase(공개용 키만)
 */
const ROOT = resolve(__dirname, '..');
const base = (process.env.ADMIN_BASE ?? '/').replace(/\/?$/, '/');
/** 주소마다 같은 index.html을 두어 GitHub Pages에서도 새로 고침·바로 열기가 됩니다. */
export const ADMIN_ROUTES = ['dashboard', 'catalog', 'chart', 'users', 'publish'];

/** 앱 저장소에 이미 있는 파일(앨범 아트, 한글 글꼴)을 어드민 빌드에도 넣어 인터넷 없이 보이게 합니다. */
const SHARED_FILES: [from: string, to: string][] = [
  ['public/offline-media/art', 'media/art'],
  ['public/fonts/gaon-sans', 'fonts/gaon-sans'],
  ['public/fonts/gaon-sans.css', 'fonts/gaon-sans.css'],
  ['public/fonts/gaon-sans-rest.css', 'fonts/gaon-sans-rest.css'],
];
const TYPES: Record<string, string> = { '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.png': 'image/png' };

function sharedFiles(): Plugin {
  let outDir = '';
  return {
    name: 'gaon-admin-shared-files',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = decodeURIComponent((req.url ?? '').split('?')[0]).replace(base, '/');
        const match = SHARED_FILES.find(([, to]) => path === `/${to}` || path.startsWith(`/${to}/`));
        if (!match) return next();
        const file = join(ROOT, match[0], path.slice(match[1].length + 1));
        if (!file.startsWith(join(ROOT, match[0])) || !existsSync(file) || statSync(file).isDirectory()) return next();
        res.setHeader('Content-Type', TYPES[extname(file)] ?? 'application/octet-stream');
        createReadStream(file).pipe(res);
      });
    },
    closeBundle() {
      for (const [from, to] of SHARED_FILES) cpSync(join(ROOT, from), join(outDir, to), { recursive: true });
      const html = readFileSync(join(outDir, 'index.html'), 'utf8');
      for (const route of ADMIN_ROUTES) {
        mkdirSync(join(outDir, route), { recursive: true });
        writeFileSync(join(outDir, route, 'index.html'), html);
      }
      // 앨범 아트 목록을 남겨 빌드 검사에서 빠진 그림을 찾게 합니다.
      writeFileSync(join(outDir, 'media', 'art-files.txt'), readdirSync(join(outDir, 'media', 'art')).sort().join('\n'));
    },
  };
}

export default defineConfig({
  root: __dirname,
  base,
  publicDir: resolve(__dirname, 'public'),
  resolve: { alias: { '@admin': resolve(__dirname, 'src') } },
  define: {
    'process.env.GAON_ADMIN_DEMO': JSON.stringify(process.env.ADMIN_DEMO === '1' ? '1' : ''),
    'process.env.GAON_ADMIN_BASE': JSON.stringify(base),
    'process.env.GAON_ADMIN_SUPABASE_URL': JSON.stringify(process.env.EXPO_PUBLIC_SUPABASE_URL ?? ''),
    'process.env.GAON_ADMIN_SUPABASE_PUBLISHABLE_KEY': JSON.stringify(process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? ''),
  },
  esbuild: { jsx: 'automatic' },
  build: {
    outDir: resolve(ROOT, process.env.ADMIN_OUT_DIR ?? 'dist-admin'),
    emptyOutDir: true,
    target: 'es2022',
    // Supabase 클라이언트는 데모가 아닐 때만 받습니다.
    chunkSizeWarningLimit: 400,
  },
  server: { port: Number(process.env.ADMIN_PORT ?? 5174), strictPort: false },
  plugins: [sharedFiles()],
});
