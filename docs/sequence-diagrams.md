# 시퀀스 다이어그램

GAON의 주요 흐름입니다. 코드 위치는 저장소 루트 기준입니다.

1. [비트 퍼펙트 재생 (PC 앱)](#1-비트-퍼펙트-재생-pc-앱) · 2. [로그인과 보관함 동기화](#2-로그인과-보관함-동기화) · 3. [첫 화면과 오프라인 대체](#3-첫-화면과-오프라인-대체) · 4. [곡 고르기와 재생 큐](#4-곡-고르기와-재생-큐) · 5. [오프라인 저장](#5-오프라인-저장) · 6. [어드민 편집에서 앱까지](#6-어드민-편집에서-앱까지) · 7. [새로 고침(당김·버튼)](#7-새로-고침당김버튼) · 8. [내 FLAC 등록](#8-내-flac-등록) · 9. [음악 폴더 읽기 (PC 앱)](#9-음악-폴더-읽기-pc-앱) · 10. [가사 맞추기](#10-가사-맞추기)

## 1. 비트 퍼펙트 재생 (PC 앱)

설정에서 **비트 퍼펙트** 를 켜면 Chromium 대신 `native/gaon-audio` 재생기가 소리를 냅니다.

```mermaid
sequenceDiagram
    actor 사용자
    participant 화면 as 플레이어<br/>(features/player)
    participant 프리로드 as window.gaonAudio<br/>(electron/preload.cjs)
    participant 메인 as Electron 메인<br/>(electron/native-audio.cjs)
    participant 캐시 as 앱 캐시 폴더
    participant 재생기 as gaon-audio (C)
    participant 장치 as 출력 장치<br/>(Core Audio / WASAPI)

    사용자->>화면: 곡 재생
    화면->>프리로드: prepareUrl(FLAC 주소)
    프리로드->>메인: ipc audio:prepareUrl
    메인->>메인: 허용한 미디어 주소인지 확인
    alt 캐시에 없음
        메인->>캐시: 내려받아 SHA-256 이름으로 저장
    end
    메인-->>화면: 파일 이름
    화면->>메인: ipc audio:load(이름)
    Note over 화면,메인: 곡을 빨리 넘기면 마지막 곡만 load
    메인->>재생기: 처음이면 실행(spawn), stdin "load 경로"
    재생기->>장치: macOS 샘플레이트 전환 후 직접 쓰기(음량 조절이 없는 장치만 hog)<br/>Windows 독점 모드를 곡 형식으로 열기
    alt 장치가 형식을 받지 않거나 다른 앱이 사용 중
        재생기->>장치: 공유 모드로 재생
        재생기-->>메인: stdout {bitPerfect: false, 이유}
    else
        재생기-->>메인: stdout {bitPerfect: true, 샘플레이트, 비트}
    end
    메인-->>화면: 상태 전달
    화면-->>사용자: 출력 배지에 실제 출력 상태 표시
    화면->>메인: 다음 곡 audio:prepareUrl, audio:next(이름)
    메인->>재생기: stdin "next 경로"
    Note over 재생기: 지금 곡을 다 읽으면 같은 형식의 다음 곡을<br/>링 버퍼에 바로 이어 씀 (장치를 다시 열지 않음)
    재생기-->>화면: stdout {advanced, 다음 곡 이름}
    화면-->>사용자: 곡 정보만 바꿈 (곡 사이 끊김 없음, 갭리스)
    사용자->>화면: 일시정지 / 위치 이동
    화면->>메인: audio:command / audio:seek
    메인->>재생기: stdin 명령
```

형식이 다른 곡은 이어 붙이지 않습니다. 재생기가 곡이 끝났다고 알리면(`ended`) 화면이 미리 받아 둔 다음 곡을 불러와 장치를 새 형식으로 엽니다.

## 2. 로그인과 보관함 동기화

빌드에 Supabase 키가 있으면 실제 소셜 로그인, 없으면 데모 로그인이나 소유자 로그인(GitHub 토큰, 비공개 Gist)으로 동작합니다.

```mermaid
sequenceDiagram
    actor 사용자
    participant 설정 as 설정 화면<br/>(_pages/settings)
    participant 로그인 as 로그인 창<br/>(웹: 같은 페이지, PC: 시스템 브라우저, 앱: expo-web-browser)
    participant 수파 as Supabase Auth (PKCE)
    participant 동기화 as sync-library
    participant 서버 as 보관함 저장소<br/>(Supabase 또는 비공개 Gist)

    사용자->>설정: 카카오 / Google / GitHub 로그인
    alt 키가 있는 빌드
        설정->>로그인: 로그인 창 열기
        로그인->>수파: 인증
        수파-->>로그인: gaon://auth-callback?code=…
        로그인->>수파: 코드 교환
        수파-->>설정: 세션
    else 키가 없는 빌드
        설정-->>사용자: 데모 로그인 (보관함은 이 기기에만)
    end
    설정->>동기화: 로그인됨
    동기화->>서버: 서버의 마지막 저장 시각
    동기화->>동기화: decideSync(기기 기록, 사용자, 서버 시각)
    alt 서버에 없음
        동기화->>서버: push
    else 다른 계정이었거나 양쪽 모두 바뀜
        동기화->>동기화: mergeLibraries (항목마다 더한 시각과 삭제 기록 비교)
        동기화->>서버: 합친 보관함 저장 (merge)
    else 서버만 바뀜
        서버-->>동기화: pull
    else 기기만 바뀜
        동기화->>서버: push
    end
    Note over 동기화,서버: Supabase 저장은 읽은 때의 저장 시각이 그대로일 때만(조건부). 거절되면 다시 받아 합쳐 올림(세 번까지)
    Note over 동기화,서버: 도중에 계정이 바뀌면 결과를 버리고 새 계정으로 다시 맞춤
    Note over 동기화,서버: 가져온 내 FLAC 파일은 올리지 않음
```

## 3. 첫 화면과 오프라인 대체

앱은 화면 코드를 준비하는 동안 카탈로그를 먼저 요청하고, 받지 못하면 앱에 든 데모 카탈로그로 넘어갑니다.

```mermaid
sequenceDiagram
    actor 사용자
    participant 입구 as 앱 입구<br/>(index.ts → _app/prefetch.ts)
    participant 카탈로그 as fetchCatalog<br/>(entities/music/api/catalog.ts)
    participant 아폴로 as Apollo RestLink<br/>(shared/api, 처음 요청 때 받음)
    participant 미디어 as 공개 미디어<br/>(catalog.json, FLAC, 앨범 아트)
    participant 스냅숏 as 앱에 든 스냅숏<br/>(public/offline-media)
    participant 홈 as 홈 디스크 무대

    입구->>카탈로그: prefetchCatalog (라우터보다 먼저)
    카탈로그->>아폴로: restQuery(REMOTE_CATALOG)
    아폴로->>미디어: GET /catalog.json (8초 제한)
    alt 받음
        미디어-->>카탈로그: 카탈로그
        카탈로그->>카탈로그: parseRawCatalog → toCatalog(상대 경로를 주소로)
    else 요청 실패 · 오류 응답 · 8초 초과 · 형식 오류
        카탈로그->>스냅숏: readSnapshot
        스냅숏-->>카탈로그: 데모 카탈로그 (snapshot: true)
        Note over 카탈로그,홈: 화면 위에 「오프라인 데모」 안내(role="status")<br/>웹·PC 앱은 「빛」 1·2번 곡까지 앱 안의 주소로 재생
    end
    입구->>홈: 화면 렌더링 (useCatalog가 먼저 보낸 요청을 이어받음)
    홈->>미디어: 가운데 디스크 이미지만 먼저 요청 (priority high)
    미디어-->>홈: 이미지 도착 → markFirstImage
    홈->>미디어: 옆 디스크와 아래 구역의 이미지 (4초가 지나면 기다리지 않고 요청)
    Note over 카탈로그: 스냅숏을 보여 주는 동안은 1분마다,<br/>공개 카탈로그는 1시간마다 다시 받을 수 있음(staleTime)
```

## 4. 곡 고르기와 재생 큐

큐를 바꾸는 작업은 한 줄(`serial`)로 세워 하나씩 실행합니다. 주소를 구하느라 기다리는 사이에 다른 곡을 눌러도 마지막에 누른 곡만 재생됩니다.

```mermaid
sequenceDiagram
    actor 사용자
    participant 목록 as 곡 목록<br/>(widgets/track-list)
    participant 엔진 as 재생 엔진<br/>(features/player/model/engine.ts)
    participant 저장소 as 기기 저장소<br/>(entities/library, 내 FLAC·오프라인 저장)
    participant 재생기 as 재생기<br/>(expo-audio 또는 비트 퍼펙트 재생기)
    participant 스토어 as usePlayerStore
    participant 화면 as 미니 플레이어·플레이어

    사용자->>목록: 곡 A 누름
    목록->>엔진: playTracks(목록, A)
    엔진->>엔진: 번호표 ticket = ++request, serial 줄에 세움
    사용자->>목록: 곧바로 곡 B 누름
    목록->>엔진: playTracks(목록, B) (번호표가 하나 더 늘어남)
    엔진->>저장소: A 큐의 곡마다 playableUri (저장한 파일이 있으면 그 주소, 없으면 스트리밍 주소)
    저장소-->>엔진: 주소들
    엔진->>엔진: ticket ≠ request → A 요청은 버림
    엔진->>저장소: B 큐의 주소 구하기
    저장소-->>엔진: 주소들
    엔진->>재생기: clear → add(주소…) → skipTo(B의 위치) → play
    엔진->>스토어: queue, index, currentTime 0, error 없음
    엔진->>저장소: releaseAudioUris(큐의 곡) — 큐에 없는 곡의 재생 주소를 놓음
    재생기-->>엔진: playlistStatusUpdate (0.25초마다)
    엔진->>스토어: playing, currentTime, duration
    스토어-->>화면: 필요한 값만 골라 구독한 컴포넌트만 다시 그림
    재생기-->>엔진: trackChanged (다음 곡으로 넘어감)
    엔진->>스토어: index
    엔진->>저장소: 최근 재생에 더함 (보관함 동기화가 30초 모아 올림)
```

웹 재생기는 곡 파일을 받지 못해도 오류를 내지 않아, 엔진이 "재생을 요청했는데 재생도 받기도 아닌 상태"를 보고 「곡을 불러오지 못했습니다…」를 알립니다(`role="alert"`).

## 5. 오프라인 저장

좋아요·플레이리스트의 스트리밍 곡을 기기에 저장합니다. 한꺼번에 받으면 재생 중인 스트리밍이 끊길 수 있어 한 곡씩 받습니다.

```mermaid
sequenceDiagram
    actor 사용자
    participant 버튼 as SaveOfflineButton<br/>(features/save-offline)
    participant 작업 as saveOffline · work
    participant 보관함 as useLibraryStore<br/>(offlineTracks, fileTrash)
    participant 저장소 as 기기 저장소<br/>(앱: 문서 폴더, 웹·PC: IndexedDB)
    participant 미디어 as 공개 미디어

    사용자->>버튼: 오프라인 저장
    버튼->>작업: saveOffline(아직 저장하지 않은 곡)
    작업->>작업: 받을 줄(queue)에 더함, 실패 기록 지움
    loop 줄의 맨 앞 곡부터 하나씩
        작업->>보관함: trashFiles(곡) — 받는 도중 앱이 꺼지면 다음에 켤 때 지우도록
        작업->>미디어: FLAC 받기
        미디어-->>저장소: 파일 저장
        작업->>미디어: 앨범 아트 받기 (실패해도 계속)
        alt 다 받음
            작업->>보관함: addOfflineTrack(곡) — 지울 목록에서 뺌
        else 사용자가 멈춤
            작업->>저장소: 받다 만 파일 지움
        else 실패 (인터넷 · 저장 공간 부족)
            작업->>작업: failed에 까닭 기록
            작업->>저장소: 받다 만 파일 지움
        end
    end
    버튼-->>사용자: 요약 글자 갱신, 시작과 끝·실패만 화면 낭독기에 알림
    Note over 보관함,저장소: 저장한 곡을 지울 때 재생 목록에 있는 곡의 파일은<br/>큐에서 빠질 때까지 지우기를 미룸(재생이 끊기지 않게)
```

## 6. 어드민 편집에서 앱까지

어드민에서 고친 카탈로그는 게시본으로 남고, 웹 배포가 그 게시본으로 공개 미디어의 `catalog.json`을 다시 만듭니다. 앱은 지금처럼 정적 파일만 읽습니다.

```mermaid
sequenceDiagram
    actor 관리자
    participant 어드민 as 운영 어드민<br/>(admin/, AdminRepository)
    participant DB as Supabase<br/>(catalog_items, chart_entries, catalog_publications)
    participant 배포 as deploy-media.yml<br/>(main 푸시 · 6시간마다 · 수동)
    participant 검사 as scripts/catalog-publication.mjs
    participant 페이지 as GitHub Pages<br/>(/GAON/media/catalog.json)
    participant 앱 as 설치한 앱 · 웹 데모

    관리자->>어드민: 가수·앨범·곡 수정, 숨김, TOP 100 순서
    어드민->>DB: upsert · admin_save_chart (관리자만, RLS)
    관리자->>어드민: 게시
    어드민->>어드민: buildPublicCatalog (숨긴 항목 빼기, 순위·변동 계산)
    어드민->>DB: admin_publish_catalog(catalog, summary)
    DB-->>어드민: 게시본 번호
    배포->>DB: 마지막 게시본 읽기 (공개용 키)
    alt 예약 실행인데 새 게시본이 없음
        배포-->>배포: 배포하지 않음
    else
        배포->>검사: 게시본의 형식과 음원·그림이 공개 미디어에 있는지 확인
        검사-->>배포: catalog.json (없는 음원의 곡·앨범은 뺌)
        배포->>페이지: 웹 데모·어드민 데모·미디어 배포
        앱->>페이지: GET catalog.json
    end
    Note over 어드민: 공개 데모(ADMIN_DEMO=1)는 Supabase 대신 이 브라우저의 localStorage에만 저장하고<br/>앱에는 반영되지 않음
```

## 7. 새로 고침(당김·버튼)

새로 고침 버튼이 있는 화면(홈, TOP 100, 검색, 보관함, 앨범, 가수, 플레이리스트, 곡 정보)은 당김과 버튼이 같은 `onRefresh`를 부릅니다(`src/shared/ui/Refresh.tsx`, 1.11.0, 웹 터치 당김 1.12.0). 카탈로그를 받지 못하면 3절의 오프라인 대체가 그대로 적용됩니다.

```mermaid
sequenceDiagram
    actor 사용자
    participant 입력 as RefreshControl(iOS·Android)<br/>WebPull(웹·PC 앱 터치)<br/>RefreshButton(키보드·마우스)
    participant 훅 as useRefresh
    participant 쿼리 as TanStack Query refetch<br/>(카탈로그)
    participant 알림 as LiveRegion role="status"<br/>(iOS는 announceForAccessibility)

    사용자->>입력: 맨 위에서 64px 넘게 당겼다 놓음 또는 버튼
    Note over 입력: 웹은 터치만 당김으로 봄(휠·트랙패드·두 손가락·가로 넘김·맨 위가 아님은 무시)
    입력->>훅: onRefresh()
    alt 이미 새로 고치는 중
        훅-->>입력: 무시(버튼은 disabled·aria-busy)
    else
        훅->>알림: "새로 고치는 중입니다."
        훅->>쿼리: refetch()
        alt 성공
            쿼리-->>훅: { isError: false }
            훅->>알림: "새로 고쳤습니다."
        else 실패
            쿼리-->>훅: { isError: true }
            훅->>알림: "새로 고치지 못했습니다." (화면의 오류 안내·다시 시도는 그대로)
        end
    end
```

## 8. 내 FLAC 등록

기기의 FLAC을 골라 곡 정보를 정해 등록하는 흐름입니다. 파일은 기기 밖으로 나가지 않습니다.

```mermaid
sequenceDiagram
    actor 사용자
    participant 버튼 as ImportFlacButton<br/>(features/import-local)
    participant 파서 as parseFlac<br/>(shared/lib/flac)
    participant 창 as LocalTrackDialog
    participant 저장소 as 기기 저장소<br/>(IndexedDB · 문서 폴더)
    participant 보관함 as useLibraryStore

    사용자->>버튼: 기기에서 FLAC 가져오기
    버튼->>사용자: 파일 고르기 창(.flac 여러 개)
    사용자-->>버튼: 고른 파일
    loop 파일마다
        버튼->>파서: 파일 앞 8MB
        alt FLAC이 아님·음질 정보 없음
            파서-->>버튼: NotFlacError(이름을 모아 둠)
        else 읽음
            파서-->>버튼: 태그·음질·길이·앨범 아트
        end
    end
    loop 읽은 파일마다
        버튼->>창: 미리 채운 곡 정보(1 / N)
        사용자->>창: 제목·가수·앨범·장르 등 수정 후 저장
        alt 검사에 걸림
            창-->>사용자: 오류 문구, 첫 오류 칸으로 초점
        else 통과
            창->>저장소: 파일·앨범 아트 저장
            창->>보관함: 곡 정보 추가(localTracks)
        end
    end
    버튼-->>사용자: 「N곡을 가져왔습니다」(거른 파일 이름은 alert)
    Note over 사용자,보관함: 등록한 뒤: 더보기 → 곡 정보 수정(updateLocalTrack, 재생 목록은 updateTrackInfo) · 보관함에서 삭제
```

## 9. 음악 폴더 읽기 (PC 앱)

폴더에 넣어 둔 FLAC을 등록 없이 보관함에 올리는 흐름입니다. 음원은 읽기만 하고, 화면에는 경로를 여는 통로를 주지 않습니다.

```mermaid
sequenceDiagram
    participant 화면 as startMusicFolder<br/>(features/import-local)
    participant 메인 as music-folder.cjs<br/>(메인 프로세스)
    participant 폴더 as 음악 폴더<br/>(기본 음악/GAON)
    participant 보관함 as useLibraryStore

    화면->>메인: folder:start
    alt 직접 고른 폴더가 없음(외장 드라이브 등)
        메인-->>화면: done(missing) · 폴더를 만들지 않고 알림
    else 폴더가 있음(기본 폴더는 없으면 만듦)
        메인->>폴더: 훑기(FLAC과 같은 이름의 .lrc)
        loop 새로 생겼거나 바뀐 곡 묶음마다
            메인-->>화면: folder:update(id·태그·가사)
        end
        메인-->>화면: done(남은 곡의 id, 거른 파일 수)
    end
    화면->>메인: folder:identify(가져온 내 FLAC이 폴더의 곡과 같은지)
    화면->>보관함: setFolderTracks(가져온 곡과 같은 것은 뺌)
    Note over 메인,폴더: 켜 둔 동안 폴더가 바뀌면 다시 훑어 바뀐 곡만 보냄
```

## 10. 가사 맞추기

내 FLAC의 가사에 시각을 적어 부르는 줄을 강조하는 흐름입니다. FLAC은 고치지 않습니다.

```mermaid
sequenceDiagram
    actor 사용자
    participant 창 as LyricsSyncDialog<br/>(_pages/player)
    participant 저장 as saveLyrics<br/>(features/import-local)
    participant 메인 as music-folder.cjs<br/>(PC 앱)
    participant 보관함 as useLibraryStore
    participant 패널 as LyricsPanel

    사용자->>창: 가사 맞추기(또는 가사 시각 고치기)
    loop 줄마다
        사용자->>창: 줄이 시작할 때 「지금 시작」(스페이스 바)
        창->>창: currentPosition()의 시각을 적고 다음 줄로
    end
    사용자->>창: 저장
    창->>저장: 맞춘 가사
    alt 음악 폴더의 곡
        저장->>메인: folder:saveLyrics(곡 id, LRC 글)
        메인->>메인: 원래 있던 .lrc는 처음 한 번 .lrc.bak으로 남기고 곡 옆에 씀
    else 폴더에서 막 빠진 곡
        저장-->>창: 오류(저장하지 않음)
    end
    opt 가져온 내 FLAC
        저장->>보관함: updateLocalTrack(가사)
    end
    창->>패널: 새 가사
    패널-->>사용자: 지금 부르는 줄을 밝고 굵게, 화면이 따라감
```
