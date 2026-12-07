// 설정 화면의 테마 고르기입니다.

import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Chip } from '@/shared/ui';

import { useThemeStore, type ThemePreference } from '../model/themeStore';

// 고를 수 있는 값과 보이는 글자입니다. 컴포넌트 밖에 두어 렌더마다 새로 만들지 않습니다.
const OPTIONS: { value: ThemePreference; label: string }[] = [
  { value: 'system', label: '시스템 설정' },
  { value: 'light', label: '라이트' },
  { value: 'dark', label: '다크' },
];

export function ThemeSelector() {
  const preference = useThemeStore((s) => s.preference);
  const setPreference = useThemeStore((s) => s.setPreference);
  return (
    // 버튼 묶음에 이름을 붙여, 화면 낭독기가 "화면 테마, 그룹"으로 읽게 합니다.
    <View role="group" aria-label="화면 테마" style={styles.row}>
      {OPTIONS.map((option) => (
        <Chip key={option.value} label={option.label} selected={preference === option.value} onPress={() => setPreference(option.value)} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm },
}));
