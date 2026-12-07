# 보안 정책

## 취약점 제보

- 저장소의 **Security 탭 → Report a vulnerability**(비공개 제보)로 알려 주세요. 공개 이슈에 취약점 내용을 쓰지 마세요.
- 재현 방법과 영향 범위를 적어 주시면 확인한 뒤 수정 버전을 릴리스하고 `CHANGELOG.md`에 남깁니다.

## 지원 버전

가장 최근에 릴리스한 버전(`package.json`의 `version`)만 고칩니다.

## 비밀값과 데이터

- 비밀값과 `.env*`는 커밋하지 않습니다(`.env.example`에는 이름만). Supabase publishable 키는 공개용이라 저장소 변수(`vars`)로 빌드에 넣고, 그 밖의 키는 화면 코드에 넣지 않습니다. 비밀값을 `EXPO_PUBLIC_*`에 넣지 않습니다.
- 소유자 로그인의 GitHub 토큰은 Gist 읽기·쓰기 권한만 줍니다. 토큰은 iOS·Android에서는 `expo-secure-store`, 웹과 PC 앱에서는 브라우저 저장소에 남고 로그아웃하면 지워집니다(`docs/auth.md`).
- 가져온 내 FLAC과 오프라인 저장 곡은 서버에 올리지 않습니다. 공개 데모(키 없는 빌드)의 데모 로그인은 이 기기에만 저장합니다.
- 운영 어드민은 Supabase 이메일·비밀번호 로그인과 `public.admins`에 등록된 계정만 쓸 수 있고, 표는 RLS로 관리자만 읽고 씁니다(`supabase/migrations`). 공개 데모 어드민은 DB 접속 정보 없이 브라우저 저장소만 씁니다.

## PC 앱

- 화면 문서에 CSP를 붙이고(`electron/main.cjs`) Electron fuses(`electron-builder.json`)로 `ELECTRON_RUN_AS_NODE`·`NODE_OPTIONS`를 무시하고 `app.asar`에서만 앱 코드를 읽습니다. 느슨하게 바꾸지 않으며 `pnpm test:desktop`이 정책 위반을 검사합니다.
- 화면은 격리되어(`contextIsolation`, `sandbox`, `nodeIntegration: false`) preload가 내준 `window.gaonAudio`·`window.gaonAuth`로만 메인 프로세스와 이야기합니다. 메인 프로세스는 화면이 넘긴 값을 믿지 않고 검사합니다(허용한 미디어 주소, 캐시 파일 이름 모양, `https://` 로그인 주소). 채널 목록은 `docs/API.md`에 있습니다.
- 설치본은 코드 서명이 없어 자동 업데이트를 두지 않고, 설정 화면이 새 Release 링크만 보여 줍니다.

## 의존성

Dependabot이 PR로 올리고, 검사를 통과한 것만 ryushin01 커밋으로 병합합니다. 보안 경고는 `pnpm-workspace.yaml`의 `overrides`로도 올립니다. CodeQL(기본 설정)이 따로 돕니다.
