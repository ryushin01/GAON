# 외부 연동

| 대상 | 쓰임 | 설정(이름만) | 없을 때 |
| --- | --- | --- | --- |
| 공개 미디어(GitHub Pages `/GAON/media`) | 카탈로그·FLAC·그림 | `EXPO_PUBLIC_MEDIA_BASE_URL`(비우면 공개 주소) | 앱에 든 오프라인 스냅숏 |
| Supabase | 소셜 로그인(카카오·Google·GitHub), 보관함 동기화, 운영 어드민 표(RLS) | `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`(공개용 키만), 저장소 변수 `SUPABASE_URL`·`SUPABASE_PUBLISHABLE_KEY` | 데모 로그인(이 기기만 저장) |
| GitHub API·Gist | 소유자 로그인(토큰 주인 확인), 비공개 Gist에 보관함 저장, 설정 화면의 최신 Release 확인 | 사용자가 넣는 Fine-grained 토큰(Gist 읽기·쓰기만) | 소유자 로그인 없음 |
| USGS 지진·Open-Meteo 바다 물결 | 청음 행사 공간의 입력 표시와 소리의 흔들림(들어갔을 때만, 보내는 개인 정보 없음) | 없음(공개 주소, 열쇠 없음) | 지어낸 값으로 움직임 |
| GitHub Actions·Releases | CI, 미디어·웹 배포, PC 설치본 빌드와 Release | 워크플로(`.github/workflows`) | - |

- Supabase 마이그레이션은 `supabase/migrations`(보관함 `20261110000000_libraries.sql`, 어드민 `20261127000000_admin.sql`)이며, 운영 DB에는 `supabase-migrate.yml`(토큰·프로젝트 ref를 등록했을 때)이나 SQL Editor로 적용합니다([개발 가이드](DEVELOPMENT.md#운영-supabase에-적용하기)).
- 외부(공개 미디어·Supabase·GitHub API)가 끊겨도 화면이 비거나 깨지면 안 되고, 오프라인 E2E가 이를 검사합니다.
- 이 저장소가 직접 정의한 주소와 모양(공개 미디어의 `catalog.json`, Supabase 표·함수, PC 앱 IPC)은 [API](API.md)에, 흐름은 [시퀀스 다이어그램](sequence-diagrams.md)에 있습니다.
- GitHub REST API는 Apollo Client(RestLink)로 부릅니다(`src/shared/api/github.ts`·`releases.ts`). 응답은 받은 뒤 모양을 확인하고, 1MB가 넘어 잘린 Gist 파일은 원본 주소로 다시 받습니다.
