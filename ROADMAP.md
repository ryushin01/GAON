# 로드맵

현재 버전은 `package.json`·`app.json`의 `version`과 `CHANGELOG.md`를 따릅니다. 아래는 이 저장소의 문서에서 확인한 방향입니다.

## 완료한 것

- 모바일 앱(Expo), PC 앱(Electron, Windows·macOS), 웹 데모, 운영 어드민(`admin/`)
- Hi-Res FLAC 재생, 비트 퍼펙트 출력(PC 앱, macOS Core Audio·Windows WASAPI)과 갭리스, 오프라인 저장, 내 FLAC 가져오기
- 소셜 로그인과 보관함 동기화(Supabase), 소유자 로그인(비공개 Gist)
- 오프라인 데모 대체, 번들 크기·Lighthouse 예산, 시각 회귀·axe 검사

## 예정·한계

- Windows WASAPI 독점은 하드웨어 장치로 시험하지 못했습니다(가상 장치 VB-CABLE까지 확인). 비트 퍼펙트·갭리스를 "확인됨"이라고 쓸 때는 `docs/development.md`의 검사 범위 표를 따릅니다.
- PC 설치본 자동 업데이트는 코드 서명이 필요해 아직 없습니다.
- 운영 Supabase 마이그레이션은 자동으로 올리는 방식이 없어 SQL Editor에서 실행합니다(`docs/development.md`의 "운영 Supabase에 적용하기").


## 고도화 후보

2026-12-08 소스 정리(1.5.8) 때 살펴본 것입니다. 정해진 일정은 없습니다.

- 재생: 잠들기 타이머, 재생 목록 순서 바꾸기(위·아래 단추), 이 기기에서 많이 들은 곡 통계. 곡 사이 겹치기(크로스페이드)와 음량 고르기는 무손실 원칙과 어긋나 하지 않습니다
- 보관함: 플레이리스트 이름 바꾸기 화면(스토어의 `renamePlaylist`는 있고 화면이 없음), 플레이리스트 안 곡 순서 바꾸기, 보관함 내보내기·가져오기(JSON)
- 검색: 맞은 글자 강조, 최근 검색어, 가사 검색
- 화면: 어드민 화면 전환에 React `<ViewTransition>`, 키보드 단축키(Space 재생·정지, 좌우 탐색) 안내
- 품질: 웹 첫 묶음 예산의 여유 확보(여유가 약 0.3 kB라 `@apollo/client` 4.3.9와 `graphql` 17을 올리지 못하고 있음. `graphql` 17은 Apollo 지연 묶음을 약 25 kB 키움)
- PC 앱: 코드 서명과 자동 업데이트, Windows 하드웨어 장치 청취 확인
