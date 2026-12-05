# 디자인 시스템

- 색·간격·모서리는 `src/shared/config/theme.ts`의 토큰으로만 씁니다(`spacing`, `radius` 등). 모서리는 굴리지 않고 원형이 필요한 곳만 `pill`을 씁니다. 테마는 시스템 설정을 따르고 설정 화면에서 라이트·다크를 고릅니다(`features/change-theme`).
- 공용 UI는 `src/shared/ui`(`AppButton`, `AppText`, `Panel`, `Chip`, `Slider`, `SegmentMeter`, `StatusDot`, `ConfirmDialog`, `FieldError`, `LiveRegion`, `Icon` 등)에 있고, 컴포넌트마다 Storybook 스토리가 있습니다(`pnpm storybook`, 상단 도구 모음에서 테마 전환).
- Storybook은 axe 애드온(`@storybook/addon-a11y`)을 쓰고, CI의 `e2e/storybook.spec.ts`가 모든 스토리를 axe로 검사해 위반이 있으면 실패하며 시각 회귀도 비교합니다.
- 글꼴은 웹·PC 앱이 Lexend와 함렛(`pnpm fonts`로 줄인 파일), 모바일 앱이 LINE Seed 등 줄인 TTF를 씁니다. 아이콘은 `Icon`으로만 그립니다.
- 디자인 규칙의 나머지(관제 화면 스타일, 신호색 등)는 `docs/development.md`의 "테마"를 따릅니다.
