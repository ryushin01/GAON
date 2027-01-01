# 아키텍처

## 구성

- 모바일 앱(iOS·Android)과 웹 데모: Expo SDK 58(expo-router, expo-audio), React Native 0.88 + React Native Web, React 19, TypeScript, Unistyles, TanStack Query, Apollo Client(`apollo-link-rest`), Zustand.
- PC 앱: 웹 빌드를 Electron 45가 띄우고, 비트 퍼펙트 재생기는 C 코드(`native/gaon-audio`, macOS Core Audio HAL·Windows WASAPI 독점)입니다.
- 운영 어드민: `admin/`(Vite + React DOM)이 앱과 같은 `package.json`의 라이브러리를 쓰되 따로 빌드합니다.
- 백엔드는 없습니다. 앱은 공개 미디어(`https://ryushin01.github.io/GAON/media`)의 정적 `catalog.json`과 FLAC을 받습니다. 로그인·보관함 동기화만 선택적으로 Supabase를 씁니다(`docs/auth.md`).

## 폴더 구조(Feature-Sliced Design)

- 앱: Expo Router의 `app/`와 겹치지 않게 층 이름을 바꿨습니다. `src/_app → _pages → widgets → features → entities → shared`. 슬라이스는 공개 API(`index.ts`)로만 가져오고 `pnpm lint:fsd`(Steiger, `steiger.config.ts`)가 검사합니다.
- 어드민: 표준 층 이름(`admin/src/app·pages·widgets·features·entities·shared`), `@admin/*`로 가져옵니다.
- 재생 엔진은 `features/player/model/engine.ts`이고 큐를 바꾸는 작업은 `serial` 줄을 거칩니다.

## 데이터 흐름

1. 앱은 카탈로그를 받지 못하면(요청 실패·오류 응답·8초 시간 초과·형식 오류) `public/offline-media/` 스냅숏으로 넘어가고 "오프라인 데모" 안내(`role="status"`)를 띄웁니다.
   카탈로그를 다시 받는 새로 고침은 당김(iOS·Android `RefreshControl`, 웹·PC 앱 터치 `WebPull`)과 버튼(`RefreshButton`)이 같은 `useRefresh`(TanStack Query `refetch`)를 부릅니다([시퀀스 다이어그램 7](sequence-diagrams.md#7-새로-고침당김버튼)).
2. 어드민은 카탈로그를 고쳐 게시본(`catalog_publications`)을 남기고, `deploy-media.yml`이 마지막 게시본으로 공개 미디어의 `catalog.json`을 다시 만듭니다(`docs/DEVELOPMENT.md`의 "카탈로그 반영 구조").
3. 어드민 화면 코드는 `shared/api/repository.ts`의 같은 창구만 쓰고, 데모(브라우저 저장소)와 Supabase 구현이 갈아 끼워집니다. 바깥 값(저장소, DB 응답, 폼)은 zod로 검사합니다.

## 재생 구조

- 화면은 엔진의 함수(`playTracks`, `next`, `toggleShuffle` 등)만 부르고, 상태는 `usePlayerStore`에서 필요한 값만 골라 구독합니다. 재생 위치처럼 자주 바뀌는 값이 화면 전체를 다시 그리지 않게 합니다.
- 엔진은 재생기를 `PlaylistLike`라는 같은 모양으로 다룹니다. 웹·모바일은 expo-audio의 재생 목록, PC 앱의 독점 출력은 `createNativePlaylist`(`nativePlaylist.ts`)가 C 재생기를 같은 모양으로 감쌉니다.
- 큐를 바꾸는 작업(새 큐, 셔플, 더하기·빼기, 순서 바꾸기, 바로 다음에 끼워 넣기 `playNext`)은 한 줄(`serial`)로 세워 하나씩 실행하고, 번호표(`request`·`stops`·`loads`)로 늦게 끝난 옛 작업을 버립니다. 그림은 [시퀀스 다이어그램 4](sequence-diagrams.md#4-곡-고르기와-재생-큐)에 있습니다.
- PC 앱의 음악 폴더는 메인 프로세스(`electron/music-folder.cjs`)가 읽어 찾은 곡만 알리고, `features/import-local`이 가져온 내 FLAC과 합쳐 보관함에 올립니다. 음원은 읽기만 하고, 앱에서 맞춘 가사만 곡 옆에 `.lrc`로 씁니다([개발 가이드](DEVELOPMENT.md#음악-폴더-pc-앱)).
- 청음 행사(`src/_pages/event`)는 들어갈 때만 `public/event/`의 코드를 받아, iframe 없이 한 문서 안에서 3D 공간을 돌립니다. 듣던 곡은 나올 때까지 멈춰 둡니다([개발 가이드](DEVELOPMENT.md#청음-행사), [레퍼런스와 견준 표](EVENT-REFERENCE.md)).
- 내 FLAC은 `features/import-local`이 파일을 고르고 `shared/lib/flac`의 파서로 메타데이터를 읽어, 곡 정보 창에서 확인·수정한 뒤 기기 저장소(`entities/library`)에 등록합니다. 파일은 기기 밖으로 나가지 않습니다([개발 가이드](DEVELOPMENT.md#내-flac-등록), [시퀀스 다이어그램 8](sequence-diagrams.md#8-내-flac-등록)).
- PC 앱의 화면과 재생기 사이는 `electron/preload.cjs`가 내준 통로만 씁니다([API 3절](API.md#3-pc-앱-ipc-preload-브리지)).

## 상태와 저장

| 스토어(zustand) | 위치 | 담는 것 | 기기에 저장 |
| --- | --- | --- | --- |
| `usePlayerStore` | `features/player` | 큐, 지금 곡, 반복·셔플, 재생 상태, 출력 상태 | 큐·설정만(재생 위치는 저장하지 않음) |
| `useLibraryStore` | `entities/library` | 좋아요, 최근 재생, 곡별 들은 횟수(이 기기만), 플레이리스트, 내 FLAC·오프라인 저장한 곡 정보, 음악 폴더 곡의 고친 정보(폴더의 곡 목록은 저장하지 않음), 지울 파일 목록 | 예 |
| `useSessionStore` | `entities/session` | 지금 로그인(Supabase·데모·소유자) | 데모·소유자 표시만(소유자 토큰은 암호화 저장소) |
| `useThemeStore` | `features/change-theme` | 고른 테마 | 예 |
| `useNavSlot` | `shared/ui` | 화면이 상단 메뉴에 맡긴 버튼, 인트로 진행 여부 | 아니요 |

- 서버에서 받는 값(카탈로그, 최신 Release)은 TanStack Query가 캐시하고, 요청은 Apollo Client(RestLink)로 보냅니다. Apollo의 캐시는 쓰지 않습니다(`no-cache`).
- 곡 파일과 앨범 아트는 앱에서는 문서 폴더, 웹·PC 앱에서는 IndexedDB에 둡니다. 같은 이름의 파일 두 개(`localStorage.ts`·`localStorage.web.ts`)가 같은 함수를 내보내고 번들러가 플랫폼에 맞는 쪽을 고릅니다.

## 첫 묶음을 가볍게

처음 받는 묶음에 넣지 않고 처음 쓸 때 받는 것: Apollo Client와 GraphQL 파서(첫 요청 때), Supabase SDK(키가 있는 빌드에서 로그인이 필요할 때), ky(오프라인 저장·PC 앱 독점 재생 때), 어드민의 각 화면(`React.lazy`)과 입장 화면의 3D 배경(iframe). 예산은 `.size-limit.cjs`가 지킵니다.

## 주요 설계 결정

`docs/adr/`를 봅니다. 재생·음질·오프라인 저장의 세부는 `docs/DEVELOPMENT.md`에, 저장소가 정의한 주소와 모양(공개 미디어·Supabase·PC 앱 IPC)은 `docs/API.md`에, 흐름 그림은 `docs/sequence-diagrams.md`에 있습니다.
