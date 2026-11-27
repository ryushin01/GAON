import { z } from 'zod';

/**
 * 공개 카탈로그(catalog.json)와 어드민 데이터의 모양입니다. 외부(파일·DB·폼)에서 온 값은 모두 이 스키마로 검사합니다.
 * catalog.json에 있지만 어드민이 고치지 않는 필드는 지우지 않고 그대로 넘깁니다(looseObject).
 */
export const lyricLineSchema = z.object({ t: z.number().nonnegative(), text: z.string() });

export const artistSchema = z.looseObject({
  name: z.string().trim().min(1),
  role: z.string(),
});

export const albumSchema = z.looseObject({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(1),
  artists: z.array(z.string()),
  albumType: z.string(),
  genre: z.string(),
  agency: z.string(),
  released: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  artPath: z.string(),
  discPath: z.string().optional(),
  trackIds: z.array(z.string()),
});

export const SAMPLE_RATES = [44100, 48000, 88200, 96000, 176400, 192000] as const;
export const BIT_DEPTHS = [16, 24] as const;

export const trackSchema = z.looseObject({
  id: z.string().regex(/^[a-z0-9-]+$/),
  albumId: z.string(),
  title: z.string().trim().min(1),
  artists: z.array(z.string()).min(1),
  featuring: z.array(z.string()),
  albumTitle: z.string(),
  genre: z.string(),
  released: z.string(),
  trackNumber: z.number().int().positive(),
  isTitleTrack: z.boolean(),
  lyricists: z.array(z.string()),
  composers: z.array(z.string()),
  arrangers: z.array(z.string()),
  durationSec: z.number().positive(),
  sampleRate: z.number().int().positive(),
  bitDepth: z.number().int().positive(),
  channels: z.number().int().min(1).max(8),
  fileSize: z.number().int().nonnegative(),
  audioPath: z.string().regex(/^audio\/[a-z0-9-]+\.flac$/),
  artPath: z.string(),
  discPath: z.string().optional(),
  likes: z.number().int().nonnegative(),
  lyrics: z.array(lyricLineSchema),
  rank: z.number().int().positive().nullable().optional(),
  rankChange: z.number().int().optional(),
});

export const publicCatalogSchema = z.looseObject({
  version: z.literal(1),
  artists: z.array(artistSchema),
  albums: z.array(albumSchema),
  tracks: z.array(trackSchema),
  bundledAudio: z.array(z.string()).optional(),
});

export type Artist = z.infer<typeof artistSchema>;
export type Album = z.infer<typeof albumSchema>;
export type Track = z.infer<typeof trackSchema>;
export type PublicCatalog = z.infer<typeof publicCatalogSchema>;

/** 어드민에서 다루는 항목은 공개 여부(숨김)를 함께 가집니다. 숨긴 항목은 게시할 때 빠집니다. */
export type WithHidden<T> = { item: T; hidden: boolean };

export type CatalogDraft = {
  artists: WithHidden<Artist>[];
  albums: WithHidden<Album>[];
  tracks: WithHidden<Track>[];
};

export const librarySchema = z.looseObject({
  likedIds: z.array(z.string()).default([]),
  recentIds: z.array(z.string()).default([]),
  playlists: z.array(z.looseObject({ id: z.string(), name: z.string(), trackIds: z.array(z.string()).default([]) })).default([]),
});

/** 사용자 한 명과 마지막으로 동기화된 보관함입니다(Supabase `admin_list_members`). */
export const memberSchema = z.object({
  id: z.string(),
  email: z.string(),
  createdAt: z.string(),
  lastSignInAt: z.string().nullable(),
  syncedAt: z.string().nullable(),
  library: librarySchema.nullable(),
});

export type Member = z.infer<typeof memberSchema>;

export const publicationSchema = z.object({
  id: z.number().int(),
  publishedAt: z.string(),
  tracks: z.number().int(),
  albums: z.number().int(),
  artists: z.number().int(),
});

export type Publication = z.infer<typeof publicationSchema>;
