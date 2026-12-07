// 모든 화면 위의 머리글입니다. 메뉴, 워드마크, 모드 표시, 나가기 단추가 있습니다.

import { useEffect, useState } from 'react';

import { SignOutButton } from '@admin/features/auth';
import { routeLink, type Route } from '@admin/shared/lib';

// 메뉴 항목입니다. 화면 이름과 보이는 글자의 쌍입니다.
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
  // 스크롤해 내려왔는지와, 좁은 화면에서 메뉴가 열렸는지입니다.
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // 화면을 옮기면 열려 있던 메뉴를 닫습니다.
  // "속성이 바뀌면 상태를 맞추는" 일을 effect 없이 렌더 중에 합니다. 앞 값과 다를 때만 바꾸므로 되풀이하지 않습니다.
  const [shownRoute, setShownRoute] = useState(current);
  if (shownRoute !== current) {
    setShownRoute(current);
    setOpen(false);
  }
  useEffect(() => {
    // 스크롤 위치를 듣습니다. passive: true는 "기본 동작을 막지 않겠다"는 약속이라 브라우저가 스크롤을 기다리지 않고 부드럽게 합니다.
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    // 메뉴가 열려 있을 때만 Escape를 듣고, 닫으면 메뉴 단추로 초점을 돌려줍니다.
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
          {/* aria-expanded로 열림 상태를, aria-controls로 무엇을 여닫는지 알립니다. 줄 두 개는 꾸밈이고 이름은 숨긴 글자 "메뉴"입니다. */}
          <button id="admin-menu-button" type="button" className="menu-button" aria-expanded={open} aria-controls="admin-nav" onClick={() => setOpen(!open)}>
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span className="visually-hidden">메뉴</span>
          </button>
          <nav id="admin-nav" className="site-nav" aria-label="어드민 메뉴" data-open={open}>
            <ul>
              {NAV.map(({ route, label }) => (
                <li key={route}>
                  {/* 지금 화면의 링크에 aria-current="page"를 답니다. href와 클릭 처리는 routeLink가 줍니다. */}
                  <a className="nav-link" aria-current={current === route ? 'page' : undefined} {...routeLink(route)}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </>
      ) : (
        // 들어오기 전에는 메뉴가 없습니다. 격자의 칸 수를 맞추려고 빈 요소를 둡니다.
        <span />
      )}
      <a className="wordmark" {...routeLink(signedIn ? 'dashboard' : '')}>
        {/* 영어 글자에는 lang="en"을 달아 화면 낭독기가 영어로 읽게 합니다. */}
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
