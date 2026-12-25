// 어드민 테스트가 함께 쓰는 시험용 FLAC 머리입니다: fLaC + STREAMINFO(192kHz, 2채널, 24bit, 90초) + 태그(Vorbis comment).
export function flacBytes(title = '밤의 드라이브') {
  const enc = new TextEncoder();
  const be32 = (n: number) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
  const le32 = (n: number) => be32(n).reverse();
  const block = (type: number, body: number[], last = false) => [(last ? 0x80 : 0) | type, (body.length >> 16) & 255, (body.length >> 8) & 255, body.length & 255, ...body];
  const rate = 192000;
  const samples = rate * 90;
  const info = new Array<number>(34).fill(0);
  info[10] = (rate >> 12) & 255;
  info[11] = (rate >> 4) & 255;
  info[12] = ((rate & 15) << 4) | (1 << 1) | 1;
  info[13] = (23 & 15) << 4;
  be32(samples).forEach((v, i) => (info[14 + i] = v));
  const vendor = [...enc.encode('test')];
  const entries = [`TITLE=${title}`, 'ARTIST=유신; 윤슬', 'GENRE=시티팝', 'TRACKNUMBER=4'];
  const comments = [...le32(vendor.length), ...vendor, ...le32(entries.length), ...entries.flatMap((entry) => [...le32(enc.encode(entry).length), ...enc.encode(entry)])];
  return new Uint8Array([...enc.encode('fLaC'), ...block(0, info), ...block(4, comments, true)]);
}
