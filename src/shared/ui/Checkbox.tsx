// 체크박스입니다. 곡 목록의 선택에 씁니다. React Native에는 기본 체크박스가 없어 Pressable에 역할과 상태를 달아 만듭니다.

import { Platform, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icon } from './Icon';

// checked는 부모가 갖고 있고, 바꾸고 싶을 때 onChange로 알립니다(제어 컴포넌트).
type Props = { checked: boolean; label: string; onChange: (checked: boolean) => void };

export function Checkbox({ checked, label, onChange }: Props) {
  const { theme } = useUnistyles();
  // React Native Web은 button 역할에서만 Space를 처리합니다. 체크박스는 Space로 켜고 끌 수 있어야 해서 직접 받습니다.
  // 웹에서만 있는 속성(onKeyDown)이라 React Native 타입에 없어, 느슨한 객체로 만들어 펼칩니다.
  const webProps: Record<string, unknown> =
    Platform.OS === 'web'
      ? {
          onKeyDown: (e: { key: string; preventDefault: () => void }) => {
            if (e.key === ' ') {
              // Space의 기본 동작(페이지 스크롤)을 막고 상태를 뒤집습니다.
              e.preventDefault();
              onChange(!checked);
            }
          },
        }
      : {};
  return (
    <Pressable
      {...webProps}
      // 보조 기술에 체크박스이고 지금 켜졌는지(aria-checked), 무엇을 고르는지(aria-label)를 알립니다.
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onPress={() => onChange(!checked)}
      style={styles.hit}
    >
      <Icon
        aria-hidden
        // 색만으로 구분하지 않도록 켜짐과 꺼짐의 모양 자체가 다릅니다.
        name={checked ? 'checkbox' : 'square-outline'}
        size={24}
        color={checked ? theme.colors.primary : theme.colors.textMuted}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // 아이콘은 24px이지만 누르는 영역은 44px입니다.
  hit: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
});
