// 밖(AI 제로 등)에서 `gaon://player/…` 주소로 재생을 조작하게 하는 곳입니다.
// 아래 네 주소와 글자까지 똑같을 때만 받고, 주소의 값은 어디에도 넘기지 않습니다. 화면에는 표에 적어 둔 낱말만 보냅니다.

const COMMANDS = new Map([
  ['gaon://player/play', 'play'],
  ['gaon://player/pause', 'pause'],
  ['gaon://player/next', 'next'],
  ['gaon://player/previous', 'previous'],
]);

/** 재생 주소면 정해 둔 낱말을, 아니면 null을 돌려줍니다. 쿼리나 다른 경로가 붙은 주소는 통째로 버립니다. */
const playerCommand = (url) => COMMANDS.get(url) ?? null;

/**
 * 화면이 준비되기 전에 온 요청을 기억했다가 준비된 뒤 한 번만 보냅니다. 여러 번 왔으면 마지막 것만 남깁니다.
 * send는 낱말 하나를 화면으로 보내는 함수입니다.
 */
function createPlayerLink(send) {
  let ready = false;
  let pending = null;
  return {
    /** 재생 주소면 처리하고 true를 돌려줍니다. */
    receive: (url) => {
      const command = playerCommand(url);
      if (!command) return false;
      if (ready) send(command);
      else pending = command;
      return true;
    },
    /** 화면이 요청을 받을 준비를 마쳤습니다. */
    ready: () => {
      ready = true;
      const command = pending;
      pending = null;
      if (command) send(command);
    },
    /** 창이 닫혔거나 화면을 다시 읽습니다. */
    lost: () => {
      ready = false;
    },
    isWaiting: () => pending !== null,
  };
}

module.exports = { createPlayerLink, playerCommand };
