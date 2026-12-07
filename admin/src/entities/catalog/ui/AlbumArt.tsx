// 표와 목록에 쓰는 앨범 아트 썸네일입니다.

import { assetUrl } from '@admin/shared/config';

/**
 * 옆에 제목 글자가 있어 장식으로 둡니다(alt="").
 * width·height를 적어 두면 그림을 받기 전에도 자리가 잡혀 화면이 밀리지 않고, loading="lazy"는 화면 가까이 왔을 때 받습니다.
 */
export function AlbumArt({ path, size = 44 }: { path: string; size?: number }) {
  return <img src={assetUrl(`media/${path}`)} alt="" width={size} height={size} loading="lazy" decoding="async" />;
}
