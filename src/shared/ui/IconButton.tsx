// 아이콘만 있는 버튼입니다. 글자가 없으므로 label이 곧 접근성 이름이 됩니다.

import { Pressable, Text, type PressableProps } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icon, type IconName } from './Icon';

// aria-label은 label로만 정하게 Omit으로 막아, 이름이 두 곳에서 어긋나지 않게 합니다.
type Props = Omit<PressableProps, 'children' | 'aria-label'> & {
  icon: IconName;
  /** 화면에는 보이지 않지만 화면 낭독기가 읽는 이름입니다. 아이콘만 있는 버튼에는 꼭 필요합니다. */
  label: string;
  size?: number;
  color?: string;
  /** 바탕을 대표색으로 채웁니다. */
  filled?: boolean;
  /** 색만으로 구분하지 않도록 켜짐 상태를 나타내는 작은 표시입니다. */
  badge?: string;
};

/** 글자·숫자 배지는 보이는 글자라 이름에도 넣습니다(WCAG 2.5.3 이름 안의 레이블). 기호(•)는 넣지 않습니다. */
function accessibleName(label: string, badge?: string) {
  // `\p{L}`은 모든 언어의 글자, `\p{N}`은 숫자를 뜻하는 유니코드 속성입니다(u 플래그가 있어야 씁니다).
  return badge && /[\p{L}\p{N}]/u.test(badge) && !label.includes(badge) ? `${label} ${badge}` : label;
}

/** 터치 영역은 아이콘 크기와 상관없이 44px 이상입니다. */
export function IconButton({ icon, label, size = 24, color, filled = false, badge, disabled, ...rest }: Props) {
  const { theme } = useUnistyles();
  const iconColor = color ?? (filled ? theme.colors.onPrimary : theme.colors.text);
  return (
    <Pressable
      {...rest}
      role="button"
      aria-label={accessibleName(label, badge)}
      aria-disabled={disabled ?? undefined}
      disabled={disabled}
      // 보이는 크기보다 4px 바깥까지 눌리게 해 작은 손가락 실수를 받아 줍니다.
      hitSlop={4}
      style={({ pressed }) => [styles.button, filled && styles.filled, pressed && styles.pressed, disabled && styles.disabled]}
    >
      <Icon aria-hidden name={icon} size={size} color={iconColor} />
      {/* 배지는 이름에 이미 들어 있어 보조 기술에서는 숨깁니다(두 번 읽지 않게). */}
      {badge ? <Text aria-hidden style={[styles.badge, { color: iconColor }]}>{badge}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create((theme) => ({
  button: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  filled: { backgroundColor: theme.colors.primary },
  badge: { position: 'absolute', bottom: 0, fontSize: 11, lineHeight: 13, fontWeight: '800' },
  pressed: { opacity: 0.6 },
  disabled: { opacity: 0.4 },
}));
