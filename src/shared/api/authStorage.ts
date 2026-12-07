// 로그인 세션을 기기에 저장하는 방법입니다(앱용). Supabase SDK가 getItem·setItem·removeItem을 부릅니다.

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as aesjs from 'aes-js';
import * as Crypto from 'expo-crypto';
import * as SecureStore from 'expo-secure-store';

/**
 * 세션을 암호화합니다. 세션은 암호화 저장소의 한 항목 한도(약 2KB)를 넘을 수 있어, 무작위 키만 암호화 저장소에 두고
 * 그 키로 암호화한 세션은 일반 저장소에 둡니다. 저장할 때마다 새 키를 만듭니다.
 */
async function encrypt(key: string, value: string) {
  // 32바이트(256비트) 무작위 키입니다. AES-256의 키 길이입니다.
  const secret = Crypto.getRandomBytes(32);
  // AES의 CTR 방식으로 암호화합니다. 글자를 바이트로 바꾼 뒤 암호화하고, 저장할 수 있게 16진수 글자로 바꿉니다.
  const cipher = new aesjs.ModeOfOperation.ctr(secret, new aesjs.Counter(1));
  const encrypted = cipher.encrypt(aesjs.utils.utf8.toBytes(value));
  // 키는 기기의 암호화 저장소(키체인·Keystore)에, 암호화한 세션은 돌려줘서 일반 저장소에 넣게 합니다.
  await SecureStore.setItemAsync(key, aesjs.utils.hex.fromBytes(secret));
  return aesjs.utils.hex.fromBytes(encrypted);
}

/** 암호화 저장소의 키로 세션을 풉니다. 키가 없으면(지워졌으면) null입니다. */
async function decrypt(key: string, value: string) {
  const secret = await SecureStore.getItemAsync(key);
  if (!secret) return null;
  const cipher = new aesjs.ModeOfOperation.ctr(aesjs.utils.hex.toBytes(secret), new aesjs.Counter(1));
  return aesjs.utils.utf8.fromBytes(cipher.decrypt(aesjs.utils.hex.toBytes(value)));
}

// Supabase가 요구하는 저장소 모양입니다. 읽을 때 풀고, 쓸 때 암호화하고, 지울 때는 두 곳 모두 지웁니다.
export const authStorage = {
  async getItem(key: string) {
    const encrypted = await AsyncStorage.getItem(key);
    return encrypted ? decrypt(key, encrypted) : null;
  },
  async setItem(key: string, value: string) {
    await AsyncStorage.setItem(key, await encrypt(key, value));
  },
  async removeItem(key: string) {
    await AsyncStorage.removeItem(key);
    await SecureStore.deleteItemAsync(key);
  },
};
