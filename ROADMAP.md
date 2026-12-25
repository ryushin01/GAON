# 로드맵

현재 버전은 `package.json`·`app.json`의 `version`과 `CHANGELOG.md`를 따릅니다. 아래는 이 저장소의 문서에서 확인한 방향입니다.

## 완료한 것

- 모바일 앱(Expo), PC 앱(Electron, Windows·macOS), 웹 데모, 운영 어드민(`admin/`)
- Hi-Res FLAC 재생, 비트 퍼펙트 출력(PC 앱, macOS Core Audio·Windows WASAPI)과 갭리스, 오프라인 저장, 내 FLAC 가져오기
- 내 FLAC을 등록할 때 곡 정보(장르 등) 설정·등록 뒤 수정, 어드민 곡 폼의 FLAC 메타데이터 읽기 (1.13.0)
- 소셜 로그인과 보관함 동기화(Supabase), 소유자 로그인(비공개 Gist)
- 오프라인 데모 대체, 번들 크기·Lighthouse 예산, 시각 회귀·axe 검사
- 당겨서 새로 고침(모바일)과 새로 고침 버튼(키보드·웹·PC 앱) (1.11.0)
- 웹 데모(휴대폰 브라우저)의 터치 당김 (1.12.0)

## 예정·한계

- Windows WASAPI 독점은 하드웨어 장치로 시험하지 못했습니다(가상 장치 VB-CABLE까지 확인). 비트 퍼펙트·갭리스를 "확인됨"이라고 쓸 때는 `docs/DEVELOPMENT.md`의 검사 범위 표를 따릅니다.
- PC 설치본 자동 업데이트는 코드 서명이 필요해 아직 없습니다.
- 운영 Supabase 마이그레이션은 `supabase-migrate.yml`이 올립니다. 토큰과 프로젝트 ref를 등록해야 켜집니다(`docs/DEVELOPMENT.md`의 "운영 Supabase에 적용하기").


## 고도화 후보

2026-12-08 소스 정리(1.5.8) 때 살펴본 것입니다. 정해진 일정은 없습니다.

- 재생: 곡 사이 겹치기(크로스페이드)와 음량 고르기는 무손실 원칙과 어긋나 하지 않습니다
- PC 앱: 코드 서명과 자동 업데이트, Windows 하드웨어 장치 청취 확인
