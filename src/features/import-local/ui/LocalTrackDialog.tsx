// 내 FLAC의 곡 정보(제목·가수·앨범·장르·발매 연도·트랙 번호)를 적는 대화상자입니다. 등록할 때와 등록한 뒤 고칠 때 함께 씁니다.

import { useId, useRef, useState } from 'react';
import { Modal, ScrollView, TextInput, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { formatQuality, type Track } from '@/entities/music';
import { focusNode, formatTime } from '@/shared/lib';
import { AppButton, AppText, Chip, FieldError } from '@/shared/ui';

import { fieldsOf, validateFields, type LocalFieldErrors, type LocalFields } from '../model/localFields';

type Props = {
  visible: boolean;
  /** 창의 제목입니다(예: 곡 정보 입력, 곡 정보 수정). */
  heading: string;
  /** 폼을 미리 채울 곡입니다. FLAC 메타데이터에서 읽었거나 이미 등록한 곡입니다. */
  track: Track | null;
  /** 골라 넣을 수 있는 장르입니다(카탈로그와 내 FLAC의 장르). 직접 적어도 됩니다. */
  genres: string[];
  /** 여러 파일을 차례로 등록할 때의 순서입니다(예: 1 / 3). */
  step?: string;
  /** 저장·취소 옆에 두는 버튼입니다(예: 남은 곡 그대로 저장). */
  extra?: { label: string; onPress: () => void };
  /** 저장하는 동안 버튼을 잠급니다. */
  busy?: boolean;
  onSave: (fields: LocalFields) => void;
  onCancel: () => void;
};

// 폼의 칸 순서와 보이는 이름입니다. 오류가 나면 이 순서로 첫 칸에 초점을 옮깁니다.
const FIELDS: { name: keyof LocalFields; label: string; hint?: string; numeric?: boolean; maxLength: number }[] = [
  { name: 'title', label: '제목', maxLength: 120 },
  { name: 'artists', label: '가수', hint: '여럿이면 쉼표로 나눕니다.', maxLength: 120 },
  { name: 'albumTitle', label: '앨범', maxLength: 120 },
  { name: 'genre', label: '장르', hint: '아래에서 고르거나 직접 적습니다.', maxLength: 40 },
  { name: 'released', label: '발매 연도', hint: '예: 2026 또는 2026-12-25', maxLength: 10 },
  { name: 'trackNumber', label: '트랙 번호', numeric: true, maxLength: 4 },
];

// 창의 내용입니다. 곡이 바뀔 때마다 새로 만들어(key) 입력 칸이 늘 그 곡의 값에서 시작합니다.
function DialogBody({ heading, track, genres, step, extra, busy, onSave, onCancel }: Omit<Props, 'visible' | 'track'> & { track: Track }) {
  const [fields, setFields] = useState(() => fieldsOf(track));
  const [errors, setErrors] = useState<LocalFieldErrors>({});
  // 칸마다 오류 문구·도움말과 잇는 id의 앞머리입니다. 웹의 id에 쓸 수 없는 쌍점(:)은 뺍니다.
  const idBase = `local-track-${useId().replace(/:/g, '')}`;
  // 칸마다의 입력 요소입니다. 초점을 옮길 때만 써서(focusNode가 확인) 모양을 따로 정하지 않습니다.
  const inputs = useRef<Partial<Record<keyof LocalFields, unknown>>>({});

  const change = (name: keyof LocalFields, value: string) => {
    setFields((current) => ({ ...current, [name]: value }));
    // 다시 입력하기 시작하면 그 칸의 오류를 지웁니다.
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const submit = () => {
    if (busy) return;
    const found = validateFields(fields);
    setErrors(found);
    // 오류가 있으면 저장하지 않고 첫 오류 칸으로 초점을 옮깁니다(WCAG 3.3.1).
    const first = FIELDS.find((field) => found[field.name]);
    if (first) {
      focusNode(inputs.current[first.name]);
      return;
    }
    onSave(fields);
  };

  return (
    <View style={styles.backdrop}>
      <View style={styles.sheet}>
        <AppText variant="heading" role="heading" aria-level={2}>{heading}</AppText>
        {/* 파일에서 읽은 음질과 길이입니다. 고칠 수 없는 값이라 글로만 보여 줍니다. */}
        <AppText variant="caption" tone="muted">{[step, formatQuality(track.format), formatTime(track.durationSec)].filter(Boolean).join(' · ')}</AppText>
        <ScrollView style={styles.scroll} contentContainerStyle={styles.fields} keyboardShouldPersistTaps="handled">
          {FIELDS.map((field, order) => {
            const error = errors[field.name] ?? '';
            const errorId = `${idBase}-${field.name}-error`;
            const hintId = `${idBase}-${field.name}-hint`;
            const describedBy = [field.hint ? hintId : '', error ? errorId : ''].filter(Boolean).join(' ') || undefined;
            return (
              <View key={field.name} style={styles.field}>
                {/* 보이는 레이블입니다. 입력 칸에 같은 글이 aria-label로 달려 있어 여기서는 숨깁니다(두 번 읽지 않게). */}
                <AppText variant="caption" aria-hidden>{field.label}</AppText>
                <TextInput
                  ref={(node) => {
                    inputs.current[field.name] = node;
                  }}
                  aria-label={field.label}
                  autoFocus={order === 0}
                  value={fields[field.name]}
                  maxLength={field.maxLength}
                  inputMode={field.numeric ? 'numeric' : 'text'}
                  onChangeText={(value) => change(field.name, value)}
                  onSubmitEditing={submit}
                  // 빈 칸은 "잘못된 값"이 아니라 aria-invalid를 붙이지 않습니다. 모양이 틀린 값을 적었을 때만 붙입니다.
                  aria-invalid={error && fields[field.name].trim() ? true : undefined}
                  aria-describedby={describedBy}
                  aria-errormessage={error ? errorId : undefined}
                  style={styles.input}
                />
                {field.hint ? <AppText nativeID={hintId} variant="caption" tone="muted">{field.hint}</AppText> : null}
                <FieldError id={errorId} message={error} />
                {/* 장르는 기존 장르에서 골라 넣을 수 있습니다. 고른 장르를 다시 누르면 비웁니다. */}
                {field.name === 'genre' && genres.length > 0 ? (
                  <View role="group" aria-label="장르 고르기" style={styles.genres}>
                    {genres.map((genre) => (
                      <Chip key={genre} label={genre} selected={fields.genre.trim() === genre} onPress={() => change('genre', fields.genre.trim() === genre ? '' : genre)} />
                    ))}
                  </View>
                ) : null}
              </View>
            );
          })}
        </ScrollView>
        <View style={styles.actions}>
          <AppButton label="취소" variant="secondary" onPress={onCancel} />
          {extra ? <AppButton label={extra.label} variant="secondary" disabled={busy} onPress={extra.onPress} /> : null}
          <AppButton label={busy ? '저장하는 중' : '저장'} disabled={busy} onPress={submit} />
        </View>
      </View>
    </View>
  );
}

/** 곡 정보를 적는 창입니다. Modal이 초점을 창 안에 가두고, 닫으면 연 버튼으로 초점을 돌려줍니다. */
export function LocalTrackDialog({ visible, track, onCancel, ...rest }: Props) {
  return (
    // onRequestClose는 Escape(웹)나 뒤로 가기(Android)로 닫을 때 불립니다. 취소와 같게 다룹니다.
    <Modal aria-label={rest.heading} visible={visible && track != null} transparent animationType="fade" onRequestClose={onCancel}>
      {track ? <DialogBody key={track.id} track={track} onCancel={onCancel} {...rest} /> : null}
    </Modal>
  );
}

const styles = StyleSheet.create((theme) => ({
  // 뒤 화면을 가리는 반투명 막입니다(테마 토큰에 없는 색이라 직접 적습니다. ConfirmDialog와 같은 값).
  backdrop: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: theme.spacing.lg, backgroundColor: 'rgba(9, 9, 11, 0.7)' },
  sheet: { width: '100%', maxWidth: 420, maxHeight: '92%', gap: theme.spacing.md, padding: theme.spacing.lg, backgroundColor: theme.colors.panel, borderWidth: 1, borderColor: theme.colors.border },
  // 칸이 많아 작은 화면에서는 칸만 스크롤하고 제목과 버튼은 늘 보이게 둡니다.
  // 아래 fields의 안쪽 여백만큼 밖으로 넓혀, 입력 칸이 제목·버튼과 같은 줄에 서게 합니다.
  scroll: { flexGrow: 0, marginHorizontal: -theme.spacing.xs },
  // 안쪽 여백은 스크롤 영역 가장자리에서 입력 칸의 초점 테두리가 잘리지 않게 합니다.
  fields: { gap: theme.spacing.md, padding: theme.spacing.xs },
  field: { gap: theme.spacing.xs },
  // 글자 크기 16은 iOS 사파리가 입력 칸을 누를 때 화면을 확대하지 않는 최소 크기입니다.
  input: { minHeight: 44, paddingHorizontal: theme.spacing.md, fontSize: 16, color: theme.colors.text, borderWidth: 1, borderColor: theme.colors.rule },
  genres: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm },
  actions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-end', gap: theme.spacing.sm },
}));
