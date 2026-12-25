// 모르는 주소로 들어왔을 때의 화면입니다.

import { routeLink } from '@admin/shared/lib';

export function NotFoundPage() {
  return (
    <div className="page">
      <p className="eyebrow">404</p>
      {/* 다른 화면의 머리말과 제목 사이(page-hero의 gap)와 같은 간격입니다. */}
      <h1 className="display" style={{ marginTop: 20 }}>없는 화면입니다</h1>
      <p className="lead" style={{ marginTop: 24 }}>
        주소를 확인하거나 대시보드로 돌아가세요.
      </p>
      <p style={{ marginTop: 32 }}>
        {/* 대시보드로 가는 링크입니다. routeLink가 href와 클릭 처리를 함께 줍니다. */}
        <a className="line-button" {...routeLink('dashboard')}>
          대시보드로
        </a>
      </p>
    </div>
  );
}
