import '@testing-library/jest-dom';

// 테스트는 공개 데모 모드(ADMIN_DEMO=1) 빌드와 같게 돌립니다.
process.env.GAON_ADMIN_DEMO = '1';

// jsdom에 없는 브라우저 기능을 채웁니다.
if (typeof window.HTMLDialogElement !== 'undefined') {
  window.HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute('open', '');
  };
  window.HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.removeAttribute('open');
  };
}
window.scrollTo = () => undefined;
if (typeof URL.createObjectURL !== 'function') {
  URL.createObjectURL = () => 'blob:test';
  URL.revokeObjectURL = () => undefined;
}
