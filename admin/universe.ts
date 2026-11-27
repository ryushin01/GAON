/**
 * 입장 화면 우주 배경(universe.html)의 진입점입니다. 장면을 그릴 수 있을 때만 singularitygroup.nl의 블랙홀 렌더링 코드
 * (admin/vendor/singularity, 저작권자 허락을 받아 사용)를 받아 돌리고, 첫 장면을 그린 뒤 부모(입장 화면)에 알립니다.
 * 그릴 수 없으면(동작 줄이기·WebGL2 없음·소프트웨어 렌더링) 아무것도 받지 않아 부모의 정지 이미지가 남습니다.
 */
import { shouldDrawUniverse, UNIVERSE_DRAWN } from './src/shared/ui/webgl';

/** 원본은 셰이더를 만든 뒤(최대 1.5초) 첫 장면을 그립니다. 그동안은 정지 이미지를 둡니다. */
const FIRST_FRAME_MS = 1600;

if (shouldDrawUniverse(window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
  void import('./vendor/singularity/univers3d.js').then(() => {
    window.setTimeout(() => window.parent.postMessage(UNIVERSE_DRAWN, window.location.origin), FIRST_FRAME_MS);
  });
}
