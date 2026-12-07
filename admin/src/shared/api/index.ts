// 어드민 데이터 창구의 공개 API입니다. 화면은 getRepository로 저장소를 받아 씁니다.

export { getRepository, setRepository } from './client';
export { createDemoRepository, DEMO_EMAIL, DEMO_STORAGE_KEY } from './demoRepository';
export type { AdminRepository, AdminSession, ItemKind } from './repository';
export {
  BIT_DEPTHS,
  SAMPLE_RATES,
  albumSchema,
  artistSchema,
  publicCatalogSchema,
  trackSchema,
  type Album,
  type Artist,
  type CatalogDraft,
  type Member,
  type Publication,
  type PublicCatalog,
  type Track,
  type WithHidden,
} from './schema';
export { seedPublicCatalog } from './seed';
