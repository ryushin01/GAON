// 사용자와 보관함 동기화 현황 화면입니다.

import { useMemo, useState } from 'react';

import { SyncBadge, useMembers } from '@admin/entities/member';
import { formatDate, formatDateTime, formatNumber, syncStateOf } from '@admin/shared/lib';
import { Reveal } from '@admin/shared/ui';
import { PageHero } from '@admin/widgets/page-hero';

/** 사용자와 보관함 동기화 현황. */
export function UsersPage() {
  const members = useMembers();
  // 화면을 연 시각입니다. "하루 안에 동기화했는지"의 기준입니다.
  const [now] = useState(() => Date.now());
  // 사용자 목록과, 마지막 동기화가 최근인 순서로 정렬한 목록입니다.
  // toSorted는 원래 배열을 건드리지 않고 정렬한 새 배열을 돌려줍니다(sort는 원래 배열을 바꿉니다).
  const list = useMemo(() => members.data ?? [], [members.data]);
  const sorted = useMemo(() => list.toSorted((a, b) => (b.syncedAt ?? '').localeCompare(a.syncedAt ?? '')), [list]);
  // 상태별 사용자 수를 셉니다.
  const counts = { recent: 0, stale: 0, never: 0 };
  for (const m of list) counts[syncStateOf(m, now)] += 1;
  const tiles = [
    { label: '사용자', value: list.length, note: '로그인해 보관함을 쓰는 계정' },
    { label: '최근 동기화', value: counts.recent, note: '하루 안에 보관함을 맞춤' },
    { label: '동기화 지연', value: counts.stale, note: '하루보다 오래됨' },
    { label: '동기화 안 함', value: counts.never, note: '보관함을 올린 적 없음' },
  ];
  return (
    <div className="page">
      <PageHero
        eyebrow="Members · 사용자"
        title={
          <>
            보관함은 <em>제자리에</em>
          </>
        }
        lead="로그인한 사용자와 기기 사이 보관함(좋아요·최근 재생·플레이리스트) 동기화 상태입니다. 내 FLAC과 오프라인 저장 곡은 서버에 올리지 않아 여기에 없습니다."
      />
      <div className="stats">
        {tiles.map((tile, index) => (
          <Reveal className="stat" key={tile.label} delay={0.08 * index}>
            <span className="caption">{tile.label}</span>
            <span className="stat-value">{formatNumber(tile.value)}</span>
            <span className="stat-note">{tile.note}</span>
          </Reveal>
        ))}
      </div>
      <section className="section" aria-labelledby="members-title">
        <div className="section-head">
          <h2 className="title" id="members-title">
            사용자 목록
          </h2>
          <span className="caption">마지막 동기화가 최근인 순서</span>
        </div>
        {/* 넓은 표를 키보드로도 가로 스크롤할 수 있게 합니다. */}
        <div className="table-wrap" tabIndex={0} role="region" aria-label="사용자 목록 표">
          <table>
            <caption className="visually-hidden">사용자 목록. 이메일, 가입일, 마지막 동기화, 상태, 좋아요·최근 재생·플레이리스트 수</caption>
            <thead>
              <tr>
                <th scope="col">사용자</th>
                <th scope="col">가입일</th>
                <th scope="col">마지막 동기화</th>
                <th scope="col">상태</th>
                <th scope="col">좋아요</th>
                <th scope="col">최근 재생</th>
                <th scope="col">플레이리스트</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((m) => (
                  <tr key={m.id}>
                    <th scope="row">
                      {m.email}
                    </th>
                    <td className="num-cell">{formatDate(m.createdAt)}</td>
                    {/* 값이 없으면 빈칸 대신 줄표(—)를 보여 줍니다. */}
                    <td className="num-cell">{m.syncedAt ? formatDateTime(m.syncedAt) : '—'}</td>
                    <td>
                      <SyncBadge state={syncStateOf(m, now)} />
                    </td>
                    <td className="num-cell">{m.library ? m.library.likedIds.length : '—'}</td>
                    <td className="num-cell">{m.library ? m.library.recentIds.length : '—'}</td>
                    <td className="num-cell">{m.library ? m.library.playlists.length : '—'}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        {members.isPending ? (
          <p className="body-text" role="status">
            불러오는 중…
          </p>
        ) : null}
      </section>
    </div>
  );
}
