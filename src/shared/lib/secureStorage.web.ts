// 민감한 값을 넣는 저장소입니다(웹·PC 앱용). 앱용 secureStorage.ts와 같은 모양(getItem·setItem·removeItem)을 맞춥니다.

/** 웹과 PC 앱에는 암호화 저장소가 없어 브라우저 저장소를 씁니다. 저장소를 막은 환경에서는 저장하지 않습니다. */
export const secureStorage = {
  // localStorage는 사생활 보호 모드 등에서 접근만 해도 예외를 던질 수 있어 모두 try로 감쌉니다.
  // 앱용과 모양을 맞추려고 async로 만들어 Promise를 돌려줍니다.
  getItem: async (key: string) => {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  // 저장하지 못하면 조용히 넘어갑니다. 그 경우 이번 실행 동안만 로그인됩니다.
  setItem: async (key: string, value: string) => {
    try {
      window.localStorage.setItem(key, value);
    } catch {
    }
  },
  // 지우지 못했다면 처음부터 저장된 것이 없는 경우입니다.
  removeItem: async (key: string) => {
    try {
      window.localStorage.removeItem(key);
    } catch {
    }
  },
};
