import '@testing-library/jest-dom';

// 테스트는 공개 데모 모드(ADMIN_DEMO=1) 빌드와 같게 돌립니다.
process.env.GAON_ADMIN_DEMO = '1';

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
