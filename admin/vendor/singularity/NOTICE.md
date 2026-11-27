# singularitygroup.nl 블랙홀 렌더링 코드

- 출처: https://singularitygroup.nl/en/ (`/assets/univers3d.js`, `/assets/mondes3d.js`)
- 저작권: Singularity Group B.V.(CyberNovaLabs.io 제작). **저작권자 허락을 받아 사용(2026-11)**. 이 폴더의 파일은 GAON 어드민의 장식 배경에만 쓰고, 저작권은 원저작자에게 있습니다. 다시 쓰거나 나누려면 원저작자의 허락이 따로 필요합니다.
- 받은 날: 2026-11-27, 원본 SHA-256
  - `univers3d.js`: `c566b76c311bac09b85e1b6ad142017211b81ecd6a6a0dee966bc823cb332854`
  - `mondes3d.js`: `9fee65eb0c9294253dead3b85fd9dad0c9139ff8f704620d1debf7d32bca4654`
- 바꾼 곳(가져오기 경로만, 코드는 그대로):
  - `univers3d.js` 첫 줄 `./vendor/three.module.min.js` → `three`(npm `three@0.170.0`, 원본이 쓰는 r170과 같은 판, MIT)
  - `univers3d.js` 첫 줄 `./mondes3d.js?v=77408d7c8a` → `./mondes3d.js`
- 바깥 요청은 없습니다(텍스처·성운·별은 모두 코드로 만듦). 압축된 원본이라 ESLint·TypeScript 검사에서 이 폴더만 뺍니다. 감싸는 쪽(`admin/universe.html`·`admin/universe.ts`, `admin/src/shared/ui/Cosmos.tsx`·`webgl.ts`)은 strict를 지킵니다. `univers3d.d.ts`는 부작용으로만 불러오기 위한 빈 선언입니다.
