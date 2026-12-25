// 음악 폴더의 위치와 상태를 보여 주고, 폴더를 열거나 바꾸는 부분입니다. 보관함의 「내 FLAC」 탭과 설정이 함께 씁니다.

import { useState } from 'react';
import { Linking, Platform, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { AppButton, AppText, LiveRegion } from '@/shared/ui';

import { getFolderBridge, useMusicFolder } from '../model/musicFolder';

const DOWNLOAD_URL = 'https://github.com/ryushin01/GAON/releases/latest';

/** 건너뛴 파일을 까닭과 함께 셉니다. 없으면 빈 글자입니다. */
function skippedText({ notFlac, broken }: { notFlac: number; broken: number }) {
  if (!notFlac && !broken) return '';
  const reasons = [notFlac ? `FLAC이 아닌 파일 ${notFlac}개` : '', broken ? `읽을 수 없는 파일 ${broken}개` : ''].filter(Boolean);
  return ` 건너뛴 파일이 있습니다: ${reasons.join(', ')}.`;
}

export function MusicFolderPanel() {
  const folder = useMusicFolder();
  const [failed, setFailed] = useState(false);
  const bridge = getFolderBridge();

  // 브라우저는 폴더를 스스로 열 수 없어 PC 앱을 안내합니다. 휴대폰 앱은 가져오기만 씁니다.
  if (!bridge) {
    if (Platform.OS !== 'web') return null;
    return (
      <View style={styles.root}>
        <AppText variant="caption" tone="muted">폴더에 FLAC을 넣어 두고 바로 듣기는 PC 앱에서 됩니다.</AppText>
        <View style={styles.actions}>
          <AppButton label="PC 앱 내려받기" variant="secondary" onPress={() => void Linking.openURL(DOWNLOAD_URL)} />
        </View>
      </View>
    );
  }

  const run = (action: () => Promise<void>) => {
    setFailed(false);
    action().catch(() => setFailed(true));
  };
  let status = '음악 폴더를 읽는 중입니다.';
  if (folder.missing) status = '음악 폴더를 찾을 수 없습니다. 드라이브가 연결되어 있는지 확인하거나 다른 폴더를 골라 주세요.';
  else if (folder.dir) status = `폴더에서 ${folder.count}곡을 읽었습니다.${skippedText(folder.skipped)}`;

  return (
    <View style={styles.root}>
      <AppText variant="caption" tone="muted">음악 폴더에 FLAC을 넣어 두면 등록하지 않아도 바로 들을 수 있습니다. 하위 폴더도 읽고, 원본 파일은 옮기거나 고치지 않습니다.</AppText>
      {folder.dir ? <AppText variant="mono">{folder.dir}</AppText> : null}
      <LiveRegion role="status"><AppText variant="caption" tone="muted">{status}</AppText></LiveRegion>
      <LiveRegion role="alert">{failed ? <AppText variant="caption" tone="danger">폴더를 열거나 바꾸지 못했습니다. 다시 시도해 주세요.</AppText> : null}</LiveRegion>
      <View style={styles.actions}>
        <AppButton label="폴더 열기" variant="secondary" onPress={() => run(bridge.open)} />
        <AppButton label="다른 폴더 고르기" variant="secondary" onPress={() => run(bridge.choose)} />
        {folder.isDefault ? null : <AppButton label="기본 폴더로" variant="secondary" onPress={() => run(bridge.reset)} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  root: { gap: theme.spacing.sm },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm },
}));
