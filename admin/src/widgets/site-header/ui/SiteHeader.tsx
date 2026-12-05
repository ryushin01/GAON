import { useEffect, useState } from 'react';

import { SignOutButton } from '@admin/features/auth';
import { navigate, routeHref, type Route } from '@admin/shared/lib';

const NAV: { route: Route; label: string }[] = [
  { route: 'dashboard', label: '대시보드' },
  { route: 'catalog', label: '카탈로그' },
  { route: 'chart', label: 'TOP 100' },
  { route: 'users', label: '사용자' },
  { route: 'publish', label: '게시' },
];

type Props = { current: Route | null; signedIn: boolean; mode: 'demo' | 'supabase' };

/** 화면 위 머리글입니다. 내리면 검정 바탕과 가는 선이 생기고, 좁은 화면에서는 메뉴 단추로 엽니다. */
export function SiteHeader({ current, signedIn, mode }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // 화면을 옮기면 열려 있던 메뉴를 닫습니다.
  const [shownRoute, setShownRoute] = useState(current);
  if (shownRoute !== current) {
    setShownRoute(current);
    setOpen(false);
  }
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        document.getElementById('admin-menu-button')?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="site-header" data-scrolled={scrolled || open}>
      {signedIn ? (
        <>
          <button id="admin-menu-button" type="button" className="menu-button" aria-expanded={open} aria-controls="admin-nav" onClick={() => setOpen(!open)}>
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span className="visually-hidden">메뉴</span>
          </button>
          <nav id="admin-nav" className="site-nav" aria-label="어드민 메뉴" data-open={open}>
            <ul>
              {NAV.map(({ route, label }) => (
                <li key={route}>
                  <a
                    className="nav-link"
                    href={routeHref(route)}
                    aria-current={current === route ? 'page' : undefined}
                    onClick={(event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
                      event.preventDefault();
                      navigate(route);
                    }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </>
      ) : (
        <span />
      )}
      <a
        className="wordmark"
        href={routeHref(signedIn ? 'dashboard' : '')}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
          event.preventDefault();
          navigate(signedIn ? 'dashboard' : '');
        }}
      >
        <span className="wordmark-name" lang="en">
          GAON
        </span>
        <span className="wordmark-sub" lang="en">
          Admin console
        </span>
        <span className="visually-hidden"> 어드민 첫 화면</span>
      </a>
      <div className="header-side">
        <span className="mode-tag">{mode === 'demo' ? '데모' : '운영'}</span>
        {signedIn ? <SignOutButton /> : null}
      </div>
    </header>
  );
}
