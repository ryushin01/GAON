// 카탈로그 게시 화면입니다.

import { useCatalogDraft, useChart, useLastPublished, usePublications } from '@admin/entities/catalog';
import { PublishPanel } from './PublishPanel';
import { formatDateTime, pad2 } from '@admin/shared/lib';
import { Reveal } from '@admin/shared/ui';
import { PageHero } from '@admin/widgets/page-hero';

// 카탈로그가 앱에 닿는 세 단계의 설명입니다. `[이름, 설명]` 쌍의 목록입니다.
const STEPS = [
  ['편집', '어드민에서 가수·앨범·곡·순위를 고칩니다. 운영에서는 Supabase 표(catalog_items, chart_entries)에 관리자만 씁니다.'],
  ['게시', '이 화면에서 앱이 읽는 catalog.json 모양으로 만들어 게시본(catalog_publications)으로 남깁니다.'],
  ['배포', '웹 배포 워크플로가 마지막 게시본을 받아 검사한 뒤 공개 미디어의 catalog.json으로 올립니다. 앱은 지금처럼 정적 파일만 읽습니다.'],
] as const;

/** 카탈로그 게시: 바뀐 점 요약, 게시, 게시 기록, 반영 구조 설명. */
export function PublishPage({ mode }: { mode: 'demo' | 'supabase' }) {
  const draft = useCatalogDraft();
  const chart = useChart();
  const last = useLastPublished();
  const publications = usePublications();
  return (
    <div className="page">
      <PageHero
        eyebrow="Publish · 게시"
        title={
          <>
            편집에서 <em>앱까지</em>
          </>
        }
        lead={
          mode === 'demo'
            ? '데모에서는 게시본이 이 브라우저에만 남습니다. 만든 catalog.json은 내려받아 볼 수 있습니다.'
            : '게시하면 다음 웹 배포 때(최대 6시간 안, 또는 워크플로를 직접 실행) 모든 앱의 카탈로그에 반영됩니다.'
        }
      />
      {/* 세 데이터를 모두 받은 뒤에 게시 패널을 그립니다. 마지막 게시본은 null(아직 없음)일 수 있어 isSuccess로 확인합니다. */}
      {draft.data && chart.data && last.isSuccess ? (
        <PublishPanel draft={draft.data} chart={chart.data} lastPublished={last.data} mode={mode} />
      ) : (
        <p className="body-text" role="status">
          불러오는 중…
        </p>
      )}
      <section className="section" aria-labelledby="flow-title">
        <div className="section-head">
          <h2 className="title" id="flow-title">
            카탈로그가 앱에 닿는 길
          </h2>
          <span className="caption">편집 · 게시 · 배포</span>
        </div>
        <ol className="numbered">
          {STEPS.map(([name, text], index) => (
            // 등장 효과를 li 태그로 그립니다(as 속성). ol 안에는 li만 와야 합니다.
            <Reveal as="li" key={name} delay={0.1 * index}>
              <span className="num" aria-hidden="true">
                {pad2(index + 1)}
              </span>
              <div>
                <h3 className="subtitle">{name}</h3>
                <p className="body-text" style={{ margin: '8px 0 0' }}>
                  {text}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>
      <section className="section" aria-labelledby="history-title">
        <div className="section-head">
          <h2 className="title" id="history-title">
            게시 기록
          </h2>
          <span className="caption">최근 20개</span>
        </div>
        {publications.data?.length ? (
          <ol className="numbered">
            {publications.data.map((p) => (
              <li key={p.id}>
                <span className="num">#{p.id}</span>
                <span>{formatDateTime(p.publishedAt)}</span>
                <span className="muted">
                  곡 {p.tracks} · 앨범 {p.albums} · 가수 {p.artists}
                </span>
              </li>
            ))}
          </ol>
        ) : (
          <p className="body-text">아직 게시한 적이 없습니다.</p>
        )}
      </section>
    </div>
  );
}
