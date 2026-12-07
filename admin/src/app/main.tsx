// 어드민의 시작 파일입니다. index.html이 이 파일을 불러 화면을 그리기 시작합니다(Vite + React DOM).

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { assetUrl } from '@admin/shared/config';

import { App } from './App';
// CSS 파일을 import하면 Vite가 화면에 붙여 줍니다.
import './styles/global.css';

// 한글 본문은 앱과 같은 함렛(GaonSans), 한글 제목은 고운바탕 조각 글꼴입니다. 어드민 빌드에 함께 들어가 인터넷 없이도 보입니다.
// 글꼴 CSS를 `<link>`로 붙입니다. assetUrl이 올린 경로(/GAON/admin/)를 앞에 붙여 줍니다.
for (const href of ['fonts/josefin-sans.css', 'fonts/gaon-sans.css', 'fonts/gaon-sans-rest.css', 'fonts/gowun-batang.css']) {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = assetUrl(href);
  document.head.append(link);
}

// index.html의 `<div id="root">`에 React 앱을 그립니다.
// StrictMode는 개발 중에 컴포넌트를 두 번 그려 보며 실수(정리 함수 빠짐 등)를 일찍 찾게 해 줍니다. 운영 빌드에는 영향이 없습니다.
const root = document.getElementById('root');
if (root) createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
