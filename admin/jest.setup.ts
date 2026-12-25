import '@testing-library/jest-dom';
import { configure } from '@testing-library/react';
import { TextDecoder, TextEncoder } from 'node:util';

// 테스트는 공개 데모 모드(ADMIN_DEMO=1) 빌드와 같게 돌립니다.
process.env.GAON_ADMIN_DEMO = '1';

// 화면을 처음 쓸 때 받아(React.lazy) 변환하느라, 컴퓨터가 바쁘면 기본 1초로는 모자랍니다. 나타나면 바로 넘어가므로 느려지지 않습니다.
configure({ asyncUtilTimeout: 10_000 });

// jsdom에 없는 브라우저 기능을 채웁니다. 배포 스크립트 검사처럼 node 환경에서 도는 파일에는 window가 없습니다.
const browser = typeof window !== 'undefined';
if (browser && typeof window.HTMLDialogElement !== 'undefined') {
  window.HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute('open', '');
  };
  window.HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.removeAttribute('open');
  };
}
if (browser) window.scrollTo = () => undefined;
if (typeof URL.createObjectURL !== 'function') {
  URL.createObjectURL = () => 'blob:test';
  URL.revokeObjectURL = () => undefined;
}
// jsdom에는 글자 ↔ 바이트 변환기가 없어 Node의 것을 넣습니다(FLAC 메타데이터 읽기가 씁니다).
if (typeof globalThis.TextDecoder === 'undefined') Object.assign(globalThis, { TextDecoder, TextEncoder });
// 옛 jsdom의 Blob에는 arrayBuffer가 없어 FileReader로 채웁니다(곡 폼이 고른 FLAC의 앞부분을 읽을 때 씁니다).
if (browser && typeof Blob.prototype.arrayBuffer !== 'function') {
  Blob.prototype.arrayBuffer = function arrayBuffer(this: Blob) {
    return new Promise<ArrayBuffer>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => (reader.result && typeof reader.result === 'object' ? resolve(reader.result) : reject(new Error('읽지 못했습니다.')));
      reader.onerror = () => reject(reader.error);
      reader.readAsArrayBuffer(this);
    });
  };
}
