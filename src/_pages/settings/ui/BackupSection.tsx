// 설정의 보관함 백업 영역입니다. 보관함을 파일로 내보내고, 내보낸 파일을 가져와 지금 보관함에 합칩니다.

import { useState } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { AppButton, AppText, LiveRegion } from '@/shared/ui';

import { exportFileName, exportLibrary, importLibrary } from '../model/backup';
import { pickTextFile, saveTextFile } from '../model/backupFile';

// 결과 안내입니다. 실패(error)는 색만이 아니라 글로도 알 수 있게 문구에 까닭을 적습니다.
type Notice = { text: string; error: boolean };

export function BackupSection() {
  const [notice, setNotice] = useState<Notice | null>(null);

  const exportToFile = async () => {
    try {
      await saveTextFile(exportFileName(), exportLibrary());
      setNotice({ text: '보관함을 파일로 내보냈습니다.', error: false });
    } catch {
      setNotice({ text: '파일로 내보내지 못했습니다. 다시 시도해 주세요.', error: true });
    }
  };

  const importFromFile = async () => {
    try {
      const text = await pickTextFile();
      // 파일을 고르지 않고 닫았으면 아무 일도 하지 않습니다.
      if (text == null) return;
      const result = importLibrary(text);
      setNotice(
        result.ok
          ? { text: `가져온 내용을 보관함에 더했습니다. 지금 좋아요 ${result.liked}곡, 플레이리스트 ${result.playlists}개가 있습니다.`, error: false }
          : { text: result.message, error: true },
      );
    } catch {
      setNotice({ text: '파일을 읽지 못했습니다. 내보내기로 만든 파일을 골라 주세요.', error: true });
    }
  };

  return (
    <View style={styles.body}>
      <AppText tone="muted">좋아요, 최근 재생, 플레이리스트를 파일로 내보내고 다시 가져옵니다. 가져온 내용은 지금 보관함에 더해집니다.</AppText>
      <AppText variant="caption" tone="muted">내 FLAC과 오프라인 저장 곡의 파일은 들어가지 않습니다.</AppText>
      <View style={styles.actions}>
        {/* `void`는 "이 Promise의 결과를 기다리지 않는다"는 것을 드러냅니다. 결과는 함수 안에서 안내로 알립니다. */}
        <AppButton label="내보내기" variant="secondary" onPress={() => void exportToFile()} />
        <AppButton label="가져오기" variant="secondary" onPress={() => void importFromFile()} />
      </View>
      {/* 결과 안내입니다. 영역은 처음부터 있고 글만 바뀌어야 화면 낭독기가 읽습니다. 실패는 alert로 바로 알립니다. */}
      <LiveRegion role={notice?.error ? 'alert' : 'status'}>
        {notice ? <AppText variant="caption" tone={notice.error ? 'danger' : 'muted'}>{notice.text}</AppText> : null}
      </LiveRegion>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  body: { gap: theme.spacing.sm, paddingHorizontal: theme.spacing.lg },
  // 좁은 화면에서 버튼이 넘치면 다음 줄로 내려갑니다.
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm },
}));
