// 대시보드 화면입니다. 숫자 타일과 막대 그래프 두 개를 보여 줍니다.

import { useMemo, useState } from 'react';

import { useCatalogDraft, usePublications } from '@admin/entities/catalog';
import { useMembers } from '@admin/entities/member';
import { computeMetrics, formatDateTime, formatNumber, pad2, type TrackStat } from '@admin/shared/lib';
import { Reveal, Starfield } from '@admin/shared/ui';
import { PageHero } from '@admin/widgets/page-hero';

// 막대 그래프 한 구역입니다. 가장 큰 값을 100%로 삼아 막대 길이를 정합니다.
function Bars({ title, caption, stats, unit }: { title: string; caption: string; stats: TrackStat[]; unit: string }) {
  // 값이 모두 0이어도 0으로 나누지 않게 최솟값을 1로 둡니다.
  const max = Math.max(1, ...stats.map((s) => s.value));
  return (
    // 구역을 제목과 이어 이름 붙은 영역으로 만듭니다.
    <section className="section" aria-labelledby={`${unit}-title`}>
      <div className="section-head">
        <h2 className="title" id={`${unit}-title`}>
          {title}
        </h2>
        <span className="caption">{caption}</span>
      </div>
      {stats.length === 0 ? (
        <p className="body-text">아직 값이 없습니다.</p>
      ) : (
        <ol className="bars" style={{ marginTop: 28 }}>
          {stats.map((s, index) => (
            <li className="bar-row" key={s.id}>
              <span className="bar-label">
                <span className="muted">{pad2(index + 1)} </span>
                {s.title} <span className="muted">· {s.artists}</span>
              </span>
              {/* 막대는 꾸밈입니다. 같은 값이 옆에 숫자로 있어 숨깁니다. */}
              <span className="bar-track" aria-hidden="true">
                <span className="bar-fill" style={{ width: `${(s.value / max) * 100}%` }} />
              </span>
              <span className="bar-value">
                {formatNumber(s.value)}
                {unit === 'likes' ? '' : '회'}
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

/** 대시보드: 카탈로그 규모, 사용자·동기화, 좋아요·재생 지표. */
export function DashboardPage() {
  const draft = useCatalogDraft();
  const members = useMembers();
  const publications = usePublications();
  // 화면을 연 시각입니다. 렌더마다 Date.now()를 부르면 값이 바뀌어 계산이 되풀이되므로 처음 한 번만 정합니다.
  const [now] = useState(() => Date.now());
  // 두 데이터를 다 받았을 때만 지표를 계산합니다.
  const metrics = useMemo(() => (draft.data && members.data ? computeMetrics(draft.data, members.data, now) : null), [draft.data, members.data, now]);
  const last = publications.data?.[0];

  // 숫자 타일입니다. 큰 숫자 아래에 풀어 쓴 설명을 답니다.
  const tiles = metrics
    ? [
        { label: '공개 곡', value: metrics.visibleTracks, note: `전체 ${formatNumber(metrics.tracks)}곡 · 숨김 포함 항목 ${metrics.hidden}개` },
        { label: '앨범 · 가수', value: metrics.albums, note: `가수 ${formatNumber(metrics.artists)}명` },
        { label: '사용자', value: metrics.members, note: `하루 안 동기화 ${metrics.syncedToday}명 · 동기화 안 함 ${metrics.neverSynced}명` },
        { label: '좋아요', value: metrics.catalogLikes + metrics.memberLikes, note: `카탈로그 누적 ${formatNumber(metrics.catalogLikes)} + 보관함 ${formatNumber(metrics.memberLikes)}` },
        { label: '최근 재생', value: metrics.recentPlays, note: '동기화된 보관함의 최근 재생 목록 합계' },
      ]
    : [];

  return (
    <div className="page">
      <Starfield count={80} seed={11} />
      <PageHero
        eyebrow="Overview · 대시보드"
        title={
          <>
            오늘의 <em>카탈로그</em>
          </>
        }
        lead={last ? `마지막 게시: ${last.id}번 · ${formatDateTime(last.publishedAt)}` : '아직 이 어드민에서 게시한 적이 없습니다. 공개 카탈로그는 처음 만든 그대로입니다.'}
      />
      {!metrics ? (
        <p className="body-text" role="status">
          불러오는 중…
        </p>
      ) : (
        <>
          <div className="stats">
            {tiles.map((tile, index) => (
              // 타일마다 지연을 조금씩 늘려 차례로 떠오르게 합니다.
              <Reveal className="stat" key={tile.label} delay={0.08 * index}>
                <span className="caption">{tile.label}</span>
                <span className="stat-value">{formatNumber(tile.value)}</span>
                <span className="stat-note">{tile.note}</span>
              </Reveal>
            ))}
          </div>
          <Bars title="좋아요가 많은 곡" caption="카탈로그 누적 + 보관함 좋아요" stats={metrics.topLiked} unit="likes" />
          <Bars title="많이 들은 곡" caption="보관함 최근 재생 목록에 든 횟수" stats={metrics.topPlayed} unit="plays" />
        </>
      )}
    </div>
  );
}
