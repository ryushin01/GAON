// "한 번만 만드는 비동기 값" 도우미입니다. Apollo·Supabase처럼 큰 묶음을 처음 쓸 때 한 번만 받는 데 씁니다.

/**
 * create를 처음 부를 때 한 번만 실행하고, 그 뒤로는 같은 Promise를 돌려줍니다.
 * 만들다 실패하면 기억하지 않아 다음 요청에서 다시 만듭니다(인터넷이 잠깐 끊겼다가 돌아온 경우).
 */
export function onceAsync<T>(create: () => Promise<T>): () => Promise<T> {
  // 진행 중이거나 끝난 Promise를 기억하는 자리입니다. 함수가 끝나도 남는 것은 아래 화살표 함수가 이 변수를 붙잡고 있기 때문입니다(클로저).
  let pending: Promise<T> | null = null;
  return () => {
    // `??=`는 왼쪽이 null·undefined일 때만 대입합니다. 동시에 여러 번 불러도 create는 한 번만 실행됩니다.
    pending ??= create().catch((error: unknown) => {
      // 실패한 Promise를 기억해 두면 영영 실패만 돌려주게 됩니다. 비워서 다음에 다시 시도하게 합니다.
      pending = null;
      // 오류를 삼키지 않고 다시 던져, 부른 쪽이 실패를 알 수 있게 합니다.
      throw error;
    });
    return pending;
  };
}
