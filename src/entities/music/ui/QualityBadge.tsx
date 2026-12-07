// 음질 배지입니다. `Hi-Res 24/96`이나 `FLAC 24bit/96kHz`처럼 보여 줍니다.

import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { MONO_FONT } from '@/shared/config';

import { formatQuality, formatQualityShort, isHiRes } from '../model/format';
import type { AudioFormat } from '../model/types';

type Props = {
  format: AudioFormat;
  /** 플레이어와 하단 재생 바(무대) 위에 놓일 때 켭니다. 글자색을 무대 색으로 바꿉니다. */
  onStage?: boolean;
  /** 목록처럼 좁은 곳에서는 Hi-Res 24/96 형태로 줄입니다. */
  compact?: boolean;
};

export function QualityBadge({ format, onStage = false, compact = false }: Props) {
  const short = formatQualityShort(format);
  // 등급(Hi-Res)과 자세한 값으로 나눠 그립니다. 줄인 표기는 빈칸을 기준으로 나누고, 긴 표기는 하이레즈일 때만 등급을 붙입니다.
  const [grade, detail] = compact ? [short.split(' ')[0], short.split(' ')[1]] : [isHiRes(format) ? 'Hi-Res' : '', formatQuality(format)];
  return (
    <View style={styles.badge}>
      {/* 등급은 신호색으로, 자세한 값은 글자색으로 그립니다. 뜻은 글자에 있으므로 색에만 기대지 않습니다. */}
      {grade ? <Text numberOfLines={1} style={[styles.grade, onStage && styles.textStage]}>{grade}</Text> : null}
      <Text numberOfLines={1} style={[styles.text, onStage && styles.textStage]}>{detail}</Text>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  badge: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    alignItems: 'center',
    gap: theme.spacing.xs,
    paddingHorizontal: 6,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  grade: { flexShrink: 0, color: theme.colors.signal, fontFamily: MONO_FONT, fontSize: 11, lineHeight: 17, fontWeight: '700', letterSpacing: 0.6 },
  text: { color: theme.colors.text, fontFamily: MONO_FONT, fontSize: 11, lineHeight: 17, fontWeight: '500', letterSpacing: 0.6 },
  textStage: { color: theme.colors.stage.text },
}));
