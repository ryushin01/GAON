// 고를 수 있는 작은 단추(칩)입니다. 장르 고르기, 보관함 탭, 테마 고르기에 씁니다.

import { Pressable, Text } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { MONO_FONT } from '../config';

import { Icon } from './Icon';

type Props = { label: string; selected: boolean; onPress: () => void };

export function Chip({ label, selected, onPress }: Props) {
  const { theme } = useUnistyles();
  return (
    <Pressable
      // 눌러서 켜고 끄는 버튼이므로 aria-pressed로 지금 눌린 상태인지 알립니다.
      role="button"
      aria-pressed={selected}
      onPress={onPress}
      style={[styles.chip, selected && styles.chipSelected]}
    >
      {/* 색만으로 구분하지 않도록 선택 표시(체크)를 함께 보여 줍니다(WCAG 1.4.1). */}
      {selected && <Icon aria-hidden name="checkmark" size={14} color={theme.colors.onPrimary} />}
      <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create((theme) => ({
  chip: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.xs,
    paddingHorizontal: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.rule,
  },
  chipSelected: { backgroundColor: theme.colors.primary },
  label: { color: theme.colors.text, fontFamily: MONO_FONT, fontSize: 13, fontWeight: '600', letterSpacing: 0.4 },
  labelSelected: { color: theme.colors.onPrimary },
}));
