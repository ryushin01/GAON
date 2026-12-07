// 입장 화면입니다.

import { DemoEntry, LoginForm } from '@admin/features/auth';
import { ADMIN_DEMO, BASE_PATH } from '@admin/shared/config';
import { Reveal, UniverseBackdrop } from '@admin/shared/ui';

/** 입장 화면. 공개 데모는 「관리자로 둘러보기」로, 운영은 관리자 계정으로 들어옵니다. */
export function EntryPage() {
  return (
    // 구역의 이름을 제목(h1)에서 가져옵니다.
    <section className="hero" aria-labelledby="entry-title">
      <UniverseBackdrop />
      <div className="hero-inner">
        <Reveal delay={0.55}>
          <p className="eyebrow">Hi-Res FLAC · 운영 어드민 · {ADMIN_DEMO ? '공개 데모' : '관리자 전용'}</p>
        </Reveal>
        <Reveal delay={0.7}>
          <h1 className="display" id="entry-title">
            {/* 영어 문구에는 lang="en"을 달고, 화면 낭독기용으로 한국어 제목을 숨겨 덧붙입니다. */}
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
          {/* 데모 빌드는 안내와 입장 단추를, 운영 빌드는 로그인 폼을 보여 줍니다. 데모 안내에는 데이터 초기화 방법도 적습니다. */}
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
          ) : (
            <div style={{ width: 'min(480px, 100%)', textAlign: 'left' }}>
              <LoginForm />
            </div>
          )}
        </Reveal>
        <Reveal delay={1}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px 32px' }}>
            {/* 어드민은 앱 웹 데모의 하위 경로(/GAON/admin/)에 있어, 한 단계 위가 앱 웹 데모입니다. */}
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
