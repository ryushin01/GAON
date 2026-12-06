import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';

import { useSession } from '@admin/entities/session';
import { ResetDemoButton } from '@admin/features/auth';
import { EntryPage } from '@admin/pages/entry';
import { NotFoundPage } from '@admin/pages/not-found';
import { ADMIN_DEMO } from '@admin/shared/config';
import { navigate, usePath, type Route } from '@admin/shared/lib';
import { LiveRegion, PageLoading } from '@admin/shared/ui';
import { SiteFooter } from '@admin/widgets/site-footer';
import { SiteHeader } from '@admin/widgets/site-header';

// 입장·없는 화면을 뺀 화면은 옮길 때 코드를 받아 열고, 받는 동안 PageLoading을 보입니다.
const CatalogPage = lazy(() => import('@admin/pages/catalog').then((m) => ({ default: m.CatalogPage })));
const ChartPage = lazy(() => import('@admin/pages/chart').then((m) => ({ default: m.ChartPage })));
const DashboardPage = lazy(() => import('@admin/pages/dashboard').then((m) => ({ default: m.DashboardPage })));
const PublishPage = lazy(() => import('@admin/pages/publish').then((m) => ({ default: m.PublishPage })));
const UsersPage = lazy(() => import('@admin/pages/users').then((m) => ({ default: m.UsersPage })));

const TITLES: Record<Route, string> = {
  '': '입장',
  dashboard: '대시보드',
  catalog: '음악 카탈로그',
  chart: 'TOP 100 순위',
  users: '사용자·보관함 동기화',
  publish: '카탈로그 게시',
};

const MODE = ADMIN_DEMO ? 'demo' : 'supabase';

function DemoBar() {
  return (
    <aside className="demo-bar" aria-label="데모 안내">
      <strong>데모 모드</strong>
      <span>가상의 데이터로 돌고, 고친 내용은 이 브라우저에만 저장되며 앱에는 반영되지 않습니다.</span>
      <ResetDemoButton />
    </aside>
  );
}

function Shell() {
  const path = usePath();
  const session = useSession();
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  const signedIn = Boolean(session.data);

  // 들어오지 않았으면 입장 화면, 들어왔는데 입장 화면이면 대시보드로 보냅니다.
  useEffect(() => {
    if (session.isPending) return;
    if (!signedIn && path !== '') navigate('', { replace: true });
    if (signedIn && path === '') navigate('dashboard', { replace: true });
  }, [session.isPending, signedIn, path]);

  // 화면마다 제목이 다르고, 화면을 옮기면 초점이 새 본문으로 갑니다.
  useEffect(() => {
    document.title = `${path == null ? '없는 화면' : TITLES[path]} - GAON 어드민`;
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo(0, 0);
    main.current?.focus();
  }, [path]);

  let page = null;
  if (session.isPending) page = <p className="page body-text">불러오는 중…</p>;
  else if (session.isError) page = <p className="page notice">{session.error instanceof Error ? session.error.message : '어드민을 시작하지 못했습니다.'}</p>;
  else if (path == null) page = <NotFoundPage />;
  else if (!signedIn || path === '') page = <EntryPage />;
  else if (path === 'dashboard') page = <DashboardPage />;
  else if (path === 'catalog') page = <CatalogPage />;
  else if (path === 'chart') page = <ChartPage />;
  else if (path === 'users') page = <UsersPage />;
  else page = <PublishPage mode={MODE} />;

  return (
    <>
      <a className="skip-link" href="#main">
        본문 바로가기
      </a>
      <SiteHeader current={path} signedIn={signedIn} mode={MODE} />
      <LiveRegion />
      <main id="main" ref={main} tabIndex={-1}>
        {signedIn && ADMIN_DEMO && path !== '' ? <DemoBar /> : null}
        <Suspense fallback={<PageLoading />}>{page}</Suspense>
      </main>
      <SiteFooter />
    </>
  );
}

export function App() {
  const [client] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } } }));
  return (
    <QueryClientProvider client={client}>
      <Shell />
    </QueryClientProvider>
  );
}
