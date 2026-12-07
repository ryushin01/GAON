// 플레이리스트 이름을 바꾸는 대화상자입니다.

import { useId, useState } from 'react';
import { Modal, TextInput, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { AppButton, AppText, FieldError } from '@/shared/ui';

// 이름 길이 한도와 빈 이름일 때의 오류 문구입니다. 새로 만들 때(features/create-playlist)와 같은 값·같은 문구를 씁니다.
const NAME_MAX = 40;
const EMPTY_NAME = '이름이 비어 있습니다. 플레이리스트 이름을 입력해 주세요.';

type Props = { visible: boolean; name: string; onCancel: () => void; onRename: (name: string) => void };

// 대화상자의 내용입니다. 창이 열릴 때마다 새로 만들어지므로, 입력 칸은 늘 지금 이름에서 시작합니다.
function DialogBody({ name, onCancel, onRename }: Omit<Props, 'visible'>) {
  const { theme } = useUnistyles();
  // useState의 첫 값은 처음 그릴 때만 쓰입니다. 그 뒤로는 사용자가 친 값이 들어갑니다.
  const [value, setValue] = useState(name);
  const [error, setError] = useState('');
  // 오류 문구와 입력 칸을 잇는 id입니다. useId는 화면마다 겹치지 않는 id를 만들어 주고, 웹의 id에 쓸 수 없는 쌍점(:)은 뺍니다.
  const errorId = `playlist-rename-error-${useId().replace(/:/g, '')}`;
  const submit = () => {
    const next = value.trim();
    // 빈 이름이면 저장하지 않고 까닭을 알립니다.
    if (!next) {
      setError(EMPTY_NAME);
      return;
    }
    onRename(next);
  };
  return (
    <View style={styles.backdrop}>
      <View style={styles.sheet}>
        <AppText variant="heading" role="heading" aria-level={2}>이름 바꾸기</AppText>
        {/* 보이는 레이블입니다. 입력 칸에 같은 글이 aria-label로 달려 있어 여기서는 숨깁니다(두 번 읽지 않게). */}
        <AppText variant="caption" aria-hidden>플레이리스트 이름</AppText>
        {/* autoFocus로 창이 열리면 바로 칠 수 있게 하고, Enter(onSubmitEditing)로도 저장합니다. */}
        {/* 빈 칸은 "잘못된 값"이 아니라 aria-invalid를 붙이지 않고, 오류 문구만 입력 칸에 잇습니다. */}
        <TextInput
          aria-label="플레이리스트 이름"
          autoFocus
          value={value}
          maxLength={NAME_MAX}
          onChangeText={(text) => {
            setValue(text);
            if (error) setError('');
          }}
          onSubmitEditing={submit}
          aria-describedby={error ? errorId : undefined}
          aria-errormessage={error ? errorId : undefined}
          placeholderTextColor={theme.colors.textMuted}
          style={styles.input}
        />
        <FieldError id={errorId} message={error} />
        <View style={styles.actions}>
          <AppButton label="취소" variant="secondary" onPress={onCancel} />
          <AppButton label="저장" onPress={submit} />
        </View>
      </View>
    </View>
  );
}

/** 플레이리스트 이름을 바꾸는 창입니다. Modal이 초점을 창 안에 가두고, 닫으면 연 버튼으로 초점을 돌려줍니다. */
export function RenamePlaylistDialog({ visible, name, onCancel, onRename }: Props) {
  return (
    // onRequestClose는 Escape(웹)나 뒤로 가기(Android)로 닫을 때 불립니다.
    <Modal aria-label="플레이리스트 이름 바꾸기" visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <DialogBody name={name} onCancel={onCancel} onRename={onRename} />
    </Modal>
  );
}

const styles = StyleSheet.create((theme) => ({
  // 뒤 화면을 가리는 반투명 막입니다(테마 토큰에 없는 색이라 직접 적습니다. ConfirmDialog와 같은 값).
  backdrop: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: theme.spacing.lg, backgroundColor: 'rgba(9, 9, 11, 0.7)' },
  sheet: { width: '100%', maxWidth: 360, gap: theme.spacing.md, padding: theme.spacing.xl, backgroundColor: theme.colors.panel, borderWidth: 1, borderColor: theme.colors.border },
  // 글자 크기 16은 iOS 사파리가 입력 칸을 누를 때 화면을 확대하지 않는 최소 크기입니다.
  input: { minHeight: 44, paddingHorizontal: theme.spacing.md, fontSize: 16, color: theme.colors.text, borderWidth: 1, borderColor: theme.colors.rule, borderRadius: theme.radius.md },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: theme.spacing.sm },
}));
