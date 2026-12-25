// 글자가 있는 기본 버튼입니다. 채운 버튼(primary), 테두리 버튼(secondary), 명령줄 모양의 큰 버튼(command) 세 가지입니다.

import type { ComponentRef, Ref } from 'react';
import { Pressable, Text, View, type PressableProps } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { MONO_FONT } from '../config';

import { Cursor } from './Cursor';
import { Icon, type IconName } from './Icon';
import { Corners } from './Panel';

// Pressable이 받는 속성을 그대로 받되(onPress 등), children은 직접 그리므로 Omit으로 뺍니다.
type Props = Omit<PressableProps, 'children'> & {
  /** 버튼에 보이는 글자이자 접근성 이름입니다. */
  label: string;
  /** 글자 앞에 붙는 아이콘입니다. */
  icon?: IconName;
  /** command는 명령줄 입력처럼 `> 라벨`을 크게 쓰는 대표 동작입니다. */
  variant?: 'primary' | 'secondary' | 'command';
  /** command 위에 작게 붙는 설명입니다. */
  hint?: string;
  /** 코드로 초점을 줄 때 씁니다. */
  ref?: Ref<ComponentRef<typeof View>>;
};

// `...rest`는 꺼내 쓰지 않은 나머지 속성을 한 객체로 모읍니다. 아래에서 Pressable에 그대로 넘깁니다.
export function AppButton({ label, icon, variant = 'primary', hint, disabled, ...rest }: Props) {
  const { theme } = useUnistyles();
  // 바탕을 채운 버튼은 글자색을 뒤집어(onPrimary) 대비를 지킵니다.
  const filled = variant !== 'secondary';
  // 버튼 안에 그릴 내용을 먼저 정합니다. command는 설명 + `> 라벨` + 깜빡이는 커서, 나머지는 아이콘 + 라벨입니다.
  const content =
    variant === 'command' ? (
      <View style={styles.commandBody}>
        {hint ? <Text style={styles.hint}>{hint}</Text> : null}
        <View style={styles.commandLine}>
          <Text style={labelStyles.command}>{`> ${label}`}</Text>
          <Cursor shape="block" color={theme.colors.onPrimary} />
        </View>
      </View>
    ) : (
      <>
        {icon && <Icon aria-hidden name={icon} size={16} color={filled ? theme.colors.onPrimary : theme.colors.text} />}
        <Text style={labelStyles[variant]}>{label}</Text>
      </>
    );
  return (
    <Pressable
      // 넘겨받은 나머지 속성을 먼저 펼치고, 그 뒤에 적은 속성이 우선합니다.
      {...rest}
      // 보조 기술에 "버튼"이라고 알립니다. 웹에서는 키보드(Enter·Space)로도 눌립니다.
      role="button"
      // command는 설명을 붙여도 화면에 보이는 라벨이 이름이 되게 합니다(WCAG 2.5.3). 부르는 쪽이 이름을 주면 그 이름을 씁니다.
      aria-label={rest['aria-label'] ?? (variant === 'command' ? label : undefined)}
      disabled={disabled}
      // 눌리지 않는다는 것을 보조 기술에도 알립니다. null이면 속성을 아예 달지 않습니다.
      aria-disabled={disabled ?? undefined}
      // 스타일을 함수로 넘기면 "누르는 중"인지 받아 올 수 있습니다. `조건 && 스타일`은 조건이 참일 때만 적용됩니다.
      style={({ pressed }) => [styles.base, styles[variant], pressed && styles.pressed, disabled && styles.disabled]}
    >
      {/* 대표 버튼에는 패널과 같은 네 귀퉁이 꺾쇠를 답니다. */}
      {variant === 'command' && <Corners />}
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create((theme) => ({
  base: {
    // 조작 크기 44px 이상을 지킵니다(권장 크기).
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
  },
  primary: { backgroundColor: theme.colors.primary },
  secondary: { borderWidth: 1, borderColor: theme.colors.rule },
  command: { justifyContent: 'flex-start', minHeight: 72, paddingHorizontal: theme.spacing.xl, backgroundColor: theme.colors.primary },
  pressed: { opacity: 0.7 },
  disabled: { opacity: 0.4 },
  commandBody: { gap: 2 },
  commandLine: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  hint: { color: theme.colors.onPrimary, opacity: 0.7, fontFamily: MONO_FONT, fontSize: 11, lineHeight: 15, letterSpacing: 2, fontWeight: '700', textTransform: 'uppercase' },
}));

// 글자 스타일은 variant 이름을 키로 두어 `labelStyles[variant]`로 고릅니다.
const labelStyles = StyleSheet.create((theme) => ({
  primary: { color: theme.colors.onPrimary, fontFamily: MONO_FONT, fontSize: 13, fontWeight: '700', letterSpacing: 0.6 },
  secondary: { color: theme.colors.text, fontFamily: MONO_FONT, fontSize: 13, fontWeight: '700', letterSpacing: 0.6 },
  command: { color: theme.colors.onPrimary, fontFamily: MONO_FONT, fontSize: 20, lineHeight: 26, fontWeight: '700' },
}));
