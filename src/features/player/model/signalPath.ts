// 소리가 파일에서 장치까지 어떤 길을 거치는지(신호 경로) 사람이 읽을 글로 만듭니다.
// 플레이어의 출력 배지와 「신호 경로」 창이 씁니다. 화면을 읽지 않는 순수 함수라 테스트하기 쉽습니다.

import { formatKhz, formatQuality, type AudioFormat } from '@/entities/music';

import type { OutputInfo } from './nativePlaylist';

/** 재생기가 알려 준 상태를 짧은 글로 바꿉니다. 비트 퍼펙트가 아니면 그 까닭을 알려 줍니다. */
export function outputLabel(output: OutputInfo): string {
  if (output.bitPerfect) return `비트 퍼펙트 · ${formatKhz(output.deviceRate)}, ${output.fileBits}bit`;
  const file = formatKhz(output.fileRate);
  const device = formatKhz(output.deviceRate);
  // 까닭 코드 → 안내 글 표입니다. 재생기(C 코드)가 보내는 코드와 맞춥니다.
  const reasons: Record<string, string> = {
    rate_unsupported: `장치가 ${file}를 지원하지 않아 ${device}로 변환 중`,
    device_busy: '다른 앱이 장치를 쓰는 중이라 공유 모드로 재생 중',
    exclusive_not_allowed: '소리 설정에서 독점 모드가 꺼져 있어 공유 모드로 재생 중',
    exclusive_unavailable: '독점 모드를 쓸 수 없어 공유 모드로 재생 중',
    rate_converted: `장치 형식이 ${device}라 ${file}를 변환 중`,
    format_truncated: `장치가 ${output.fileBits}bit를 그대로 받지 못해 변환 중`,
    builtin_output: `내장 스피커 · ${device}로 그대로 보냄`,
    volume: '음량 조절 중 · 100%면 비트 퍼펙트',
    simulated: '시험 출력',
  };
  // 표에 없는 코드가 와도 빈 글자 대신 일반 안내를 보여 줍니다.
  return reasons[output.reason] ?? '변환을 거쳐 재생 중';
}

/** 앱에서 음량을 낮추면 샘플 값이 바뀌므로, 비트 퍼펙트로 열린 장치라도 그렇게 표시하지 않습니다. */
export function withVolume(output: OutputInfo | null, full: boolean): OutputInfo | null {
  return output?.bitPerfect && !full ? { ...output, bitPerfect: false, reason: 'volume' } : output;
}

/** 재생기를 쓰지 않는 기본 출력일 때 배지에 보이는 글입니다. */
export const DEFAULT_OUTPUT_LABEL = '기본 출력 · 비트 퍼펙트 보장 안 됨';

/** 1: 모노, 2: 스테레오, 그 밖: n채널 */
export function channelLabel(channels: number): string {
  if (channels === 1) return '모노';
  if (channels === 2) return '스테레오';
  return `${channels}채널`;
}

// 재생기가 보내는 장치 샘플 형식 이름 → 읽을 글입니다. 모르는 이름은 그대로 보여 줍니다.
const DEVICE_FORMATS: Record<string, string> = {
  s16: '16bit 정수',
  s24: '24bit 정수',
  s32: '32bit 정수',
  f32: '32bit 부동소수',
};

export type SignalStep = { title: string; detail: string };
/** bitPerfect: 원본 그대로, converted: 변환을 거침(까닭을 앎), unverified: 운영체제가 바꿀 수 있어 확인할 수 없음 */
export type SignalVerdict = 'bitPerfect' | 'converted' | 'unverified';
export type SignalPath = { steps: SignalStep[]; verdict: SignalVerdict; summary: string };

/** 어디서 재생하는지입니다. desktop은 PC 앱(재생기를 고를 수 있음)인지입니다. */
type Environment = { platform: 'web' | 'ios' | 'android'; desktop: boolean };

/**
 * 원본 파일 → 해독 → 출력 장치 세 단계와 결과를 만듭니다.
 * output은 PC 앱의 비트 퍼펙트 재생기가 알려 준 실제 상태이고, 기본 출력이면 null입니다.
 */
export function signalPath(format: AudioFormat, output: OutputInfo | null, env: Environment): SignalPath {
  const source: SignalStep = { title: '원본 파일', detail: `${formatQuality(format)} · ${channelLabel(format.channels)}` };

  // PC 앱 재생기를 쓰면 재생기가 알려 준 실제 장치 상태로 단계를 채웁니다.
  if (output) {
    const deviceFormat = DEVICE_FORMATS[output.deviceFormat] ?? output.deviceFormat;
    return {
      steps: [
        source,
        // 재생기는 FLAC을 정수 그대로 풀어 장치에 넘깁니다. 앱의 음량이 100%가 아닐 때만 값을 줄입니다.
        { title: '해독', detail: output.reason === 'volume' ? 'GAON 재생기 · 앱의 음량에 맞춰 샘플을 줄임' : 'GAON 재생기 · 정수 샘플을 그대로 넘김' },
        {
          title: '출력 장치',
          detail: `${output.backend} ${output.exclusive ? '독점' : '공유'} · ${formatKhz(output.deviceRate)} ${deviceFormat} · ${channelLabel(output.deviceChannels)}`,
        },
      ],
      // 비트 퍼펙트가 아니면 출력 배지와 같은 까닭 글을 결과에 씁니다.
      verdict: output.bitPerfect ? 'bitPerfect' : 'converted',
      summary: output.reason === 'builtin_output' ? '샘플은 그대로 보내지만 스피커가 소리를 스스로 가공합니다. 유선 이어폰이나 외장 DAC로 들으면 원본 그대로입니다.' : output.bitPerfect ? `원본 샘플이 바뀌지 않고 장치에 닿습니다.${output.exclusive ? '' : ' 다른 앱이 소리를 내면 함께 섞입니다.'}` : output.reason === 'volume' ? '음량을 100%로 두면 원본 샘플이 그대로 장치에 닿습니다.' : `${outputLabel(output)}입니다.`,
    };
  }

  // 기본 출력: 웹은 브라우저가, 휴대폰은 운영체제의 재생기(iOS AVPlayer, Android ExoPlayer)가 해독합니다.
  const decoder = env.platform === 'web' ? '브라우저 오디오 엔진 · 부동소수로 바꿔 처리' : `기기 오디오 엔진(${env.platform === 'ios' ? 'AVPlayer' : 'ExoPlayer'})`;
  return {
    steps: [
      source,
      { title: '해독', detail: decoder },
      { title: '출력 장치', detail: '운영체제 믹서 · 장치에 설정된 형식으로 다른 소리와 섞어 보냄' },
    ],
    // 운영체제가 실제로 무엇을 했는지 앱이 알 수 없어 "확인할 수 없음"으로 둡니다.
    verdict: 'unverified',
    // PC 앱이면 같은 앱의 설정을, 그 밖에는 PC 앱을 안내합니다.
    summary: env.desktop
      ? '운영체제가 형식을 바꿀 수 있어 비트 퍼펙트를 보장하지 않습니다. 설정의 오디오 출력에서 「비트 퍼펙트」을 고르면 원본 그대로 보냅니다.'
      : '운영체제가 형식을 바꿀 수 있어 비트 퍼펙트를 보장하지 않습니다. PC 앱의 「비트 퍼펙트」 출력에서 원본 그대로 들을 수 있습니다.',
  };
}
