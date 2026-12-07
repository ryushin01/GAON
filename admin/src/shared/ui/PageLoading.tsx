// 화면 사이의 로딩 표시입니다.

/** 화면을 옮기며 그 화면의 코드를 받는 동안 보이는 로딩 표시. 화면 낭독기에는 상태 영역으로 알립니다. */
export function PageLoading() {
  return (
    <div className="page page-loading" role="status" aria-live="polite">
      <span className="page-loading-bar" aria-hidden="true" />
      <p className="body-text">불러오는 중…</p>
    </div>
  );
}
