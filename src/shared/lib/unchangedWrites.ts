// "같은 값은 다시 쓰지 않는" 저장소 감싸개입니다. 플레이어 스토어의 저장 횟수를 줄이는 데 씁니다.

// zustand persist가 요구하는 저장소 모양입니다. 동기(값)와 비동기(Promise) 저장소를 모두 받습니다.
type StringStorage = {
  getItem: (name: string) => string | null | Promise<string | null>;
  setItem: (name: string, value: string) => unknown;
  removeItem: (name: string) => unknown;
};

/**
 * 같은 값을 다시 쓰지 않는 저장소입니다. zustand persist는 상태가 바뀔 때마다 저장하므로,
 * 재생 위치처럼 저장하지 않는 값이 자주 바뀌는 스토어는 같은 내용을 계속 쓰게 됩니다.
 *
 * - 쓰기에 실패하면 그 값을 기억하지 않아, 같은 값을 다시 쓸 수 있게 합니다.
 * - 읽는 사이에 쓰거나 지웠으면 늦게 끝난 읽기 결과로 기억을 덮지 않습니다.
 */
export function skipUnchangedWrites(storage: StringStorage): StringStorage {
  // 이름마다 마지막으로 쓴(또는 읽은) 값입니다.
  const written = new Map<string, string>();
  // 이름마다 "몇 번째 쓰기인지"를 셉니다. 읽기를 시작한 뒤 쓰기가 끼어들었는지 알아내는 데 씁니다.
  const generations = new Map<string, number>();
  const generation = (name: string) => generations.get(name) ?? 0;
  const bump = (name: string) => generations.set(name, generation(name) + 1);

  return {
    // 읽기 전의 번호를 적어 두고, 다 읽은 뒤에도 번호가 같을 때만(그사이 쓰기가 없었을 때만) 읽은 값을 기억합니다.
    getItem: async (name) => {
      const before = generation(name);
      const value = await storage.getItem(name);
      if (value != null && generation(name) === before) written.set(name, value);
      return value;
    },
    setItem: (name, value) => {
      // 이 파일의 핵심: 마지막에 쓴 값과 같으면 저장소를 건드리지 않습니다.
      if (written.get(name) === value) return undefined;
      bump(name);
      written.set(name, value);
      // 쓰기에 실패했을 때 기억을 지웁니다. 그사이 더 새 값을 썼다면 그 기억은 건드리지 않습니다.
      const forget = () => {
        if (written.get(name) === value) written.delete(name);
      };
      try {
        // 저장소가 Promise를 돌려주면(비동기) 나중에 난 실패를, 값을 돌려주면(동기) 바로 난 예외를 처리합니다.
        const result = storage.setItem(name, value);
        if (result instanceof Promise) {
          return result.catch((error: unknown) => {
            forget();
            throw error;
          });
        }
        return result;
      } catch (error) {
        forget();
        throw error;
      }
    },
    // 지울 때도 번호를 올려, 진행 중이던 읽기가 지운 값을 되살려 기억하지 않게 합니다.
    removeItem: (name) => {
      bump(name);
      written.delete(name);
      return storage.removeItem(name);
    },
  };
}
