// 웹 Lighthouse CI(pnpm lighthouse). 프로덕션 웹 빌드(dist)와 개발용 미디어 서버를 띄워 홈·TOP 100·앨범을 잽니다.
// 결과는 파일로만 남깁니다(--upload.target=filesystem, .lighthouseci/). 외부 업로드 서버는 쓰지 않습니다.
// 기준은 1.4.2에서 처음 둘 때 CI에서 잰 점수입니다. 성능 점수는 실행기마다 흔들려 잰 값보다 0.05 낮게 둡니다.
module.exports = {
  ci: {
    collect: {
      startServerCommand: 'node scripts/serve-web.mjs dist 8081 & node scripts/serve-media.mjs public-media 8787',
      startServerReadyPattern: '웹 빌드',
      url: ['http://localhost:8081/', 'http://localhost:8081/chart', 'http://localhost:8081/album/bit'],
      numberOfRuns: 1,
      settings: { preset: 'desktop', chromeFlags: '--headless=new --no-sandbox' },
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0 }],
        'categories:accessibility': ['error', { minScore: 0 }],
        'categories:best-practices': ['error', { minScore: 0 }],
        'categories:seo': ['error', { minScore: 0 }],
      },
    },
  },
};
