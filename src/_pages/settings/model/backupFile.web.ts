// 웹·PC 앱에서 글을 파일로 내려받고, 파일을 골라 글로 읽습니다. (iOS·Android는 backupFile.ts)
// 파일 이름 끝의 .web.ts는 "웹 빌드에서는 이 파일을 쓴다"는 뜻입니다. 번들러가 플랫폼에 맞는 파일을 고릅니다.

/** 글을 파일로 내려받습니다. */
export async function saveTextFile(name: string, text: string): Promise<void> {
  // Blob은 메모리에 있는 파일 내용이고, createObjectURL은 그 내용을 가리키는 임시 주소를 만듭니다.
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  // download 속성이 있는 링크를 누르면 브라우저가 그 주소를 파일로 저장합니다. 화면에 붙이지 않고 코드로 누릅니다.
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  // 임시 주소는 다 쓴 뒤 풀어 줘야 메모리가 새지 않습니다.
  URL.revokeObjectURL(url);
}

/** 파일 고르기 창을 열어 고른 파일의 글을 돌려줍니다. 고르지 않고 닫으면 null입니다. */
export function pickTextFile(): Promise<string | null> {
  // 콜백(이벤트)으로 끝나는 일을 Promise로 감쌉니다. resolve를 부르면 기다리던 쪽(await)이 그 값을 받습니다.
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json,.json';
    // 파일을 고르면 change, 고르지 않고 창을 닫으면 cancel 이벤트가 옵니다.
    input.addEventListener('change', () => {
      const file = input.files?.[0];
      // file.text()는 파일 내용을 글로 읽는 Promise입니다. 읽다가 실패하면 고르지 않은 것으로 칩니다.
      if (file) file.text().then(resolve, () => resolve(null));
      else resolve(null);
    });
    input.addEventListener('cancel', () => resolve(null));
    input.click();
  });
}
