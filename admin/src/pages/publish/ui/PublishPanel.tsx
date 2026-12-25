// 게시 패널입니다. 바뀐 내용을 요약해 보여 주고 게시합니다.

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useId, useMemo } from 'react';

import { useLocalAudio } from '@admin/entities/catalog';
import { getRepository, seedPublicCatalog, type CatalogDraft, type PublicCatalog } from '@admin/shared/api';
import { buildPublicCatalog, countChanges, formatNumber } from '@admin/shared/lib';
import { announce } from '@admin/shared/ui';

type Props = { draft: CatalogDraft; chart: string[]; lastPublished: PublicCatalog | null; mode: 'demo' | 'supabase' };

// 요약 타일의 종류입니다. `[데이터의 키, 보이는 글자]` 쌍입니다.
const KINDS = [
  ['tracks', '곡'],
  ['albums', '앨범'],
  ['artists', '가수'],
] as const;

/**
 * 어드민에서 고친 내용을 앱이 읽는 catalog.json으로 만들어 게시합니다.
 * 운영에서는 Supabase에 게시본을 남기고, 웹 배포(deploy-media.yml)가 그 게시본으로 공개 미디어의 catalog.json을 만듭니다.
 */
export function PublishPanel({ draft, chart, lastPublished, mode }: Props) {
  const client = useQueryClient();
  // 앱 빌드에 음원까지 든 곡의 경로입니다. 바뀌지 않는 값이라 한 번만 읽습니다.
  const bundled = useMemo(() => seedPublicCatalog().bundledAudio ?? [], []);
  // 게시할 카탈로그와, 지난 게시본과 견준 차이입니다. 재료가 바뀔 때만 다시 계산합니다.
  const next = useMemo(() => buildPublicCatalog(draft, chart, bundled), [draft, chart, bundled]);
  const changes = useMemo(() => countChanges(lastPublished, next), [lastPublished, next]);
  // 추가·수정·빠짐을 모두 더한 "바뀐 건수"입니다. 0이면 게시할 것이 없습니다.
  const pending = KINDS.reduce((sum, [key]) => sum + changes[key].added + changes[key].changed + changes[key].removed, 0);
  // 내려받기 주소는 data URL로 만듭니다(해제할 객체 주소가 없어 렌더링 중에 만들어도 안전합니다).
  const download = useMemo(() => `data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(next, null, 2))}`, [next]);

  // 게시할 곡 가운데 음원이 이 기기에만 있는 곡입니다. 게시본에는 파일이 들어가지 않으므로 게시하기 전에 알립니다.
  const localAudio = useLocalAudio();
  const localOnly = useMemo(() => next.tracks.filter((t) => localAudio.data?.includes(t.id)), [next, localAudio.data]);
  const noticeId = useId();

  // 게시 요청입니다. 성공하면 카탈로그 데이터를 다시 받고, 모드에 맞는 안내를 알립니다.
  const publish = useMutation({
    mutationFn: async () => (await getRepository()).publish(next),
    onSuccess: async (publication) => {
      await client.invalidateQueries({ queryKey: ['catalog'] });
      announce(
        mode === 'demo'
          ? `${publication.id}번 게시본을 만들었습니다. 데모라 앱에는 반영되지 않고 이 브라우저에만 남습니다.`
          : `${publication.id}번 게시본을 만들었습니다. 다음 웹 배포 때 앱의 카탈로그에 반영됩니다.`,
      );
    },
    onError: (error) => announce(error instanceof Error ? error.message : '게시하지 못했습니다.', 'alert'),
  });

  return (
    <div>
      <div className="stats">
        {KINDS.map(([key, label]) => (
          <div className="stat" key={key}>
            <span className="caption">{label}</span>
            <span className="stat-value">{formatNumber(next[key].length)}</span>
            <span className="stat-note">
              추가 {changes[key].added} · 수정 {changes[key].changed} · 빠짐 {changes[key].removed}
            </span>
          </div>
        ))}
        <div className="stat">
          <span className="caption">TOP 100</span>
          <span className="stat-value">{next.tracks.filter((t) => t.rank != null).length}</span>
          <span className="stat-note">숨긴 곡은 순위에서 빠집니다</span>
        </div>
      </div>
      {localOnly.length > 0 ? (
        <div className="notice" id={noticeId} style={{ marginTop: 32 }}>
          <strong>이 기기에만 있는 음원 {formatNumber(localOnly.length)}곡</strong>
          <span>
            {localOnly.slice(0, 5).map((t) => `「${t.title}」`).join(', ')}
            {localOnly.length > 5 ? ` 외 ${formatNumber(localOnly.length - 5)}곡` : ''}
          </span>
          <span>게시해도 이 음원은 올라가지 않아 공개 음원이 생기지 않습니다. 음원 경로의 파일이 공개 미디어에 없는 곡은 배포할 때 앱에서 빠집니다.</span>
        </div>
      ) : null}
      <div className="form-actions" style={{ justifyContent: 'flex-start', alignItems: 'center' }}>
        <button type="button" className="solid-button" aria-describedby={localOnly.length > 0 ? noticeId : undefined} onClick={() => publish.mutate()} disabled={publish.isPending || pending === 0}>
          {pending === 0 ? '바뀐 내용 없음' : `바뀐 ${pending}건 게시`}
        </button>
        {/* download 속성이 있으면 링크를 눌렀을 때 열지 않고 그 이름으로 내려받습니다. */}
        <a className="line-button" href={download} download="catalog.json">
          catalog.json 내려받기
        </a>
      </div>
    </div>
  );
}
