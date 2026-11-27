import { assetUrl } from '@admin/shared/config';

/** 앨범 아트 썸네일입니다. 옆에 제목 글자가 있어 장식으로 둡니다(alt=""). */
export function AlbumArt({ path, size = 44 }: { path: string; size?: number }) {
  return <img src={assetUrl(`media/${path}`)} alt="" width={size} height={size} loading="lazy" decoding="async" />;
}
