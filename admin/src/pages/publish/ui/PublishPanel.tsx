import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';

import { CATALOG_KEYS } from '@admin/entities/catalog';
import { getRepository, seedPublicCatalog, type CatalogDraft, type PublicCatalog } from '@admin/shared/api';
import { buildPublicCatalog, countChanges, formatNumber } from '@admin/shared/lib';
import { announce } from '@admin/shared/ui';

type Props = { draft: CatalogDraft; chart: string[]; lastPublished: PublicCatalog | null; mode: 'demo' | 'supabase' };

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
  const bundled = useMemo(() => seedPublicCatalog().bundledAudio ?? [], []);
  const next = useMemo(() => buildPublicCatalog(draft, chart, bundled), [draft, chart, bundled]);
  const changes = useMemo(() => countChanges(lastPublished, next), [lastPublished, next]);
  const pending = KINDS.reduce((sum, [key]) => sum + changes[key].added + changes[key].changed + changes[key].removed, 0);
  const [download, setDownload] = useState<string | null>(null);
  useEffect(() => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(next, null, 2)], { type: 'application/json' }));
    setDownload(url);
    return () => URL.revokeObjectURL(url);
  }, [next]);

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
      <div className="form-actions" style={{ justifyContent: 'flex-start', alignItems: 'center' }}>
        <button type="button" className="solid-button" onClick={() => publish.mutate()} disabled={publish.isPending || pending === 0}>
          {pending === 0 ? '바뀐 내용 없음' : `바뀐 ${pending}건 게시`}
        </button>
        {download ? (
          <a className="line-button" href={download} download="catalog.json">
            catalog.json 내려받기
          </a>
        ) : null}
      </div>
    </div>
  );
}
