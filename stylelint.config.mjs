/** @type {import("stylelint").Config} */
const config = {
  extends: ["stylelint-config-standard"],
  rules: {
    // 선택자 순서를 바꾸면 겹침 순서(cascade)가 달라져 화면이 변할 수 있어, 형식 검사에서는 끕니다.
    "no-descending-specificity": null,
  },
  ignoreFiles: [
    "**/node_modules/**",
    "dist/**",
    "dist-pages/**",
    "dist-admin/**",
    "release/**",
    "storybook-static/**",
    "coverage/**",
    "playwright-report/**",
    "test-results/**",
    ".lighthouseci/**",
    "admin/vendor/**",
    // pnpm fonts가 만드는 글꼴 CSS(한 줄에 한 글꼴 정의)
    "public/fonts/**",
    // 청음 행사의 공간(도구로 만든 정적 파일)
    "public/event/**",
    "admin/public/fonts/**",
  ],
};

export default config;
