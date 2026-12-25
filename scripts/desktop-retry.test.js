/* global describe, it, expect */
const { MAX_ATTEMPTS, shouldRetry } = require('./desktop-retry.cjs');

const NO_RUNNER = 'The job was not acquired by Runner of type hosted even after multiple attempts';
const job = (conclusion, messages = []) => ({ name: conclusion, conclusion, messages });

describe('PC 설치본 자동 재실행 판단', () => {
  // v1.17.0 첫 시도의 실제 모양: 전체 결과는 failure지만 실패한 작업은 없고 macOS만 자리를 못 받아 취소됨
  it('실행기를 받지 못해 취소된 작업이 있으면 다시 돌린다', () => {
    const jobs = [job('success'), job('cancelled', [NO_RUNNER, 'Due to capacity constraints, …']), job('skipped')];
    expect(shouldRetry(jobs, 1).retry).toBe(true);
  });

  it('두 작업이 모두 실행기를 받지 못했어도 다시 돌린다', () => {
    expect(shouldRetry([job('cancelled', [NO_RUNNER]), job('cancelled', [NO_RUNNER]), job('skipped')], 2).retry).toBe(true);
  });

  it('상한에 이르면 더 돌리지 않는다', () => {
    const jobs = [job('cancelled', [NO_RUNNER])];
    expect(shouldRetry(jobs, MAX_ATTEMPTS - 1).retry).toBe(true);
    expect(shouldRetry(jobs, MAX_ATTEMPTS).retry).toBe(false);
  });

  it('시도 횟수를 읽지 못하면 돌리지 않는다', () => {
    expect(shouldRetry([job('cancelled', [NO_RUNNER])], Number.NaN).retry).toBe(false);
  });

  it.each(['failure', 'timed_out'])('작업이 %s로 끝났으면 되풀이하지 않는다', (conclusion) => {
    expect(shouldRetry([job(conclusion), job('skipped')], 1).retry).toBe(false);
    // 실행기 부족이 겹쳐도 다른 설치본이 깨져 있으면 다시 돌려도 릴리스가 나오지 않음
    expect(shouldRetry([job(conclusion), job('cancelled', [NO_RUNNER])], 1).retry).toBe(false);
  });

  it('사람이 누른 취소는 다시 돌리지 않는다', () => {
    const byHand = job('cancelled', ['The run was canceled by @someone.']);
    expect(shouldRetry([byHand], 1).retry).toBe(false);
    expect(shouldRetry([byHand, job('cancelled', [NO_RUNNER])], 1).retry).toBe(false);
  });

  it('모두 성공했으면 다시 돌리지 않는다', () => {
    expect(shouldRetry([job('success'), job('success')], 1).retry).toBe(false);
  });
});
