import { DemoEntry, LoginForm } from '@admin/features/auth';
import { ADMIN_DEMO, BASE_PATH, SUPABASE_READY } from '@admin/shared/config';
import { BlackHole, Reveal, ShootingStar, Starfield } from '@admin/shared/ui';

/** 입장 화면. 공개 데모는 「관리자로 둘러보기」로, 운영은 관리자 계정으로 들어옵니다. */
export function EntryPage() {
  return (
    <section className="hero" aria-labelledby="entry-title">
      <Starfield />
      <BlackHole />
      <ShootingStar />
      <div className="hero-inner">
        <Reveal delay={0.55}>
          <p className="eyebrow">Hi-Res FLAC · 운영 어드민 · {ADMIN_DEMO ? '공개 데모' : '관리자 전용'}</p>
        </Reveal>
        <Reveal delay={0.7}>
          <h1 className="display" id="entry-title">
            <span lang="en">
              Every note, <em>in its place.</em>
            </span>
            <span className="visually-hidden"> GAON 운영 어드민</span>
          </h1>
        </Reveal>
        <Reveal delay={0.4}>
          <p className="lead">가수·앨범·곡·가사와 FLAC 정보, TOP 100 순위, 사용자 보관함 동기화와 재생·좋아요 지표를 한곳에서 관리합니다.</p>
        </Reveal>
        <Reveal delay={0.85}>
          {ADMIN_DEMO ? (
            <div style={{ display: 'grid', justifyItems: 'center', gap: 28 }}>
              <div className="notice" id="demo-notice">
                <strong>데모 안내</strong>
                <span>공개 데모입니다. 로그인 서버와 DB 없이 앱에 든 데모 카탈로그와 가상의 사용자 24명으로 모든 화면이 돕니다. 고친 내용은 이 브라우저에만 저장되고 앱에는 반영되지 않습니다.</span>
                <strong>데이터 초기화</strong>
                <span>들어간 뒤 화면 위 「데모 데이터 초기화」를 누르면 언제든 처음 상태로 돌아갑니다.</span>
              </div>
              <DemoEntry />
            </div>
          ) : SUPABASE_READY ? (
            <div style={{ width: 'min(480px, 100%)', textAlign: 'left' }}>
              <LoginForm />
            </div>
          ) : (
            <p className="notice">이 빌드에는 Supabase 주소와 공개 키가 없습니다. 데모로 보려면 ADMIN_DEMO=1로 빌드해 주세요.</p>
          )}
        </Reveal>
        <Reveal delay={1}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px 32px' }}>
            <a className="line-button" href={`${BASE_PATH}../`}>
              앱 웹 데모 열기
            </a>
            <a className="line-button" href="https://github.com/ryushin01/GAON">
              GitHub 저장소
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
