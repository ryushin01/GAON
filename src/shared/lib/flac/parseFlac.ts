// FLAC 파일의 앞부분(메타데이터 블록)을 직접 읽어 음질·태그·앨범 아트를 꺼냅니다.
// 라이브러리 없이 바이트를 읽는 코드라 낯설 수 있습니다. FLAC은 `fLaC` 표식 뒤에 "블록 머리(4바이트) + 내용"이 이어지는 구조입니다.

/** 읽어 낸 정보입니다. tags는 있는 것만 들어오므로 Partial(모든 키가 선택)로 둡니다. */
export type FlacInfo = {
  sampleRate: number;
  bitDepth: number;
  channels: number;
  durationSec: number;
  tags: Partial<Record<'title' | 'artist' | 'album' | 'genre' | 'date' | 'tracknumber' | 'lyrics' | 'syncedlyrics' | 'unsyncedlyrics', string>>;
  picture?: { mime: string; data: Uint8Array };
};

/** FLAC이 아닌 파일을 골랐을 때 던지는 오류입니다. 이름을 따로 붙여 두면 `instanceof`로 다른 오류와 구분할 수 있습니다. */
export class NotFlacError extends Error {
  constructor() {
    super('FLAC 파일이 아닙니다.');
    this.name = 'NotFlacError';
  }
}

// 블록 종류 번호입니다(FLAC 규격). 0은 음질 정보, 4는 태그(Vorbis comment), 6은 그림입니다.
const BLOCK_STREAMINFO = 0;
const BLOCK_VORBIS_COMMENT = 4;
const BLOCK_PICTURE = 6;
// 그림 종류 3은 앞표지입니다. 그림이 여러 장이면 앞표지를 고릅니다.
const PICTURE_FRONT_COVER = 3;

// 바이트를 글자로 바꾸는 해석기입니다. 매번 만들지 않고 하나를 계속 씁니다.
const utf8 = new TextDecoder('utf-8');

// 4바이트를 큰 자리부터(big-endian) 읽어 부호 없는 32비트 정수로 만듭니다.
// `<<`는 비트를 왼쪽으로 미는 연산이고, 끝의 `>>> 0`은 음수로 해석된 값을 부호 없는 수로 되돌립니다.
function u32be(b: Uint8Array, i: number) {
  return ((b[i] << 24) | (b[i + 1] << 16) | (b[i + 2] << 8) | b[i + 3]) >>> 0;
}
// 4바이트를 작은 자리부터(little-endian) 읽습니다. 태그 블록만 이 순서를 씁니다.
function u32le(b: Uint8Array, i: number) {
  return (b[i] | (b[i + 1] << 8) | (b[i + 2] << 16) | (b[i + 3] << 24)) >>> 0;
}

/** 파일 앞에 ID3v2 태그가 붙은 FLAC도 있어 건너뜁니다. 건너뛸 길이를 돌려줍니다. */
function flacStart(b: Uint8Array): number {
  // 'I' 'D' '3' 세 글자로 시작하면 ID3 태그입니다. 길이는 바이트마다 7비트만 쓰는 방식(synchsafe)으로 적혀 있습니다.
  if (b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33 && b.length > 10) {
    return 10 + (((b[6] & 0x7f) << 21) | ((b[7] & 0x7f) << 14) | ((b[8] & 0x7f) << 7) | (b[9] & 0x7f));
  }
  return 0;
}

/** 태그 블록을 읽어 `이름=값` 쌍을 tags에 넣습니다. */
function parseComments(b: Uint8Array, tags: FlacInfo['tags']) {
  // 맨 앞은 만든 프로그램 이름입니다(길이 4바이트 + 내용). 쓰지 않으니 건너뜁니다.
  let i = u32le(b, 0) + 4;
  const count = u32le(b, i);
  i += 4;
  // 태그 개수만큼 "길이 + 글자"를 읽습니다. 파일이 잘려 있으면 범위를 넘기 전에 멈춥니다.
  for (let n = 0; n < count && i + 4 <= b.length; n += 1) {
    const size = u32le(b, i);
    i += 4;
    const text = utf8.decode(b.subarray(i, i + size));
    i += size;
    // `TITLE=빛`처럼 첫 `=`를 기준으로 나눕니다. 이름은 대소문자가 섞여 와서 소문자로 맞춥니다.
    const eq = text.indexOf('=');
    if (eq > 0) {
      const key = text.slice(0, eq).toLowerCase() as keyof FlacInfo['tags'];
      // 같은 이름이 여러 번 오면 처음 것만 씁니다.
      if (!tags[key]) tags[key] = text.slice(eq + 1);
    }
  }
}

/** 그림 블록을 읽습니다. 그림 데이터가 잘려 있으면 undefined입니다. */
function parsePicture(b: Uint8Array): (NonNullable<FlacInfo['picture']> & { type: number }) | undefined {
  const type = u32be(b, 0);
  const mimeSize = u32be(b, 4);
  const mime = utf8.decode(b.subarray(8, 8 + mimeSize));
  let i = 8 + mimeSize;
  // 설명(길이 + 내용)과 가로·세로·색 깊이·색 수(4바이트 × 4)를 건너뜁니다.
  i += 4 + u32be(b, i) + 16;
  const size = u32be(b, i);
  i += 4;
  if (i + size > b.length) return undefined;
  // subarray는 복사하지 않고 같은 메모리의 일부를 가리킵니다. 큰 그림도 추가 메모리가 들지 않습니다.
  return { type, mime, data: b.subarray(i, i + size) };
}

/**
 * 파일 앞부분만으로 FLAC 메타데이터를 읽습니다.
 * 데이터가 중간에 잘려 있으면 읽을 수 있는 블록까지만 돌려줍니다.
 */
export function parseFlac(bytes: Uint8Array): FlacInfo {
  let i = flacStart(bytes);
  // FLAC은 반드시 `fLaC` 네 글자로 시작합니다. 확장자가 아니라 내용으로 확인합니다.
  if (bytes[i] !== 0x66 || bytes[i + 1] !== 0x4c || bytes[i + 2] !== 0x61 || bytes[i + 3] !== 0x43) {
    throw new NotFlacError();
  }
  i += 4;

  const info: FlacInfo = { sampleRate: 0, bitDepth: 0, channels: 0, durationSec: 0, tags: {} };
  let isLast = false;
  // 블록을 하나씩 읽습니다. 머리의 첫 비트가 "마지막 블록" 표시, 나머지 7비트가 종류, 다음 3바이트가 길이입니다.
  while (!isLast && i + 4 <= bytes.length) {
    const type = bytes[i] & 0x7f;
    isLast = (bytes[i] & 0x80) !== 0;
    const size = (bytes[i + 1] << 16) | (bytes[i + 2] << 8) | bytes[i + 3];
    i += 4;
    // 받은 바이트 안에 블록이 다 들어 있는지 봅니다. 잘린 블록은 읽지 않습니다.
    const complete = i + size <= bytes.length;
    const block = bytes.subarray(i, i + size);

    if (type === BLOCK_STREAMINFO && complete) {
      // 음질 정보는 바이트 경계에 맞지 않게 비트 단위로 적혀 있습니다(샘플레이트 20비트, 채널 3비트, 비트 깊이 5비트).
      info.sampleRate = (block[10] << 12) | (block[11] << 4) | (block[12] >> 4);
      info.channels = ((block[12] >> 1) & 0x07) + 1;
      info.bitDepth = (((block[12] & 0x01) << 4) | (block[13] >> 4)) + 1;
      // 총 샘플 수는 36비트라 32비트 비트 연산으로는 넘칩니다. 윗자리는 곱셈으로 계산합니다.
      const samples = (block[13] & 0x0f) * 2 ** 32 + u32be(block, 14);
      // 재생 시간 = 샘플 수 ÷ 초당 샘플 수. 0으로 나누지 않게 확인합니다.
      info.durationSec = info.sampleRate ? samples / info.sampleRate : 0;
    } else if (type === BLOCK_VORBIS_COMMENT && complete) {
      parseComments(block, info.tags);
    } else if (type === BLOCK_PICTURE && complete) {
      const picture = parsePicture(block);
      // 처음 만난 그림을 쓰되, 앞표지를 만나면 그것으로 바꿉니다.
      if (picture && (!info.picture || picture.type === PICTURE_FRONT_COVER)) {
        info.picture = { mime: picture.mime, data: picture.data };
      }
    }
    // 다음 블록으로 넘어갑니다.
    i += size;
  }
  // 음질 정보를 끝내 읽지 못했다면 쓸 수 없는 파일입니다.
  if (!info.sampleRate) throw new NotFlacError();
  return info;
}
