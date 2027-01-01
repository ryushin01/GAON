# 개발 가이드

**바로 가기:** [환경 변수](#환경-변수) · [데모 미디어](#데모-미디어) · [오프라인 데모](#오프라인-데모) · [운영 어드민](#운영-어드민) · [네이티브 빌드](#네이티브-빌드) · [화면 이동](#화면-이동) · [음질](#음질) · [재생](#재생) · [음악 폴더 (PC 앱)](#음악-폴더-pc-앱) · [내 FLAC 등록](#내-flac-등록) · [가사 맞추기](#가사-맞추기) · [오프라인 저장](#오프라인-저장) · [PC 앱 보안](#pc-앱-보안) · [웹 보안 메타](#웹-보안-메타) · [테마](#테마) · [아이콘](#아이콘) · [첫 화면 성능](#첫-화면-성능) · [의존성 갱신](#의존성-갱신-dependabot) · [품질 기준](#품질-기준) · [코드 주석](#코드-주석) · [자주 겪는 문제](#자주-겪는-문제)

## 환경 변수

| 이름 | 설명 |
|---|---|
| `EXPO_PUBLIC_MEDIA_BASE_URL` | 카탈로그와 FLAC을 받을 주소입니다. 비워 두면 공개 주소 `https://ryushin01.github.io/GAON/media`를 씁니다. 빌드할 때 번들에 들어갑니다. |

로컬 미디어 서버를 쓸 때만 `.env.local`에 `http://localhost:8787`을 지정합니다. 환경 변수가 하나도 없어도 `pnpm web`, `pnpm build:web`, `pnpm desktop`이 그대로 동작합니다(공개 미디어 또는 [오프라인 데모](#오프라인-데모), 데모 로그인).

## 데모 미디어

`scripts/generate-media.py`가 가상의 카탈로그와 앨범 아트, CD 윗면 라벨, 24bit FLAC을 합성해 `public-media/`에 만듭니다.

카탈로그는 가상 가수 85명·앨범 100장·곡 345곡입니다. 처음 34장(`ALBUMS`, `build_generated_albums`)에 `scripts/catalog_more.py`의 가수 50명·앨범 66장을 더했습니다. 장르(발라드·록·힙합·R&B·재즈·클래식·일렉트로닉·인디·OST·포크·시티팝·댄스·로파이·신스팝·앰비언트), 앨범 형태(정규·미니·싱글·OST·라이브), 발매 연도(2008~2026)가 고르게 섞이고, 이름·제목·가사는 모두 새로 지었습니다(실존 가수·곡·가사를 쓰지 않음). 넓힌 앨범은 따로 씨앗을 써서 처음 34장의 순위(홈 TOP 12)·가사·좋아요가 예전과 같습니다.

곡 길이: 처음 6장(손으로 정한 앨범)은 30초, 생성 앨범은 9초입니다. 곡이 늘어도 공개 미디어(GitHub Pages 한도 1GB)가 약 650MB로 예전(약 660MB)과 비슷합니다. 모두 24bit, 88.2·96·192kHz입니다. 장르마다 화음 진행·음색·북소리를 다르게 합성합니다.

앨범 커버(`art/*.jpg`)는 `scripts/cover_art.py`가 장르·분위기에 맞춰 그립니다(발라드의 빛망울·수채·달, 록의 사선·균열, 힙합의 망점·붓 자국, R&B의 물결·빛의 구, 재즈의 색면·타일, 클래식의 대리석·아치·오선, 일렉트로닉의 격자·이퀄라이저, 인디의 리소그래프·콜라주, OST의 능선·도시·달 등). 앨범마다 색(장르 색 범위 안에서 앨범마다 다름)과 씨앗·변형이 달라 같은 그림이 없습니다. 디스크를 따로 디자인한 「빛」은 커버도 같은 블랙홀 그림입니다.

CD 라벨(`disc/*.webp`)은 `scripts/disc_labels.py`가 실제 CD 구조(테두리, 인쇄 면, 미러 밴드의 품번, 투명 허브)를 따라 그립니다. 디자인은 장르별로 실제 음반에서 널리 쓰는 방식(흑백 미니멀, 별색 실크 인쇄, 은색 노출, 바이닐 모양, 커버 전면, 동심원, 사선 분할, 둥근 글자 띠)에서 고르고, 특정 음반의 디자인을 옮기지 않습니다. 유신의 「빛」은 흑백 블랙홀로 따로 정했습니다(`OVERRIDES`). 앱의 디스크는 라벨을, 정사각형 커버는 `art/`를 씁니다. 용량이 커서(약 650MB) 저장소에는 올리지 않습니다.

- 곡 345곡 중 100곡이 TOP 100에 들어갑니다. 처음 34장의 곡은 예전 순서를 지키고(1~12위 그대로), 넓힌 카탈로그의 곡 44곡을 13위부터 사이사이에 넣어 여러 장르가 섞입니다.
- 차트 1위는 유신의 「빛 (The Light)」로 고정합니다. 유신은 싱어송라이터이므로 곡마다 작사·작곡을 유신으로 표기합니다.
- `pnpm media:serve`는 재생 위치 이동에 필요한 Range 요청을 지원합니다.

## 오프라인 데모

포트폴리오 화면이 인터넷이나 공개 미디어 서버 상태에 따라 비지 않도록, 카탈로그를 받지 못하면 앱에 든 데모 카탈로그로 넘어갑니다.

| 외부 의존 | 끊겼을 때 |
|---|---|
| 공개 미디어(`https://ryushin01.github.io/GAON/media`, 카탈로그·앨범 아트·디스크 라벨·FLAC) | 요청 실패, 오류 응답, 8초 시간 초과, 형식 오류면 `public/offline-media`의 스냅숏을 씁니다. 화면 위 `role="status"` 영역에 「오프라인 데모」를 알립니다. 1분이 지나면 화면을 옮길 때 공개 미디어에 다시 붙어 봅니다. |
| Supabase 로그인·보관함 동기화 | 키가 없는 빌드(지금 공개 데모, `.env` 없는 로컬)는 데모 로그인으로 이 기기에만 저장합니다. 실제 소셜 로그인은 연결이 필요합니다. |
| GitHub API(소유자 Gist 동기화, PC 앱 새 버전 확인) | 새 버전 확인은 실패하면 알리지 않고 넘어갑니다. 소유자 동기화는 연결이 필요하며, 보관함은 이 기기에 남습니다. |
| 글꼴·아이콘 | 모두 `public/fonts`와 앱 번들에 들어 있습니다(CDN 없음). |
| 앱에 없는 곡 재생 | 데모 곡(「빛」 1·2번) 밖의 곡은 파일을 받지 못하면 멈춘 채 두지 않고 「곡을 불러오지 못했습니다. 인터넷 연결을 확인해 주세요.」를 `role="alert"`로 알립니다(웹·PC 앱 기본 재생기. 비트 퍼펙트 재생기는 자체 오류를 알림). |
| 운영 어드민 | 공개 데모는 DB 없이 앱에 든 카탈로그로 돕니다. `.env`·Supabase 키 없이 빌드·실행해도(`pnpm build:admin`, `pnpm admin`) 데모 모드로 들어가 모든 화면이 뜹니다. |
| 분석·오류 수집 | 쓰지 않습니다. |

- 스냅숏: `catalog.json`(곡 345곡 전체), `art/`·`disc/`(앨범 100장 모두, 생성기가 만든 720px 작은 그림 `public-media/offline/`을 써서 약 8MB), 그리고 「빛 (The Light)」의 1·2번 곡 FLAC(96kHz/24bit 원본, 합계 약 11MB). 음원 전체(약 650MB)는 넣지 않습니다. 앱에 든 데모 미디어는 모두 약 20MB입니다. 앱에 든 곡은 같은 앨범·같은 형식이라 PC 앱의 갭리스 이어 재생도 오프라인에서 확인할 수 있습니다. 나머지 곡은 공개 미디어 주소를 그대로 써서, 연결이 돌아오면 재생됩니다.
- 웹·PC 앱은 빌드의 `/offline-media/`(Pages는 `/GAON/offline-media/`)에서 읽습니다. iOS·Android 앱은 카탈로그만 번들에 넣고 그림·음원은 공개 미디어 주소를 씁니다(한 번 본 그림은 캐시에 남음).
- PC 앱의 비트 퍼펙트 재생기는 앱에 든 곡을 화면이 읽어 넘깁니다(`prepareBytes`). 재생기가 직접 받는 주소 목록(`electron/native-audio.cjs`)은 늘리지 않습니다.
- 데모 미디어를 다시 만들면(`scripts/generate-media.py`를 바꾼 경우) `pnpm media:generate && pnpm media:snapshot`으로 스냅숏도 다시 만듭니다.
- 검사(모두 CI에 포함):
  - `pnpm test:offline`(`e2e/offline.spec.ts`): Playwright가 웹 빌드 주소 밖의 요청을 모두 막은 채 모든 화면(홈·TOP 100·앨범·가수·곡 정보·보관함 5개 탭·검색 결과와 결과 없음·설정·플레이리스트·없는 주소·플레이어)과 상태(데모 곡 재생, 앱에 없는 곡의 불러오기 실패 알림, 데모 로그인, 다크 테마)를 넓은 화면·휴대폰에서 보고, 커버·CD 라벨·글꼴이 그려졌는지와 axe 위반을 봅니다.
  - `pnpm test:pages`: 같은 검사를 GitHub Pages와 같은 `/GAON` 하위 경로 빌드에서 돌립니다(배포본에서 공개 미디어·GitHub API가 끊긴 경우).
  - `pnpm test:admin`: 어드민 주소 밖의 요청을 모두 막고 모든 화면을 봅니다.
  - `pnpm test:desktop`: 설치본을 호스트 이름을 찾지 못하게 하고 닿지 않는 프록시로 실행해 데모 카탈로그로 모든 화면·커버·CD 라벨·글꼴과 데모 곡 재생을 봅니다.

## 운영 어드민

`admin/`은 음악 카탈로그·TOP 100·사용자 보관함 동기화·재생·좋아요 지표를 관리하는 웹 앱입니다. 앱(Expo)과 따로 Vite + React DOM으로 빌드하고, 같은 패키지(`package.json`)의 React·TanStack Query·Zustand·Supabase·zod를 씁니다. 층은 표준 FSD 이름(`app`·`pages`·`widgets`·`features`·`entities`·`shared`)이고 `pnpm lint:fsd`가 `admin/src`도 검사합니다.

```bash
pnpm admin                 # 개발 서버(공개 데모와 같은 모드, 음원은 저장하지 않음)
pnpm admin:local           # 개발 서버(고른 음원을 이 기기에 저장, http://localhost:5174)
pnpm build:admin           # 일반 빌드. Supabase 키가 없으면 데모 모드로 빌드됨
pnpm build:admin:demo      # 공개 데모 빌드(/GAON/admin/, dist-admin/)
pnpm test:admin            # 데모 빌드 E2E(넓은 화면·휴대폰, axe, 인터넷 차단)와 음원 저장 E2E(admin-local)
```

### 데모 모드와 운영 모드

| | 데모(`ADMIN_DEMO=1`이거나 Supabase 키가 없는 빌드, 공개 데모) | 운영(키가 있고 `ADMIN_DEMO` 없음) |
|---|---|---|
| 들어가기 | 「관리자로 둘러보기」 | Supabase 이메일·비밀번호 로그인 + `public.admins`에 든 계정만(`admin_is_admin()`) |
| 데이터 | 앱에 든 카탈로그(`public/offline-media/catalog.json`, 빌드에 들어감)와 가상 사용자 24명. 이 브라우저 localStorage(`gaon-admin-demo`)에만 저장, 「데모 데이터 초기화」로 처음 상태 | Supabase 표(RLS로 관리자만 읽고 씀) |
| 환경 변수 | 없음(DB 접속 정보를 넣지 않음) | `EXPO_PUBLIC_SUPABASE_URL`·`EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`(공개용 키만) |

화면 코드는 `shared/api/repository.ts`의 같은 창구만 쓰고, 데모(`demoRepository.ts`)와 Supabase(`supabaseRepository.ts`, 데모가 아닐 때만 따로 받는 묶음) 구현이 갈아 끼워집니다. 바깥에서 온 값(localStorage, DB 응답, 폼)은 모두 zod로 검사합니다. 인터넷이 없어도 글꼴(Cormorant·Jost·고운바탕·함렛)과 앨범 아트가 어드민 빌드에 들어 있어 내용과 함께 뜹니다.

### 곡 폼의 음원 파일

카탈로그의 `곡 추가`·`수정` 창 맨 위 「음원 파일(FLAC)」에서 `.flac`을 고르면, 앱과 같은 파서(`admin/src/shared/lib/flac.ts`가 `src/shared/lib/flac`을 다시 내보냄)로 메타데이터를 읽어 곡 ID(추가할 때만, 파일 이름에서)·제목·가수·장르·트랙 번호·앨범(같은 이름이 있을 때)·음원 경로(추가할 때만)·길이·샘플레이트·비트 깊이·채널·파일 크기를 채웁니다(`pages/catalog/model/flacFields.ts`). 운영자가 확인하고 장르 등을 고친 뒤 저장합니다. 장르 칸은 기존 장르를 `datalist`로 보여 줍니다.

- FLAC이 아니거나 카탈로그가 받지 않는 음질(16·24bit, 44.1~192kHz 밖)이면 칸을 건드리지 않고 파일 칸에 오류를 이어 알립니다.
- **이 기기에만 저장(2026-12-25 대표 결정):** 저장을 누르면 곡 정보를 저장한 뒤 파일을 이 브라우저의 IndexedDB에 둡니다(`shared/lib/localAudio.ts`, 앱의 `localStorage.web.ts`를 그대로 씀). 목록과 창에서 `듣기`, 다른 파일로 바꾸기, `음원 빼기`(저장을 눌러야 지움)가 됩니다. 파일을 서버로 보내는 코드는 없습니다.
- **어디서 저장되나:** `ADMIN_DEMO=1`이 아닌 어드민(`pnpm admin:local`, 운영 빌드)만 저장합니다(`KEEP_AUDIO`). 공개 데모는 읽고 들어 보는 데까지만 하고 저장하지 않는다고 알립니다. 브라우저 저장소는 주소와 포트마다 따로라 `admin:local`은 포트를 고정합니다.
- **앱과 겹치지 않게:** 어드민과 앱 웹이 같은 주소에 있으면 저장소도 하나라, 열쇠에 `admin:`을 붙여 앱이 저장한 곡을 덮거나 지우지 않습니다. 앱은 이 음원을 듣지 않습니다. 앱에서 들으려면 PC 앱의 음악 폴더에 넣습니다.
- **한도와 오류:** 500MB까지 받습니다. 남은 공간이 모자라면 곡 정보만 저장하고 창을 열어 둔 채 파일 칸에 알리며, 전에 있던 음원은 남습니다.
- **게시:** 게시본에는 파일이 들어가지 않습니다. 이 기기에만 음원이 있는 곡을 게시 단추 앞에서 알리고, 수정할 때는 음원 경로를 바꾸지 않아 이미 공개된 음원을 계속 가리킵니다.

### 카탈로그 반영 구조

앱은 지금처럼 공개 미디어의 정적 `catalog.json`만 읽습니다(오프라인 데모 대체도 그대로). 어드민은 그 파일을 만드는 쪽입니다.

1. **편집:** 어드민이 `catalog_items`(가수·앨범·곡 한 줄씩, `data`는 catalog.json 항목 모양, `hidden`)와 `chart_entries`(1~100위)를 고칩니다. 처음에는 「앱에 든 카탈로그 가져오기」(`importSeed`)로 채웁니다.
2. **게시:** 게시 화면이 `buildPublicCatalog`(숨김 제외, 앨범 정보 맞춤, 순위·변동 계산)로 catalog.json을 만들어 `admin_publish_catalog`로 `catalog_publications`에 남깁니다. 게시본은 공개 카탈로그라 누구나 읽을 수 있습니다.
3. **배포:** `deploy-media.yml`이 `generate-media.py` 뒤에 `scripts/catalog-publication.mjs apply site/media`로 마지막 게시본을 받아 zod로 검사하고, 공개 미디어에 없는 음원·그림을 가리키는 곡·앨범은 빼고 `catalog.json`을 바꿉니다(`publication` 번호를 남김). 6시간마다 도는 예약 실행은 새 게시본이 있을 때만 배포합니다.

이렇게 정한 까닭: 앱(모바일·PC·웹)과 오프라인 대체를 바꾸지 않고, 서버 없는 정적 배포(Pages)를 유지하며, 새 비밀값 없이 공개용 키로만 게시본을 읽을 수 있기 때문입니다. 음원은 지금처럼 생성기가 만들므로, 새 곡은 공개 미디어에 있는 FLAC 경로(`audio/…flac`)를 가리켜야 반영됩니다.

### 운영 Supabase에 적용하기

`supabase-migrate.yml`이 `main`에 들어온 마이그레이션 중 운영 DB에 아직 없는 것만 `supabase db push`로 올립니다. 켜려면 [Supabase 액세스 토큰](https://supabase.com/dashboard/account/tokens)을 저장소 비밀값 `SUPABASE_ACCESS_TOKEN`에, 프로젝트 ref(`https://<ref>.supabase.co`의 `<ref>`)를 저장소 변수 `SUPABASE_PROJECT_REF`에 둡니다. 둘이 없으면 워크플로는 건너뜁니다(지금 공개 데모).

- 처음 켜기 전에 SQL Editor로 이미 실행한 마이그레이션이 있으면, 다시 실행되지 않게 적용 기록을 맞춥니다: `supabase migration repair --status applied 20261110000000 20261127000000 --remote=<ref>`.
- 수동 실행은 기본이 미리 보기(`dry_run`)라 올릴 목록만 보여 줍니다. 처음에는 미리 보기로 목록을 확인합니다.

워크플로를 켜기 전이거나 손으로 올릴 때는 [로그인](auth.md)과 같이 SQL Editor에서 실행합니다. 운영으로 쓰려면:

1. SQL Editor에서 `supabase/migrations/20261127000000_admin.sql`을 실행합니다(보관함 표 `20261110000000_libraries.sql` 뒤).
2. 관리자 계정을 등록합니다: `insert into public.admins (user_id) values ('<auth.users의 id>');`
3. 저장소 변수 `SUPABASE_URL`·`SUPABASE_PUBLISHABLE_KEY`를 두고, 운영 어드민은 `EXPO_PUBLIC_SUPABASE_*`를 넣어 `ADMIN_DEMO` 없이 빌드합니다(공개 데모 배포는 계속 데모 모드).

## 네이티브 빌드

`ios/`와 `android/`는 `expo prebuild`로 만드는 폴더이고 저장소에 올리지 않습니다. 네이티브 설정(아이콘·스플래시·권한·플러그인)은 `app.json`에서 바꿉니다.

`expo run:ios`·`expo run:android`는 이 폴더가 없을 때만 prebuild를 하고, 이미 있으면 `app.json`이 바뀌어도 다시 반영하지 않습니다. 그래서 0.8.1에서 아이콘·스플래시를 바꾼 뒤에도 로컬 빌드에는 예전 아이콘이 남았습니다. `pnpm ios`·`pnpm android`는 빌드 전에 `expo prebuild --no-clean`으로 지금 폴더에 설정을 다시 적용합니다(pod install은 `expo run:ios`가 함). Pods·빌드 캐시는 남지만, 아이콘·스플래시·권한·Info.plist처럼 설정에서 만드는 부분은 `app.json` 기준으로 다시 쓰므로 그 부분을 손으로 고친 내용은 덮어씁니다. `expo run:*`을 직접 쓸 때도 먼저 `pnpm exec expo prebuild --no-clean`을 실행합니다.

`--no-clean`은 뺀 설정을 되돌리지 않습니다. 예를 들어 끈 권한이 매니페스트에 남을 수 있습니다. 설정을 빼거나 끈 뒤에는 `--no-clean` 없이 `pnpm exec expo prebuild`를 실행해 폴더를 새로 만듭니다(Expo CLI 58의 기본은 폴더를 지우고 새로 만드는 clean 모드). 이때 `--platform`을 주면 그 플랫폼 폴더만, 빼면 `ios/`·`android/`를 모두 지우므로 Pods·빌드 캐시와 손으로 고친 파일도 사라집니다. 남길 파일은 먼저 옮겨 둡니다. 또 `expo run:ios`는 `Pods/`·`Podfile.lock`이 없거나 `package.json`의 의존성이 바뀌었을 때만 pod install을 하므로, 플러그인의 Pod 설정처럼 `Podfile`만 바뀌는 설정을 고친 뒤에는 `pnpm exec expo prebuild --platform ios --no-clean --no-install`로 `Podfile`을 먼저 다시 만들고 `cd ios && pod install`을 실행합니다.

```bash
pnpm ios --configuration Release
pnpm android --variant release   # JDK 21 필요(Android Studio에 들어 있는 JDK 25로도 빌드됨, 2026-11-20 확인)
```

Android 에뮬레이터에서 로컬 미디어 서버를 쓰려면 `adb reverse tcp:8787 tcp:8787`을 먼저 실행합니다. Android Release 빌드는 평문 HTTP를 막으므로, 로컬 서버로 검사할 때는 Debug 빌드를 쓰거나 `android/app/src/release/AndroidManifest.xml`에 `usesCleartextTraffic`을 임시로 켭니다. 공개 주소는 HTTPS라 이 설정이 필요 없습니다.

## 화면 이동

탭과 상세 화면은 모두 `app/(tabs)`의 `Stack` 하나로 이동합니다. `Tabs`의 숨김 탭(`href: null`)으로 상세 화면을 두면 웹에서 경로가 홈으로 풀리는 문제가 있어 쓰지 않습니다. 하단 탭과 상단 메뉴는 `widgets/app-shell`에 직접 구현했습니다.

이전 화면은 숨겨진 채 DOM에 남습니다. 그래서 `Screen`은 현재 화면에만 `id="main"`을 달아 본문 바로가기 대상을 하나로 유지합니다.

## 음질

### 기본 출력

2026-11-07에 Chromium(웹과 PC 앱이 쓰는 엔진)에서 24bit/192kHz 파일로 측정했습니다.

| 단계 | 결과 |
|---|---|
| 앱에 저장한 파일 | SHA-256이 원본과 같음 |
| 디코딩한 PCM (192kHz 그대로) | MD5가 FLAC 헤더에 기록된 원본 PCM의 MD5와 같음 |
| 출력 (시험 환경의 장치 샘플레이트 48kHz) | 재생할 때 Chromium이 48kHz로 재샘플링함 |

iOS(AVPlayer)와 Android(ExoPlayer)도 일반 재생 경로라 운영체제의 믹서를 거칩니다. 이 두 플랫폼은 위와 같은 측정을 하지 않았습니다. 블루투스는 전송 코덱에 따라 다시 압축될 수 있습니다.

### 비트 퍼펙트 출력 (PC 앱)

설정의 **비트 퍼펙트** 를 켜면 `native/gaon-audio` 재생기가 Chromium 대신 소리를 냅니다. Electron 메인 프로세스가 재생기를 실행하고 `electron/preload.cjs`로 화면과 잇습니다.

| 운영체제 | 방식 |
|---|---|
| macOS | 기본 출력 장치의 샘플레이트를 곡에 맞춘 뒤 Core Audio HAL에 직접 씁니다. 음량을 바꿀 수 있는 장치는 음량 키가 듣게 쥐지 않고(1.18.0, 다른 앱의 소리가 섞일 수 있음), 음량 조절이 없는 장치만 hog 모드로 쥡니다. 내장 스피커(data source `ispk`)는 스스로 가공하므로 비트 퍼펙트로 표시하지 않습니다. 멈추거나 끝나면 원래 샘플레이트로 되돌립니다. |
| Windows | 곡의 샘플레이트와 비트 수로 WASAPI 독점 모드를 직접 엽니다(`native/gaon-audio/wasapi.inc.h`). miniaudio는 장치의 기본 형식으로만 열기 때문에 쓰지 않습니다. 장치가 형식을 받지 않거나 독점이 꺼져 있으면 공유 모드로 재생하고 이유를 표시합니다. |

재생기는 조건이 모두 맞을 때만 `bitPerfect: true`를 보고하고, 플레이어 화면은 그 값을 그대로 보여 줍니다. 장치가 샘플레이트를 지원하지 않거나 다른 앱이 쥐고 있으면 공유 모드로 재생하고 이유를 표시합니다.

| 검증 | 방법 | 범위 |
|---|---|---|
| 무손실 변환 | `pnpm test:native <FLAC>`: 장치 버퍼를 PCM으로 되돌려 FLAC 헤더의 MD5와 비교 | CI에서 macOS, Windows, Linux |
| 곡 이어 붙이기 | `pnpm test:native <FLAC> <다음 FLAC>`: 형식이 같으면 이어 붙인 PCM의 두 곡이 각각 원본 MD5와 같고 길이가 정확히 두 곡의 합인지(경계에서 샘플을 더하거나 빠뜨리지 않음), 다르면 이어 붙이지 않는지 비교 | CI에서 macOS, Windows, Linux |
| 재생기 스레드 | `pnpm test:native:smoke <FLAC> <다음 FLAC>`: 실제 출력이 없어도 충돌하지 않는지, 시험 출력에서 다음 곡으로 넘어가기(advanced), 이어 붙인 곡 버리기, 멈춤 알림(stopped) 확인 | CI에서 Windows, Linux |
| 앱 동작 | `pnpm test:desktop`: 시험 출력(`GAON_AUDIO_BACKEND=null`)으로 재생, 위치 이동, 다음 곡, 같은 앨범 곡 이어 재생(갭리스), 로컬 FLAC 확인 | CI에서 macOS, Windows |
| 실제 출력 | `pnpm test:native:device <FLAC> <다음 FLAC> [다른 형식 FLAC]`: 실제 출력 장치에서 독점·비트 퍼펙트로 열리는지, 같은 형식 곡이 끝남 알림 없이 이어 넘어가는지(갭리스), 다른 형식 곡에서 장치를 그 형식으로 다시 여는지, 버퍼 부족 횟수(위치 이동 직후와 이어 넘어가기를 나눠 셈). 소리가 남 | macOS 수동(MacBook Pro 스피커), Windows 가상 장치 CI(`오디오 장치 검사`) |
| 실제 장치 | MacBook Pro 스피커에서 곡별 샘플레이트 전환, 독점, 갭리스, 복원 확인(독점은 1.17까지, 1.18.0부터는 쥐지 않고 직접 보내는 것과 재생 중 음량 바꾸기를 확인) | macOS 수동 |

알아 둘 점:

- 앱의 음량이 100%일 때만 비트 퍼펙트입니다. 낮추면 재생기가 샘플에 배율을 곱하고(`apply_gain`, 바꿀 때 960프레임 동안 조금씩 옮겨 잡음을 막음), 출력 표시도 바뀝니다.
- 비트 퍼펙트는 앱이 장치로 보내는 데이터까지 보장합니다. 장치의 볼륨, EQ, DSP는 앱 밖에 있습니다. MacBook 내장 스피커처럼 자체 처리를 하는 장치는 소리까지 원본 그대로라고 할 수 없어, 외장 DAC를 권합니다.
- macOS HAL 입력은 float32입니다. 24비트 이하 값은 손실 없이 들어가고, 장치 실제 비트 수가 곡보다 낮으면 비트 퍼펙트로 표시하지 않습니다. 32비트 FLAC은 macOS에서 지원하지 않습니다.
- **Windows WASAPI 독점은 하드웨어 장치로는 아직 시험하지 못했습니다.** `오디오 장치 검사` 워크플로(`.github/workflows/audio-device.yml`)가 Windows 러너에 가상 장치(VB-CABLE)를 설치해, 독점·비트 퍼펙트로 열기, 갭리스 이어 넘어가기, 곡 형식에 맞춰 장치 다시 열기를 실제 WASAPI로 확인합니다. 재생기 코드가 바뀐 PR과 손으로 실행할 때 돕니다. DAC에서 듣는 확인과 장치마다 다른 형식 지원·볼륨 처리는 남았습니다. 평소 CI는 컴파일, 무손실 변환, 장치가 없을 때 충돌하지 않는지를 검사합니다(`pnpm test:native:smoke <FLAC>`).
- 곡은 재생 전에 끝까지 내려받아 캐시합니다(최대 2GB). 받는 대로 파일에 써서 메모리에 곡 전체를 올리지 않고, 캐시가 차면 가장 오래 안 들은 곡부터 지웁니다. 재생 중 출력 장치 변경 대응은 아직 없습니다.
- **갭리스:** 지금 곡을 불러오면 다음 곡도 미리 받아 재생기에 알립니다(`next`). 재생기는 지금 곡을 끝까지 읽으면 형식(샘플레이트, 채널, 비트 수)이 같은 다음 곡을 같은 링 버퍼에 바로 이어 써서, 장치를 다시 열지 않고 곡 사이 끊김 없이 재생합니다. 다음 곡이 들리기 시작하면 `advanced`를 알리고 화면은 곡 정보만 바꿉니다. 형식이 다르면 장치를 새 형식으로 다시 열어야 해서 이어 붙이지 않고, 곡이 끝나면(`ended`) 미리 받아 둔 다음 곡을 불러옵니다.
- 이어 붙인 뒤에 큐가 바뀌면(다음 곡 빼기, 셔플, 반복 바꾸기) 재생기는 이어 붙인 곳에서 끊고 그 뒤에 쓴 곡을 버립니다. 화면은 `stop`을 보낸 뒤 재생기가 처리했다는 알림(`stopped`)이 오기 전의 이벤트를 멈추기 전 곡의 것으로 보고 버립니다.
- 재생기는 Media Session으로 곡 정보와 재생 상태를 운영체제에 알려, 키보드 미디어 키와 macOS 제어 센터·Windows 미디어 오버레이로 재생·일시정지·이전·다음·위치 이동을 할 수 있습니다.
- Android(14 이상, USB DAC)와 iOS는 아직 지원하지 않습니다. iOS에는 독점 API가 없습니다.

## 재생

- 재생 엔진은 `features/player/model/engine.ts`입니다. 큐를 바꾸는 작업(새 큐 올리기, 셔플 재배치, 곡 더하기·빼기, 순서 바꾸기, 곡 메뉴의 「바로 다음에 재생」 `playNext`)은 한 줄로 세워 하나씩 실행합니다(`serial`). 곡 주소를 구하느라 기다리는 동안 다른 작업이 끼어들지 않으므로, 새 작업을 넣을 때도 이 줄을 거치게 합니다. 재생 요청은 마지막 것만 실행하고(요청 번호), 멈춤은 줄을 서지 않고 바로 처리합니다(줄을 선 작업은 멈춤 번호를 보고 그만둠).
- 큐와 지금 곡은 앱을 다시 켜도 남습니다. 미니 플레이어에 그대로 보이고, 재생을 누르면 그 곡의 처음부터 이어 듣습니다. 재생 위치는 저장하지 않습니다. 저장은 같은 내용이면 다시 쓰지 않습니다(`shared/lib/unchangedWrites.ts`).
- 재생 목록에서 여러 곡을 빼거나(`removeManyFromQueue`) 비우는 일(`emptyQueue`)도 엔진이 합니다. 비우면 줄을 서 있던 곡 더하기와 새 큐 요청도 그만둡니다.
- 저장 모양(`gaon-player` 버전 2)은 `playerStore.test.ts`가 1.18.1의 저장값으로 고정합니다. 모양을 바꾸면 버전을 올리고 옮기는 코드를 함께 넣습니다.
- 재생 오류는 미니 플레이어와 플레이어 화면의 알림 영역(`PlaybackError`)에 나오고, 다시 재생되면 지워집니다.
- 오디오 모드(`setAudioModeAsync`: 무음 모드에서 재생, 백그라운드 재생, 다른 앱 소리와 섞지 않기)는 처음 재생할 때 한 번만 설정합니다. 설정에 실패하면 기억하지 않아 다음 재생에서 다시 시도합니다(`shared/lib`의 `onceAsync`).
- 기본 출력(expo-audio)은 운영체제·브라우저의 재생기가 다음 곡을 미리 받아 이어 재생합니다. 곡 사이 무간격은 그 재생기에 달려 있습니다.
- 웹·PC 앱에서 내 FLAC은 IndexedDB의 파일을 blob 주소로 재생합니다. 큐에서 빠진 곡의 주소는 놓아 파일 데이터가 메모리에 남지 않게 합니다.

## 음악 폴더 (PC 앱)

정해진 폴더에 넣어 둔 FLAC을 등록 없이 재생합니다(2026-12-25 대표 결정). 메인 프로세스(`electron/music-folder.cjs`)가 폴더를 읽고, 화면(`features/import-local/model/musicFolder.ts`)이 보관함에 올립니다.

- **폴더:** 기본은 운영체제의 음악 폴더 아래 `GAON`이고 없으면 만듭니다. 바꾼 폴더는 사용자 데이터 폴더의 `music-folder.json`에 적습니다. 바꾼 폴더가 없으면(외장 드라이브를 뺀 경우) 만들지 않고 알립니다.
- **훑기:** 하위 폴더 12단계까지 `.flac`을 찾아 8개씩 메타데이터 블록만 읽고, 40곡쯤마다 화면에 보냅니다. 음질·태그 블록만 보내 화면이 `parseFlac`으로 읽고, 앞표지는 자리만 기억했다가 화면이 그릴 때 줍니다. 크기와 고친 시각이 같은 파일은 다시 읽지 않습니다.
- **따라가기:** `fs.watch`(하위 폴더 포함)의 알림이 0.7초 조용해지면 다시 훑고, 알림을 놓치는 드라이브를 위해 창으로 돌아올 때도 훑습니다.
- **곡 id:** `local-folder-` + STREAMINFO의 형식·길이·소리 MD5의 해시입니다. 파일 이름·자리·태그가 바뀌어도 같습니다. MD5를 적지 않는 인코더의 파일은 크기와 앞 64KB로 대신하므로 태그를 고치면 다른 곡이 됩니다. 가져온 내 FLAC도 같은 방법으로 견줘(`folder:identify`) 겹치면 가져온 쪽만 보입니다.
- **곡 정보:** 태그가 없으면 `가수/앨범/01 - 제목.flac` 모양으로 봅니다. 고친 값은 보관함 저장소의 `folderEdits`에만 둡니다.
- **재생:** `gaon-app://app/__folder/audio/<id>`(그림은 `art`)로 원본을 읽습니다. 앱과 같은 출처라 CSP를 바꾸지 않습니다. 비트 퍼펙트 재생기는 원본 경로를 메인 프로세스에서 바로 받아 캐시로 복사하지 않습니다.
- **막는 것:** 화면은 경로를 넘길 수 없고 훑어서 찾은 id만 받습니다. 심볼릭 링크는 따라가지 않고, 파일을 열 때마다 링크를 푼 경로가 폴더 안인지 다시 봅니다.
- **웹:** 브라우저의 폴더 접근(File System Access)은 Chromium에만 있고, 다시 열 때 권한을 또 물을 수 있으며, 훑기·겹침 처리를 따로 한 벌 더 만들어야 해 넣지 않고 PC 앱을 안내합니다.
- **검사:** `musicFolder.main.test.ts`(임시 폴더), `musicFolder.test.ts`, `MusicFolderPanel.test.tsx`, `e2e/desktop.spec.ts`. 설치본 검사는 `music-folder.json`을 미리 적어 임시 폴더를 쓰게 하므로 실제 음악 폴더를 만들거나 읽지 않습니다.

## 내 FLAC 등록

보관함의 `내 FLAC` 탭에서 기기의 `.flac` 파일을 골라 등록합니다(`features/import-local`). 파일은 이 기기에만 두고 서버로 올리지 않으며, 동기화 대상도 아닙니다.

- **흐름:** 파일 고르기(`pickFlac`, `expo-document-picker`. 웹·PC 앱은 `<input type="file">`, `.lrc`도 함께 고르게 iOS는 모든 파일, Android는 `audio/*`·`text/*`로 넓게 받고 내용으로 확인) → 파일 앞 8MB만 읽어 메타데이터 해석(`shared/lib/flac`의 `parseFlac`) → 곡 정보 창(`LocalTrackDialog`)에 미리 채움 → `저장`하면 파일 저장(`saveLocalFile`)과 보관함 추가(`registerLocal`). 저장하기 전에는 파일도 보관함도 건드리지 않습니다.
- **메타데이터:** STREAMINFO(샘플레이트·비트 깊이·채널·길이), Vorbis comment(TITLE·ARTIST·ALBUM·GENRE·DATE·TRACKNUMBER·LYRICS), PICTURE(앞표지 우선). `fLaC` 표식이나 STREAMINFO가 없으면 `NotFlacError`로 거르고(파일 이름을 모아 알림), 태그가 없으면 파일 이름을 제목으로, 깨진 태그 블록은 읽을 수 있는 데까지만 읽습니다.
- **곡 정보 창:** 제목(필수)·가수(쉼표로 여럿)·앨범·장르·발매 연도(`2026`, `2026-12`, `2026-12-25`)·트랙 번호. 장르는 카탈로그와 내 FLAC의 장르(`useGenreOptions`)를 칩으로 고르거나 직접 적습니다. 값 변환·검사는 순수 함수(`model/localFields.ts`)입니다. 여러 파일은 차례로 묻고, `남은 N곡 그대로 저장`은 읽은 정보 그대로 저장하며, `취소`는 이미 저장한 곡만 남깁니다.
- **수정·삭제:** 곡의 더보기 → `곡 정보 수정`(`EditLocalTrackDialog` → `updateLocalTrack`)은 파일과 id를 그대로 두고 곡 정보만 바꿉니다. 재생 목록에 든 같은 곡은 `updateTrackInfo`(엔진의 `serial` 줄)로 맞춥니다. `보관함에서 삭제`는 확인 창을 거쳐 앱 안의 사본만 지웁니다.
- **저장 위치:** 웹·PC 앱은 IndexedDB `gaon-local-library`(`audio:<id>`, `art:<id>`), iOS·Android는 문서 폴더 `local-library/<id>.flac`. 곡 정보는 보관함 저장소(`localTracks`)에 둡니다. id는 파일 이름·길이·샘플레이트로 만들어 같은 파일을 다시 가져오면 덮어씁니다.
- **PC 앱 비트 퍼펙트:** 재생기는 공개 미디어 주소와 음악 폴더의 곡만 직접 받으므로, 내 FLAC은 화면이 blob 주소의 내용을 읽어 `prepareBytes`로 넘깁니다(`features/player/model/nativePlaylist.ts`). 파일 경로를 재생기에 직접 주지 않습니다.
- **검사:** 단위(`parseFlac.test.ts`, `localFields.test.ts`, `importFlac.test.ts`, `LocalTrackDialog.test.tsx`), 웹 E2E(`e2e/local-flac.spec.ts`, 픽스처 `e2e/fixtures/local-tagged.flac`), PC 설치본 실행 검사(`e2e/desktop.spec.ts`: 곡 정보 창을 거쳐 등록하고 독점 출력 재생기로 재생, 태그의 `desktop.yml`에서만 돎). iOS·Android 실기기의 파일 고르기는 자동 검사에 없습니다.

## 가사 맞추기

내 FLAC(가져온 곡과 음악 폴더의 곡)의 가사도 지금 부르는 줄을 강조합니다(1.17.0). 카탈로그 곡의 가사는 처음부터 시각이 있습니다.

- **형식(LRC):** `entities/music/lib/lrc`의 `parseLrc`가 `[mm:ss]`·`[mm:ss.xx]`·`[mm:ss.xxx]`, 한 줄에 시각 여럿, `[offset:]`(양수면 앞당김)을 읽습니다. 다른 머리 태그는 넘기고, 시각이 없거나 틀린 줄은 버리지 않고 앞줄 뒤에 글로 둡니다(`t`가 -1). 시각만 있는 빈 줄은 간주입니다. 쓸 때는 `[mm:ss.xx]가사`입니다(`formatLrc`).
- **글자:** UTF-8(BOM 포함)로 읽고, 아니면 CP949로 읽습니다(`decodeText`). 휴대폰 앱의 `TextDecoder`는 CP949를 모를 수 있어 한글·기호 표(`cp949.ts`)를 갖고 있습니다. 한자와 드문 기호는 읽지 않습니다.
- **가사를 고르는 순서:** 음악 폴더의 같은 이름 `.lrc` → 함께 고른 `.lrc`(가져올 때) → 앱에서 맞춰 둔 가사 → 태그(`SYNCEDLYRICS`·`LYRICS`·`UNSYNCEDLYRICS` 가운데 시각이 있는 것 먼저). 가져온 내 FLAC이 폴더의 곡과 같으면 폴더의 `.lrc`를 그 곡에도 씁니다.
- **폴더의 `.lrc`:** 이름의 대소문자와 macOS의 한글 풀어쓰기는 가리지 않습니다. 1MB까지 읽고 링크는 읽지 않습니다. 켜 둔 채 생기거나 바뀌면 그 곡만 다시 보내고, 재생 목록에 든 곡의 가사도 바꿉니다.
- **손으로 맞추기:** 플레이어의 가사 아래 「가사 맞추기」(시각이 있으면 「가사 시각 고치기」). 계산은 순수 함수 `_pages/player/model/lyricsSync.ts`입니다. 스토어의 재생 위치는 0.25초마다 바뀌므로 `currentPosition()`이 그 뒤 흐른 시간을 더해 적습니다. 스페이스 바는 누르는 순간에 적고, 키보드로 다른 단추에 옮겨 가 있으면 그 단추를 누릅니다.
- **저장:** 음악 폴더의 곡은 곡 옆에 `.lrc`로 씁니다. 원래 있던 `.lrc`는 처음 한 번만 `.lrc.bak`으로 남깁니다. 그 밖의 내 FLAC은 이 기기의 보관함(`localTracks`)에만 둡니다. FLAC은 고치지 않습니다.
- **강조 화면:** 줄을 누르면 그 자리로 갑니다. 손으로 스크롤하면 4초 동안 따라가지 않습니다. Tab은 가사에 한 번만 서고 방향키로 줄을 옮깁니다. 지금 줄은 `aria-current`로만 알려 화면 낭독기가 줄마다 읽지 않습니다.
- **검사:** `lrc.test.ts`, `lyricsSync.test.ts`, `position.test.ts`, `LyricsPanel.test.tsx`, `importFlac.test.ts`, `musicFolder.test.ts`, `musicFolder.main.test.ts`, 웹 `e2e/lyrics.spec.ts`, 설치본 `e2e/desktop.spec.ts`. 시험의 가사는 모두 지어낸 글입니다.

## 오프라인 저장

좋아요 탭과 플레이리스트 화면의 `오프라인 저장`, 곡 메뉴의 `오프라인 저장`으로 스트리밍 곡을 기기에 저장해 인터넷 없이 듣습니다(`features/save-offline`). 저장한 곡은 보관함의 `오프라인` 탭에 모이고, 거기서 곡마다 또는 모두 지웁니다.

- 파일은 내 FLAC과 같은 저장소에 둡니다(웹·PC 앱 IndexedDB `gaon-local-library`, iOS·Android 문서 폴더 `local-library`). 곡 정보는 보관함 저장소(`offlineTracks`)에 둡니다. 앨범 아트도 함께 받고, CD 라벨은 받지 않아 커버로 대신합니다.
- 한 번에 한 곡씩 받아 재생 중인 스트리밍을 방해하지 않습니다. 받는 동안 멈출 수 있고, 받지 못한 곡은 까닭(인터넷 연결, 기기 저장 공간 부족)과 고치는 방법을 알린 뒤 `남은 곡 저장`으로 다시 받습니다. 받던 곡은 앱을 다시 켜면 다시 저장해야 합니다.
- 진행은 목록 위 요약 글자로 보여 주고, 화면 낭독기에는 시작과 끝만 알립니다(`role="status"`). 실패는 `role="alert"`로 알립니다.
- 저장한 곡은 스트리밍 대신 저장한 파일로 재생합니다. 파일을 찾지 못하면 스트리밍합니다.
- 인터넷이 없어 카탈로그를 받지 못하면, 보관함은 저장한 곡의 정보로 목록을 보여 줍니다(`useTrackLookup`).
- 웹은 브라우저에 저장소 유지(`navigator.storage.persist`)를 요청합니다. 허락하지 않으면 저장 공간이 모자랄 때 브라우저가 지울 수 있습니다.
- 지운 곡이 재생 목록에 있으면 재생이 끊기지 않게, 웹은 재생 주소(blob, 파일 데이터를 붙잡음)를, 앱은 곡 파일을 곡이 큐에서 빠질 때까지 남겨 둡니다. 엔진은 큐를 바꿀 때마다 큐의 곡을 저장소에 알립니다(`releaseAudioUris`). 앨범 아트는 바로 지웁니다.
- 지울 파일은 보관함의 `fileTrash`에 지울 때까지 기억합니다. 미뤄 둔 채 앱을 끄거나 지우다 실패한 파일은 앱을 켤 때 지웁니다(`restoreOffline`). 지운 곡을 다시 저장하면 목록에서 빠집니다.
- 곡 목록의 행마다 저장 상태를 구독하지 않도록, 곡 메뉴의 항목은 메뉴를 열 때 한 번 구합니다.
- 오프라인 저장 목록은 기기마다 따로이고 동기화하지 않습니다.

## 청음 행사

`/event` 화면(`src/_pages/event`)과 3D 공간(`public/event/`)으로 나뉩니다. 공간은 [bolisound.com](https://bolisound.com/)을 허락받아 옮긴 것이고, 장면별 대조는 [EVENT-REFERENCE.md](EVENT-REFERENCE.md)에 있습니다.

- `model/stage.web.ts`가 들어갈 때만 `frame.js` → `content.js` → `compare.js`를 받습니다. 휴대폰 앱(`stage.ts`)은 브라우저로 웹 판을 엽니다.
- `frame.js`는 원본의 iframe 아홉 장을 한 문서에서 도는 틀로 바꿉니다. 장면마다 그림자 영역과 가짜 `window`·`document`를 주고, `parent`·`frames`·`postMessage`·나중에 단 스크립트가 iframe일 때처럼 움직이게 합니다. 나가면 타이머·그리기·소리·WebGL을 모두 거둡니다. `e2e/event.spec.ts`가 틀만 따로 돌려 확인합니다.
- 보이는 글과 곡은 모두 `content.js`에 있습니다. 곡을 바꾸면 `model/songs.ts`도 맞추고(단위 테스트가 비교), 일반 음질 파일 `listen/<곡 id>.m4a`를 새로 만듭니다.
- 공간의 한글 글꼴(`public/event/fonts`)은 쓰는 글자만 남긴 것입니다. `content.js`의 글자가 바뀌면 `pyftsubset`으로 다시 줄입니다(빠진 글자는 기기 글꼴로 나옵니다).
- 접근성 보완은 `access.js`에 모읍니다(뒤 잠그기, 초점 되돌리기, 휴대폰 키보드, 움직임 줄이기).
- 인텔 그래픽·안드로이드 같은 기기와 움직임 줄이기에서는 가벼운 판이 켜집니다. 3D를 쓸 수 없으면 목록으로 안내합니다.
- 견줘 듣기는 두 소리의 평균 크기와 시작을 재생 직전에 재서 맞춥니다.

## PC 앱 보안

- 화면 문서에 콘텐츠 보안 정책(CSP)을 붙입니다(`electron/main.cjs`). 스크립트는 앱에 든 파일과 `index.html`의 테마 스크립트(빌드 결과에서 해시를 계산, 브라우저처럼 줄바꿈을 LF로 맞춘 뒤 계산해 Windows의 CRLF 체크아웃에서도 맞음)만 실행하고, 스타일은 React Native Web·Unistyles가 런타임에 넣어 인라인을 허용합니다. 미디어·이미지·요청은 https와 개발용 미디어 서버(`localhost:8787`), blob만 받습니다.
- Electron fuses(`electron-builder.json`의 `electronFuses`): `ELECTRON_RUN_AS_NODE`와 `NODE_OPTIONS`를 무시하고, `app.asar`에서만 앱 코드를 읽으며, `file://` 추가 권한을 끕니다. `--inspect` 인자는 Playwright가 설치본을 검사할 때 써서 켜 둡니다. 서명하지 않은 macOS 앱은 fuse를 바꾼 뒤 ad-hoc 서명을 다시 합니다(`resetAdHocDarwinSignature`).
- `pnpm test:desktop`이 정책 위반이 없는지, 정책 밖의 인라인 스크립트가 막히는지, 테마 스크립트가 실제로 실행됐는지(`data-theme`) 확인합니다. 첫 문서에서 난 위반은 콘솔 감시가 놓칠 수 있어 마지막 확인이 필요합니다.
- 설정 화면의 앱 정보에서 GitHub의 최신 Release가 더 새 버전이면 내려받는 링크를 보여 줍니다(PC 앱만, 자동 업데이트는 코드 서명이 필요해 아직 없음).

## 웹 보안 메타

- GitHub Pages는 응답 헤더를 정할 수 없어 웹 데모(`public/index.html`)와 어드민(`admin/index.html`)에 `<meta http-equiv="Content-Security-Policy">`와 `<meta name="referrer" content="strict-origin-when-cross-origin">`를 넣습니다. 메타로 넣을 수 없는 헤더는 [SECURITY.md](../SECURITY.md#웹-데모와-어드민)에 적었습니다.
- 웹 데모의 CSP는 PC 앱 CSP와 같은 기준입니다(메타로는 효과가 없는 `frame-ancestors`만 뺌). `script-src`에 테마 스크립트의 SHA-256 해시가 들어 있어, 그 스크립트를 고치면 해시도 바꿔야 합니다. `src/_app/security-meta.test.ts`가 해시가 맞는지, eval·인라인 스크립트를 허용하지 않는지 확인합니다.
- 개발 서버의 번들은 화면 조각과 빠른 새로 고침(HMR)을 `eval`로 넣어 CSP가 있으면 첫 화면부터 멈춥니다. 그래서 `pnpm web`(`scripts/web-dev.mjs`)은 CSP 메타를 뺀 `index.html` 사본을 `.expo/` 아래에 두고 `EXPO_PUBLIC_FOLDER`로 가리킵니다. `npx expo start --web`을 직접 부르면 CSP가 걸려 화면이 뜨지 않습니다. 사본은 시작할 때 만들므로 개발 중에 `public/index.html`을 고쳤으면 `pnpm web`을 다시 띄웁니다.
- 어드민은 Vite 개발 서버도 eval을 쓰지 않아 같은 CSP로 돕니다. zod는 빠른 검사기를 만들 때 `new Function`을 시험하므로 `z.config({ jitless: true })`로 끕니다(`admin/src/shared/api/schema.ts`).

## 테마

색은 `shared/config/theme.ts`의 토큰으로만 씁니다. 기본값은 시스템 설정을 따르고, 설정 화면에서 라이트나 다크로 고르면 `features/change-theme`이 저장합니다. 플레이어와 하단 재생 바는 `stage` 색을 쓰며, `stage`는 각 테마의 바탕과 글자색으로 만들어 라이트·다크 테마를 따릅니다. Storybook은 상단 도구 모음에서 테마를 바꿔 볼 수 있습니다.

디자인은 데이터 관제 화면 스타일입니다(레퍼런스: The Lobby의 Overwatch). 점 격자 바탕(`DotGrid`), 네 귀퉁이 꺾쇠를 단 가는 테두리 패널(`Panel`), 넓게 띄운 고정폭 라벨(`AppText` `label`), 가늘고 촘촘한 큰 제목과 깜빡이는 커서(`Cursor`), 칸을 나눈 막대 계기(`SegmentMeter`), 상태 표시등(`StatusDot`), `> 라벨` 모양의 명령 버튼(`AppButton` `command`)을 씁니다. 준비됨과 Hi-Res는 신호색(`signal`), 재생 중은 표시등 색(`live`)이며 늘 글자와 함께 보여 줍니다. 커서는 네 번만 깜빡이고 멈추며, 동작 줄이기에서는 깜빡이지 않습니다. 홈의 디스크 배치와 움직임, CD 라벨 그림은 이 스타일과 따로 둡니다.

| 역할 | 앱(iOS·Android) | 웹·PC 앱 |
|---|---|---|
| 제목·본문 `SANS_FONT`, `sansFont()` | LINE Seed Thin·Regular·Bold (`LINESeedKR-*-subset.ttf`) | 영문·숫자 Lato, 한글 함렛(`public/fonts`, 줄인 이름 GaonSans) |
| 라벨·수치 `MONO_FONT` | Nanum Gothic Coding을 줄인 `GaonMono-app.ttf` (한글 포함) | `GaonMono-subset.woff2` (라틴 문자만, 한글은 다음 글꼴) |

- 웹·PC 앱의 함렛은 화면에 쓰는 글자만 담은 파일을 먼저 받고, 나머지 글자는 글자 묶음별 조각으로 나눠 그 글자를 쓸 때만 받습니다(`pnpm fonts`). 화면 글자가 바뀌면 `pnpm fonts`를 다시 돌립니다. 빠진 글자가 있으면 단위 테스트(`pnpm fonts --check`)가 실패합니다.
- 앱 글꼴은 KS X 1001 한글 2,350자와 라틴·문장 부호만 남긴 TTF입니다(`python scripts/subset-fonts.py`, fontTools 필요). 원본 12.5MB가 약 3MB가 됩니다. 원본 TTF는 다시 만들 때와 검사에 쓰고 앱에는 넣지 않습니다. 원본에 있던 화면 글자(카탈로그 자료 `scripts/generate-media.py` 포함)가 줄인 파일에서 빠지면 `pnpm fonts --check`가 실패합니다. 사용자가 가져온 FLAC 태그의 드문 한글은 운영체제가 시스템 글꼴로 대신 그립니다.
- OFL의 예약 이름(Nanum) 때문에 줄인 고정폭 글꼴은 이름을 GaonMono로 바꿨습니다. `assets/fonts`의 Diphylleia와 Nanum Myeongjo는 CD 라벨을 그릴 때만 씁니다(`scripts/disc_labels.py`).

## 아이콘

아이콘은 `shared/ui`의 `Icon`으로 그립니다. Ionicons에서 쓰는 아이콘만 남긴 8KB 글꼴(`assets/fonts/GaonIcons.ttf`)이라, `@expo/vector-icons`에서 직접 가져오지 않습니다. 패키지 입구에서 가져오면 모든 아이콘 묶음의 글리프 표가 함께 실립니다.

새 아이콘은 `scripts/subset-icons.py`의 `ICONS`에 이름을 넣고 `python scripts/subset-icons.py`(fontTools 필요)로 글꼴과 `iconGlyphs.ts`를 다시 만듭니다. 목록에 없는 이름은 타입 검사에서 걸립니다.

## 첫 화면 성능

- 카탈로그는 앱 입구(`src/_app/prefetch.ts`)에서 바로 요청하고, Pages 배포는 HTML에 미리 받기 태그를 넣습니다.
- Supabase SDK는 로그인 키가 있는 빌드에서 처음 필요할 때만 받습니다(`getSupabase`).
- 파일(내 FLAC의 blob 주소, 앱에 든 데모 곡, 오프라인 저장할 FLAC·앨범 아트)을 ArrayBuffer·Blob으로 받는 두 곳(`features/player/model/nativePlaylist.ts`, `entities/library/lib/localStorage.web.ts`)은 ky로 받습니다(`retry: 0`, `timeout: false`). 처음 쓸 때 `import('ky')`로 받아 첫 묶음에 넣지 않습니다.
- HTTP 요청은 Apollo Client(`apollo-link-rest`)로 보냅니다(`shared/api/rest.ts`). Apollo·GraphQL 파서(gzip 약 210KB)는 첫 요청 때 따로 받는 묶음(`apolloClient.ts`)이라 첫 묶음에 들지 않습니다. Jest는 `import()`를 실행하지 못해 테스트에서만 `@babel/plugin-transform-dynamic-import`로 바꿉니다(`babel.config.js`).
- 홈의 가운데 디스크 이미지를 혼자 먼저 받습니다(`shared/lib/firstImage.ts`). 옆 디스크와 아래 구역의 이미지는 그 이미지가 도착한 뒤에 받고, 오지 않으면 4초 뒤에 받습니다.
- 한글 웹 글꼴(함렛)은 화면 글자 파일만 먼저 받고, 나머지 조각 CSS는 페이지를 다 받은 뒤 한가할 때 붙입니다(`src/_app/attachFonts.ts`).
- 첫 묶음(gzip 약 520KB)의 대부분은 expo-router, React Native Web, Reanimated, react-dom입니다. Supabase(약 900KB 원본)는 따로 늦게 받고, 설정 화면의 `expo-web-browser`도 그 화면 묶음에만 있습니다. Reanimated가 Worklets 버전 확인에 `semver`를 함께 싣지만 라이브러리 안쪽이라 그대로 둡니다.
- 홈 디스크는 지금 순위에서 두 칸 앞까지만 이미지를 받습니다.

## 의존성 갱신 (Dependabot)

`.github/dependabot.yml`이 npm 패키지를 매주 확인해 부 버전·패치를 한 PR로 묶고, GitHub Actions는 매달 올립니다.

Expo SDK가 버전을 정하는 패키지(`expo*`, `jest-expo`, `react`, `react-native*`, `@react-native-*`)는 Dependabot에서 뺐습니다. Dependabot이 올리면 SDK 권장 버전과 어긋나 네이티브 빌드나 Expo Go에서 깨질 수 있고, CI는 네이티브 빌드를 하지 않아 이를 잡지 못합니다. 이 패키지들은 `npx expo install --fix`(SDK를 올릴 때는 `npx expo install expo@^새버전 --fix`)로만 올리고 `npx expo install --check`로 확인합니다.

## 품질 기준

- 구조는 `pnpm lint:fsd`(Steiger)로 검사합니다. 예외는 `steiger.config.ts`에 이유와 함께 적습니다.
- 새 화면은 `e2e/app.spec.ts`의 axe 검사 목록에 추가합니다. 프로덕션 빌드에서 360px과 1280px 너비, 다크 테마로 검사합니다.
- axe를 통과해도 KWCAG 준수는 아닙니다. 키보드 조작, 초점 표시, 대체 텍스트는 직접 확인합니다.
- 누를 수 있는 요소의 이름은 보이는 글자에서 나오게 합니다. 동작이나 부가 정보는 `aria-label` 대신 `VisuallyHidden`으로 덧붙입니다. (KWCAG 6.5.3 레이블과 네임)
- 상태를 색으로만 나타내지 않습니다. 선택은 체크 표시, 재생 중은 아이콘, 켜짐은 `IconButton`의 `badge`를 함께 씁니다. (KWCAG 5.4.1)
- 대화상자는 `Modal`에 `aria-label`을 넘겨 이름을 답니다. 웹의 `Modal`이 바깥에 `role="dialog"`를 만들므로 안쪽에 역할을 또 달지 않습니다.
- 되돌릴 수 없는 삭제는 `ConfirmDialog`로 한 번 더 묻습니다. (KWCAG 7.3.1)
- 앨범 아트 대체 텍스트는 `AlbumArt`의 `label`로 넘깁니다. 옆에 곡 정보가 있는 꾸밈 이미지라면 비워 둡니다.
- 알림 영역은 `LiveRegion`(`role="status"`·`role="alert"`)으로 처음부터 두고 내용만 바꿉니다. 영역이 내용과 함께 새로 생기면 읽지 않는 화면 낭독기가 있습니다. 비어 있을 때는 흐름 밖에 있어 간격을 바꾸지 않습니다.
- 입력 오류는 `FieldError`로 보여 주고 입력 칸의 `aria-describedby`·`aria-errormessage`로 연결합니다. 빈 칸은 잘못된 값이 아니라 `aria-invalid`를 붙이지 않습니다. 오류 문구에는 원인과 고치는 방법을 씁니다.
- 화면을 그리다 오류가 나면 루트의 `ErrorBoundary`(`src/_app/RouteError.tsx`)가 다시 시도와 홈으로 가기를 보여 줍니다.
- 슬라이스는 공개 API(`index.ts`)로만 가져옵니다.

## 코드 주석

소스(`src`, `app`, `admin/src`, `electron`)에는 신입 프론트엔드 개발자가 읽고 따라올 수 있게 쓴 설명 주석이 있습니다(1.5.8).

- 기준(2026-12-08): 로직·화면 코드는 의미 있는 줄(왜·규칙·주의점·낯선 문법)에만 줄 위에 답니다. 단순 대입·단순 import·이름만 봐도 아는 줄에는 달지 않습니다. 데이터·생성 파일(시드, JSON, `iconGlyphs.ts` 같은 자동 생성물)은 파일 맨 위 설명만 둡니다. 이미 있는 주석은 그대로 두고, 새로 쓰거나 고치는 코드에만 적용합니다.

- 파일 맨 위: 이 파일이 무엇을 하고 왜 있는지. 플랫폼별로 나뉜 파일(`.ts`·`.web.ts`)은 짝이 되는 파일을 알려 줍니다.
- 함수·타입 위: 무엇을, 왜. 내보내는 것은 편집기에서 보이도록 `/** */`로 씁니다.
- 줄 위: 그 문법이 무엇이고 왜 이렇게 썼는지(예: `useEffectEvent`, `useSyncExternalStore`, 번호표로 옛 작업 버리기). 겪었던 문제와 숫자의 까닭은 꼭 남깁니다.
- 주석은 번들과 글꼴에 들어가지 않습니다. 빌드가 주석을 지우고, `pnpm fonts`는 문자열과 JSX 글자만 셉니다(`scripts/build-fonts.mjs`). 주석을 고친 뒤 글꼴을 다시 만들 필요가 없습니다.
- JSX의 자식 자리에는 `//` 주석을 쓸 수 없어 `{/* */}`로 씁니다(`//`로 쓰면 그 글자가 화면에 그려집니다). 속성 사이에는 `//`를 쓸 수 있습니다.
- 생성 파일(`src/shared/ui/iconGlyphs.ts`)과 가져온 코드(`admin/vendor/singularity`)는 손대지 않습니다.

## 자주 겪는 문제

| 증상 | 원인과 해결 |
| --- | --- |
| `pnpm test`에서 `seo.test.ts`·`offlineMedia.test.ts`만 실패하고 `No module named 'numpy'`·`'PIL'`이 보임 | 두 테스트는 Python으로 그림을 만들고 색을 잽니다. `python3`에 numpy·soundfile·pillow가 없을 때입니다. 가상 환경을 만들어(`python3 -m venv .venv-tools && .venv-tools/bin/pip install numpy soundfile pillow`) `PATH` 앞에 두거나 `PYTHON=…`으로 알려 줍니다 |
| 커밋할 때 `eslint --fix`가 실패 | pre-commit(lint-staged)은 스테이징한 파일만 검사합니다. `pnpm lint`가 `src`·`app`·`admin`·`electron`·`scripts`·`e2e`를 모두 보므로 먼저 `pnpm lint`로 확인합니다 |
| 버전을 올린 뒤 로컬 E2E의 "설정에 현재 버전을 표시합니다"만 실패 | Metro 캐시에 이전 버전이 박혀 있습니다(`app.json`의 버전은 캐시 키에 들지 않음). `pnpm exec expo export --platform web --output-dir dist --clear`로 한 번 비운 뒤 `CHECK_FROM=build:web pnpm check`로 이어 갑니다. CI는 캐시 키에 `app.json`을 넣어 이 문제가 없습니다 |
| `pnpm lint:fsd`가 `shared-lib-grouping`으로 실패 | `shared/lib` 바로 아래의 모듈이 15개를 넘었습니다. 관련된 것끼리 폴더로 묶습니다(예: `shared/lib/navigation`) |
| 시각 회귀가 macOS에서 건너뜀 | 기준 이미지는 Linux CI 결과물만 씁니다. 화면을 바꿨으면 CI 실패 리포트의 이미지로 바꿉니다([CI · 배포](ci-deploy.md#시각-회귀)) |

