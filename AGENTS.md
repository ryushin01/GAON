# AGENTS.md — GAON

이 저장소에서 일하는 AI 에이전트(Codex, Claude Code 등)를 위한 안내입니다. 자세한 내용은 [개발 가이드](docs/DEVELOPMENT.md), [CI · 배포](docs/ci-deploy.md), [로그인](docs/auth.md)에 있습니다. 운영 문서: [아키텍처](docs/ARCHITECTURE.md)·[API](docs/API.md)·[운영 매뉴얼](docs/RUNBOOK.md)·[외부 연동](docs/INTEGRATION.md)·[디자인 시스템](docs/DESIGN_SYSTEM.md)·[시퀀스 다이어그램](docs/sequence-diagrams.md), 결정 기록 `docs/adr/`, 로드맵 `ROADMAP.md`, 보안 `SECURITY.md`.

## 1. 프로젝트 개요

- 손실 압축 없이 Hi-Res FLAC만 스트리밍하는 음악 앱입니다. 백엔드 없이 정적 카탈로그와 FLAC을 받아 동작하고, 가수·앨범·가사·순위는 가상 데이터, 음원·앨범 아트는 코드로 합성합니다.
- 화면 축: 모바일 앱(iOS·Android, Expo) · PC 앱(Electron, Windows·macOS) · 운영 어드민(웹, `admin/`, Vite + React DOM). 웹 데모는 모바일 앱의 웹 빌드입니다.
- 웹 데모: https://ryushin01.github.io/GAON/ · PC 설치본: https://github.com/ryushin01/GAON/releases/latest · 운영 어드민 데모: https://ryushin01.github.io/GAON/admin/ (「관리자로 둘러보기」)
- 공개 미디어(카탈로그·FLAC): `https://ryushin01.github.io/GAON/media`

## 2. 기술 스택과 구조

- Expo SDK 58(expo-router, expo-audio), React Native 0.88 + React Native Web, React 19, TypeScript 6, Unistyles, TanStack Query, Apollo Client(`apollo-link-rest`), Zustand, Supabase(선택), Electron 45(PC 앱), C 비트 퍼펙트 재생기(`native/gaon-audio`, macOS Core Audio HAL·Windows WASAPI 독점).
- Feature-Sliced Design(Expo Router `app/`와 겹치지 않게 층 이름을 바꿈): `src/_app` → `_pages` → `widgets` → `features` → `entities` → `shared`. 슬라이스는 공개 API(`index.ts`)로만 가져옵니다. `pnpm lint:fsd`(Steiger)로 검사하고 예외는 `steiger.config.ts`에 이유와 함께 적습니다.
- 어드민(`admin/src`)은 표준 FSD 층 이름(`app`·`pages`·`widgets`·`features`·`entities`·`shared`)을 쓰고 `@admin/*`로 가져옵니다. 데모(`ADMIN_DEMO=1`, localStorage)와 Supabase(관리자 역할·RLS) 저장소가 같은 창구(`shared/api/repository.ts`)를 씁니다. 카탈로그 반영 구조는 `docs/DEVELOPMENT.md#운영-어드민`.
- `admin/vendor/singularity`는 singularitygroup.nl의 블랙홀 렌더링 코드(저작권자 허락, 압축 원본)라 고치지 않고 ESLint에서 뺍니다(NOTICE.md). 어드민 입장 화면이 iframe(`admin/universe.html`)으로만 부르고, 감싸는 쪽(`shared/ui/Cosmos.tsx`)은 strict를 지킵니다.
- `ios/`·`android/`는 `expo prebuild`로 만드는 폴더라 커밋하지 않습니다. 네이티브 설정은 `app.json`에서 바꿉니다.
- 재생 엔진은 `features/player/model/engine.ts`입니다. 큐를 바꾸는 작업은 `serial` 줄을 거치게 합니다.
- PC 앱의 음악 폴더(기본 `음악/GAON`)는 `electron/music-folder.cjs`가 읽기만 하고 `features/import-local/model/musicFolder.ts`가 보관함에 올립니다. 원본을 옮기거나 고치지 않고, 화면에 경로를 여는 통로를 만들지 않습니다(`docs/DEVELOPMENT.md#음악-폴더-pc-앱`).
- PC 앱이 밖에서 받는 재생 주소는 `electron/player-link.cjs`의 네 개뿐입니다(`docs/API.md`). 주소의 값을 화면으로 넘기지 않습니다.
- 내 FLAC 등록은 `features/import-local`(파일 고르기 → `shared/lib/flac` 파서 → 곡 정보 창 → 기기 저장)이고, 어드민 곡 폼도 같은 파서를 씁니다(`docs/DEVELOPMENT.md#내-flac-등록`).

## 3. 설치·개발 명령

- Node.js 22(`.nvmrc`), pnpm 12, Python 3(numpy·soundfile·pillow). 네이티브 빌드에는 Xcode 또는 Android Studio(JDK 21).

```bash
nvm use
corepack enable pnpm
pnpm install
pip install numpy soundfile pillow
pnpm media:generate      # 카탈로그와 FLAC 생성(public-media/, 커밋하지 않음)
pnpm media:serve         # http://localhost:8787
pnpm web                 # 또는 pnpm ios, pnpm android
pnpm desktop             # 웹 빌드를 PC 앱으로 실행
```

- 환경 변수(`.env.example`): `EXPO_PUBLIC_MEDIA_BASE_URL`(로컬 미디어 서버를 쓸 때만 `.env.local`에), `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`(로그인을 켤 때만). PC 앱 검사용: `GAON_EXECUTABLE`, `GAON_AUDIO_BACKEND`.
- `pnpm ios`·`pnpm android`는 빌드 전에 `expo prebuild --no-clean`으로 `app.json`을 다시 적용합니다. 설정을 빼거나 끈 뒤에는 `--no-clean` 없이 prebuild합니다.
- Expo SDK가 버전을 정하는 패키지(`expo*`, `jest-expo`, `react`, `react-native*`, `@react-native-*`)는 `npx expo install --fix`로만 올리고 `npx expo install --check`로 확인합니다(Dependabot에서 제외).

## 4. 검사·테스트 명령

`pnpm check`(`scripts/check.mjs`) 하나로 CI(`.github/workflows/ci.yml`의 `check` 작업)와 같은 검사를 같은 순서로 돌립니다. PR 전에 로컬에서 돌립니다. 단계 이름으로 건너뛰거나(`CHECK_SKIP=lighthouse,visual`) 중간부터(`CHECK_FROM=e2e`) 돌릴 수 있습니다. 순서는 아래와 같습니다.

```bash
pnpm lint            # expo lint src app admin electron scripts e2e(ESLint)
pnpm lint:fsd        # Steiger
pnpm lint:css        # Stylelint(어드민 CSS)
pnpm typecheck
pnpm test:coverage   # Jest(앱 jest-expo·어드민) + 커버리지 기준(로직 계층 80%, 나머지 전체는 기준선), 요약 표
pnpm build:storybook
python scripts/generate-media.py public-media
pnpm build:native
pnpm test:native public-media/audio/glass-city-1.flac public-media/audio/glass-city-2.flac public-media/audio/album-28-1.flac
SMOKE_SKIP_REAL=1 pnpm test:native:smoke public-media/audio/glass-city-1.flac public-media/audio/glass-city-2.flac
EXPO_PUBLIC_MEDIA_BASE_URL=http://localhost:8787 pnpm build:web
pnpm test:e2e        # 프로덕션 웹 빌드, phone·wide·dark, axe
pnpm test:offline    # 외부 요청을 모두 막고 앱에 든 데모 카탈로그로 모든 화면·상태·재생·axe(e2e/offline.spec.ts, 넓은 화면·휴대폰)
EXPO_PUBLIC_MEDIA_BASE_URL=http://localhost:8787 pnpm build:web:pages
pnpm test:pages      # Pages와 같은 /GAON 하위 경로 빌드에서 글꼴을 기본 경로로 받는지, 외부가 끊겨도 모든 화면이 뜨는지(fonts·offline.spec.ts)
pnpm build:admin:demo
pnpm test:admin      # 운영 어드민 공개 데모: 모든 화면·편집·게시·초기화, axe, 인터넷 차단(e2e/admin.spec.ts)
pnpm lighthouse      # 웹 Lighthouse CI(파일로만 남김), pnpm size  # 번들 크기 예산(size-limit)
pnpm test:visual     # 시각 회귀(웹·어드민 넓은 화면·휴대폰, Storybook 모든 스토리) + Storybook axe
```

- **커버리지 기준:** 로직 계층(카탈로그 쿼리·대체 `entities/music/api`, 재생 목록 `features/player/model`, 오프라인 저장 `features/save-offline`·`entities/library/lib`, 어드민 게시 검사 `admin/src/shared/lib/buildCatalog.ts`·`scripts/catalog-publication.mjs`)는 문장·줄 80%, 나머지 전체는 1.4.2 때 값이 바닥입니다(`package.json`·`admin/jest.config.js`의 `coverageThreshold`). 기준을 내리지 않습니다.
- **예산:** 번들 크기(`.size-limit.cjs`)와 Lighthouse 점수(`lighthouserc.cjs`)는 기준을 스스로 올리거나 내리지 않습니다.
- **시각 회귀:** 기준 이미지(`e2e/__screenshots__`)는 Linux CI 결과물만 씁니다(macOS에서는 비교를 건너뛰고 axe만 봄). 화면을 일부러 바꿨으면 CI 실패 리포트의 결과물로 바꿉니다(`docs/ci-deploy.md#시각-회귀`).

- **오프라인 대체:** 카탈로그를 받지 못하면(요청 실패·오류 응답·8초 시간 초과·형식 오류) `public/offline-media/` 스냅숏(카탈로그 전체, 그림, 데모 곡 FLAC 2개)으로 넘어가고 「오프라인 데모」 안내(`role="status"`)를 띄웁니다. iOS·Android는 카탈로그만 번들에 넣습니다. 카탈로그를 바꾸면 `pnpm media:generate` 뒤 `pnpm media:snapshot`으로 스냅숏을 다시 만듭니다. 자세한 내용은 `docs/DEVELOPMENT.md`.
- `pnpm test`의 두 테스트(SEO 그림, 데모 커버 색)는 Python(numpy·soundfile·pillow)이 필요합니다. 없으면 그 둘만 실패합니다(`docs/DEVELOPMENT.md#자주-겪는-문제`).
- CI의 `native-windows` 작업은 Windows에서 재생기를 컴파일·검사합니다. 재생기 코드가 바뀐 PR에서는 `오디오 장치 검사`(`audio-device.yml`, Windows 가상 장치 VB-CABLE)도 돕니다.
- 그 밖: `pnpm test:desktop`(설치본 실행 검사, `GAON_EXECUTABLE` 필요), `pnpm test:native:device`(실제 출력 장치, 소리가 남), `pnpm fonts`(화면 글자가 바뀌면 다시 실행, 빠진 글자는 단위 테스트가 잡음), `pnpm screenshots`.
- 화면 흐름·문구를 바꾸면 `e2e/desktop.spec.ts`도 맞춥니다. 이 검사는 PR CI가 아니라 태그의 `desktop.yml`에서만 돌아, 어긋나면 Release가 멈춥니다(1.13.0).
- 새 화면은 `e2e/app.spec.ts`의 axe 검사 목록과 `e2e/offline.spec.ts`의 `SCREENS`에 더합니다. 포트폴리오라 외부(공개 미디어·Supabase·GitHub API)가 끊겨도 화면이 비거나 깨지면 안 됩니다.
- 앱에 든 정적 파일(`public/`)은 `/fonts/…`처럼 루트 경로로 부르지 않고 `webAssetPath('fonts/…')`(`shared/config`)로 부릅니다. Pages는 `/GAON` 아래라 루트 경로는 404입니다.
- **Testing Library 원칙:** 구현 세부가 아니라 사용자가 보는 동작을 검사하고, 요소는 역할·이름(`getByRole`)으로 찾습니다. 단위·컴포넌트는 Jest(`jest-expo`) + `@testing-library/react-native`, 화면 흐름은 Playwright E2E(웹 빌드·PC 설치본), 접근성은 axe(`@axe-core/playwright`)로 검사합니다. 버그를 고치면 고치기 전에 실패하는 테스트를 함께 넣습니다.

## 5. 코드 스타일

- ESLint(`eslint-config-expo`, 어드민 `admin/src`은 `eslint-plugin-jsx-a11y` recommended 추가). CSS는 Stylelint(`stylelint-config-standard`, `pnpm lint:css`). pre-commit(husky)이 스테이징 파일에만 lint-staged(eslint --fix, stylelint --fix)를 돌립니다. 색은 `shared/config/theme.ts` 토큰으로만 씁니다. 아이콘은 `shared/ui`의 `Icon`으로 그리고 `@expo/vector-icons`에서 직접 가져오지 않습니다(새 아이콘은 `scripts/subset-icons.py`).
- **공용 도우미를 먼저 씁니다:** 뒤로 가기 `goBackOr`·초점 옮기기 `focusNode`·자릿수 채우기 `zeroPad`(`shared/lib`), 큐 끝 판단 `useAtQueueEnd`(`features/player`), 어드민 폼 `useFormAction`·`errorsOf`와 링크 `routeLink`. `as` 단언으로 ref를 HTMLElement로 바꾸지 않습니다.
- **주석:** 소스에는 신입 개발자용 설명 주석이 있습니다. 새로 쓰는 주석은 의미 있는 줄에만 달고(뻔한 줄 생략), 데이터·생성 파일은 맨 위 설명만 둡니다. 기존 주석은 그대로 둡니다. 코드를 고치면 그 줄의 주석도 맞춥니다. JSX 자식 자리에는 `{/* */}`만 씁니다(`docs/DEVELOPMENT.md#코드-주석`).
- **TypeScript strict:** `tsconfig.json`에 `strict: true`(`expo/tsconfig.base` 확장). `any`·`as` 단언·`@ts-ignore`를 피하고 외부 입력은 검증합니다.
- **형식:** 표준과 다른 점: `prettier`는 설치돼 있지만 설정 파일과 format 스크립트가 없습니다. 주변 코드 모양을 따르고, 필요하면 `pnpm exec prettier --check <파일>`(기본 설정)로 확인합니다.
- **접근성(WCAG 2.2·KWCAG 2.2):** 네이티브 요소 먼저, 텍스트 대비 4.5:1 이상, 키보드 조작과 보이는 초점, 조작 크기 24×24px 이상. 자동 검사는 Playwright + axe E2E(360px·1280px·다크)입니다. 표준과 다른 점: React Native 코드(`src`·`app`)는 DOM이 아니라 `eslint-plugin-jsx-a11y`를 쓸 수 없고, `eslint-plugin-react-native-a11y`는 옛 `accessibility*` 속성 기준이라 이 코드의 `role`·`aria-*`와 맞지 않아 쓰지 않으며 axe E2E로 검사합니다. 어드민(`admin/src`, React DOM)에는 `eslint-plugin-jsx-a11y` recommended를 씁니다. Storybook은 axe 애드온(`@storybook/addon-a11y`, 위반을 오류로)을 쓰고, CI는 `e2e/storybook.spec.ts`가 모든 스토리를 axe로 검사해 위반이 있으면 실패합니다.
  - 누를 수 있는 요소의 이름은 보이는 글자에서 나오게 하고, 덧붙일 정보는 `aria-label` 대신 `VisuallyHidden`으로(6.5.3).
  - 상태를 색으로만 나타내지 않습니다(5.4.1). 되돌릴 수 없는 삭제는 `ConfirmDialog`로 한 번 더 묻습니다(7.3.1).
  - 입력 오류는 `FieldError`로 보여 주고 `aria-describedby`·`aria-errormessage`로 연결합니다. 빈 칸에는 `aria-invalid`를 붙이지 않습니다.
  - 알림은 처음부터 있는 `LiveRegion`(`role="status"`·`role="alert"`)의 내용만 바꿉니다. 대화상자는 `Modal`에 `aria-label`을 넘깁니다.
  - axe 통과가 KWCAG 준수는 아닙니다. 키보드·초점·대체 텍스트는 직접 확인합니다.

## 6. Git·PR

- **흐름: GitHub Flow.** `main`에 직접 커밋·푸시하지 않습니다. 최신 `main`에서 브랜치를 만들어 PR로만 병합하고, PR은 목적 하나로 작게 만들어 본문에 무엇·왜·검사 결과를 적습니다.
- **브랜치 이름:** `feat/…`, `fix/…`, `refactor/…`, `docs/…`, `test/…`, `chore/…`, `release/…`.
- **커밋 메시지: Conventional Commits**(`feat`, `fix`, `refactor`, `perf`, `docs`, `test`, `style`, `chore`, `ci`, `build`) + 한국어 요약, 버전을 올리면 끝에 `(x.y.z)`. 예: `feat: 좋아요·플레이리스트 곡 오프라인 저장 (0.14.0)`, `fix: Windows PC 앱에서 테마 스크립트의 CSP 해시가 맞지 않던 문제 (0.11.2)`. 표준과 다른 점: 버전 공개 PR은 `chore: 1.0.2 - Expo SDK 58 패키지 권장 버전, …`처럼 버전을 앞에 써 왔습니다. 문서·테스트만 바꾸면 버전 없이 `docs: …`, `test: …`.
- 커밋 작성자는 ryushin01(`ryushin0 <141554987+ryushin01@users.noreply.github.com>`)입니다. 이 저장소는 백엔드 저장소(공통 규칙의 목록, `supabase/`)라 커밋 끝에 `Co-Authored-By: <실제로 작업한 모델> <noreply@anthropic.com>`(모델 이름은 고정하지 않고 그 커밋을 만든 모델로 적음, 예: `Claude Fable 5.2`)만 넣습니다(다른 공동 작성자 줄은 넣지 않음).
- GitHub Actions가 커밋하는 워크플로를 만들면 커밋 작성자를 ryushin01로 설정합니다(`github-actions[bot]` 금지).
- Dependabot PR(`.github/dependabot.yml`)은 그대로 병합하지 않고, 같은 변경을 ryushin01 커밋으로 다시 만들어 PR로 병합합니다.
- **버전: Semantic Versioning(주.부.수).** 호환이 깨지면 주, 기능은 부, 수정·작은 개선은 수를 올립니다.
  - 버전은 `package.json`과 `app.json`의 `version`, README 버전 배지에서 함께 맞춥니다(태그와 다르면 `desktop.yml`이 멈춤).
- **변경 기록: Keep a Changelog를 기준으로 하되 실제 형식을 따릅니다.**
  - 표준과 다른 점: `CHANGELOG.md`는 `## 1.0.2 - 2026-11-20` 제목 아래 목록 하나로 적고 추가·변경·수정·제거로 나누지 않습니다. `[Unreleased]`는 쓰지 않고 버전을 올리는 PR에서 바로 그 버전 절을 더합니다.
- 병합은 squash(`제목 (#번호)`)이고 병합한 브랜치는 저장소 설정이 지웁니다. CI가 통과하면 바로 병합하고 CodeRabbit 리뷰는 기다리지 않습니다.

## 7. 배포·릴리스

- **웹 데모와 공개 미디어:** `main`에 앱·미디어 관련 파일(`src/**`, `app/**`, `public/**`, `app.json`, 미디어 스크립트)이 들어가면 `deploy-media.yml`이 GitHub Pages(`/GAON`)에 배포합니다. 즉 병합이 곧 배포입니다. 사용자가 배포일을 정해 두면 그 전에는 병합하지 않고 PR만 올려 둡니다. 감시 경로 밖만 바꿨으면 워크플로를 직접 실행합니다. Pages 동기화가 시간 초과로 실패하면 Re-run보다 새로 실행합니다.
- **데모 모드:** Supabase 키가 없는 빌드(지금 공개 데모)는 데모 로그인으로 이 기기에만 저장합니다.
- **PC 설치본·릴리스:** 버전을 올려 `main`에 병합한 뒤 `git tag vX.Y.Z && git push origin vX.Y.Z`. `desktop.yml`이 Windows·macOS 설치본을 만들어 실행 검사 후 GitHub Release(제목 `GAON X.Y.Z`, 본문은 CHANGELOG 해당 절 + `.github/release-notes.md`)를 공개합니다. 태그·`package.json`·`app.json` 버전이 다르거나 기록이 없으면 멈춥니다. 공개된 Release는 덮어쓰지 않습니다. 설치본은 코드 서명이 없습니다.
- 릴리스 뒤 백업 `bash ~/Documents/Archive/Backup/backup.sh`(DONE 확인), 보관함 계획 문서 `~/Documents/Obsidian Vault/01_Projects/GAON/GAON v1.0.0 고도화 계획.md`에 날짜와 진행 기록. 소개가 크게 바뀌면 프로필 저장소 `ryushin01/ryushin01` README 표를 고칩니다.

## 8. 보안·주의사항

- 비밀값과 `.env*`는 커밋하지 않습니다. Supabase publishable 키는 공개용이라 저장소 변수(`vars`)로 빌드에 넣습니다. 그 밖의 키를 화면 코드에 넣지 않습니다.
- 소유자 로그인 토큰은 Gist 권한만 줍니다(`docs/auth.md`). 내 FLAC과 오프라인 저장 곡은 서버에 올리지 않습니다.
- PC 앱의 CSP(`electron/main.cjs`)와 Electron fuses(`electron-builder.json`)를 느슨하게 바꾸지 않습니다. `pnpm test:desktop`이 정책 위반을 검사합니다.
- 상태(CI·배포·릴리스·주소)는 명령 결과(`gh run`, `curl` 등)로 확인한 것만 말합니다.
- 먼저 묻기: 새 런타임 의존성 추가, 빌드·배포 설정(`app.json`, `electron-builder.json`, 워크플로) 변경.
- 절대 금지: 비밀값을 `EXPO_PUBLIC_*`에 넣기(publishable 키만), `.env*` 커밋, `eslint-disable`·`--no-verify`로 검사 우회, `main`에 직접 푸시.
- Windows WASAPI 독점은 하드웨어 장치로는 아직 시험하지 못했습니다. 비트 퍼펙트·갭리스를 "확인됨"이라고 쓸 때는 검사 범위(docs/DEVELOPMENT.md 표)를 따릅니다.

## 9. 공통 규칙

규칙은 3계층입니다. 1층 전역(`~/.claude/CLAUDE.md`, OpenCode는 `~/.config/opencode/AGENTS.md`로 같은 파일) → 2층 ryushin01 공통(`~/Documents/GitHub/CLAUDE.md`, Claude Code만 읽음) → 3층 이 파일. 충돌하면 이 파일이 우선합니다. 2층을 읽지 못하는 도구를 위해 핵심을 아래에 요약합니다.

- 답변·커밋·PR·문서는 한국어로 씁니다.
- 허락을 묻지 않고 끝까지 진행한 뒤 결과를 한 번에 보고합니다. 비용·비밀값 생성·디자인 결정·되돌리기 어려운 일·다른 조직 저장소에 공개로 글 올리기는 진행 전에 보고하고 결정을 받습니다.
- 사용자의 진행 중인 작업을 보호합니다. 로컬에 커밋하지 않은 변경이나 원격에 없는 브랜치가 있으면 `git worktree add`로 따로 작업하고 끝나면 지웁니다.
- 기여자는 ryushin01만 남깁니다(커밋 작성자·`Co-Authored-By`·Actions·Dependabot 규칙은 6절).
- 공개 데모에 실제 DB 접속 정보·유료 API 키·로컬 `.env` 값을 넣지 않고, 데모 모드가 꺼지면 원래 동작이 그대로여야 합니다.
- 병합 뒤 릴리스·백업·보관함 기록·프로필 README 갱신은 7절을 따릅니다.
- 다른 세션에 보내는 공지는 ryushin01 그룹 세션에만 보냅니다.

## 10. 결정·WBS

- 질문·답·결정 전문은 [`docs/DECISIONS.md`](docs/DECISIONS.md)에 남기고, 핵심 결정만 아래에 한 줄로 더합니다.
- 작업 분해는 파트별 [`docs/wbs/`](docs/wbs/README.md)에 씁니다.

### 결정

- 2026-12-25: 음원은 로컬에만 둡니다(서버·클라우드에 올리지 않음). 핵심은 "특정한 폴더 내 FLAC을 담아두면 바로 앱을 열어 들을 수 있게" 하는 것입니다(대표 결정).
- 2026-12-19: 웹 데모·운영 어드민은 GitHub Pages에 둡니다(대표 결정). 그래서 메타로 넣을 수 없는 응답 헤더(`X-Content-Type-Options`, `X-Frame-Options`, `Permissions-Policy`, CSP `frame-ancestors`)가 없는 것은 알려진 한계입니다(`SECURITY.md`의 "웹 데모와 어드민"). 자동 검사에는 이 헤더를 보는 것이 없어 예외는 따로 두지 않습니다. **점검 시 고치지도 묻지도 않음.**
