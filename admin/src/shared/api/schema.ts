// 데이터의 모양을 zod 스키마로 적은 파일입니다. 스키마 하나에서 "실행 중 검사"와 "TypeScript 타입"이 함께 나옵니다.

import { z } from 'zod';

// 어드민의 CSP(index.html)는 eval을 막습니다. zod가 빠른 검사기를 만들려고 new Function을 시험하지 않게 끕니다(위반 보고가 남지 않게).
z.config({ jitless: true });

/**
 * 공개 카탈로그(catalog.json)와 어드민 데이터의 모양입니다. 외부(파일·DB·폼)에서 온 값은 모두 이 스키마로 검사합니다.
 * catalog.json에 있지만 어드민이 고치지 않는 필드는 지우지 않고 그대로 넘깁니다(looseObject).
 * z.object는 모르는 필드를 버리고, z.looseObject는 남겨 둡니다.
 */
export const lyricLineSchema = z.object({ t: z.number().nonnegative(), text: z.string() });

// 가수입니다. 이름은 앞뒤 빈칸을 떼고(trim) 한 글자 이상이어야 합니다.
export const artistSchema = z.looseObject({
  name: z.string().trim().min(1),
  role: z.string(),
});

// 앨범입니다. id는 영문 소문자·숫자·붙임표만, 발매일은 YYYY-MM-DD 모양이어야 합니다.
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

// 고를 수 있는 샘플레이트와 비트 깊이입니다. `as const`로 고정해 폼의 선택지로도 씁니다.
export const SAMPLE_RATES = [44100, 48000, 88200, 96000, 176400, 192000] as const;
export const BIT_DEPTHS = [16, 24] as const;

// 곡입니다. 음원 경로는 `audio/이름.flac`만 받습니다(FLAC 전용 서비스).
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

// 앱이 읽는 catalog.json 전체입니다. bundledAudio는 앱 빌드에 음원까지 든 곡의 경로입니다.
export const publicCatalogSchema = z.looseObject({
  version: z.literal(1),
  artists: z.array(artistSchema),
  albums: z.array(albumSchema),
  tracks: z.array(trackSchema),
  bundledAudio: z.array(z.string()).optional(),
});

// 스키마에서 타입을 뽑아냅니다. 스키마를 고치면 타입도 함께 바뀝니다.
export type Artist = z.infer<typeof artistSchema>;
export type Album = z.infer<typeof albumSchema>;
export type Track = z.infer<typeof trackSchema>;
export type PublicCatalog = z.infer<typeof publicCatalogSchema>;

/** 어드민에서 다루는 항목은 공개 여부(숨김)를 함께 가집니다. 숨긴 항목은 게시할 때 빠집니다. */
export type WithHidden<T> = { item: T; hidden: boolean };

// 편집 중인 카탈로그입니다.
export type CatalogDraft = {
  artists: WithHidden<Artist>[];
  albums: WithHidden<Album>[];
  tracks: WithHidden<Track>[];
};

// 사용자의 보관함입니다. 값이 빠져 있으면 빈 배열로 채웁니다(default).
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

// 게시 기록 한 줄입니다(번호, 시각, 항목 수).
export const publicationSchema = z.object({
  id: z.number().int(),
  publishedAt: z.string(),
  tracks: z.number().int(),
  albums: z.number().int(),
  artists: z.number().int(),
});

export type Publication = z.infer<typeof publicationSchema>;
