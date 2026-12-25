import { createHash } from 'node:crypto';

/** 시험용 FLAC을 만드는 값입니다. sound가 다르면 다른 곡(다른 MD5)이 됩니다. */
type Options = { sound: string; tags?: Record<string, string>; art?: Uint8Array; md5?: boolean };

/**
 * 메타데이터만 진짜인 작은 FLAC입니다(96kHz/24bit 2초, 소리 자리는 0). 재생되는 소리는 없고, 폴더 훑기와 태그 읽기 시험에 씁니다.
 */
export function makeFlac({ sound, tags = {}, art, md5 = true }: Options): Buffer {
  const u32 = (n: number, little = false) => {
    const b = Buffer.alloc(4);
    if (little) b.writeUInt32LE(n);
    else b.writeUInt32BE(n);
    return b;
  };
  const block = (type: number, body: Buffer, last: boolean) => Buffer.concat([Buffer.from([type | (last ? 0x80 : 0), body.length >> 16, (body.length >> 8) & 255, body.length & 255]), body]);
  const rate = 96000;
  const info = Buffer.alloc(34);
  info[10] = rate >> 12;
  info[11] = (rate >> 4) & 255;
  info[12] = ((rate & 15) << 4) | (1 << 1) | 1;
  info[13] = (23 & 15) << 4;
  info.writeUInt32BE(rate * 2, 14);
  if (md5) createHash('md5').update(sound).digest().copy(info, 18);
  const blocks = [block(0, info, false)];
  if (art) {
    const mime = Buffer.from('image/png');
    blocks.push(block(6, Buffer.concat([u32(3), u32(mime.length), mime, u32(0), Buffer.alloc(16), u32(art.length), art]), false));
  }
  const entries = Object.entries(tags).map(([key, value]) => Buffer.from(`${key}=${value}`));
  blocks.push(block(4, Buffer.concat([u32(0, true), u32(entries.length, true), ...entries.flatMap((entry) => [u32(entry.length, true), entry])]), true));
  return Buffer.concat([Buffer.from('fLaC'), ...blocks, Buffer.from(sound.padEnd(64, '.'))]);
}
