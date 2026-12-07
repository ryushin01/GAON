// 운영 어드민의 저장소 구현입니다(Supabase).

import type { SupabaseClient } from '@supabase/supabase-js';
import { z } from 'zod';

import type { AdminRepository, ItemKind } from './repository';
import { albumSchema, artistSchema, memberSchema, publicationSchema, publicCatalogSchema, trackSchema, type CatalogDraft, type PublicCatalog } from './schema';
import { chartFromCatalog, seedPublicCatalog } from './seed';

/**
 * 운영 어드민의 Supabase 구현입니다. 표와 정책은 supabase/migrations/20261127000000_admin.sql에 있습니다.
 * 모든 쓰기는 관리자 역할(public.admins에 든 계정)만 RLS를 통과합니다. 받은 값은 zod로 검사합니다.
 * 아래 스키마들은 DB의 줄(row) 모양입니다. DB는 snake_case, 화면은 camelCase라 읽은 뒤 이름을 바꿉니다.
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

// 사용자에게 보여 줄 문구를 담는 오류입니다.
class AdminError extends Error {}

// Supabase의 오류를 읽을 수 있는 문구로 바꿔 던집니다. 42501은 PostgreSQL의 "권한 없음" 코드입니다(RLS에 막힘).
function fail(error: { message: string; code?: string } | null): void {
  if (!error) return;
  if (error.code === '42501') throw new AdminError('관리자 권한이 없습니다. 관리자로 등록된 계정으로 로그인해 주세요.');
  throw new AdminError(`저장소에 닿지 못했습니다. (${error.message})`);
}

export function createSupabaseRepository(client: SupabaseClient): AdminRepository {
  // 관리자인지 서버의 함수(RPC)에 묻습니다. 화면에서 숨기는 것만으로는 막을 수 없어, 권한은 늘 서버가 정합니다.
  const requireAdmin = async () => {
    const { data, error } = await client.rpc('admin_is_admin');
    fail(error);
    if (z.boolean().parse(data) !== true) throw new AdminError('관리자 권한이 없습니다. 관리자로 등록된 계정으로 로그인해 주세요.');
  };
  // 항목을 넣거나 고칩니다. (kind, id)가 같으면 고치고 없으면 넣습니다.
  const upsert = async (kind: ItemKind, id: string, data: unknown) => {
    const { error } = await client.from('catalog_items').upsert({ kind, id, data }, { onConflict: 'kind,id' });
    fail(error);
  };

  return {
    mode: 'supabase',
    // 저장된 로그인이 있어도 관리자가 아니면 내보냅니다.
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
    // 로그인한 뒤 관리자인지 확인하고, 아니면 바로 로그아웃시킵니다. 실패 문구는 어느 쪽이 틀렸는지 알려 주지 않습니다(계정 추측 방지).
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
      // 한 표에 든 세 종류를 종류별로 나누고, 저장된 값(data)을 스키마로 검사해 꺼냅니다.
      const of = <T,>(kind: ItemKind, schema: z.ZodType<T>) => rows.filter((r) => r.kind === kind).map((r) => ({ item: schema.parse(r.data), hidden: r.hidden }));
      return { artists: of('artist', artistSchema), albums: of('album', albumSchema), tracks: of('track', trackSchema) };
    },
    async saveArtist(artist, previousName) {
      // 이름을 바꾸는 일은 여러 줄을 함께 고쳐야 해서 서버의 함수 하나로(한 거래 안에서) 처리합니다.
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
    // 앱에 든 카탈로그로 빈 DB를 채웁니다. 이미 있는 줄은 건드리지 않고(ignoreDuplicates), 순위도 비어 있을 때만 채웁니다.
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
    // 운영 데이터는 되돌리지 않습니다.
    async resetDemo() {
    },
  };
}
