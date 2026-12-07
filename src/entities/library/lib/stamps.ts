// 항목마다 "언제 바뀌었는지"를 적어 두는 기록입니다. 두 기기의 보관함을 합칠 때 어느 쪽이 나중인지 가리는 데 씁니다.

/**
 * 항목마다 바뀐 시각(밀리초)입니다. 보관함 동기화가 두 기기의 더하기와 빼기 중 나중 것을 고를 때 씁니다.
 * 시각은 각 기기의 시계입니다. Record<string, number>는 "키가 글자, 값이 숫자인 객체"입니다.
 */
export type Stamps = Record<string, number>;

/** 삭제 기록은 이 기간(180일)과 개수만큼만 남깁니다. 그보다 오래 동기화하지 않은 기기의 옛 항목은 되살아날 수 있습니다. */
const KEEP_MS = 180 * 24 * 60 * 60 * 1000;
const KEEP_COUNT = 500;

/**
 * 객체의 기본 속성(constructor 등)과 헷갈리지 않게 자기 키만 봅니다.
 * `key in stamps`는 물려받은 속성에도 true라서, 자기 속성만 보는 Object.hasOwn을 씁니다.
 */
export function hasStamp(stamps: Stamps, key: string): boolean {
  return Object.hasOwn(stamps, key);
}

/** keys의 시각을 at으로 남긴 새 기록입니다. 원래 객체를 고치지 않고 새 객체를 만듭니다(불변 갱신). */
export function stamp(stamps: Stamps | undefined, keys: string[], at: number): Stamps {
  return { ...stamps, ...Object.fromEntries(keys.map((key) => [key, at])) };
}

/** keys를 뺀 새 기록입니다. 복사본에서 지우므로 원래 객체는 그대로입니다. */
export function unstamp(stamps: Stamps | undefined, keys: string[]): Stamps {
  const next = { ...stamps };
  for (const key of keys) delete next[key];
  return next;
}

/** 오래된 삭제 기록을 지우고, 가장 최근 것부터 정해진 개수만 남깁니다. now를 인자로 받는 것은 테스트에서 시각을 정하기 위해서입니다. */
export function pruneStamps(stamps: Stamps, now = Date.now()): Stamps {
  const entries = Object.entries(stamps);
  const fresh = entries.filter(([, at]) => now - at < KEEP_MS);
  // 지울 것이 없으면 받은 객체를 그대로 돌려줍니다. 같은 객체면 스토어가 "바뀌지 않았다"고 알아봅니다.
  if (fresh.length === entries.length && fresh.length <= KEEP_COUNT) return stamps;
  return Object.fromEntries(fresh.sort((a, b) => b[1] - a[1]).slice(0, KEEP_COUNT));
}
