import type { SupabaseClient } from '@supabase/supabase-js';
import { z } from 'zod';

import type { AdminRepository, ItemKind } from './repository';
import { albumSchema, artistSchema, memberSchema, publicationSchema, publicCatalogSchema, trackSchema, type CatalogDraft, type PublicCatalog } from './schema';
import { chartFromCatalog, seedPublicCatalog } from './seed';

/**
 * 운영 어드민의 Supabase 구현입니다. 표와 정책은 supabase/migrations/20261127000000_admin.sql에 있습니다.
 * 모든 쓰기는 관리자 역할(public.admins에 든 계정)만 RLS를 통과합니다. 받은 값은 zod로 검사합니다.
 */
const itemRowSchema = z.object({ kind: z.enum(['artist', 'album', 'track']), id: z.string(), data: z.unknown(), hidden: z.boolean(), sort: z.number() });
const chartRowSchema = z.object({ rank: z.number().int(), track_id: z.string() });
const memberRowSchema = z.object({
  id: z.string(),
  email: z.string().nullable(),
  created_at: z.string(),
  last_sign_in_at: z.string().nullable(),
  synced_at: z.string().nullable(),
  library: z.unknown().nullable(),
});
const publicationRowSchema = z.object({ id: z.number(), published_at: z.string(), summary: z.object({ tracks: z.number(), albums: z.number(), artists: z.number() }) });

class AdminError extends Error {}

function fail(error: { message: string; code?: string } | null): void {
  if (!error) return;
  if (error.code === '42501') throw new AdminError('관리자 권한이 없습니다. 관리자로 등록된 계정으로 로그인해 주세요.');
  throw new AdminError(`저장소에 닿지 못했습니다. (${error.message})`);
}

export function createSupabaseRepository(client: SupabaseClient): AdminRepository {
  const requireAdmin = async () => {
    const { data, error } = await client.rpc('admin_is_admin');
    fail(error);
    if (z.boolean().parse(data) !== true) throw new AdminError('관리자 권한이 없습니다. 관리자로 등록된 계정으로 로그인해 주세요.');
  };
  const upsert = async (kind: ItemKind, id: string, data: unknown) => {
    const { error } = await client.from('catalog_items').upsert({ kind, id, data }, { onConflict: 'kind,id' });
    fail(error);
  };

  return {
    mode: 'supabase',
    async getSession() {
      const { data } = await client.auth.getSession();
      const email = data.session?.user.email;
      if (!email) return null;
      try {
        await requireAdmin();
      } catch {
        await client.auth.signOut();
        return null;
      }
      return { email, mode: 'supabase' };
    },
    async signIn(credentials) {
      if (!credentials) throw new AdminError('이메일과 비밀번호를 입력해 주세요.');
      const { data, error } = await client.auth.signInWithPassword(credentials);
      if (error) throw new AdminError('이메일 또는 비밀번호가 맞지 않습니다.');
      try {
        await requireAdmin();
      } catch (reason) {
        await client.auth.signOut();
        throw reason;
      }
      return { email: data.user.email ?? credentials.email, mode: 'supabase' };
    },
    async signOut() {
      await client.auth.signOut();
    },
    async getCatalog(): Promise<CatalogDraft> {
      const { data, error } = await client.from('catalog_items').select('kind,id,data,hidden,sort').order('sort').order('id');
      fail(error);
      const rows = z.array(itemRowSchema).parse(data ?? []);
      const of = <T,>(kind: ItemKind, schema: z.ZodType<T>) => rows.filter((r) => r.kind === kind).map((r) => ({ item: schema.parse(r.data), hidden: r.hidden }));
      return { artists: of('artist', artistSchema), albums: of('album', albumSchema), tracks: of('track', trackSchema) };
    },
    async saveArtist(artist, previousName) {
      if (previousName && previousName !== artist.name) {
        const { error } = await client.rpc('admin_rename_artist', { old_name: previousName, new_name: artist.name, new_data: artist });
        fail(error);
        return;
      }
      await upsert('artist', artist.name, artist);
    },
    async saveAlbum(album) {
      await upsert('album', album.id, album);
    },
    async saveTrack(track) {
      await upsert('track', track.id, track);
    },
    async setHidden(kind, id, hidden) {
      const { error } = await client.from('catalog_items').update({ hidden }).eq('kind', kind).eq('id', id);
      fail(error);
    },
    async getChart() {
      const { data, error } = await client.from('chart_entries').select('rank,track_id').order('rank');
      fail(error);
      return z
        .array(chartRowSchema)
        .parse(data ?? [])
        .map((r) => r.track_id);
    },
    async saveChart(trackIds) {
      const { error } = await client.rpc('admin_save_chart', { track_ids: trackIds.slice(0, 100) });
      fail(error);
    },
    async getMembers() {
      const { data, error } = await client.rpc('admin_list_members');
      fail(error);
      return z
        .array(memberRowSchema)
        .parse(data ?? [])
        .map((row) =>
          memberSchema.parse({
            id: row.id,
            email: row.email ?? '(이메일 없음)',
            createdAt: row.created_at,
            lastSignInAt: row.last_sign_in_at,
            syncedAt: row.synced_at,
            library: row.library,
          }),
        );
    },
    async getPublications() {
      const { data, error } = await client.from('catalog_publications').select('id,published_at,summary').order('id', { ascending: false }).limit(20);
      fail(error);
      return z
        .array(publicationRowSchema)
        .parse(data ?? [])
        .map((r) => publicationSchema.parse({ id: r.id, publishedAt: r.published_at, ...r.summary }));
    },
    async getLastPublished(): Promise<PublicCatalog | null> {
      const { data, error } = await client.from('catalog_publications').select('catalog').order('id', { ascending: false }).limit(1).maybeSingle();
      fail(error);
      const row = z.object({ catalog: z.unknown() }).nullable().parse(data);
      return row ? publicCatalogSchema.parse(row.catalog) : null;
    },
    async publish(catalog) {
      const summary = { tracks: catalog.tracks.length, albums: catalog.albums.length, artists: catalog.artists.length };
      const { data, error } = await client.rpc('admin_publish_catalog', { catalog, summary });
      fail(error);
      return publicationSchema.parse({ id: z.number().parse(data), publishedAt: new Date().toISOString(), ...summary });
    },
    async importSeed() {
      const catalog = seedPublicCatalog();
      const rows = [
        ...catalog.artists.map((item, sort) => ({ kind: 'artist', id: item.name, data: item, sort })),
        ...catalog.albums.map((item, sort) => ({ kind: 'album', id: item.id, data: item, sort })),
        ...catalog.tracks.map((item, sort) => ({ kind: 'track', id: item.id, data: item, sort })),
      ];
      const { error } = await client.from('catalog_items').upsert(rows, { onConflict: 'kind,id', ignoreDuplicates: true });
      fail(error);
      const chart = await this.getChart();
      if (chart.length === 0) await this.saveChart(chartFromCatalog(catalog));
    },
    async resetDemo() {
      // 운영 데이터는 되돌리지 않습니다.
    },
  };
}
