// shared/config의 공개 API입니다. 다른 층은 `@/shared/config`에서만 가져오고 안쪽 파일을 직접 가리키지 않습니다(FSD 규칙).
// `export *`는 그 파일이 내보낸 것을 전부 다시 내보냅니다.

export * from './env';
export * from './theme';
