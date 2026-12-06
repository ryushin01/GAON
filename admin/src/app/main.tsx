import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { assetUrl } from '@admin/shared/config';

import { App } from './App';
import './styles/global.css';

// 한글 본문은 앱과 같은 함렛(GaonSans), 한글 제목은 고운바탕 조각 글꼴입니다. 어드민 빌드에 함께 들어가 인터넷 없이도 보입니다.
for (const href of ['fonts/josefin-sans.css', 'fonts/gaon-sans.css', 'fonts/gaon-sans-rest.css', 'fonts/gowun-batang.css']) {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = assetUrl(href);
  document.head.append(link);
}

const root = document.getElementById('root');
if (root) createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
