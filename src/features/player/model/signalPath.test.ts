import { DEFAULT_OUTPUT_LABEL, outputLabel, signalPath, withVolume } from './signalPath';

const format = { sampleRate: 96000, bitDepth: 24, channels: 2 };
const base = {
  bitPerfect: true,
  reason: '',
  backend: 'Core Audio',
  exclusive: true,
  fileRate: 96000,
  fileBits: 24,
  fileChannels: 2,
  deviceRate: 96000,
  deviceFormat: 's24',
  deviceChannels: 2,
};

describe('outputLabel', () => {
  it('조건이 맞을 때만 비트 퍼펙트라고 표시합니다', () => {
    expect(outputLabel(base)).toBe('비트 퍼펙트 · 96kHz, 24bit');
  });
  it('변환되면 이유를 표시합니다', () => {
    expect(outputLabel({ ...base, bitPerfect: false, exclusive: false, reason: 'rate_unsupported', fileRate: 192000, deviceRate: 48000 })).toBe('장치가 192kHz를 지원하지 않아 48kHz로 변환 중');
    expect(outputLabel({ ...base, bitPerfect: false, reason: 'rate_converted', fileRate: 96000, deviceRate: 48000 })).toBe('장치 형식이 48kHz라 96kHz를 변환 중');
    expect(outputLabel({ ...base, bitPerfect: false, exclusive: false, reason: 'builtin_output' })).toBe('내장 스피커 · 96kHz로 그대로 보냄');
    expect(outputLabel({ ...base, bitPerfect: false, reason: 'unknown_reason' })).toBe('변환을 거쳐 재생 중');
  });
});

describe('signalPath', () => {
  it('비트 퍼펙트 재생기는 원본·해독·장치 형식과 결과를 보여 줍니다', () => {
    const path = signalPath(format, base, { platform: 'web', desktop: true });
    expect(path.steps.map((s) => s.detail)).toEqual([
      'FLAC 24bit/96kHz · 스테레오',
      'GAON 재생기 · 정수 샘플을 그대로 넘김',
      'Core Audio 독점 · 96kHz 24bit 정수 · 스테레오',
    ]);
    expect(path.verdict).toBe('bitPerfect');
  });

  it('재생기가 변환하면 까닭을 결과로 알려 줍니다', () => {
    const path = signalPath(format, { ...base, bitPerfect: false, exclusive: false, reason: 'device_busy', backend: 'WASAPI', deviceRate: 48000, deviceFormat: 'f32' }, { platform: 'web', desktop: true });
    expect(path.steps[2].detail).toBe('WASAPI 공유 · 48kHz 32bit 부동소수 · 스테레오');
    expect(path.verdict).toBe('converted');
    expect(path.summary).toBe('다른 앱이 장치를 쓰는 중이라 공유 모드로 재생 중입니다.');
  });

  it('모르는 장치 형식 이름과 여러 채널도 그대로 보여 줍니다', () => {
    const path = signalPath({ ...format, channels: 1 }, { ...base, deviceFormat: 'u8', deviceChannels: 6 }, { platform: 'web', desktop: true });
    expect(path.steps[0].detail).toBe('FLAC 24bit/96kHz · 모노');
    expect(path.steps[2].detail).toBe('Core Audio 독점 · 96kHz u8 · 6채널');
  });

  it('기본 출력은 비트 퍼펙트를 보장하지 않는다고 알리고, PC 앱이면 독점 출력을 안내합니다', () => {
    const web = signalPath(format, null, { platform: 'web', desktop: false });
    expect(web.verdict).toBe('unverified');
    expect(web.steps[1].detail).toBe('브라우저 오디오 엔진 · 부동소수로 바꿔 처리');
    expect(web.summary).toContain('PC 앱의');
    expect(signalPath(format, null, { platform: 'web', desktop: true }).summary).toContain('설정의 오디오 출력');
    expect(signalPath(format, null, { platform: 'ios', desktop: false }).steps[1].detail).toBe('기기 오디오 엔진(AVPlayer)');
    expect(signalPath(format, null, { platform: 'android', desktop: false }).steps[1].detail).toBe('기기 오디오 엔진(ExoPlayer)');
    expect(DEFAULT_OUTPUT_LABEL).toContain('기본 출력');
  });
});

describe('앱의 음량과 비트 퍼펙트', () => {
  it('음량이 100%가 아니면 비트 퍼펙트로 표시하지 않고 까닭을 알립니다', () => {
    expect(withVolume(base, true)).toBe(base);
    expect(withVolume(null, false)).toBeNull();
    const lowered = withVolume(base, false);
    expect(lowered && outputLabel(lowered)).toBe('음량 조절 중 · 100%면 비트 퍼펙트');
    const path = signalPath(format, lowered, { platform: 'web', desktop: true });
    expect(path.verdict).toBe('converted');
    expect(path.steps[1].detail).toContain('음량에 맞춰');
    // 다른 까닭으로 이미 변환 중이면 그 까닭을 그대로 둡니다.
    const busy = { ...base, bitPerfect: false, reason: 'device_busy' };
    expect(withVolume(busy, false)).toBe(busy);
  });
});
