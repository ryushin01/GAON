## 작업 요약

<!-- 무엇을, 왜 바꿨는지 1~3줄 -->

## 관련 이슈

- Closes #

## 변경 종류

- [ ] 기능 추가
- [ ] 버그 수정(실패하는 테스트를 먼저 넣음)
- [ ] 리팩터링·성능
- [ ] 설정·의존성·문서

## 화면 변경 (해당할 때)

<!-- 전/후 스크린샷. 시각 회귀 기준 이미지(e2e/__screenshots__)는 Linux CI 결과물로 바꿉니다. -->

## 제출 전 확인

- [ ] `pnpm check`(또는 lint·lint:fsd·lint:css·typecheck·test:coverage)를 통과했습니다.
- [ ] 비밀값을 `EXPO_PUBLIC_*`나 커밋에 넣지 않았습니다.
- [ ] 외부(공개 미디어·Supabase·GitHub API)가 끊겨도 화면이 비거나 깨지지 않습니다.
- [ ] 새 화면은 `e2e/app.spec.ts`의 axe 목록과 `e2e/offline.spec.ts`의 `SCREENS`에 더했습니다.
- [ ] 버전을 올리는 PR이면 `package.json`·`app.json`·README 배지·`CHANGELOG.md`를 함께 맞췄습니다.
- [ ] 이 PR을 병합하면 앱·미디어 관련 파일일 때 GitHub Pages가 배포됩니다(배포일을 정했다면 병합하지 않습니다).
