// 어드민의 뼈대입니다. 주소에 맞는 화면을 고르고, 머리글·알림 영역·꼬리글을 둘러 둡니다.

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { lazy, Suspense, useEffect, useRef, useState, ViewTransition } from 'react';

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
// lazy는 "처음 그릴 때 받는 컴포넌트"를 만듭니다. import()가 받아 온 모듈에서 화면 컴포넌트를 default로 넘겨 줍니다.
// 이렇게 나누면 입장 화면의 첫 묶음에 표·폼 코드가 들어가지 않습니다.
const CatalogPage = lazy(() => import('@admin/pages/catalog').then((m) => ({ default: m.CatalogPage })));
const ChartPage = lazy(() => import('@admin/pages/chart').then((m) => ({ default: m.ChartPage })));
const DashboardPage = lazy(() => import('@admin/pages/dashboard').then((m) => ({ default: m.DashboardPage })));
const PublishPage = lazy(() => import('@admin/pages/publish').then((m) => ({ default: m.PublishPage })));
const UsersPage = lazy(() => import('@admin/pages/users').then((m) => ({ default: m.UsersPage })));

// 화면 → 탭 제목 표입니다. Record<Route, string>이라 화면을 새로 만들고 제목을 빠뜨리면 컴파일 오류가 납니다.
const TITLES: Record<Route, string> = {
  '': '입장',
  dashboard: '대시보드',
  catalog: '음악 카탈로그',
  chart: 'TOP 100 순위',
  users: '사용자·보관함 동기화',
  publish: '카탈로그 게시',
};

// 데모 빌드인지 운영 빌드인지입니다. 빌드할 때 정해지는 값이라 컴포넌트 밖에 둡니다.
const MODE = ADMIN_DEMO ? 'demo' : 'supabase';

// 데모 안내 띠입니다. 들어온 뒤 모든 화면 위에 보입니다(공개 데모는 데모임과 초기화 방법을 화면에서 알려야 합니다).
function DemoBar() {
  return (
    <aside className="demo-bar" aria-label="데모 안내">
      <strong>데모 모드</strong>
      <span>가상의 데이터로 돌고, 고친 내용은 이 브라우저에만 저장되며 앱에는 반영되지 않습니다.</span>
      <ResetDemoButton />
    </aside>
  );
}

// 화면 전체의 틀입니다.
function Shell() {
  // 지금 주소가 가리키는 화면입니다. 모르는 주소면 null입니다.
  const path = usePath();
  // 지금 들어와 있는 관리자입니다(TanStack Query). data가 있으면 들어온 것입니다.
  const session = useSession();
  // main은 본문 요소를 가리키는 ref, first는 "처음 그린 화면인지"를 기억하는 ref입니다.
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  const signedIn = Boolean(session.data);

  useEffect(() => {
    // 들어오지 않았으면 입장 화면, 들어왔는데 입장 화면이면 대시보드로 보냅니다.
    // replace로 바꿔 기록에 남기지 않으므로 뒤로 가기로 되돌아가 헛돌지 않습니다.
    if (session.isPending) return;
    if (!signedIn && path !== '') navigate('', { replace: true });
    if (signedIn && path === '') navigate('dashboard', { replace: true });
  }, [session.isPending, signedIn, path]);

  useEffect(() => {
    // 화면마다 제목이 다르고(WCAG 2.4.2), 화면을 옮기면 맨 위로 올리고 초점을 새 본문으로 옮깁니다.
    // 처음 화면에서는 초점을 옮기지 않아, Tab을 처음 누르면 본문 바로가기가 먼저 나옵니다.
    document.title = `${path == null ? '없는 화면' : TITLES[path]} - GAON 어드민`;
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo(0, 0);
    main.current?.focus();
  }, [path]);

  // 그릴 화면을 고릅니다. 위에서부터 차례로: 불러오는 중 → 오류 → 없는 주소 → 입장 → 각 화면.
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
      {/* 본문 바로가기입니다. 키보드 사용자가 머리글의 메뉴를 건너뛰고 본문으로 갑니다. */}
      <a className="skip-link" href="#main">
        본문 바로가기
      </a>
      <SiteHeader current={path} signedIn={signedIn} mode={MODE} />
      {/* 저장·게시 결과를 알리는 영역입니다. 처음부터 있어야 화면 낭독기가 바뀐 글을 읽습니다. */}
      <LiveRegion />
      {/* tabIndex={-1}은 Tab으로는 닿지 않지만 코드로 초점을 줄 수 있게 합니다. */}
      <main id="main" ref={main} tabIndex={-1}>
        {signedIn && ADMIN_DEMO && path !== '' ? <DemoBar /> : null}
        {/* Suspense는 안쪽의 lazy 화면이 코드를 받는 동안 fallback을 대신 보여 줍니다. */}
        {/*
          ViewTransition은 화면이 바뀔 때 브라우저의 View Transition API로 앞 화면과 새 화면을 부드럽게 겹쳐 바꿉니다.
          key가 바뀌면 React는 "앞의 것이 사라지고 새것이 생겼다"고 보므로, 주소가 바뀔 때마다 사라짐·나타남 애니메이션이 걸립니다.
          주소 변경이 전환(startTransition)으로 들어와야 걸리며(shared/lib/router.ts의 usePath), 지원하지 않는 브라우저에서는 그냥 바로 바뀝니다.
          update="none"은 같은 화면 안에서 내용이 바뀔 때(검색어로 거르기, 폼 오류 표시)는 애니메이션을 걸지 않게 합니다.
          Suspense도 key와 함께 새로 만들어지므로, 화면 코드를 받는 동안에는 전처럼 PageLoading이 보입니다.
        */}
        <ViewTransition key={path ?? 'not-found'} update="none">
          <Suspense fallback={<PageLoading />}>{page}</Suspense>
        </ViewTransition>
      </main>
      <SiteFooter />
    </>
  );
}

// 앱의 루트입니다. 서버 데이터 저장소(QueryClient)를 한 번만 만들어 아래 화면들이 함께 쓰게 합니다.
export function App() {
  // useState에 함수를 넘기면 처음 한 번만 실행됩니다. 실패하면 한 번만 다시 시도하고, 창으로 돌아올 때 다시 받지는 않습니다.
  const [client] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } } }));
  return (
    <QueryClientProvider client={client}>
      <Shell />
    </QueryClientProvider>
  );
}
