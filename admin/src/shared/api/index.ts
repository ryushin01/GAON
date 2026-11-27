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
