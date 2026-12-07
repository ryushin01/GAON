// 모든 화면 아래의 꼬리글입니다.

import { Eclipse, Starfield } from '@admin/shared/ui';

/** 꼬리글: 일식과 워드마크, 짧은 문장. 워드마크는 머리글에 같은 글이 있어 꾸밈으로 숨깁니다. */
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Starfield count={60} seed={23} />
      <Eclipse />
      <div className="wordmark" aria-hidden="true">
        <span className="wordmark-name">GAON</span>
        <span className="wordmark-sub">Admin console</span>
      </div>
      <p className="footer-motto">모든 소리가 시작되는 곳.</p>
      <p className="footer-legal">GAON 운영 어드민 · Hi-Res FLAC 카탈로그 · 가상 데이터로 만든 포트폴리오 프로젝트</p>
    </footer>
  );
}
