import { createDemoRepository, DEMO_STORAGE_KEY } from './demoRepository';

const NOW = Date.parse('2026-11-27T09:00:00Z');

describe('데모 저장소(이 브라우저에만 저장)', () => {
  beforeEach(() => localStorage.clear());

  it('앱에 든 데모 카탈로그로 시작하고, 들어오기 전에는 세션이 없습니다', async () => {
    const repo = createDemoRepository(localStorage, () => NOW);
    expect(await repo.getSession()).toBeNull();
    const draft = await repo.getCatalog();
    expect(draft.tracks.length).toBeGreaterThan(0);
    expect((await repo.getChart()).length).toBe(100);
    expect(await repo.signIn()).toEqual({ email: 'admin@example.com', mode: 'demo' });
  });

  it('고친 내용은 새로 열어도 남고, 초기화하면 처음 상태로 돌아갑니다', async () => {
    const repo = createDemoRepository(localStorage, () => NOW);
    await repo.signIn();
    const [first] = (await repo.getCatalog()).tracks;
    await repo.saveTrack({ ...first.item, title: '고친 제목' });
    await repo.setHidden('track', first.item.id, true);
    const reopened = createDemoRepository(localStorage, () => NOW);
    const saved = (await reopened.getCatalog()).tracks.find((t) => t.item.id === first.item.id);
    expect(saved).toMatchObject({ hidden: true, item: { title: '고친 제목' } });
    await reopened.resetDemo();
    const reset = (await reopened.getCatalog()).tracks.find((t) => t.item.id === first.item.id);
    expect(reset).toMatchObject({ hidden: false, item: { title: first.item.title } });
    // 초기화해도 들어와 있는 상태는 그대로입니다.
    expect(await reopened.getSession()).not.toBeNull();
  });

  it('가수 이름을 바꾸면 앨범·곡에 적힌 이름도 바뀝니다', async () => {
    const repo = createDemoRepository(localStorage, () => NOW);
    const draft = await repo.getCatalog();
    const artist = draft.artists[0].item;
    await repo.saveArtist({ ...artist, name: '새 이름' }, artist.name);
    const next = await repo.getCatalog();
    expect(next.artists.some((a) => a.item.name === artist.name)).toBe(false);
    expect(next.tracks.filter((t) => t.item.artists.includes('새 이름')).length).toBe(draft.tracks.filter((t) => t.item.artists.includes(artist.name)).length);
  });

  it('저장된 값이 깨져 있으면 처음 상태로 시작합니다', async () => {
    localStorage.setItem(DEMO_STORAGE_KEY, '{"version":1,"draft":"망가짐"}');
    const repo = createDemoRepository(localStorage, () => NOW);
    expect((await repo.getCatalog()).tracks.length).toBeGreaterThan(0);
  });
});
