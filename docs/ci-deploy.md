# CI · 배포

## 워크플로

| 파일 | 실행 시점 | 내용 |
|---|---|---|
| `ci.yml` | `main` 푸시(문서만 바뀌면 건너뜀), PR(문서만 바뀌면 `verify`만 성공으로 끝남) | `pnpm check`(lint, 타입 검사, 단위 테스트·커버리지, Storybook, 재생기, 웹·Pages·어드민 빌드 E2E, 오프라인 E2E, Lighthouse, 번들 크기, 시각 회귀·Storybook axe)와 Windows 재생기 검사(`native-windows`) |
| `deploy-media.yml` | `main` 푸시(앱·어드민·미디어 변경), 6시간마다(새 게시본이 있을 때만 배포), 수동 | 카탈로그와 FLAC, 웹 데모, 어드민 데모를 GitHub Pages에 배포. 운영 어드민의 마지막 게시본이 있으면 `catalog.json`에 반영 |
| `desktop.yml` | `v*` 태그, 수동 | Windows·macOS 설치본 빌드, 설치본 실행 검사, 아티팩트 업로드, 태그일 때 GitHub Release 공개 |
| `desktop-retry.yml` | `PC 설치본`이 취소나 실패로 끝났을 때 | macOS arm64 실행기 부족("not acquired by Runner")으로 취소된 작업만 두 번까지 다시 실행(진짜 실패·손으로 누른 취소가 있으면 하지 않음, 판단은 `scripts/desktop-retry.cjs`) |
| `supabase-migrate.yml` | `main` 푸시(`supabase/migrations` 변경), 수동(기본은 미리 보기) | 운영 Supabase에 아직 적용하지 않은 마이그레이션을 `supabase db push`로 적용. 비밀값 `SUPABASE_ACCESS_TOKEN`·변수 `SUPABASE_PROJECT_REF`가 없으면 건너뜀 |
| `audio-device.yml` | 재생기 코드가 바뀐 PR, 수동 | Windows 러너에 가상 출력 장치(VB-CABLE)를 설치해 WASAPI 독점·갭리스·형식 바꾸기를 실제 장치 경로로 검사 |

## CI 검사·리포트·캐시

- `check` 작업은 준비(설치·캐시) 뒤 `pnpm check`(`scripts/check.mjs`) 하나만 부릅니다. 로컬에서 같은 명령으로 같은 검사를 돌립니다. CodeQL(기본 설정)과 `native-windows`는 따로 돕니다.
- 실행 요약(`$GITHUB_STEP_SUMMARY`)에 단계별 시간, 커버리지 표, Lighthouse 점수가 남습니다. 실패했을 때만 Playwright 리포트·차이 이미지·Lighthouse 결과를 아티팩트(`check-report-*`, 7일 보관)로 올립니다.
- 캐시: pnpm 저장소(setup-node), pip, 미디어 생성물(`public-media`, 생성 스크립트 해시가 열쇠라 바뀌지 않으면 약 5분 걸리는 생성을 건너뜀, `deploy-media.yml`·`desktop.yml`도 같은 방식), Metro·Expo·Vite·Jest 캐시(실행마다 새로 저장, 가장 가까운 것을 받음), Playwright 브라우저, electron-builder·Electron(`desktop.yml`). 원격 빌드 캐시(EAS 등)는 쓰지 않습니다.
- 같은 PR에 새로 푸시하면 이전 실행을 멈춥니다(`concurrency`). `main` 푸시는 문서(`**.md`, `docs/**`, `LICENSE`)만 바뀌면 CI를 건너뜁니다(`paths-ignore`). PR은 늘 돌되, 문서만 바뀌었으면 `changes` 작업이 `check`·`native-windows`를 건너뛰게 합니다.
- `verify` 작업은 `check`와 `native-windows`(Windows 재생기 검사)의 결과를 모읍니다. 둘 중 하나라도 실패·취소면 실패하고, 문서만 바뀌어 건너뛴 경우는 성공입니다. `main`은 규칙 모음(ruleset) 「main 필수 검사」가 이 작업 하나만 필수로 걸어 두어, 통과하지 못한 PR은 병합되지 않고 문서만 바꾼 PR은 막히지 않습니다. 규칙 모음은 옛 방식인 브랜치 보호 조회에 나오지 않으므로 `gh api repos/ryushin01/GAON/rules/branches/main`으로 확인합니다.
- 웹 빌드(`dist`)는 한 번 만들어 E2E·오프라인·Lighthouse·번들 크기·시각 회귀가 함께 씁니다.

### 시각 회귀

`e2e/visual.spec.ts`(웹·어드민 주요 화면, 1280px·390px)와 `e2e/storybook.spec.ts`(모든 스토리)는 기준 이미지 `e2e/__screenshots__/`와 비교합니다. 애니메이션은 멈추고(`animations: 'disabled'`, 동작 줄이기), 날짜와 `Math.random`을 고정하며, 바깥 요청을 막아 앱에 든 데모 카탈로그로 그립니다. 글꼴 렌더링이 운영체제마다 달라 기준 이미지는 **Linux CI 결과물만** 씁니다(macOS·Windows에서는 비교를 건너뛰고 Storybook axe만 봄).

화면을 일부러 바꿨으면: CI가 실패하면서 올린 `check-report-*` 아티팩트의 `test-results/**/*-actual.png`를 `e2e/__screenshots__/` 같은 이름 자리에 넣어 커밋합니다. 새 화면을 더하면 처음 실행에서 기준 이미지가 없어 실패하면서 아티팩트의 `e2e/__screenshots__/`에 새 기준 이미지를 남기니, 그 파일을 커밋합니다.

### 예산

- 번들 크기(`pnpm size`, brotli 압축 크기, `.size-limit.cjs`): 웹 첫 묶음, Apollo 지연 묶음, 어드민 첫 묶음 JS·CSS. 1.4.2에서 처음 잰 값이 기준입니다.
- Lighthouse(`pnpm lighthouse`, `lighthouserc.cjs`): 홈·TOP 100·앨범(데스크톱). 접근성·권장 사항·SEO는 처음 잰 점수, 성능은 실행기마다 흔들려 잰 값보다 0.05 낮게 둡니다. 결과는 파일로만 남깁니다(`--upload.target=filesystem`).
- 기준은 스스로 바꾸지 않습니다. 바꿔야 하면 까닭을 PR에 적고 사용자 결정을 받습니다.

## 공개 미디어

설치한 앱은 `https://ryushin01.github.io/GAON/media`에서 카탈로그와 FLAC을 받습니다. 첫 배포 전에 저장소의 **Settings → Pages → Source**를 **GitHub Actions**로 지정합니다. 이 주소에 닿지 못하면 설치본과 웹 데모는 앱에 든 데모 카탈로그로 화면을 보여 주고, 앱에 든 데모 곡과 내 FLAC을 재생합니다([오프라인 데모](DEVELOPMENT.md#오프라인-데모)).

미디어가 약 650MB라 Pages 동기화가 기본 제한인 10분을 넘기는 일이 잦아, `deploy-pages`의 제한 시간을 30분으로 늘려 두었습니다. 그래도 실패하면 **Re-run failed jobs**보다 워크플로를 새로 실행하는 편이 낫습니다. 시간 초과로 취소된 배포를 같은 커밋으로 다시 실행하면 곧바로 취소되는 경우가 있었습니다. `pnpm-workspace.yaml`처럼 감시 경로 밖의 파일만 바꾸면 자동으로 돌지 않으니, 필요하면 직접 실행합니다.

## PC 설치본

`desktop.yml`은 비트 퍼펙트 재생기를 빌드해 무손실 검사를 한 뒤, 로컬 미디어 주소로 빌드해 실행 검사를 하고, 통과하면 공개 주소로 다시 빌드해 올립니다. 결과물은 실행 화면의 아티팩트에서 30일 동안 받을 수 있습니다.

### 새 버전 공개

1. `package.json`과 `app.json`의 `version`을 함께 올립니다.
2. `CHANGELOG.md` 맨 위에 `## 0.2.0 - 2026-01-01` 형식의 제목으로 변경 내용을 적고(링크 없이, 추가·변경·수정으로 나누지 않고 목록 하나), README의 버전 배지도 맞춰 PR로 `main`에 올립니다.
3. 같은 버전의 태그를 올립니다.

```bash
git tag v0.2.0
git push origin v0.2.0
```

Windows와 macOS가 모두 통과하면 [GitHub Release](https://github.com/ryushin01/GAON/releases)가 공개됩니다. 설명은 `CHANGELOG.md`의 해당 버전과 `.github/release-notes.md`로 만듭니다.

- 태그, `package.json`, `app.json`의 버전이 다르거나 버전 기록이 없으면 빌드 전에 멈춥니다.
- 파일을 초안에 모두 올린 뒤 공개합니다. 중간에 실패하면 **Re-run failed jobs**로 이어서 올립니다.
- 이미 공개된 Release는 덮어쓰지 않습니다. 고치려면 새 버전을 올립니다.
- macOS arm64 실행기는 GitHub 쪽 자리가 모자라면 작업을 받지 못하고 취소됩니다(v1.7.0에서 두 번, v1.17.0에서 한 번. 전체 결과는 `cancelled`나 `failure`). `desktop-retry.yml`이 그 까닭으로 취소된 작업만 두 번까지 자동으로 다시 돌립니다. 세 번째에도 취소되면 손으로 **Re-run failed jobs**를 누릅니다.
- `v1.0.0-rc.1`처럼 하이픈이 있는 태그는 시험판으로 공개하고 최신 버전으로 표시하지 않습니다.

Apple Silicon Mac에서 Windows 설치본(NSIS)을 만들려면 Rosetta가 필요합니다. Windows 환경에서 앱을 실제로 실행해 보는 검사까지 하므로 `desktop.yml`로 만드는 것을 권장합니다. 이 검사는 설치 전 폴더의 앱으로 하며, 설치 마법사는 검사하지 않습니다.

설치본에는 코드 서명이 없습니다. 처음 실행할 때 Windows SmartScreen과 macOS Gatekeeper가 경고를 표시합니다.
