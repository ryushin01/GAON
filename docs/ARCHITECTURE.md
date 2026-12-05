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
2. 어드민은 카탈로그를 고쳐 게시본(`catalog_publications`)을 남기고, `deploy-media.yml`이 마지막 게시본으로 공개 미디어의 `catalog.json`을 다시 만듭니다(`docs/development.md`의 "카탈로그 반영 구조").
3. 어드민 화면 코드는 `shared/api/repository.ts`의 같은 창구만 쓰고, 데모(브라우저 저장소)와 Supabase 구현이 갈아 끼워집니다. 바깥 값(저장소, DB 응답, 폼)은 zod로 검사합니다.

## 주요 설계 결정

`docs/adr/`를 봅니다. 재생·음질·오프라인 저장의 세부는 `docs/development.md`에 있습니다.
