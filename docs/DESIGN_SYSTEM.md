# 디자인 시스템

GAON에는 화면 축마다 디자인이 둘 있습니다. **앱**(모바일·웹 데모·PC 앱)은 데이터 관제 화면 스타일이고, **운영 어드민**은 검은 바탕의 우주 스타일입니다. 둘은 토큰도 구현 방식도 따로입니다.

| | 앱 (`src/`) | 운영 어드민 (`admin/src/`) |
| --- | --- | --- |
| 스타일 방식 | react-native-unistyles 3(`StyleSheet.create`) | 일반 CSS(`admin/src/app/styles/global.css`) |
| 토큰 위치 | `src/shared/config/theme.ts` | `global.css`의 `:root` CSS 변수 |
| 테마 | 라이트·다크(시스템 설정 따르기) | 다크 하나 |
| 공용 UI | `src/shared/ui` | `admin/src/shared/ui` + CSS 클래스 |

## 1. 앱

### 원칙

- 색·간격·모서리는 `theme.ts`의 토큰으로만 씁니다. 화면 코드에 색 값을 직접 적지 않습니다(예외: 로그인 버튼의 서비스 브랜드 색, 대화상자 뒤의 반투명 막).
- 모서리는 굴리지 않습니다(`radius.sm·md·lg`가 모두 0). 원형이 필요한 곳만 `pill`을 씁니다.
- 상태를 색으로만 나타내지 않습니다. 신호색·표시등은 늘 글자나 아이콘과 함께 씁니다.
- 디자인 언어(레퍼런스: The Lobby의 Overwatch): 점 격자 바탕(`DotGrid`), 네 귀퉁이 꺾쇠를 단 가는 테두리 패널(`Panel`), 넓게 띄운 고정폭 라벨, 가늘고 촘촘한 큰 제목과 깜빡이는 커서(`Cursor`), 칸을 나눈 막대 계기(`SegmentMeter`), 상태 표시등(`StatusDot`), `> 라벨` 모양의 명령 버튼.

### 색 토큰

| 토큰 | 라이트 | 다크 | 쓰임 |
| --- | --- | --- | --- |
| `bg` | `#F4F4F5` | `#09090B` | 화면 바탕 |
| `panel` | `#FFFFFF` | `#0F0F12` | 패널·메뉴·입력 칸 바탕 |
| `surface` | `#FAFAFA` | `#141417` | 선택 막대 같은 얕은 면 |
| `surfaceStrong` | `#E4E4E7` | `#1F1F23` | 자리 표시, 계기의 꺼진 칸 |
| `text` | `#09090B` | `#FAFAFA` | 본문 글자 |
| `textMuted` | `#52525B` | `#A1A1AA` | 덜 중요한 글자 |
| `border` | `#D4D4D8` | `#27272A` | 패널을 나누는 가는 선 |
| `rule` | `#71717A` | `#71717A` | 입력 칸·버튼 테두리(바탕과 3:1 이상) |
| `primary` / `onPrimary` | `#09090B` / `#FAFAFA` | `#FAFAFA` / `#09090B` | 채운 버튼과 그 위의 글자 |
| `primaryMuted` | `#E4E4E7` | `#1F1F23` | 재생 중인 줄의 바탕 |
| `signal` | `#03664A` | `#10B981` | 준비됨, Hi-Res |
| `live` | `#B91C1C` | `#EF4444` | 재생 중 표시등 |
| `rankUp` / `rankDown` | `#B91C1C` / `#1D4ED8` | `#F87171` / `#60A5FA` | 순위 상승 / 하락 |
| `danger` | `#B91C1C` | `#F87171` | 오류 글자 |
| `discRim` / `discHub` | `#A9A8A3` / `rgba(150,155,165,.9)` | `#6E6D68` / `rgba(120,124,132,.9)` | 디스크 테두리 / 가운데 허브 |

`stage`(플레이어와 하단 재생 바의 색)는 따로 정하지 않고 위 색에서 만듭니다(`stageOf`): `bg`·`surface`(= `surfaceStrong`)·`text`·`textMuted`·`accent`(= `text`).

PC 앱 창의 바탕색(`electron/main.cjs`의 `backgroundColor`)과 `public/index.html`의 첫 바탕색은 `bg`와 같아야 합니다. 앞의 것은 단위 테스트(`theme.electron.test.ts`)가 확인합니다.

### 초점 표시

- 푸른색을 쓰지 않습니다. 키보드로 옮길 때만 2px 외곽선을 보이고(앱은 `text`, 어드민은 `--couronne`), 마우스나 손가락으로 누르면 숨깁니다.
- 브라우저는 입력 칸을 눌러도 `:focus-visible`로 보므로, 누르면 `<html>`에 `data-pointer`를 붙이고 키보드로 옮기면 뗍니다(앱·PC 앱 `public/index.html`, 어드민 `admin/src/app/main.tsx`). `e2e/focus.spec.ts`·`e2e/focus-admin.spec.ts`가 확인합니다.
- 검색 칸은 안쪽 입력 칸이 아니라 감싼 상자(`role="search"`) 전체에 두릅니다.

### 간격·너비 구간

- 간격 `spacing`: `xs` 4 · `sm` 8 · `md` 12 · `lg` 16 · `xl` 24 · `xxl` 32
- 너비 구간 `breakpoints`: `xs` 0 · `sm` 600 · `md` 900 · `lg` 1200. `md`(900px)부터 상단 메뉴와 하단 플레이어 바를 씁니다(`WIDE_LAYOUT_MIN_WIDTH`).
- 본문 최대 너비 1100px(`Screen`), 누르는 요소의 최소 크기 44×44px.

### 글자

글자는 `AppText`의 `variant`와 `tone`으로 고릅니다.

| variant | 크기 / 줄 높이 | 굵기 | 쓰임 |
| --- | --- | --- | --- |
| `display` | 40/46 (md부터 60/66) | 300, 가는 글꼴 | 앨범·곡 제목 |
| `title` | 30/36 | 300, 가는 글꼴 | 화면 제목 |
| `heading` | 22/28 | 300, 가는 글꼴 | 구역 제목 |
| `subheading` | 15/21 | 500 | 곡 제목 |
| `body` | 15/22 | 300 | 본문 |
| `caption` | 13/18 | 400 | 보조 설명 |
| `label` | 11/16, 고정폭, 대문자, 자간 1.5 | 500 | 항목 이름 |
| `mono` | 13/18, 고정폭 | 400 | 수치, 명령줄 |

tone: `default` · `muted` · `primary` · `onStage` · `onStageMuted` · `danger` · `signal`

| 역할 | 앱(iOS·Android) | 웹·PC 앱 |
| --- | --- | --- |
| 제목·본문(`SANS_FONT`, `sansFont()`) | LINE Seed Thin·Regular·Bold | 영문·숫자 Lato, 한글 함렛(줄인 이름 GaonSans) |
| 라벨·수치(`MONO_FONT`) | Nanum Gothic Coding을 줄인 GaonMono(한글 포함) | GaonMono(라틴 문자만, 한글은 다음 글꼴) |

글꼴 파일을 만드는 방법과 줄이는 기준은 [개발 가이드의 테마](DEVELOPMENT.md#테마)에 있습니다.

### 공용 컴포넌트 (`src/shared/ui`)

| 묶음 | 컴포넌트 |
| --- | --- |
| 틀 | `Screen`(본문 영역), `ScreenHeader`, `Section`, `Panel`·`Corners`, `Rail`, `DotGrid`, `PageFade` |
| 글자·표시 | `AppText`, `MetaRow`, `StatusDot`, `SegmentMeter`, `Cursor`, `Icon`, `VisuallyHidden` |
| 조작 | `AppButton`(primary·secondary·command), `IconButton`, `Chip`, `ChoiceButton`(여러 값 가운데 하나 고르기: 정렬·가수), `Checkbox`, `Slider`, `RefreshButton`(새로 고침, `Refresh.tsx`) |
| 그림 | `Disc`(돌고 기울어지는 디스크), `AlbumArt` |
| 알림·상태 | `LiveRegion`, `FieldError`, `StateView`(불러오는 중·비어 있음·오류), `ConfirmDialog` |
| 접근성 | `SkipLink`(웹·PC 앱), `useMainRegion`, `useLiveReducedMotion` |

- 새로 고침(1.11.0~1.12.0): `useRefresh`가 TanStack Query의 `refetch`를 감싸고, iOS·Android는 `usePullRefresh`의 `RefreshControl`, 웹·PC 앱의 터치는 `WebPull`(64px 넘게 당김, `pullGesture.ts`), 키보드·화면 낭독기·마우스는 `RefreshButton`이 같은 `onRefresh`를 부릅니다. 진행·결과("새로 고치는 중입니다." → "새로 고쳤습니다."/"새로 고치지 못했습니다.")는 `LiveRegion`(`role="status"`)이 알리고 iOS는 `announceForAccessibility`로 직접 읽힙니다. 동작 줄이기에서는 당김 표시가 돌거나 미끄러지지 않습니다.
- 검색 결과의 맞은 글자는 색이 아니라 굵기와 밑줄로 강조합니다(`_pages/search/ui/Highlight`).
- 지금 부르는 가사 줄은 글자색(`onStage`, 나머지는 `onStageMuted`)과 굵기(700)로 강조하고 `aria-current`로 알립니다. 화면은 그 줄을 따라가고, 손으로 스크롤하면 4초 동안 멈춥니다(`_pages/player/ui/LyricsPanel`). 글자 크기는 작게 13·보통 15·크게 22이고 `gaon-player-view`에 남습니다.
- 아이콘은 `Icon`으로만 그립니다. Ionicons에서 쓰는 것만 남긴 글꼴(GaonIcons)이라 새 아이콘은 `scripts/subset-icons.py`에 더합니다.
- 주요 컴포넌트에는 Storybook 스토리가 있습니다(`pnpm storybook`, 상단 도구 모음에서 테마 전환). Storybook은 axe 애드온을 쓰고, CI의 `e2e/storybook.spec.ts`가 모든 스토리를 axe로 검사하고 시각 회귀를 비교합니다.

### 움직임

- 디스크 회전(한 바퀴 9초), 홈 무대의 스프링 넘김, 화면 전환의 흐리기(웹 260ms), 커서 깜빡임(4번 뒤 멈춤).
- 운영체제의 **동작 줄이기**를 켜면 모두 멈추거나 바로 바뀝니다. 사용 중에 바꾼 설정도 `useLiveReducedMotion`이 바로 따릅니다.

## 2. 운영 어드민

레퍼런스는 [singularitygroup.nl](https://singularitygroup.nl/en/)입니다(레이아웃·색·모션 참고, 사용 허락을 받음).

### 토큰 (`:root` CSS 변수)

| 변수 | 값 | 쓰임 |
| --- | --- | --- |
| `--noir` | `#000` | 바탕 |
| `--nacre` / `--nacre-soft` | `#edeae4` / `#e4e0d8` | 본문 글자(진주빛) |
| `--pierre` | `#9e998f` | 보조 글자(돌빛) |
| `--filet` | `#2a2a2a` | 가는 선 |
| `--filet-strong` | `#6f6a62` | 입력 칸 테두리(비텍스트 대비 3:1, 레퍼런스와 다른 점) |
| `--couronne` | `#fff8eb` | 강조하는 밝은 색 |
| `--flare` / `--flare-deep` / `--ember` | `#ff6a1a` / `#c23a00` / `#ffb066` | 불꽃색(경고·강조) |
| `--serif` | Josefin Sans, 고운바탕 … | 제목 |
| `--sans` | Josefin Sans, GaonSans(함렛) … | 본문 |
| `--pad` | 화면 너비에 따라 20~64px | 좌우 여백 |
| `--ease` | `cubic-bezier(0.2, 0.7, 0.1, 1)` | 움직임의 속도 곡선 |
| `--header` | 92px | 머리글 높이(스크롤 여백) |

### 공용 UI (`admin/src/shared/ui`)

- 입력 칸 `TextField`·`TextArea`·`SelectField`: 레이블·도움말·오류를 입력 칸과 잇습니다(`aria-describedby`, 오류가 있을 때만 `aria-invalid`). 폼을 보내는 흐름(검사 → 오류 표시 → 저장)은 `useFormAction`(React `useActionState`)이 맡아, 오류를 칸에 보여 주고 첫 오류 칸으로 초점을 옮기며 보내는 동안 단추를 잠급니다.
- 고르기 칸의 화살표는 `.field select` 한 곳에서 그립니다. 오른쪽 여백은 글자 쪽 안쪽 여백(14px)과 같습니다. 새 `<select>`는 `.field` 안에 둡니다.
- 대화상자 `Sheet`: 네이티브 `<dialog>`의 `showModal`(초점 가두기, Escape, 닫힌 뒤 초점 복귀).
- 알림 `LiveRegion`과 `announce()`: 보이는 토스트와 화면 낭독기용 상태 영역.
- 등장 효과 `Reveal`(0.9초 페이드업), 화면 사이 로딩 `PageLoading`.
- 화면 전환: 메뉴로 화면을 옮기면 본문이 겹쳐 바뀝니다(React `<ViewTransition>`, 브라우저 View Transition API). 같은 화면 안의 변화에는 걸지 않고(`update="none"`), 지원하지 않는 브라우저와 동작 줄이기에서는 바로 바뀝니다.
- 꾸밈 `Starfield`·`Eclipse`(CSS·SVG로 직접 그림), `UniverseBackdrop`(입장 화면의 블랙홀, `admin/vendor/singularity`의 렌더링 코드를 iframe으로 띄움. WebGL2가 없거나 동작 줄이기면 정지 이미지).
- 단추·배지·표는 CSS 클래스로 씁니다: `solid-button`·`ghost-button`·`line-button`, `badge`(`data-state`로 모양이 달라짐), `table-wrap`, `stats`·`stat`, `toolbar`, `field`.

### 접근성

- 표는 `caption`과 `scope`를 달고, 넓은 표는 키보드로 스크롤할 수 있는 이름 붙은 영역 안에 둡니다.
- 줄마다 반복되는 단추(수정·숨김·위로·아래로)는 숨긴 글자로 이름에 항목 제목을 붙입니다.
- 배지는 색과 함께 모양(채운 원·마름모·빈 원)과 글자로 상태를 알립니다.
- 검사: ESLint `eslint-plugin-jsx-a11y` recommended, `e2e/admin.spec.ts`의 axe, 시각 회귀.
