// "기기에서 FLAC 가져오기" 버튼입니다. 고른 파일마다 메타데이터로 미리 채운 곡 정보 창을 띄워, 확인·수정한 뒤 저장합니다.

import { useState } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { AppButton, AppText, LiveRegion } from '@/shared/ui';

import { pickFlac, registerLocal, type LocalDraft } from '../model/importFlac';
import { dropInvalid, fieldsOf, type LocalFields } from '../model/localFields';
import { useGenreOptions } from '../model/useGenreOptions';

import { LocalTrackDialog } from './LocalTrackDialog';

// 차례로 등록하는 중인 파일들입니다. at은 지금 창에 띄운 파일의 위치, added는 저장한 곡 수, rejected는 가져오지 못한 파일, unpaired는 짝이 없는 가사 파일의 이름입니다.
type Session = { drafts: LocalDraft[]; at: number; added: number; rejected: string[]; unpaired: string[] };

export function ImportFlacButton() {
  // 파일을 읽거나 저장하는 중인지와, 끝난 뒤 보여 줄 안내입니다.
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ text: string; isError: boolean } | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const genres = useGenreOptions();

  // 모두 끝나면 창을 닫고 결과를 알립니다. skipped는 취소해서 가져오지 않은 곡 수입니다.
  const finish = (done: Session, skipped = 0) => {
    setSession(null);
    const rejected = done.rejected.length ? ` FLAC이 아니거나 읽을 수 없는 파일: ${done.rejected.join(', ')}` : '';
    const left = skipped ? ` ${skipped}곡은 가져오지 않았습니다.` : '';
    const unpaired = done.unpaired.length ? ` 같은 이름의 FLAC을 함께 고르지 않아 쓰지 못한 가사: ${done.unpaired.join(', ')}` : '';
    setMessage({ text: `${done.added}곡을 가져왔습니다.${left}${rejected}${unpaired}`, isError: done.rejected.length + done.unpaired.length > 0 });
  };

  // 파일을 고르고 메타데이터를 읽습니다. 읽는 중에는 다시 누르지 못하게 하고, 성공하든 실패하든(finally) 끝나면 풉니다.
  const pick = async () => {
    if (busy) return;
    setBusy(true);
    setMessage(null);
    try {
      const picked = await pickFlac();
      if (!picked) return;
      const next = { drafts: picked.drafts, at: 0, added: 0, rejected: picked.rejected, unpaired: picked.unpaired };
      // 읽을 수 있는 파일이 없으면 창을 띄우지 않고 바로 알립니다.
      if (picked.drafts.length) setSession(next);
      else finish(next);
    } catch {
      setMessage({ text: '파일을 가져오지 못했습니다. 다시 시도해 주세요.', isError: true });
    } finally {
      setBusy(false);
    }
  };

  // from번째 파일부터 저장합니다. fields가 있으면 그 값으로 한 곡만, 없으면 남은 곡 모두를 읽은 정보 그대로 저장합니다(모양이 틀린 날짜 등은 비움).
  const save = async (from: Session, fields?: LocalFields) => {
    if (busy) return;
    setBusy(true);
    const next = { ...from, rejected: [...from.rejected] };
    const until = fields ? from.at + 1 : from.drafts.length;
    for (; next.at < until; next.at += 1) {
      const draft = next.drafts[next.at];
      try {
        await registerLocal(draft, fields ?? dropInvalid(fieldsOf(draft.track)));
        next.added += 1;
      } catch (error) {
        // 저장 공간이 모자라는 등으로 저장하지 못한 파일은 이름을 모아 알리고, 나머지는 계속합니다.
        console.warn('FLAC 저장 실패', error);
        next.rejected.push(draft.ref.name);
      }
    }
    setBusy(false);
    if (next.at >= next.drafts.length) finish(next);
    else setSession(next);
  };

  const draft = session?.drafts[session.at];
  const left = session ? session.drafts.length - session.at : 0;

  return (
    <View style={styles.root}>
      <AppButton
        label={busy && !session ? '가져오는 중' : '기기에서 FLAC 가져오기'}
        icon="folder-open-outline"
        disabled={busy}
        onPress={() => void pick()}
      />
      {/* 결과는 status, 가져오지 못한 파일이 있으면 alert로 알립니다. 두 영역 모두 처음부터 둡니다. */}
      <LiveRegion role="status">{message && !message.isError ? <AppText variant="caption" tone="muted">{message.text}</AppText> : null}</LiveRegion>
      <LiveRegion role="alert">{message?.isError ? <AppText variant="caption" tone="danger">{message.text}</AppText> : null}</LiveRegion>
      <LocalTrackDialog
        visible={session != null}
        heading="곡 정보 입력"
        track={draft?.track ?? null}
        genres={genres}
        step={session && session.drafts.length > 1 ? `${session.at + 1} / ${session.drafts.length}` : undefined}
        // 여러 곡을 골랐으면 하나씩 확인하지 않고 남은 곡을 읽은 정보 그대로 저장할 수 있습니다.
        extra={session && left > 1 ? { label: `남은 ${left}곡 그대로 저장`, onPress: () => void save(session) } : undefined}
        busy={busy}
        onSave={(fields) => {
          if (session) void save(session, fields);
        }}
        // 취소하면 이미 저장한 곡은 두고, 남은 곡은 가져오지 않습니다.
        onCancel={() => {
          if (session && !busy) finish(session, left);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({ root: { gap: theme.spacing.sm } }));
