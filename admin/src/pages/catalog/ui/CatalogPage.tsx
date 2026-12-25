// 음악 카탈로그 화면입니다. 곡·앨범·가수 표를 탭으로 바꿔 보고, 찾고, 추가·수정·숨김을 합니다.

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useDeferredValue, useMemo, useState } from 'react';

import { AlbumArt, useCatalogDraft, useLocalAudio } from '@admin/entities/catalog';
import { AlbumForm } from './AlbumForm';
import { ArtistForm } from './ArtistForm';
import { HideToggle } from './HideToggle';
import { ListenButton } from './ListenButton';
import { TrackForm } from './TrackForm';
import { useListen } from '../model/useListen';
import { getRepository, type Album, type Artist, type CatalogDraft, type Track } from '@admin/shared/api';
import { formatBytes, formatDuration, formatNumber, formatRate, trackAudioUrl } from '@admin/shared/lib';
import { Sheet, announce } from '@admin/shared/ui';
import { PageHero } from '@admin/widgets/page-hero';

// 탭의 종류와, 지금 편집 중인 것(종류와 항목, 추가면 항목 없음)입니다.
// Editing은 kind로 종류를 가리는 유니온 타입이라, kind를 확인하면 item의 타입이 정해집니다.
type Tab = 'tracks' | 'albums' | 'artists';
type Editing = { kind: 'track'; item?: Track } | { kind: 'album'; item?: Album } | { kind: 'artist'; item?: Artist } | null;

const TABS: { id: Tab; label: string }[] = [
  { id: 'tracks', label: '곡' },
  { id: 'albums', label: '앨범' },
  { id: 'artists', label: '가수' },
];
// 한 번에 그리는 줄 수입니다. "더 보기"를 누를 때마다 이만큼 늘립니다.
const PAGE = 40;
// 표의 관리 칸 단추 줄의 스타일입니다. 컴포넌트 밖에 두어 렌더마다 새 객체를 만들지 않습니다.
const ROW_ACTIONS = { justifyContent: 'flex-start', flexWrap: 'nowrap' } as const;

/**
 * 항목을 키별로 셉니다. 한 번만 훑어 Map을 만들어 두면, 표의 줄마다 목록 전체를 다시 훑지 않아도 됩니다
 * (앨범 100장 × 곡 345곡을 줄마다 세던 것을 한 번으로).
 */
function countBy<T>(items: T[], keysOf: (item: T) => string[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const item of items) for (const key of keysOf(item)) counts.set(key, (counts.get(key) ?? 0) + 1);
  return counts;
}

// 값들 가운데 하나라도 검색어를 담고 있는지 봅니다(대소문자 무시).
const has = (query: string, ...values: (string | undefined)[]) => values.some((v) => v?.toLowerCase().includes(query));

// 공개·숨김 배지입니다. 글자를 함께 보여 줘 색만으로 구분하지 않습니다.
function Visibility({ hidden }: { hidden: boolean }) {
  return (
    <span className="badge" data-state={hidden ? 'hidden' : 'public'}>
      {hidden ? '숨김' : '공개'}
    </span>
  );
}

// 검색어와 보기(전체·공개만·숨김만)로 세 목록을 거릅니다.
function filterRows(draft: CatalogDraft, query: string, show: string) {
  const q = query.trim().toLowerCase();
  const keep = (hidden: boolean) => show === 'all' || (show === 'hidden' ? hidden : !hidden);
  return {
    tracks: draft.tracks.filter((t) => keep(t.hidden) && (!q || has(q, t.item.title, t.item.albumTitle, t.item.id, ...t.item.artists, ...t.item.featuring))),
    albums: draft.albums.filter((a) => keep(a.hidden) && (!q || has(q, a.item.title, a.item.id, a.item.genre, ...a.item.artists))),
    artists: draft.artists.filter((a) => keep(a.hidden) && (!q || has(q, a.item.name, a.item.role))),
  };
}

/** 운영 DB가 비어 있으면 앱에 든 카탈로그로 처음 채웁니다(데모는 늘 차 있음). */
function ImportSeed() {
  const client = useQueryClient();
  const seed = useMutation({
    mutationFn: async () => (await getRepository()).importSeed(),
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: ['catalog'] });
      announce('앱에 든 카탈로그를 가져왔습니다.');
    },
    onError: (error) => announce(error instanceof Error ? error.message : '가져오지 못했습니다.', 'alert'),
  });
  return (
    <div className="notice" style={{ marginTop: 32 }}>
      <strong>카탈로그가 비어 있습니다</strong>
      <span>처음이라면 앱에 든 카탈로그(가수·앨범·곡·TOP 100)를 가져와 편집을 시작하세요.</span>
      <span>
        <button type="button" className="solid-button" onClick={() => seed.mutate()} disabled={seed.isPending}>
          앱에 든 카탈로그 가져오기
        </button>
      </span>
    </div>
  );
}

/** 음악 카탈로그: 곡·앨범·가수 목록, 검색, 추가, 수정, 숨김. */
export function CatalogPage() {
  const draft = useCatalogDraft();
  // 이 기기에 음원을 저장한 곡과, 목록·곡 창이 나눠 쓰는 재생기입니다.
  const localAudio = useLocalAudio();
  const audioIds = useMemo(() => new Set(localAudio.data ?? []), [localAudio.data]);
  const listen = useListen();
  // 화면의 상태입니다: 지금 탭, 검색어, 보기, 그릴 줄 수, 편집 중인 항목.
  const [tab, setTab] = useState<Tab>('tracks');
  const [query, setQuery] = useState('');
  const [show, setShow] = useState('all');
  const [limit, setLimit] = useState(PAGE);
  const [editing, setEditing] = useState<Editing>(null);
  // 검색어를 "급하지 않은 값"으로 한 박자 늦게 따라오게 합니다. 입력 칸은 바로 반응하고, 표 거르기는 그 뒤에 따라옵니다.
  const deferredQuery = useDeferredValue(query);
  const filtered = useMemo(() => (draft.data ? filterRows(draft.data, deferredQuery, show) : { tracks: [], albums: [], artists: [] }), [draft.data, deferredQuery, show]);
  // 앨범별 곡 수와 가수별 앨범 수를 한 번만 세어 둡니다. 데이터가 바뀔 때만 다시 셉니다.
  const tracksPerAlbum = useMemo(() => countBy(draft.data?.tracks ?? [], (t) => [t.item.albumId]), [draft.data]);
  const albumsPerArtist = useMemo(() => countBy(draft.data?.albums ?? [], (a) => [...new Set(a.item.artists)]), [draft.data]);
  const count = filtered[tab].length;
  const albums = useMemo(() => draft.data?.albums.map((a) => a.item) ?? [], [draft.data]);
  // 곡 폼의 장르 칸에서 골라 넣을 수 있는 기존 장르입니다(앨범과 곡의 장르를 겹치지 않게 모아 가나다순).
  const genres = useMemo(
    () => [...new Set([...(draft.data?.albums ?? []), ...(draft.data?.tracks ?? [])].map((entry) => entry.item.genre).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ko')),
    [draft.data],
  );
  const label = TABS.find((t) => t.id === tab)?.label ?? '';
  // 창을 열고 닫을 때 듣던 소리를 멈춥니다. 창에서 음원을 바꾸거나 빼면 듣던 주소가 사라지기 때문입니다.
  const edit = (next: Editing) => {
    listen.stop();
    setEditing(next);
  };
  const close = () => edit(null);
  // 목록에 항목은 있는데 검색어나 보기에 맞는 것이 없을 때의 안내입니다. 빈 카탈로그는 ImportSeed가 따로 안내합니다.
  let emptyNote = '';
  if (draft.data && draft.data[tab].length > 0 && count === 0) {
    emptyNote = deferredQuery.trim() ? '검색 결과가 없습니다. 검색어나 보기를 바꿔 보세요.' : `${show === 'hidden' ? '숨긴' : '공개한'} ${label}${tab === 'artists' ? '가' : '이'} 없습니다.`;
  }
  const close = () => setEditing(null);
  // 편집 창의 제목입니다. 예: "곡 수정 — 빛 (The Light)", "앨범 추가". `'title' in 항목`으로 제목이 있는 종류인지 가립니다.
  const title =
    editing == null
      ? ''
      : `${editing.kind === 'track' ? '곡' : editing.kind === 'album' ? '앨범' : '가수'} ${editing.item ? '수정' : '추가'}${editing.item ? ` — ${'title' in editing.item ? editing.item.title : editing.item.name}` : ''}`;

  return (
    <div className="page">
      <PageHero
        eyebrow="Catalog · 음악 카탈로그"
        title={
          <>
            모든 곡을 <em>한 줄로</em>
          </>
        }
        lead="가수·앨범·곡·가사와 FLAC 파일 정보를 고칩니다. 숨긴 항목은 데이터는 남기고 다음 게시부터 앱에서 빠집니다."
      />
      {/* 카탈로그가 비어 있을 때만 가져오기 안내를 보여 줍니다. */}
      {draft.data && draft.data.tracks.length === 0 ? <ImportSeed /> : null}
      <div className="toolbar">
        {/* 탭 단추 묶음입니다. 누른 탭은 aria-pressed로 알리고, 탭을 바꾸면 줄 수를 처음으로 되돌립니다. */}
        <div className="tabs" role="group" aria-label="목록 종류">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className="tab"
              aria-pressed={tab === t.id}
              onClick={() => {
                setTab(t.id);
                setLimit(PAGE);
              }}
            >
              {t.label} {draft.data ? formatNumber(draft.data[t.id].length) : ''}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-end' }}>
          <div className="field">
            {/* 입력 칸마다 보이는 레이블을 답니다. placeholder는 예시일 뿐입니다. */}
            <label htmlFor="catalog-search">{label} 검색</label>
            <input id="catalog-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="제목·가수·ID" />
          </div>
          <div className="field">
            <label htmlFor="catalog-show">보기</label>
            <select id="catalog-show" value={show} onChange={(e) => setShow(e.target.value)}>
              <option value="all">전체</option>
              <option value="public">공개만</option>
              <option value="hidden">숨김만</option>
            </select>
          </div>
          <button type="button" className="solid-button" onClick={() => edit({ kind: tab === 'tracks' ? 'track' : tab === 'albums' ? 'album' : 'artist' })}>
            {label} 추가
          </button>
        </div>
      </div>
      {/* 거른 결과의 개수를 상태 영역으로 알려, 검색할 때 화면 낭독기가 "곡 12개"처럼 읽게 합니다. */}
      <p className="caption" role="status">
        {draft.data ? `${label} ${formatNumber(count)}개` : '불러오는 중…'}
      </p>
      {/* 넓은 표는 가로로 스크롤됩니다. 키보드로도 스크롤할 수 있게 초점을 받는 이름 붙은 영역으로 만듭니다. */}
      <div className="table-wrap" tabIndex={0} role="region" aria-label={`${label} 목록 표`}>
        {tab === 'tracks' ? (
          <table>
            {/* 표의 설명입니다. 눈에는 보이지 않지만 화면 낭독기가 표에 들어갈 때 읽습니다. */}
            <caption className="visually-hidden">곡 목록. 제목, 앨범, FLAC 정보, 좋아요, 공개 여부, 관리</caption>
            <thead>
              <tr>
                {/* 열 제목에는 scope="col", 줄 제목에는 scope="row"를 달아 칸이 어느 제목에 속하는지 알립니다. */}
                <th scope="col">곡</th>
                <th scope="col">앨범</th>
                <th scope="col">FLAC</th>
                <th scope="col">좋아요</th>
                <th scope="col">공개</th>
                <th scope="col">관리</th>
              </tr>
            </thead>
            <tbody>
              {/* 거른 목록에서 앞의 limit줄만 그립니다. */}
              {filtered.tracks.slice(0, limit).map((entry) => {
                const t = entry.item;
                return (
                  <tr key={t.id} data-hidden={entry.hidden}>
                    <th scope="row">
                      <div className="cell-title">
                        <AlbumArt path={t.artPath} />
                        <div>
                          <div>{t.title}</div>
                          <div className="muted" style={{ fontSize: 13 }}>
                            {t.artists.join(', ')}
                            {t.isTitleTrack ? ' · 타이틀' : ''}
                          </div>
                        </div>
                      </div>
                    </th>
                    <td>
                      {t.albumTitle} <span className="muted">· {t.trackNumber}번</span>
                    </td>
                    <td className="num-cell">
                      {t.bitDepth}bit/{formatRate(t.sampleRate)} · {formatDuration(t.durationSec)} · {formatBytes(t.fileSize)}
                      {/* 음원이 이 브라우저에만 있는 곡입니다. */}
                      {audioIds.has(t.id) ? ' · 이 기기에 음원 있음' : ''}
                    </td>
                    <td className="num-cell">{formatNumber(t.likes)}</td>
                    <td>
                      <Visibility hidden={entry.hidden} />
                    </td>
                    <td>
                      <div className="row-actions" style={ROW_ACTIONS}>
                        {audioIds.has(t.id) ? <ListenButton listen={listen} id={t.id} name={t.title} load={() => trackAudioUrl(t.id)} /> : null}
                        <button type="button" className="ghost-button" onClick={() => edit({ kind: 'track', item: t })}>
                          {/* 줄마다 같은 "수정" 단추가 있어, 숨긴 글자로 이름에 제목을 붙입니다("수정 빛"). */}
                          수정<span className="visually-hidden"> {t.title}</span>
                        </button>
                        <HideToggle kind="track" id={t.id} name={t.title} hidden={entry.hidden} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : tab === 'albums' ? (
          <table>
            <caption className="visually-hidden">앨범 목록. 제목, 종류·장르, 발매일, 곡 수, 공개 여부, 관리</caption>
            <thead>
              <tr>
                <th scope="col">앨범</th>
                <th scope="col">종류 · 장르</th>
                <th scope="col">발매일</th>
                <th scope="col">곡</th>
                <th scope="col">공개</th>
                <th scope="col">관리</th>
              </tr>
            </thead>
            <tbody>
              {filtered.albums.slice(0, limit).map((entry) => {
                const a = entry.item;
                return (
                  <tr key={a.id} data-hidden={entry.hidden}>
                    <th scope="row">
                      <div className="cell-title">
                        <AlbumArt path={a.artPath} />
                        <div>
                          <div>{a.title}</div>
                          <div className="muted" style={{ fontSize: 13 }}>
                            {a.artists.join(', ')}
                          </div>
                        </div>
                      </div>
                    </th>
                    <td>
                      {a.albumType} · {a.genre}
                    </td>
                    <td className="num-cell">{a.released}</td>
                    <td className="num-cell">{tracksPerAlbum.get(a.id) ?? 0}</td>
                    <td>
                      <Visibility hidden={entry.hidden} />
                    </td>
                    <td>
                      <div className="row-actions" style={ROW_ACTIONS}>
                        <button type="button" className="ghost-button" onClick={() => edit({ kind: 'album', item: a })}>
                          수정<span className="visually-hidden"> {a.title}</span>
                        </button>
                        <HideToggle kind="album" id={a.id} name={a.title} hidden={entry.hidden} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <table>
            <caption className="visually-hidden">가수 목록. 이름, 소개, 앨범 수, 공개 여부, 관리</caption>
            <thead>
              <tr>
                <th scope="col">가수</th>
                <th scope="col">소개</th>
                <th scope="col">앨범</th>
                <th scope="col">공개</th>
                <th scope="col">관리</th>
              </tr>
            </thead>
            <tbody>
              {filtered.artists.slice(0, limit).map((entry) => {
                const a = entry.item;
                return (
                  <tr key={a.name} data-hidden={entry.hidden}>
                    <th scope="row">
                      {a.name}
                    </th>
                    <td>{a.role}</td>
                    <td className="num-cell">{albumsPerArtist.get(a.name) ?? 0}</td>
                    <td>
                      <Visibility hidden={entry.hidden} />
                    </td>
                    <td>
                      <div className="row-actions" style={ROW_ACTIONS}>
                        <button type="button" className="ghost-button" onClick={() => edit({ kind: 'artist', item: a })}>
                          수정<span className="visually-hidden"> {a.name}</span>
                        </button>
                        <HideToggle kind="artist" id={a.name} name={a.name} hidden={entry.hidden} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
      {/* 맞는 항목이 없을 때의 안내입니다. 상태 영역은 처음부터 두고 글만 바꿔야 화면 낭독기가 읽습니다. */}
      <p className="body-text" role="status" style={{ margin: emptyNote ? '24px 0 0' : 0 }}>
        {emptyNote}
      </p>
      {/* 더 그릴 줄이 남아 있으면 "더 보기" 단추를 보여 줍니다. */}
      {count > limit ? (
        <div className="form-actions" style={{ justifyContent: 'center' }}>
          <button type="button" className="line-button" onClick={() => setLimit(limit + PAGE)}>
            {label} {Math.min(PAGE, count - limit)}개 더 보기
          </button>
        </div>
      ) : null}
      {/* 편집 창입니다. 종류에 맞는 폼을 안에 그리고, 저장하거나 취소하면 닫습니다. */}
      <Sheet open={editing != null} title={title} onClose={close}>
        {editing?.kind === 'track' && draft.data ? (
          <TrackForm track={editing.item} albums={albums} genres={genres} existingIds={draft.data.tracks.map((t) => t.item.id)} hasAudio={editing.item != null && audioIds.has(editing.item.id)} listen={listen} onDone={close} />
        ) : null}
        {editing?.kind === 'album' && draft.data ? (
          <AlbumForm album={editing.item} existingIds={albums.map((a) => a.id)} artPaths={[...new Set(albums.map((a) => a.artPath))]} onDone={close} />
        ) : null}
        {editing?.kind === 'artist' && draft.data ? <ArtistForm artist={editing.item} existingNames={draft.data.artists.map((a) => a.item.name)} onDone={close} /> : null}
      </Sheet>
    </div>
  );
}
