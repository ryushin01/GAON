// 민감한 값을 넣는 저장소입니다(앱용). 같은 이름의 secureStorage.web.ts가 웹·PC 앱용입니다.
// 번들러(Metro)가 플랫폼에 맞는 파일을 골라 주므로, 쓰는 쪽은 `./secureStorage`로만 가져오면 됩니다.

import * as SecureStore from 'expo-secure-store';

/** 토큰처럼 민감한 값은 기기의 암호화 저장소(iOS 키체인, Android Keystore)에 둡니다. */
export const secureStorage = {
  getItem: (key: string) => SecureStore.getItemAsync(key),
  setItem: (key: string, value: string) => SecureStore.setItemAsync(key, value),
  removeItem: (key: string) => SecureStore.deleteItemAsync(key),
};
