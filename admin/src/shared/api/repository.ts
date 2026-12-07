// 저장소의 모양(인터페이스)입니다. 데모 구현과 Supabase 구현이 이 타입을 따릅니다.

import type { CatalogDraft, Member, Publication, PublicCatalog, WithHidden, Album, Artist, Track } from './schema';

// 들어와 있는 관리자입니다.
export type AdminSession = { email: string; mode: 'demo' | 'supabase' };

// 카탈로그 항목의 종류입니다.
export type ItemKind = 'artist' | 'album' | 'track';

/**
 * 화면이 쓰는 데이터 창구입니다. 공개 데모는 이 브라우저(localStorage)에, 운영은 Supabase(관리자 역할·RLS)에 저장합니다.
 * 두 구현이 같은 모양이라 화면 코드는 어느 쪽인지 모릅니다. 이런 구조를 저장소 패턴이라고 합니다.
 */
export type AdminRepository = {
  mode: 'demo' | 'supabase';
  getSession: () => Promise<AdminSession | null>;
  /** 데모는 이메일·비밀번호 없이 들어갑니다. */
  signIn: (credentials?: { email: string; password: string }) => Promise<AdminSession>;
  signOut: () => Promise<void>;
  getCatalog: () => Promise<CatalogDraft>;
  saveArtist: (artist: Artist, previousName?: string) => Promise<void>;
  saveAlbum: (album: Album) => Promise<void>;
  saveTrack: (track: Track) => Promise<void>;
  setHidden: (kind: ItemKind, id: string, hidden: boolean) => Promise<void>;
  getChart: () => Promise<string[]>;
  saveChart: (trackIds: string[]) => Promise<void>;
  getMembers: () => Promise<Member[]>;
  getPublications: () => Promise<Publication[]>;
  getLastPublished: () => Promise<PublicCatalog | null>;
  publish: (catalog: PublicCatalog) => Promise<Publication>;
  /** 운영 DB가 비어 있으면 앱에 든 카탈로그로 채웁니다. */
  importSeed: () => Promise<void>;
  /** 데모 데이터만 처음 상태로 되돌립니다. */
  resetDemo: () => Promise<void>;
};

export type { WithHidden };
