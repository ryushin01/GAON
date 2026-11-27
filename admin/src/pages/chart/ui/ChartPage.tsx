import { useCatalogDraft, useChart } from '@admin/entities/catalog';
import { ChartEditor } from './ChartEditor';
import { PageHero } from '@admin/widgets/page-hero';

/** TOP 100 순위 편집. */
export function ChartPage() {
  const draft = useCatalogDraft();
  const chart = useChart();
  return (
    <div className="page">
      <PageHero
        eyebrow="Chart · TOP 100"
        title={
          <>
            순위가 <em>정렬되는</em> 순간
          </>
        }
        lead="곡을 위·아래로 옮기거나 넣고 빼서 TOP 100을 고칩니다. 저장한 순서는 게시하면 앱의 TOP 100과 홈의 디스크 순서가 됩니다."
      />
      {draft.data && chart.data ? (
        <ChartEditor chart={chart.data} tracks={draft.data.tracks} />
      ) : (
        <p className="body-text" role="status">
          불러오는 중…
        </p>
      )}
    </div>
  );
}
