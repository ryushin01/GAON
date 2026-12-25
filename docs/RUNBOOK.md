# 운영 매뉴얼

## 확인할 곳

- 웹 데모 https://ryushin01.github.io/GAON/ 와 어드민 데모 `/admin/`, 공개 미디어 `/media`
- GitHub Actions(`ci.yml`, `deploy-media.yml`, `desktop.yml`, 운영 DB를 쓸 때 `supabase-migrate.yml`)의 실행 결과(`gh run list`), 최신 Release. 워크플로 설명은 [CI · 배포](ci-deploy.md)
- 서버가 없어 모니터링할 백엔드는 없습니다.

## 시나리오별 조치

### 웹 데모·공개 미디어 배포가 실패함

1. `deploy-media.yml` 로그에서 단계를 확인합니다. Pages 동기화가 시간 초과로 취소되면 Re-run보다 워크플로를 **새로 실행**합니다(같은 커밋을 다시 실행하면 곧바로 취소되는 일이 있었습니다).
2. 감시 경로 밖의 파일(`pnpm-workspace.yaml` 등)만 바꿨다면 자동으로 돌지 않으니 직접 실행합니다.
3. 첫 배포 전에는 Settings → Pages → Source가 GitHub Actions인지 확인합니다.

### 앱에 "오프라인 데모" 안내가 뜸

공개 미디어에 닿지 못해(요청 실패·오류 응답·8초 시간 초과·형식 오류) 앱에 든 스냅숏으로 대신하는 상태입니다. 공개 미디어 주소와 최근 `deploy-media.yml` 실행을 확인합니다. 카탈로그를 바꿨다면 `pnpm media:generate` 뒤 `pnpm media:snapshot`으로 스냅숏을 다시 만듭니다.

### PC 설치본 릴리스가 멈춤

`desktop.yml`은 태그·`package.json`·`app.json` 버전이 다르거나 CHANGELOG 기록이 없으면 멈춥니다. 셋을 맞춘 뒤 태그를 다시 올립니다. 공개된 Release는 덮어쓰지 않습니다.

### 로그인·동기화가 안 됨

키가 없는 빌드는 데모 로그인(이 기기만 저장)만 됩니다. 실제 로그인은 `EXPO_PUBLIC_SUPABASE_URL`·`EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`가 든 빌드와 Supabase 설정(`docs/auth.md`의 설정하기)이 필요합니다. 소유자 로그인은 토큰 권한(Gist 읽기·쓰기)과 만료일을 확인합니다. 설정 화면에 「다른 기기와 동시에 저장했습니다」가 남으면 두 기기가 같은 때 저장해 세 번 다시 합치고도 겹친 것이니, 잠시 뒤 화면으로 돌아오면 다시 맞춥니다.

### 어드민 게시본이 공개 미디어에 반영되지 않음

게시본은 `deploy-media.yml`이 만들 때 반영됩니다(6시간마다 도는 예약 실행은 새 게시본이 있을 때만 배포). 게시본이 가리키는 음원·그림이 공개 미디어에 없으면 그 곡·앨범은 빠집니다.

## 사후 정리

원인과 조치를 `CHANGELOG.md`에 남깁니다. 버그는 고치기 전에 실패하는 테스트를 먼저 넣습니다.
