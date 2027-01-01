# GAON - 고해상도 음악 스트리밍

[![CI](https://github.com/ryushin01/GAON/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/ryushin01/GAON/actions/workflows/ci.yml)
![version](https://img.shields.io/badge/version-1.21.0-0A0A0A)

손실 압축 없이 Hi-Res FLAC만 스트리밍하는 음악 앱입니다. iOS, Android, Windows, macOS에 설치해 들을 수 있고, 기기에 있는 FLAC 파일도 가져와 재생합니다. 좋아요·플레이리스트 곡은 기기에 저장해 인터넷 없이 듣습니다.

**[웹 데모 바로 보기](https://ryushin01.github.io/GAON/)** · **[PC 설치본 내려받기](https://github.com/ryushin01/GAON/releases/latest)** (Windows, macOS) · **[운영 어드민 데모](https://ryushin01.github.io/GAON/admin/)**

> **프로젝트 상태:** 포트폴리오 프로젝트입니다. 백엔드 없이 정적 카탈로그와 FLAC 파일을 내려받아 동작합니다. 가수, 앨범, 가사, 순위는 모두 가상 데이터이고, 음원과 앨범 아트는 코드로 합성했습니다.

## 목차

- [핵심 화면](#핵심-화면)
- [주요 기능](#주요-기능)
- [기술 스택](#기술-스택)
- [시작하기](#시작하기)
- [프로젝트 구조](#프로젝트-구조)
- [문서](#문서)
- [웹 폰트](#웹-폰트)
- [출처](#출처)

## 핵심 화면

화면의 가수, 곡, 가사, 순위는 모두 가상 데이터입니다. 아래 화면은 `pnpm screenshots`로 찍습니다(전체 2026-12-14, 그 뒤 바뀐 화면만 다시 찍음: 마지막 2026-12-25 내 FLAC·어드민 곡 추가).

| 홈                                                                                                                                                      | TOP 100                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| ![상단 관제 막대 아래 대각선으로 늘어선 순위별 디스크와 꺾쇠 패널의 곡 정보 표, 가사 인용구, 건너뛰기 버튼이 있는 넓은 화면의 홈](docs/images/home.jpg) | ![장르 필터와 순위 변동이 있는 TOP 100 곡 목록](docs/images/top100.jpg) |

| 플레이어                                                                                          | 곡 정보                                                                        |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| ![앨범 아트 디스크, 재생 위치, 가사, 재생 목록을 함께 보여 주는 플레이어](docs/images/player.jpg) | ![작사, 작곡, 발매일 크레딧과 음질을 보여 주는 곡 정보](docs/images/track.jpg) |

| 앨범                                                                                                   | 검색                                                                                                |
| ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| ![앨범 제목과 가수·유형·발매일·장르·기획사 표, CD 라벨 디스크가 있는 앨범 화면](docs/images/album.jpg) | ![초성 ㅂ으로 찾은 가수 카드와 앨범, 아래에 미니 플레이어가 있는 검색 화면](docs/images/search.jpg) |

| 모바일 홈                                                                                                                      | 모바일 TOP 100                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| <img src="docs/images/mobile-home.jpg" alt="모바일 홈의 1위 곡 디스크와 정보 표, 건너뛰기와 목록 버튼, 하단 메뉴" width="240"> | <img src="docs/images/mobile-top100.jpg" alt="모바일 TOP 100 목록과 미니 플레이어" width="240"> |

| 다크 테마                                                               | 설정                                                                                                       |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| ![다크 테마의 TOP 100 목록과 재생 중 표시](docs/images/dark-top100.jpg) | ![데모 로그인 버튼과 소유자 로그인, 화면 테마가 있는 다크 테마의 설정 화면](docs/images/dark-settings.jpg) |

| 모바일 플레이어                                                                                                 | 내 FLAC                                                                                               |
| --------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| <img src="docs/images/mobile-player.jpg" alt="모바일 플레이어의 앨범 아트 디스크와 재생 조작 버튼" width="240"> | <img src="docs/images/mobile-library.jpg" alt="보관함의 내 FLAC 탭과 기기에서 FLAC 가져오기 버튼, 곡 정보를 정하고 고칠 수 있다는 안내" width="240"> |

| 가사 맞추기 |
| --- |
| ![줄마다 시작 시각과 0.1초 고치기 단추가 있고 다음에 맞출 줄이 강조된 가사 맞추기 창](docs/images/lyrics-sync.jpg) |

| 청음 행사 | 공간의 1막 | 견줘 듣기 |
| --- | --- | --- |
| ![공간으로 들어가기 단추와 아홉 곡, 곡마다 귀 기울일 곳과 견줘 듣기 단추가 있는 청음 행사 화면](docs/images/event.jpg) | ![어두운 공간에 빛 알갱이로 그린 눈이 떠 있고 왼쪽에 곡 제목 「빛」과 견줘 듣기 단추가 있는 1막](docs/images/event-space.jpg) | ![높이별 소리 막대와 일반 음질·원음 두 단추, 재생 위치, 맞혀 보기 단추가 있는 견줘 듣기 창](docs/images/event-compare.jpg) |

| 내 FLAC 등록 (곡 정보 입력) |
| --- |
| <img src="docs/images/mobile-flac-register.jpg" alt="FLAC에서 읽은 제목·가수·앨범·장르가 채워져 있고 장르를 칩으로 고를 수 있는 곡 정보 입력 창" width="240"> |

### 앨범 커버와 CD 라벨

가상 앨범 100장의 커버(위)와 CD 라벨(아래)입니다. 모두 코드로 그렸고(`scripts/cover_art.py`, `scripts/disc_labels.py`), 장르마다 그림 방식과 앨범마다 색이 달라 같은 그림이 없습니다.

![가상 앨범 100장의 정사각형 커버와 CD 라벨을 격자로 모은 그림](docs/images/catalog-covers.jpg)

### 운영 어드민

**[운영 어드민 데모](https://ryushin01.github.io/GAON/admin/)** — 음악 카탈로그·TOP 100·사용자 보관함 동기화·재생·좋아요 지표를 관리하는 웹 화면입니다(`admin/`).

- **들어가는 방법:** 첫 화면의 **「관리자로 둘러보기」** 를 누릅니다. 로그인 없이 데모 관리자로 들어갑니다.
- **되는 것:** 대시보드(곡·앨범·가수 수, 사용자·동기화, 좋아요·재생 지표), 카탈로그 목록·검색·추가·수정·숨김(가수·앨범·곡·가사·FLAC 파일 정보), 곡 폼에서 FLAC 파일을 골라 들어 보고 태그·음질·길이·크기로 칸 채우기(장르는 기존 장르에서 고르거나 직접 입력), TOP 100 순서 바꾸기·넣기·빼기, 사용자별 보관함 동기화 상태, 바뀐 점 요약과 게시, 게시한 `catalog.json` 내려받기, 화면 위 「데모 데이터 초기화」. 인터넷이 끊겨도 앱에 든 시드 데이터와 글꼴로 모두 뜹니다.
- **안 되는 것(데모):** 고친 내용은 이 브라우저(localStorage)에만 남고 앱에는 반영되지 않습니다. 고른 음원 파일은 저장하지 않습니다(`pnpm admin:local`로 띄운 어드민은 이 기기에만 저장). 사용자 24명과 지표는 가상 데이터이고, 실제 로그인·DB에는 닿지 않습니다. 운영 모드(Supabase 인증·관리자 역할)는 [개발 가이드](docs/DEVELOPMENT.md#운영-어드민)에 있습니다.
- 디자인은 [singularitygroup.nl](https://singularitygroup.nl/en/)의 레이아웃·글꼴 구성·색·모션을 옮겼습니다(사용 허락을 받음). 입장 화면의 블랙홀은 그 사이트의 블랙홀 렌더링 코드(three.js, 저작권자 허락을 받아 사용)를 그대로 씁니다(`admin/vendor/singularity`, 입장 화면에서만 따로 받고, WebGL2가 없거나 소프트웨어 렌더링·동작 줄이기면 같은 장면의 정지 이미지). 별·일식은 CSS·SVG로 직접 그렸습니다.

| 입장                                                                                                          | 대시보드                                                                                                                 |
| ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| ![블랙홀 그림 위에 데모 안내와 관리자로 둘러보기 단추가 있는 어드민 입장 화면](docs/images/admin-entry.jpg)   | ![곡·앨범·사용자·좋아요·재생 숫자 칸과 많이 들은 곡 막대가 있는 대시보드](docs/images/admin-dashboard.jpg)               |
| 카탈로그                                                                                                      | TOP 100                                                                                                                  |
| ![곡·앨범·가수 탭, 검색, 곡 표와 수정·숨김 단추가 있는 카탈로그](docs/images/admin-catalog.jpg)               | ![순위 번호와 위로·아래로·빼기 단추가 있는 TOP 100 편집](docs/images/admin-chart.jpg)                                    |
| 사용자                                                                                                        | 게시                                                                                                                     |
| ![사용자·최근 동기화·동기화 지연·동기화 안 함 숫자 칸과 사용자 목록이 있는 화면](docs/images/admin-users.jpg) | ![곡·앨범·가수·TOP 100의 바뀐 점 요약과 게시·catalog.json 내려받기 단추가 있는 게시 화면](docs/images/admin-publish.jpg) |

| 곡 추가 (음원 파일) |
| --- |
| ![FLAC 파일을 골라 듣기·고른 파일 취소 단추가 나오고 곡 ID·제목·트랙 번호·가수·장르가 채워진 어드민 곡 추가 창](docs/images/admin-track-flac.jpg) |

| 모바일 입장                                                                                     | 모바일 카탈로그                                                                                          |
| ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| <img src="docs/images/admin-mobile-entry.jpg" alt="휴대폰 화면의 어드민 입장 화면" width="240"> | <img src="docs/images/admin-mobile-catalog.jpg" alt="휴대폰 화면의 카탈로그와 데모 모드 띠" width="240"> |

## 주요 기능

| 기능             | 내용                                                                                                                                                                                                                                                                       |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hi-Res 스트리밍  | 24bit 88.2kHz, 96kHz, 192kHz FLAC 재생, 곡마다 음질 표시                                                                                                                                                                                                                   |
| TOP 100          | 순위와 변동, 신규 진입 표시, 장르 필터, 전체·선택 재생                                                                                                                                                                                                                     |
| 플레이어         | 셔플, 반복, 재생 위치 이동, 음량·음소거(웹·PC), 가사 따라가기, 재생 목록 편집(여러 곡 골라 담기·빼기, 순서 바꾸기, 비우기), 가사 글자 크기, 남은 시간, 작은 창(PC 앱), 가수·앨범으로 가기, 곡 메뉴의 바로 다음에 재생, 잠들기 타이머(시간·곡 끝), 웹·PC 키보드 단축키(Space·Shift+방향키·Shift+R/S/L, `?`로 안내·키 바꾸기), 백그라운드 재생, 앱을 다시 켜도 재생 목록 유지                                                      |
| 음악 폴더        | PC 앱에서 `음악/GAON` 폴더에 넣어 둔 FLAC을 등록 없이 바로 재생. 하위 폴더, 켜 둔 채 넣고 빼기, 태그·앞표지·가사(`.lrc`) 읽기, 음원은 읽기만 |
| 가사 맞추기      | 내 FLAC도 부르는 줄을 강조. 태그나 `.lrc`의 시각을 읽고, 시각이 없으면 노래를 들으며 줄마다 눌러 직접 맞춤. 줄을 누르면 그 자리로 이동 |
| 내 FLAC          | 기기의 FLAC을 변환 없이 앱 안에 저장해 인터넷 없이 재생. 가져올 때 태그·음질·앨범 아트를 읽어 곡 정보(제목·가수·앨범·장르 등)를 정하고, 등록한 뒤에도 수정·삭제 |
| 청음 행사        | 아홉 곡을 일반 음질과 원음으로 오가며 견줘 듣고 맞혀 보기. 웹·PC 앱은 일곱 막의 3D 공간으로 들어가 들음(한국어·영어) |
| 오프라인 저장    | 좋아요·플레이리스트 곡을 기기에 저장해 인터넷 없이 재생, 곡마다 저장·삭제, 저장한 곡 모아 보기                                                                                                                                                                             |
| 비트 퍼펙트 출력 | PC 앱 독점 출력, 곡마다 장치 샘플레이트 전환 (macOS Core Audio, Windows WASAPI), 같은 형식의 곡은 끊김 없이 이어 재생(갭리스), 미디어 키                                                                                                                                   |
| 테마             | 라이트, 다크, 시스템 설정 따르기                                                                                                                                                                                                                                           |
| 보관함           | 좋아요, 최근 재생, 많이 들은 곡, 플레이리스트(이름 바꾸기·곡 순서 바꾸기), 정렬(최근·가나다·많이 들은)과 가수로 거르기, 보관함을 파일로 내보내기·가져오기 (앱을 다시 켜도 유지)                                                                                                                                         |
| 당겨서 새로 고침 | 홈·TOP 100·검색·보관함·앨범·가수·플레이리스트·곡 정보를 아래로 당기면 카탈로그를 다시 받음(모바일 앱, 웹 데모·PC 앱은 터치 화면에서), 같은 일을 하는 새로 고침 버튼(키보드·화면 낭독기·마우스), 진행·결과 알림 |
| 계정             | 카카오·Google·GitHub 소셜 로그인 구현 (공개 데모는 데모 로그인), 소유자 계정은 비공개 Gist로 보관함 동기화                                                                                                                                                                 |
| 카탈로그         | 가상 가수 85명·앨범 100장·곡 345곡(발라드·록·힙합·R&B·재즈·클래식·일렉트로닉·인디·OST 등 15장르, 정규·미니·싱글·OST·라이브, 2008~2026년). 앨범마다 장르에 맞춘 고유 커버와 CD 라벨, 곡·앨범·가수 상세, 피처링과 작사·작곡·편곡 크레딧, 통합 검색(띄어쓰기 무시, 초성 검색) |
| 오프라인 데모    | 공개 미디어 서버에 닿지 못하면(인터넷 끊김, 시간 초과) 앱에 든 데모 카탈로그로 자동 전환, 화면 위에 「오프라인 데모」 안내. 웹·PC 앱은 앨범 아트·디스크 라벨과 「빛 (The Light)」 1·2번 곡까지 앱에 들어 있어 인터넷 없이 재생                                             |
| 운영 어드민      | 카탈로그 편집·숨김, TOP 100 편집, 사용자·보관함 동기화 현황, 재생·좋아요 대시보드, 게시본으로 공개 카탈로그 반영. 공개 데모는 「관리자로 둘러보기」, 운영은 Supabase 인증과 관리자 역할(RLS)                                                                               |
| 접근성           | 키보드 조작, 본문 바로가기, 스크린 리더 이름과 알림, 입력 오류 연결, 색과 무관한 순위 변동 표시                                                                                                                                                                            |

**음악 폴더 (PC 앱):** `음악/GAON` 폴더에 FLAC을 넣어 두면, 앱을 열었을 때 등록하지 않아도 홈의 「내 음악 폴더」와 보관함의 `내 FLAC`에 나오고 바로 재생됩니다.

- **폴더 위치:** macOS `~/Music/GAON`, Windows `내 음악\GAON`(`C:\Users\<이름>\Music\GAON`). 없으면 앱이 만듭니다. 설정 → 「음악 폴더」에서 폴더를 열거나 다른 폴더로 바꿉니다.
- **담는 법:** 그냥 넣거나 `가수/앨범/01 - 제목.flac`처럼 하위 폴더로 나눠 담습니다. 앱이 켜진 채로 넣고 빼도 목록이 따라옵니다.
- **곡 정보:** FLAC 태그(제목·가수·앨범·장르·트랙 번호·앞표지)에서 읽고, 태그가 없으면 파일·폴더 이름으로 채웁니다. 더보기 → `곡 정보 수정`으로 고친 값은 앱 안에만 두며, 파일 이름이나 자리가 바뀌어도 이어집니다.
- **가사:** FLAC과 같은 이름의 `.lrc`(예: `01 - 제목.lrc`, UTF-8·옛 한국어 인코딩)를 함께 넣으면 부르는 줄이 강조됩니다. 가사에 시각이 없으면 플레이어의 「가사 맞추기」로 노래를 들으며 줄이 시작될 때마다 스페이스 바를 눌러 맞춥니다. 맞춘 가사는 곡 옆에 `.lrc`로 저장하고, 있던 파일은 `.lrc.bak`으로 남깁니다.
- **음원은 그대로:** 앱은 FLAC을 읽기만 합니다. 목록에서 빼려면 폴더에서 파일을 빼면 됩니다.
- 웹은 브라우저가 폴더를 스스로 열 수 없어 PC 앱을 안내하고, 휴대폰 앱은 아래의 등록 방식을 씁니다.

![PC 앱 홈의 「내 음악 폴더」 구역에 폴더에 넣어 둔 곡들이 제목·가수·음질과 함께 나온 화면](docs/images/desktop-music-folder.jpg)

**밖에서 재생하기 (PC 앱):** 다른 앱이나 터미널에서 `gaon://player/play`·`pause`·`next`·`previous`를 열면 지난 재생 목록을 이어 듣고, 멈추고, 곡을 넘깁니다(macOS 예: `open -g gaon://player/play`). 로그인(데모 로그인 포함)하고 곡을 한 번이라도 재생해 두어야 합니다. 자세한 규칙은 [API](docs/API.md#windowgaonplayer-밖에서-온-재생-요청)에 있습니다.

**내 FLAC 등록:** 보관함 → `내 FLAC` → `기기에서 FLAC 가져오기`로 `.flac` 파일을 하나 이상 고릅니다. 파일마다 곡 정보 창이 떠 FLAC에서 읽은 제목·가수·앨범·장르·발매 연도·트랙 번호를 확인하고 고친 뒤 `저장`합니다(여러 곡이면 `남은 N곡 그대로 저장`). 등록한 곡은 목록·검색·재생 목록에서 다른 곡과 똑같이 쓰고, 곡의 더보기에서 `곡 정보 수정`·`보관함에서 삭제`를 합니다. 파일은 이 기기에만 두고 서버로 올리지 않습니다.

> **꼭 알아 두세요:** 파일의 소리를 조금도 바꾸지 않고 들으려면 **PC 앱 + 유선 이어폰이나 USB 외장 DAC + 「비트 퍼펙트」 + GAON 음량 100%** 가 필요합니다. 내장 스피커는 운영체제가 형식을 바꾸고, 블루투스는 다시 압축합니다. 연결하는 법과 음량 조절은 [무손실로 듣는 법](docs/LISTENING.md)에 있습니다.

FLAC은 변환 없이 저장하고 손실 없이 디코딩합니다. PC 앱은 설정에서 비트 퍼펙트 출력을 켜면 운영체제 믹서를 거치지 않고 장치로 보내고, 실제 출력 상태를 플레이어에 표시하고, 배지를 누르면 원본 파일 → 해독 → 출력 장치로 이어지는 신호 경로를 보여 줍니다. 새 버전이 나오면 설정의 앱 정보에서 알려 줍니다. 모바일과 웹의 마지막 출력은 운영체제가 처리합니다. 자세한 내용은 [음질](docs/DEVELOPMENT.md#음질)을 참고하세요.

## 기술 스택

![React, TypeScript, Electron, C, pnpm, Jest, GitHub Actions, Python](https://skillicons.dev/icons?i=react,ts,electron,c,pnpm,jest,githubactions,python)

| 구분          | 사용 기술                                                        |
| ------------- | ---------------------------------------------------------------- |
| 앱            | Expo 58, React Native 0.88, React 19, Expo Router, TypeScript    |
| 오디오·파일   | expo-audio, expo-document-picker, expo-file-system               |
| 상태·데이터   | TanStack Query v5, Apollo Client 4(`apollo-link-rest`), Zustand  |
| 로그인·동기화 | Supabase (Auth, Postgres)                                        |
| 스타일        | react-native-unistyles 3                                         |
| PC 앱         | Electron 45, electron-builder, C (miniaudio, Core Audio, WASAPI) |
| 품질          | ESLint, Jest, Storybook 10, Playwright, axe                      |
| 데모 데이터   | Python (numpy, soundfile, Pillow)                                |
| 배포          | GitHub Actions, GitHub Pages                                     |

## 시작하기

Node.js 22(`.nvmrc`), pnpm 12, Python 3이 필요합니다. 네이티브 빌드에는 Xcode 또는 Android Studio가 더 필요합니다.

```bash
nvm use
corepack enable pnpm
pnpm install
pip install numpy soundfile pillow
pnpm media:generate                               # 카탈로그와 FLAC 생성
pnpm media:serve                                  # http://localhost:8787
echo 'EXPO_PUBLIC_MEDIA_BASE_URL=http://localhost:8787' > .env.local
pnpm web                                          # 또는 pnpm ios, pnpm android
```

`.env` 없이도 바로 실행됩니다. 미디어를 만들지 않고 `pnpm install` → `pnpm web`(또는 `pnpm build:web` → `node scripts/serve-web.mjs dist 8081`)만 해도, 공개 미디어에 닿으면 공개 카탈로그를, 인터넷이 없으면 앱에 든 데모 카탈로그(`public/offline-media`)를 보여 줍니다. 로그인 키가 없으면 데모 로그인(이 기기에만 저장)으로 동작합니다. 자세한 내용은 [오프라인 데모](docs/DEVELOPMENT.md#오프라인-데모)를 참고하세요.

| 명령                                                          | 설명                                                                                                                                                                                                            |
| ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm build:web` / `pnpm desktop`                             | 웹 빌드 / 그 빌드를 PC 앱으로 실행                                                                                                                                                                              |
| `pnpm build:desktop`                                          | PC 설치본 빌드                                                                                                                                                                                                  |
| `pnpm build:native` / `test:native <FLAC>...`                 | 비트 퍼펙트 재생기 빌드 / 무손실·곡 이어 붙이기(갭리스) 검사 (clang 필요)                                                                                                                                       |
| `pnpm test:native:device <FLAC> <다음 FLAC> [다른 형식 FLAC]` | 실제 출력 장치에서 독점·갭리스·형식 바꾸기 검사 (소리가 남, 먼저 `build:native`)                                                                                                                                |
| `pnpm check`                                                  | CI와 같은 검사 전체를 같은 순서로 (`CHECK_SKIP=…`, `CHECK_FROM=…`)                                                                                                                                              |
| `pnpm lint` / `typecheck` / `test` / `test:coverage`          | ESLint / 타입 검사 / 단위 테스트 / 커버리지 기준 검사                                                                                                                                                           |
| `pnpm lint:fsd`                                               | Feature-Sliced Design 구조 검사 (Steiger)                                                                                                                                                                       |
| `pnpm test:e2e`                                               | 프로덕션 웹 빌드의 화면·접근성 검사 (먼저 `build:web` 필요)                                                                                                                                                     |
| `pnpm test:offline`                                           | 외부 요청을 모두 막고 데모 카탈로그로 모든 화면·상태·재생과 axe를 넓은 화면·휴대폰에서 검사 (먼저 `build:web` 필요)                                                                                             |
| `pnpm test:pages`                                             | GitHub Pages처럼 `/GAON` 아래에 올린 빌드에서 글꼴 CSS·파일이 200으로 오고 Lato·GaonSans로 그리는지 검사 (먼저 `build:web:pages` 필요)                                                                          |
| `pnpm test:visual`                                            | 시각 회귀(웹·어드민 넓은 화면·휴대폰, Storybook)와 Storybook axe (기준 이미지는 Linux CI 결과물)                                                                                                                |
| `pnpm size` / `lighthouse`                                    | 번들 크기 예산(size-limit) / 웹 Lighthouse CI(결과는 `.lighthouseci/`에만)                                                                                                                                      |
| `pnpm media:snapshot`                                         | `public-media/`에서 앱에 넣을 데모 미디어(`public/offline-media/`)를 다시 만듦                                                                                                                                  |
| `pnpm test:desktop`                                           | 설치본 실행 검사, 네트워크 없이 실행하는 검사 포함 (`GAON_EXECUTABLE` 필요)                                                                                                                                     |
| `pnpm screenshots`                                            | README 화면 다시 찍기 (가상 음원 생성과 `build:web`·`build:admin:demo` 뒤, 앱 13장과 어드민 9장). 기본 포트가 쓰이고 있으면 멈추며 `SCREENSHOT_WEB_PORT`·`SCREENSHOT_MEDIA_PORT`·`SCREENSHOT_ADMIN_PORT`로 바꿈 |
| `pnpm storybook`                                              | Storybook (`http://localhost:6006`)                                                                                                                                                                             |
| `pnpm admin` / `admin:local` / `build:admin:demo` / `test:admin` | 운영 어드민 개발 서버(데모 모드) / 고른 음원을 이 기기에 저장하는 개발 서버 / 공개 데모 빌드(`dist-admin/`) / 데모 빌드 E2E |
| `pnpm lint:css` / `pnpm fonts` | 어드민 CSS 검사(Stylelint) / 화면 글자가 바뀌었을 때 한글 웹 폰트 다시 만들기 |

## 프로젝트 구조

[Feature-Sliced Design](https://feature-sliced.design)을 따릅니다.

```
app/             Expo Router 라우트 (_pages를 다시 내보내기만 합니다)
admin/           운영 어드민 (Vite + React DOM, admin/src는 표준 FSD 층)
electron/        PC 앱 셸 (메인 프로세스, preload, 재생기 연결)
native/          비트 퍼펙트 재생기 (C)
supabase/        로그인·보관함·어드민용 DB 마이그레이션 (선택 기능)
public/          웹 빌드에 그대로 들어가는 파일 (글꼴, 오프라인 데모 미디어)
e2e/             E2E·시각 회귀 테스트, README 화면 촬영
scripts/         데모 미디어 생성, 글꼴 줄이기, 로컬 서버, 검사(check.mjs)
src/
├─ _app/         앱 초기화와 루트 레이아웃
├─ _pages/       화면 (홈, TOP 100, 검색, 보관함, 앨범, 가수, 곡, 플레이리스트, 플레이어, 설정)
├─ widgets/      앱 셸(메뉴·미니 플레이어), 곡 목록
├─ features/     재생, FLAC 가져오기, 오프라인 저장, 좋아요, 플레이리스트 만들기, 보관함 동기화, 테마
├─ entities/     음악 카탈로그, 보관함, 로그인 상태
└─ shared/       UI, 설정(테마 토큰), API 창구, FLAC 파서와 도우미
```

소스에는 신입 프론트엔드 개발자도 따라 읽을 수 있게 쓴 설명 주석이 있습니다([개발 가이드의 코드 주석](docs/DEVELOPMENT.md#코드-주석)).

## 문서

| 문서                                                      | 내용                                                                                                                     |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| [무손실로 듣는 법](docs/LISTENING.md) | 외장 DAC·내장 스피커·블루투스의 차이, 비트 퍼펙트 설정, 음량 조절, 출력 표시의 뜻 |
| [개발 가이드](docs/DEVELOPMENT.md)                        | 환경 변수, 데모 미디어, 운영 어드민, 네이티브 빌드, 음질, 재생, 내 FLAC 등록, 오프라인 저장, 품질 기준                                                              |
| [아키텍처](docs/ARCHITECTURE.md)                          | 구성, 폴더 구조, 데이터 흐름, 재생 구조, 상태와 저장                                                                     |
| [시퀀스 다이어그램](docs/sequence-diagrams.md)            | 비트 퍼펙트 재생(PC 앱), 로그인과 보관함 동기화, 첫 화면과 오프라인 대체, 재생 큐, 오프라인 저장, 어드민 편집에서 앱까지, 새로 고침, 내 FLAC 등록 |
| [디자인 시스템](docs/DESIGN_SYSTEM.md)                    | 앱과 어드민의 색·글자·간격 토큰, 공용 컴포넌트, 접근성 기준                                                              |
| [API](docs/API.md)                                        | 공개 미디어의 `catalog.json` 모양, Supabase 표·함수, PC 앱 IPC                                                           |
| [외부 연동](docs/INTEGRATION.md)                          | 공개 미디어, Supabase, GitHub API·Gist, GitHub Actions                                                                   |
| [로그인과 동기화](docs/auth.md)                           | Supabase와 카카오·Google·GitHub 로그인 설정, 동기화 규칙                                                                 |
| [CI · 배포](docs/ci-deploy.md)                            | GitHub Actions, 공개 미디어, PC 설치본                                                                                   |
| [운영 매뉴얼](docs/RUNBOOK.md)                            | 확인할 곳, 배포·릴리스·로그인 문제의 조치                                                                                |
| [기술 결정](docs/adr/001-expo-electron-static-catalog.md) | Expo + Electron, 정적 카탈로그 구조를 고른 까닭                                                                          |
| [로드맵](ROADMAP.md) · [보안](SECURITY.md)                | 완료한 것과 한계·고도화 후보, 취약점 제보와 비밀값 기준                                                                  |
| [버전 기록](CHANGELOG.md)                                 | 버전별 변경 내용                                                                                                         |

## 웹 폰트

| 글꼴                    | 쓰는 곳                                               | 굵기                         |
| ----------------------- | ----------------------------------------------------- | ---------------------------- |
| Lato                    | 웹·PC 앱 영문·숫자 (제목·본문)                        | 300·400·700                  |
| 함렛                    | 웹·PC 앱 한글 (제목·본문)                             | 300·500·700                  |
| LINE Seed               | 모바일 앱 한글·영문 (제목·본문, KS X 1001로 줄임)     | Thin·Regular·Bold            |
| 나눔고딕코딩(GaonMono)  | 라벨·수치 (웹·PC·모바일)                              | 400                          |
| Josefin Sans · 고운바탕 | 운영 어드민 (영문·숫자 · 한글 제목, 한글 본문은 함렛) | 300·400·500·400 이탤릭 · 400 |

저작자·라이선스·원본은 아래 출처 표에 있습니다. 모두 같은 사이트에서 제공합니다. 함렛은 화면에 쓰는 글자만 담은 작은 파일을 먼저 받고 나머지 글자는 글자 묶음별 조각으로 나눠 그 글자를 쓸 때만 받습니다(`pnpm fonts`). 모바일 앱은 글꼴 하나로 한글과 영문을 함께 그려야 해서 영문이 들어 있는 LINE Seed를 굵기마다 앱에 넣었고, KS X 1001 한글 2,350자만 남겨 굵기마다 3.4MB를 0.56MB로 줄였습니다(`scripts/subset-fonts.py`).

## 출처

| 자료                                                                                  | 저작자                                   | 사용 허락                                                                                                                              | 원본                                                                                                 |
| ------------------------------------------------------------------------------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Diphylleia 글꼴 (CD 라벨)                                                             | The Diphylleia Project Authors(JAMO)     | SIL OFL 1.1                                                                                                                            | [JAMO-TYPEFACE/Diphylleia](https://github.com/JAMO-TYPEFACE/Diphylleia)                              |
| Nanum Myeongjo(나눔명조) 글꼴 (CD 라벨)                                               | NHN(네이버), 디자인 FONTRIX              | SIL OFL 1.1                                                                                                                            | [Google Fonts](https://fonts.google.com/specimen/Nanum+Myeongjo)                                     |
| Nanum Gothic Coding(나눔고딕코딩) 글꼴 (필요한 글자만 남겨 GaonMono로 이름을 바꿔 씀) | NHN(네이버), 디자인 산돌커뮤니케이션     | SIL OFL 1.1                                                                                                                            | [Google Fonts](https://fonts.google.com/specimen/Nanum+Gothic+Coding)                                |
| Lato 글꼴 (웹·PC 앱 영문·숫자)                                                        | Łukasz Dziedzic(tyPoland)                | SIL OFL 1.1                                                                                                                            | [Google Fonts](https://fonts.google.com/specimen/Lato)                                               |
| 함렛(Hahmlet) 글꼴 (웹·PC 앱 한글, 줄인 파일 이름 GaonSans)                           | The Hahmlet Project Authors(Hypertype)   | SIL OFL 1.1                                                                                                                            | [hyper-type/hahmlet](https://github.com/hyper-type/hahmlet)                                          |
| LINE Seed 글꼴 (모바일 앱, 필요한 글자만 남김)                                        | LINE Corporation                         | SIL OFL 1.1                                                                                                                            | [LINE Seed](https://seed.line.me)                                                                    |
| Josefin Sans 글꼴 (어드민 영문·숫자)                                                  | Santiago Orozco                          | SIL OFL 1.1                                                                                                                            | [Google Fonts](https://fonts.google.com/specimen/Josefin+Sans)                                       |
| 고운바탕(Gowun Batang) 글꼴 (어드민 한글 제목)                                        | The Gowun Batang Project Authors(류양희) | SIL OFL 1.1                                                                                                                            | [Google Fonts](https://fonts.google.com/specimen/Gowun+Batang) (@fontsource/gowun-batang의 400 조각) |
| 어드민 디자인 레퍼런스                                                                | Singularity Group B.V.                   | 레이아웃·색·모션 참고(사용 허락), 글꼴 파일은 복사하지 않음                                                                            | [singularitygroup.nl](https://singularitygroup.nl/en/)                                               |
| 어드민 입장 화면 블랙홀 렌더링 코드(`univers3d.js`·`mondes3d.js`)                     | Singularity Group B.V.(CyberNovaLabs.io) | singularitygroup.nl 블랙홀 렌더링 코드, 저작권자 허락을 받아 사용(2026-11). 가져오기 경로만 바꿈(`admin/vendor/singularity/NOTICE.md`) | [singularitygroup.nl](https://singularitygroup.nl/en/)                                               |
| 청음 행사 공간의 장면·움직임·소리 코드와 바탕 그림(`public/event`) | Bo Li | 저작권자 허락을 받아 사용(2026-12). 글과 작품 그림은 GAON의 것으로 바꿈(`public/event/NOTICE.md`) | [bolisound.com](https://bolisound.com/) |
| 청음 행사 한글 글꼴(Noto Sans KR·Noto Serif KR, 필요한 글자만 남김) | Google·Adobe | SIL OFL 1.1 | [Google Fonts](https://fonts.google.com/noto) |
| three.js r170                                                                         | three.js authors                         | MIT                                                                                                                                    | [npm three@0.170.0](https://www.npmjs.com/package/three)                                             |
| Ionicons 아이콘                                                                       | Ionic                                    | MIT                                                                                                                                    | [ionic-team/ionicons](https://github.com/ionic-team/ionicons) (쓰는 아이콘만 남겨 GaonIcons로 씀)    |

음원과 앨범 아트는 코드로 합성했고, 가수·곡·가사·순위는 가상 데이터입니다. 어드민의 별·일식 그림은 CSS·SVG로 직접 그렸고(입장 화면의 블랙홀은 위 표의 렌더링 코드), 데모 사용자 24명(example.com)도 가상 데이터입니다.
