// iOS·Android에서 글을 공유 창으로 내보내고, 파일을 골라 글로 읽습니다. (웹·PC 앱은 backupFile.web.ts)

import { Share } from 'react-native';

/** 글을 운영체제의 공유 창으로 넘깁니다. 사용자가 파일 앱·메모·메일 등 저장할 곳을 고릅니다. */
export async function saveTextFile(name: string, text: string): Promise<void> {
  await Share.share({ title: name, message: text });
}

/** 파일 고르기 창을 열어 고른 파일의 글을 돌려줍니다. 고르지 않고 닫으면 null입니다. */
export async function pickTextFile(): Promise<string | null> {
  // 파일 고르기 모듈은 이 기능을 쓸 때만 필요해, 누른 순간에 불러옵니다(동적 import).
  const DocumentPicker = await import('expo-document-picker');
  const picked = await DocumentPicker.getDocumentAsync({ type: ['application/json', 'text/plain'], copyToCacheDirectory: true });
  if (picked.canceled) return null;
  // 고른 파일은 앱의 캐시 폴더에 복사돼 file:// 주소로 옵니다. fetch로 읽어 글로 바꿉니다.
  const response = await fetch(picked.assets[0].uri);
  return response.text();
}
