// 번들 크기 예산(pnpm size, brotli 압축 크기). 1.4.2에서 처음 둘 때 잰 값이 기준입니다. 기준을 넘으면 CI가 실패합니다.
// 웹 첫 묶음은 dist/index.html이 부르는 스크립트, Apollo 지연 묶음은 첫 요청 때 받는 apolloClient 조각입니다.
// 기준을 바꿀 때는 까닭을 PR에 적습니다(이미 둔 기준은 스스로 올리지 않음).
// 1.8.1(2026-12-08): 유신 결정으로 웹 첫 묶음 486.7 → 492 kB, Apollo 지연 묶음 150.2 → 178 kB(graphql 17·@apollo/client 4.3.9, 다음 기능을 넣을 여유).
// 1.18.2(2027-01-01): graphql 17.2.0으로 Apollo 지연 묶음이 182.12 kB가 되어 178 → 183 kB(+2.8%). 덜어낼 코드가 앱에 없어 유신 결정(5% 안에서 올림)에 따름.
const { existsSync, readFileSync, readdirSync } = require('node:fs');
const path = require('node:path');

function entryScripts() {
  const html = path.join(__dirname, 'dist', 'index.html');
  if (!existsSync(html)) return ['dist/_expo/static/js/web/__missing-build__.js'];
  return [...readFileSync(html, 'utf8').matchAll(/<script[^>]+src="\/?([^"]+\.js)"/g)].map(([, src]) => `dist/${src}`);
}

function find(dir, pattern) {
  const full = path.join(__dirname, dir);
  if (!existsSync(full)) return [`${dir}/__missing-build__`];
  return readdirSync(full).filter((name) => pattern.test(name)).map((name) => `${dir}/${name}`);
}

module.exports = [
  { name: '웹 첫 묶음(JS)', path: entryScripts(), limit: '492000 B' },
  { name: 'Apollo 지연 묶음', path: find('dist/_expo/static/js/web', /^apolloClient-.*\.js$/), limit: '183000 B' },
  { name: '어드민 첫 묶음(JS)', path: find('dist-admin/assets', /^index-.*\.js$/), limit: '123800 B' },
  { name: '어드민 CSS', path: find('dist-admin/assets', /^index-.*\.css$/), limit: '4500 B' },
  // 입장 화면 우주 배경(1.5.0에서 잰 값). 첫 묶음과 따로 iframe에서만 받습니다. 그림은 이미 압축돼 있어 원래 크기로 잽니다.
  { name: '어드민 우주 배경(three.js + 블랙홀 렌더링)', path: find('dist-admin/assets', /^univers(e|3d)-.*\.js$/), limit: '269800 B' },
  { name: '어드민 우주 배경 정지 이미지(AVIF)', path: ['dist-admin/media/universe/hero.avif'], brotli: false, limit: '25300 B' },
];
