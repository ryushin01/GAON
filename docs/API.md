# API

GAON에는 직접 띄우는 서버가 없습니다. 대신 이 저장소가 정의하고 다른 쪽이 불러 쓰는 "약속된 주소와 모양"이 네 군데 있습니다. 화면 코드를 고치다가 이 모양을 바꾸면 설치된 앱·배포 워크플로·운영 DB가 함께 영향을 받으므로 여기에 모아 둡니다.

| 구분 | 제공하는 곳 | 불러 쓰는 곳 |
| --- | --- | --- |
| [공개 미디어](#1-공개-미디어-정적-파일) | GitHub Pages(`deploy-media.yml`) | 설치한 앱·웹 데모·PC 앱, 어드민 게시 |
| [Supabase 표와 함수](#2-supabase-표와-함수) | `supabase/migrations/*.sql` | 앱(보관함 동기화, 계정 삭제), 운영 어드민, 배포 워크플로 |
| [PC 앱 IPC](#3-pc-앱-ipc-preload-브리지) | `electron/main.cjs`, `electron/native-audio.cjs` | 화면(`window.gaonAudio`, `window.gaonAuth`, `window.gaonWindow` 등) |
| [보관함 백업 파일](#4-보관함-백업-파일) | 설정의 「보관함 백업」 | 같은 화면의 가져오기 |

GitHub REST API(Gist, Releases)처럼 **남이 제공하는** API는 [외부 연동](INTEGRATION.md)에 있습니다.

## 1. 공개 미디어 (정적 파일)

기준 주소: `https://ryushin01.github.io/GAON/media` (`EXPO_PUBLIC_MEDIA_BASE_URL`로 바꿈, 로컬은 `pnpm media:serve` → `http://localhost:8787`)

| 경로 | 내용 |
| --- | --- |
| `GET /catalog.json` | 카탈로그 전체(가수·앨범·곡·가사·순위) |
| `GET /audio/<곡 id>.flac` | 24bit FLAC(88.2·96·192kHz) |
| `GET /art/<앨범 id>.jpg` | 앨범 커버 |
| `GET /disc/<앨범 id>.webp` | CD 윗면 라벨(없는 앨범은 커버를 씀) |

인증은 없고 모두 읽기 전용입니다. 앱은 `catalog.json`을 8초 안에 받지 못하면 앱에 든 스냅숏(`public/offline-media/`)으로 넘어갑니다.

### `catalog.json`의 모양

```jsonc
{
  "version": 1,
  "artists": [{ "name": "유신", "role": "싱어송라이터" }],
  "albums": [
    {
      "id": "bit",                 // 영문 소문자·숫자·붙임표
      "title": "빛 (The Light)",
      "artists": ["유신"],
      "albumType": "싱글",
      "genre": "발라드",
      "agency": "가온 레코즈",
      "released": "2026-10-24",    // YYYY-MM-DD
      "artPath": "art/bit.jpg",    // 기준 주소에 붙이는 상대 경로
      "discPath": "disc/bit.webp", // 선택
      "trackIds": ["bit-1", "bit-2", "bit-3"]
    }
  ],
  "tracks": [
    {
      "id": "bit-1",
      "albumId": "bit",
      "title": "빛 (The Light)",
      "artists": ["유신"],
      "featuring": [],
      "albumTitle": "빛 (The Light)",
      "genre": "발라드",
      "released": "2026-10-24",
      "trackNumber": 1,
      "isTitleTrack": true,
      "lyricists": ["유신"],
      "composers": ["유신"],
      "arrangers": ["한결"],
      "durationSec": 30.0,
      "sampleRate": 96000,
      "bitDepth": 24,
      "channels": 2,
      "fileSize": 5788343,            // 바이트
      "audioPath": "audio/bit-1.flac", // audio/<이름>.flac만
      "artPath": "art/bit.jpg",
      "discPath": "disc/bit.webp",     // 선택
      "likes": 43327,
      "lyrics": [{ "t": 2.0, "text": "닫힌 창틈으로 새어 든 아침" }], // t는 초
      "rank": 1,          // 순위 밖이면 null
      "isNew": false,
      "rankChange": 0     // 지난 순위 − 이번 순위
    }
  ],
  "bundledAudio": ["audio/bit-1.flac"] // 스냅숏에만: 앱 빌드에 음원까지 든 곡
}
```

- `tracks`는 **순위순**입니다. 앱의 TOP 100은 `rank`가 있는 곡을 앞에서부터 읽습니다(`entities/music/api/catalog.ts`의 `chartTracks`).
- 이 모양을 읽고 쓰는 곳은 넷입니다. 필드를 더하거나 바꾸면 **넷을 함께** 맞춥니다.
  1. 만드는 곳: `scripts/generate-media.py`
  2. 앱이 읽는 선택 목록: `src/entities/music/api/catalogQuery.ts`(여기에 없는 필드는 화면에 오지 않음)와 타입 `src/entities/music/model/types.ts`
  3. 어드민의 검사 스키마: `admin/src/shared/api/schema.ts`(zod, 모르는 필드는 지우지 않고 넘김)
  4. 배포 때 게시본 검사: `scripts/catalog-publication.mjs`
- 바꾼 뒤에는 `pnpm media:generate` → `pnpm media:snapshot`으로 스냅숏도 다시 만듭니다.

## 2. Supabase 표와 함수

선택 기능(로그인, 보관함 동기화, 운영 어드민)에서만 씁니다. 키가 없는 빌드(공개 데모)는 이 절의 어느 것도 부르지 않습니다. 정의는 `supabase/migrations/`에 있고 운영 DB에는 `supabase-migrate.yml`이나 SQL Editor로 적용합니다([개발 가이드](DEVELOPMENT.md#운영-supabase에-적용하기)). 모든 표에 RLS가 켜져 있습니다.

### 표

| 표 | 내용 | 읽기 | 쓰기 |
| --- | --- | --- | --- |
| `libraries` | 사용자마다 보관함 한 줄(`user_id`, `data` jsonb 256KB 미만, `updated_at`) | 본인 | 본인. 앱은 읽은 때의 `updated_at`이 그대로일 때만 고쳐 다른 기기의 저장을 덮지 않음([로그인](auth.md)) |
| `admins` | 관리자 계정 목록(`user_id`) | 없음(함수로만 확인) | SQL Editor에서만 |
| `catalog_items` | 편집 중인 카탈로그 항목(`kind` artist·album·track, `id`, `data` jsonb, `hidden`, `sort`) | 관리자 | 관리자 |
| `chart_entries` | TOP 100(`rank` 1~100, `track_id`) | 관리자 | 함수 `admin_save_chart`로만 |
| `catalog_publications` | 게시본(`id`, `published_at`, `catalog` jsonb 4MB 미만, `summary`) | **누구나** | 함수 `admin_publish_catalog`로만 |

게시본을 누구나 읽을 수 있는 까닭: 배포 워크플로가 공개용(publishable) 키만으로 마지막 게시본을 받아 `catalog.json`을 만들기 때문입니다. 게시본에는 공개 카탈로그와 같은 내용만 들어갑니다.

### 함수(RPC)

| 함수 | 부르는 곳 | 하는 일 |
| --- | --- | --- |
| `delete_my_account()` | 앱 설정 화면(`_pages/settings/model/signIn.ts`) | 로그인한 본인의 계정과 보관함을 지움 |
| `admin_is_admin()` → boolean | 어드민 로그인·세션 확인 | 지금 사용자가 `admins`에 있는지 |
| `admin_save_chart(track_ids text[])` | 어드민 TOP 100 저장 | 순위를 통째로 바꿈(최대 100곡) |
| `admin_rename_artist(old_name, new_name, new_data)` | 어드민 가수 이름 바꾸기 | 가수와, 앨범·곡에 적힌 이름을 한 거래로 바꿈 |
| `admin_publish_catalog(catalog, summary)` → bigint | 어드민 게시 | 게시본을 남기고 번호를 돌려줌 |
| `admin_list_members()` | 어드민 사용자 화면 | 사용자와 마지막 동기화 시각·보관함 |

`admin_*` 함수는 안에서 관리자인지 확인하고 아니면 거절합니다(PostgreSQL 오류 코드 `42501`, 어드민은 "관리자 권한이 없습니다"로 안내). 어드민 화면 코드는 이 표·함수를 직접 부르지 않고 `admin/src/shared/api/repository.ts`의 `AdminRepository`(데모 구현과 Supabase 구현이 같은 모양)만 씁니다.

## 3. PC 앱 IPC (preload 브리지)

PC 앱의 화면은 격리되어 있어(`contextIsolation`, `sandbox`) Node.js에 닿지 못하고, `electron/preload.cjs`가 내준 네 객체로만 메인 프로세스와 이야기합니다. 메인 프로세스는 화면이 넘긴 값을 믿지 않고 모두 검사합니다.

### `window.gaonAudio` (재생기 실행 파일이 있을 때만)

| 화면이 부르는 함수 | IPC 채널 | 검사 | 하는 일 |
| --- | --- | --- | --- |
| `prepareUrl(url)` → 파일 이름 | `audio:prepareUrl`(invoke) | 허용한 미디어 주소로 시작하는지, 음악 폴더 곡이면 폴더 안의 파일인지 | 캐시에 받고 `<sha256>.flac` 이름을 돌려줌. 음악 폴더 곡은 받지 않고 곡 id를 돌려줌 |
| `prepareBytes(bytes)` → 파일 이름 | `audio:prepareBytes`(invoke) | 받은 내용이 FLAC인지 | 내 FLAC·앱에 든 데모 곡을 캐시에 넣음 |
| `load(name)` | `audio:load` | 캐시 파일 이름이나 폴더 곡 id 모양인지 | 재생기에 `load <경로>` |
| `next(name \| null)` | `audio:next` | 캐시 파일 이름이나 폴더 곡 id 모양인지 | 이어 재생할 다음 곡을 알림(갭리스), null이면 지움 |
| `play()` · `pause()` · `stop()` | `audio:command` | 세 명령 중 하나인지 | 재생기에 명령 |
| `seek(seconds)` | `audio:seek` | 유한한 숫자인지 | 위치 이동 |
| `volume(gain)` | `audio:volume` | 0~1의 숫자인지 | 소리의 배율. 1이면 샘플을 바꾸지 않음 |
| `onEvent(listener)` → 해제 함수 | `audio:event`(메인 → 화면) | - | 재생기 이벤트를 받음 |

재생기 이벤트(`event` 값): `output`(실제 출력 형식과 비트 퍼펙트 여부), `status`(재생 중·위치·길이), `advanced`(다음 곡으로 이어 넘어감), `ended`, `ready`, `loaded`, `stopped`, `error`. 타입은 `src/features/player/model/nativePlaylist.ts`의 `HelperEvent`입니다.

### `window.gaonAuth`

| 화면이 부르는 함수 | IPC 채널 | 검사 | 하는 일 |
| --- | --- | --- | --- |
| `signIn(url)` → 돌아온 주소 | `auth:signIn`(invoke) | `https://`로 시작하는지 | 시스템 브라우저에서 로그인하고 `gaon://auth-callback?...`으로 돌아온 주소를 돌려줌(5분 제한) |

### `window.gaonFolder` (음악 폴더)

| 화면이 부르는 함수 | IPC 채널 | 검사 | 하는 일 |
| --- | --- | --- | --- |
| `start()` | `folder:start` | - | 폴더를 훑어 모든 곡을 보냄 |
| `choose()` · `reset()` · `open()` | `folder:choose`·`folder:reset`·`folder:open`(invoke) | 경로를 받지 않음 | 운영체제 창으로 폴더 고르기 · 기본 폴더로 · 탐색기에서 열기 |
| `identify(head, size)` → 곡 id | `folder:identify`(invoke) | 64KB까지의 바이트와 정수인지 | 가져온 내 FLAC이 폴더의 곡과 같은지 견줄 id |
| `saveLyrics(id, text)` | `folder:saveLyrics`(invoke) | 훑어서 찾은 id인지, 진짜 경로가 폴더 안인지, 1MB까지의 글인지, 있던 `.lrc`가 링크가 아닌지 | 곡 옆에 같은 이름의 `.lrc`로 씀. 있던 가사는 처음 한 번 `.lrc.bak`으로 남김 |
| `onUpdate(listener)` → 해제 함수 | `folder:update`(메인 → 화면) | - | 찾은 곡(`tracks`, 같은 이름의 `.lrc` 내용 포함)과 훑기 결과(`done`: 폴더·곡 순서·건너뛴 수) |

음원과 그림은 `gaon-app://app/__folder/audio|art/<곡 id>`로 받습니다(Range 지원). 훑어서 찾은 id가 아니거나 폴더 밖이면 404입니다.

### `window.gaonPlayer` (밖에서 온 재생 요청)

다른 앱이 아래 네 주소로 재생을 조작합니다(예: AI 제로의 "가온 틀어 줘"). macOS는 `open -g gaon://player/play`처럼 부르면 쓰던 앱을 가리지 않습니다.

| 주소 | 하는 일 |
| --- | --- |
| `gaon://player/play` | 지난 재생 목록을 듣던 곡부터 재생. 이미 재생 중이면 그대로 |
| `gaon://player/pause` | 멈춤 |
| `gaon://player/next` · `gaon://player/previous` | 화면의 다음 곡·이전 곡 단추와 같음 |

- 메인 프로세스(`electron/player-link.cjs`)는 네 주소와 글자까지 똑같을 때만 받습니다. 쿼리나 다른 경로가 붙으면 통째로 버리고, 화면에는 정해 둔 낱말만 `player:command`로 보냅니다.
- 화면은 로그인 상태·보관함·재생 목록을 다 읽으면 `onCommand(listener)`로 듣기 시작하고, 이때 `player:ready`를 보냅니다. 그 전에 온 요청은 마지막 하나만 기억했다가 한 번 처리합니다.
- 로그인하지 않았거나 재생 목록이 비었으면 재생하지 않고 화면 위에 까닭을 알립니다(`role="status"`). 멈춤은 언제나 됩니다.
- 창을 앞으로 가져오지 않습니다.

### `window.gaonWindow` (작은 창)

| 함수 | 채널 | 검사 | 결과 |
| --- | --- | --- | --- |
| `mini(on)` | `window:mini`(send) | `true`일 때만 켬. 부른 화면이 든 창만 바꿈 | 창을 340×480으로 줄여 오른쪽 아래 맨 앞에 두고, 끄면 쓰던 자리·크기·최대화로 되돌림(`electron/mini-window.cjs`). 화면을 다시 읽어도 되돌림 |

채널을 더하거나 검사를 바꿀 때는 `pnpm test:desktop`(설치본 실행 검사)과 [보안 정책](../SECURITY.md)의 PC 앱 절을 함께 봅니다.

## 4. 보관함 백업 파일

설정의 「보관함 백업」이 내보내고 가져오는 JSON 파일입니다(`_pages/settings/model/backup.ts`). 서버를 거치지 않고 이 기기에서만 읽고 씁니다.

```json
{
  "kind": "gaon-library",
  "version": 1,
  "exportedAt": "2026-12-08T03:00:00.000Z",
  "library": { "likedIds": [], "likedAt": {}, "unlikedAt": {}, "recentIds": [], "playlists": [], "deletedPlaylistAt": {} }
}
```

- `library`는 보관함 동기화가 서버에 올리는 것과 같은 모양(`LibrarySnapshot`)입니다. 가져올 때 `kind`를 확인한 뒤 같은 검사(`parseSnapshot`)를 거치고, 같은 규칙(`mergeLibraries`)으로 지금 보관함에 합칩니다.
- 내 FLAC·오프라인 저장 곡, 곡별 들은 횟수는 이 기기의 것이라 들어가지 않습니다.
