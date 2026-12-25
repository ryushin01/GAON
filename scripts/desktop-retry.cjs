#!/usr/bin/env node
// PC 설치본이 GitHub 실행기 부족으로 끝났을 때만 실패·취소된 작업을 다시 돌립니다(.github/workflows/desktop-retry.yml).
//   REPO=ryushin01/GAON RUN_ID=<실행 ID> ATTEMPT=<시도 번호> node scripts/desktop-retry.cjs [--dry-run]
const { execFileSync } = require('node:child_process');

/** 처음 실행까지 합친 시도 상한입니다. 자동 재실행은 두 번까지 됩니다. */
const MAX_ATTEMPTS = 3;
const NO_RUNNER = 'not acquired by Runner';

const lacksRunner = (job) => job.conclusion === 'cancelled' && job.messages.some((message) => message.includes(NO_RUNNER));

/** 전체 결과는 같은 까닭에도 cancelled나 failure로 달라, 작업마다의 결과로 판단합니다. */
function shouldRetry(jobs, attempt) {
  // 숫자가 아니어도(NaN) 멈추도록 "상한보다 작다"가 아닐 때로 비교합니다.
  if (!(attempt < MAX_ATTEMPTS)) return { retry: false, reason: `시도 상한 ${MAX_ATTEMPTS}번에 이르렀습니다.` };
  // 진짜 실패·시간 초과·사람이 누른 취소가 하나라도 있으면 다시 돌려도 릴리스가 나오지 않습니다.
  const other = jobs.find((job) => !['success', 'skipped'].includes(job.conclusion) && !lacksRunner(job));
  if (other) return { retry: false, reason: `실행기 부족이 아닌 까닭으로 끝난 작업이 있습니다: ${other.name} (${other.conclusion})` };
  if (!jobs.some(lacksRunner)) return { retry: false, reason: '실행기 부족으로 취소된 작업이 없습니다.' };
  return { retry: true, reason: '실행기 부족으로 취소된 작업만 있습니다.' };
}

function main() {
  const REPO = process.env.REPO;
  const RUN_ID = process.env.RUN_ID;
  const ATTEMPT = process.env.ATTEMPT;
  const gh = (...args) => execFileSync('gh', args, { encoding: 'utf8' });
  const { jobs } = JSON.parse(gh('api', `repos/${REPO}/actions/runs/${RUN_ID}/attempts/${ATTEMPT}/jobs?per_page=100`));
  const withMessages = jobs.map(({ id, name, conclusion }) => ({
    name,
    conclusion,
    // 취소의 까닭은 작업의 주석(annotation)에만 남습니다.
    messages: conclusion === 'cancelled' ? JSON.parse(gh('api', `repos/${REPO}/check-runs/${id}/annotations`)).map(({ message }) => message) : [],
  }));
  const { retry, reason } = shouldRetry(withMessages, Number(ATTEMPT));
  console.log(`${retry ? '다시 돌립니다' : '다시 돌리지 않습니다'}: ${reason}`);
  if (retry && !process.argv.includes('--dry-run')) gh('run', 'rerun', RUN_ID, '--repo', REPO, '--failed');
}

if (require.main === module) main();

module.exports = { MAX_ATTEMPTS, shouldRetry };
