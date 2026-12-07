// 본문 바로가기입니다(웹·PC 앱용). 키보드 사용자가 Tab을 처음 누르면 나타나, 메뉴를 건너뛰고 본문으로 갑니다(WCAG 2.4.1).
// 이 파일은 웹에서만 쓰이므로 React Native 컴포넌트 대신 HTML 요소(nav, a)를 직접 씁니다.

export function SkipLink() {
  return (
    <nav aria-label="바로가기">
      <a
        // 평소에는 화면 밖에 있다가 초점을 받으면 보입니다. 모양은 public의 전역 CSS에 있습니다.
        className="skip-link"
        href="#main"
        onClick={(event) => {
          // 주소에 #main을 붙이면 라우터가 화면 이동으로 오해할 수 있어, 주소는 그대로 두고 초점만 본문으로 옮깁니다.
          event.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        본문 바로가기
      </a>
    </nav>
  );
}
