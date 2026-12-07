// TOP 100 순위 편집기입니다.

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo, useRef, useState } from 'react';

import { AlbumArt, CATALOG_KEYS } from '@admin/entities/catalog';
import { getRepository, type Track } from '@admin/shared/api';
import { pad2 } from '@admin/shared/lib';
import { SelectField, announce } from '@admin/shared/ui';

// chart는 저장된 순위(곡 id 목록), tracks는 곡 정보입니다.
type Props = { chart: string[]; tracks: { item: Track; hidden: boolean }[] };

/**
 * TOP 100 순위 편집입니다. 끌어 놓기 대신 위·아래 단추로 옮겨 키보드만으로도 됩니다.
 * 옮긴 뒤에는 옮긴 곡의 같은 단추로 초점을 돌려 이어서 옮길 수 있습니다.
 */
export function ChartEditor({ chart, tracks }: Props) {
  const client = useQueryClient();
  // 편집 중인 순서입니다. 저장하기 전까지는 이 화면에만 있습니다.
  const [order, setOrder] = useState(chart);
  // 서버의 순위가 바뀌면(저장·다시 불러오기) 편집 중인 순서를 그 값으로 되돌립니다.
  // 속성이 바뀐 것을 effect 없이 렌더 중에 알아채 상태를 맞추는 방법입니다.
  const [syncedChart, setSyncedChart] = useState(chart);
  if (syncedChart !== chart) {
    setSyncedChart(chart);
    setOrder(chart);
  }
  // 옮긴 뒤 초점을 돌려줄 단추입니다(어느 곡의 위·아래 단추인지).
  const [focus, setFocus] = useState<{ id: string; action: 'up' | 'down' } | null>(null);
  const list = useRef<HTMLOListElement>(null);
  // 곡 id → 곡 정보 Map입니다. 순위의 id로 곡을 바로 찾습니다.
  const byId = useMemo(() => new Map(tracks.map((t) => [t.item.id, t])), [tracks]);
  // 저장된 순위와 달라졌는지입니다. 배열을 글자로 이어 견줍니다.
  const dirty = order.join() !== chart.join();
  // 순위에 넣을 수 있는 곡입니다(숨기지 않았고 아직 순위에 없는 곡).
  const candidates = tracks.filter((t) => !t.hidden && !order.includes(t.item.id));

  useEffect(() => {
    // 순서가 바뀌어 다시 그린 뒤에, 옮긴 곡의 단추를 찾아 초점을 줍니다. data-track·data-action 속성으로 찾습니다.
    if (!focus) return;
    list.current?.querySelector<HTMLButtonElement>(`[data-track="${focus.id}"][data-action="${focus.action}"]`)?.focus();
  }, [order, focus]);

  // 한 칸 위나 아래로 옮깁니다. 두 자리를 맞바꾼 새 배열을 만들고, 화면 낭독기에 옮긴 결과를 알립니다.
  const move = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= order.length) return;
    const next = [...order];
    [next[index], next[target]] = [next[target], next[index]];
    setOrder(next);
    const title = byId.get(order[index])?.item.title ?? '';
    // 맨 위나 맨 아래에 닿으면 그 방향 단추가 꺼지므로, 반대 방향 단추로 초점을 돌립니다.
    setFocus({ id: order[index], action: delta === -1 ? (target === 0 ? 'down' : 'up') : target === order.length - 1 ? 'up' : 'down' });
    announce(`${title}을(를) ${target + 1}위로 옮겼습니다.`);
  };

  // 순위를 저장합니다. 성공하면 순위 데이터를 다시 받습니다.
  const save = useMutation({
    mutationFn: async (ids: string[]) => (await getRepository()).saveChart(ids),
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: CATALOG_KEYS.chart });
      announce('TOP 100 순위를 저장했습니다. 게시하면 앱에 반영됩니다.');
    },
    onError: () => announce('순위를 저장하지 못했습니다.', 'alert'),
  });

  return (
    <div>
      <div className="toolbar">
        <form
          className="chart-add"
          style={{ display: 'flex', gap: 16, alignItems: 'flex-end', flexWrap: 'wrap' }}
          // 곡을 골라 맨 아래에 넣습니다. 넣은 뒤에는 폼을 비웁니다. 100곡이 차면 더 넣지 않습니다.
          onSubmit={(event) => {
            event.preventDefault();
            const id = String(new FormData(event.currentTarget).get('trackId') ?? '');
            if (!id || order.length >= 100) return;
            setOrder([...order, id]);
            announce(`${byId.get(id)?.item.title ?? ''}을(를) ${order.length + 1}위에 넣었습니다.`);
            event.currentTarget.reset();
          }}
        >
          <SelectField label="순위에 넣을 곡" name="trackId" defaultValue="">
            <option value="">곡 고르기</option>
            {candidates.map(({ item }) => (
              <option key={item.id} value={item.id}>
                {item.title} — {item.artists.join(', ')}
              </option>
            ))}
          </SelectField>
          <button type="submit" className="ghost-button" disabled={order.length >= 100}>
            맨 아래에 넣기
          </button>
        </form>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <span className="caption">{order.length} / 100곡{dirty ? ' · 저장 안 함' : ''}</span>
          <button type="button" className="ghost-button" disabled={!dirty} onClick={() => setOrder(chart)}>
            되돌리기
          </button>
          <button type="button" className="solid-button" disabled={!dirty || save.isPending} onClick={() => save.mutate(order)}>
            순위 저장
          </button>
        </div>
      </div>
      {/* 순서가 뜻을 갖는 목록이라 ol을 씁니다. */}
      <ol className="numbered" ref={list} aria-label="TOP 100 순위">
        {order.map((id, index) => {
          const entry = byId.get(id);
          if (!entry) return null;
          const { item, hidden } = entry;
          return (
            <li key={id}>
              <span className="num" aria-hidden="true">
                {pad2(index + 1)}
              </span>
              <div className="cell-title">
                <AlbumArt path={item.artPath} />
                <div>
                  {/* 눈에 보이는 순위 숫자는 꾸밈으로 두고, 화면 낭독기에는 "3위"라고 읽어 줍니다. */}
                  <span className="visually-hidden">{index + 1}위 </span>
                  <span className="rank-title">{item.title}</span>
                  <div className="muted" style={{ fontSize: 14 }}>
                    {item.artists.join(', ')}
                    {hidden ? ' · 숨김(게시 때 빠짐)' : ''}
                  </div>
                </div>
              </div>
              <div className="row-actions">
                {/* 맨 위에서는 "위로"를, 맨 아래에서는 "아래로"를 끕니다. */}
                <button type="button" className="ghost-button" data-track={id} data-action="up" disabled={index === 0} onClick={() => move(index, -1)}>
                  위로<span className="visually-hidden"> {item.title}</span>
                </button>
                <button type="button" className="ghost-button" data-track={id} data-action="down" disabled={index === order.length - 1} onClick={() => move(index, 1)}>
                  아래로<span className="visually-hidden"> {item.title}</span>
                </button>
                <button
                  type="button"
                  className="ghost-button"
                  onClick={() => {
                    setOrder(order.filter((x) => x !== id));
                    announce(`${item.title}을(를) 순위에서 뺐습니다.`);
                  }}
                >
                  빼기<span className="visually-hidden"> {item.title}</span>
                </button>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
