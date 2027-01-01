// 여러 값 가운데 하나를 고르는 단추입니다. 단추에는 지금 값이 보이고, 누르면 고를 것을 늘어놓은 창이 열립니다.

import { useState } from 'react';
import { Modal, Pressable, ScrollView, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { AppButton } from './AppButton';
import { AppText } from './AppText';
import { Icon } from './Icon';

export type Choice<T extends string> = { value: T; label: string };

type Props<T extends string> = {
  /** 무엇을 고르는지입니다(예: 정렬). 단추에는 `정렬: 가나다순`처럼 값과 함께 보입니다. */
  name: string;
  value: T;
  choices: readonly Choice<T>[];
  onChange: (value: T) => void;
};

export function ChoiceButton<T extends string>({ name, value, choices, onChange }: Props<T>) {
  const { theme } = useUnistyles();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const current = choices.find((c) => c.value === value)?.label ?? '';
  return (
    <>
      <AppButton label={`${name}: ${current}`} variant="secondary" onPress={() => setOpen(true)} />
      {/* Modal이 초점을 창 안에 가두고, 닫으면 연 단추로 돌려줍니다. onRequestClose는 Escape나 뒤로 가기입니다. */}
      <Modal aria-label={name} visible={open} transparent animationType="fade" onRequestClose={close}>
        {/* 바깥을 눌러도 닫힙니다. 키보드와 화면 낭독기는 창 안의 닫기를 쓰므로 여기서는 숨깁니다. */}
        <View style={styles.backdrop}>
          <Pressable style={StyleSheet.absoluteFill} onPress={close} tabIndex={-1} aria-hidden />
          <View style={styles.sheet}>
            <AppText variant="heading" role="heading" aria-level={2} style={styles.title}>{name}</AppText>
            {/* 가수처럼 고를 것이 많으면 창 안에서 스크롤됩니다. */}
            <ScrollView style={styles.list}>
              {choices.map((c) => {
                const on = c.value === value;
                return (
                  <Pressable
                    key={c.value}
                    role="button"
                    aria-pressed={on}
                    style={styles.item}
                    onPress={() => {
                      close();
                      onChange(c.value);
                    }}
                  >
                    <AppText style={styles.label}>{c.label}</AppText>
                    {/* 색만으로 구분하지 않게 지금 값에는 체크를 붙입니다. */}
                    {on && <Icon aria-hidden name="checkmark" size={18} color={theme.colors.text} />}
                  </Pressable>
                );
              })}
            </ScrollView>
            <AppButton label="닫기" variant="secondary" onPress={close} />
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create((theme) => ({
  backdrop: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: theme.spacing.lg, backgroundColor: 'rgba(10, 10, 10, 0.55)' },
  sheet: { width: '100%', maxWidth: 360, maxHeight: '80%', gap: theme.spacing.sm, padding: theme.spacing.md, backgroundColor: theme.colors.panel, borderWidth: 1, borderColor: theme.colors.border },
  title: { paddingHorizontal: theme.spacing.sm },
  list: { flexGrow: 0, flexShrink: 1 },
  item: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm, paddingHorizontal: theme.spacing.sm },
  label: { flex: 1 },
}));
