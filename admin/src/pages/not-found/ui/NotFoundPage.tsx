import { navigate, routeHref } from '@admin/shared/lib';

export function NotFoundPage() {
  return (
    <div className="page">
      <p className="eyebrow">404</p>
      <h1 className="display">없는 화면입니다</h1>
      <p className="lead" style={{ marginTop: 24 }}>
        주소를 확인하거나 대시보드로 돌아가세요.
      </p>
      <p style={{ marginTop: 32 }}>
        <a
          className="line-button"
          href={routeHref('dashboard')}
          onClick={(event) => {
            event.preventDefault();
            navigate('dashboard');
          }}
        >
          대시보드로
        </a>
      </p>
    </div>
  );
}
