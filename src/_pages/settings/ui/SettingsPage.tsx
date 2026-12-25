// 설정 화면입니다. 계정, 테마, 음질 안내, 도움말, 앱 정보 구역이 있습니다.

import Constants from 'expo-constants';
import { Linking, Platform, Pressable, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { ThemeSelector } from '@/features/change-theme';
import { MusicFolderPanel } from '@/features/import-local';
import { OutputModeSelector, useShortcutHelp } from '@/features/player';
import { forgetSync, SyncStatus } from '@/features/sync-library';
import { isDesktopApp } from '@/shared/api';
import { AppText, Screen, ScreenHeader, Section } from '@/shared/ui';

import { useUpdateNotice } from '../model/updateNotice';
import { AccountSection } from './AccountSection';
import { BackupSection } from './BackupSection';

// 문의를 받는 주소입니다.
const HELP_URL = 'https://github.com/ryushin01/GAON/issues';

export function SettingsPage() {
  // app.json에 적힌 앱 버전입니다.
  const version = Constants.expoConfig?.version;
  // PC 앱에서 더 새 설치본이 있으면 그 정보가, 없으면 null이 옵니다.
  const update = useUpdateNotice(version);
  return (
    <Screen>
      <ScreenHeader eyebrow="GAON / SYSTEM" title="설정" back />
      <Section eyebrow="01 / ACCOUNT" title="계정">
        {/* 로그아웃하면 동기화 기록을 지워, 다음 로그인 때 다시 합치게 합니다. 동기화 상태는 로그인한 동안만 보입니다. */}
        <AccountSection onSignedOut={forgetSync}>
          <SyncStatus />
        </AccountSection>
      </Section>
      <Section eyebrow="02 / DISPLAY" title="화면 테마">
        <View style={styles.body}>
          <ThemeSelector />
        </View>
      </Section>
      <Section eyebrow="03 / OUTPUT" title="음질 안내">
        <View style={styles.body}>
          <AppText tone="muted">가져온 FLAC은 변환 없이 그대로 저장하고, 재생할 때 손실 없이 복원합니다.</AppText>
          <AppText variant="caption" tone="muted">기본 출력에서는 소리가 나오는 마지막 단계를 기기가 처리합니다. 파일의 샘플레이트가 기기 출력 설정보다 높으면 기기가 낮춰서 내보낼 수 있고, 블루투스로 들으면 전송할 때 다시 압축될 수 있습니다.</AppText>
          <OutputModeSelector />
        </View>
      </Section>
      {/* 폴더를 스스로 읽을 수 있는 PC 앱에서만 보여 줍니다. */}
      {isDesktopApp() && (
        <Section eyebrow="PC / FOLDER" title="음악 폴더">
          <View style={styles.body}>
            <MusicFolderPanel />
          </View>
        </Section>
      )}
      {/* 보관함 백업: 로그인하지 않아도 보관함을 파일로 옮길 수 있습니다. */}
      <Section eyebrow="04 / BACKUP" title="보관함 백업">
        <BackupSection />
      </Section>
      <Section eyebrow="05 / SUPPORT" title="도움말">
        <View style={styles.body}>
          <AppText tone="muted">문제가 있거나 제안할 내용이 있으면 알려 주세요.</AppText>
          {/* 바깥 주소는 Linking으로 엽니다(웹은 새 탭, 앱은 브라우저). */}
          <Pressable role="link" style={styles.link} onPress={() => void Linking.openURL(HELP_URL)}>
            <View style={styles.linkRow}>
              <AppText aria-hidden variant="mono">{'>'}</AppText>
              <AppText variant="mono" style={styles.linkText}>GitHub 이슈에 문의하기</AppText>
            </View>
          </Pressable>
          {/* 웹·PC 앱에서만 키보드 단축키 안내를 엽니다(어디서든 ? 키로도 열림). */}
          {Platform.OS === 'web' && (
            <Pressable role="button" style={styles.link} onPress={() => useShortcutHelp.setState({ open: true })}>
              <View style={styles.linkRow}>
                <AppText aria-hidden variant="mono">{'>'}</AppText>
                <AppText variant="mono" style={styles.linkText}>키보드 단축키 보기</AppText>
              </View>
            </Pressable>
          )}
        </View>
      </Section>
      <Section eyebrow="06 / BUILD" title="앱 정보">
        <View style={styles.body}>
          <AppText variant="mono" tone="muted">버전 {version}</AppText>
          {update && (
            <Pressable role="link" style={styles.link} onPress={() => void Linking.openURL(update.url)}>
              <View style={styles.linkRow}>
                <AppText aria-hidden variant="mono">{'>'}</AppText>
                <AppText variant="mono" style={styles.linkText}>{`새 버전 ${update.version} 내려받기`}</AppText>
              </View>
            </Pressable>
          )}
          <AppText variant="caption" tone="muted">가수, 앨범, 가사, 순위는 모두 가상 데이터이고, 음원과 앨범 아트는 코드로 합성했습니다.</AppText>
        </View>
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create((theme) => ({
  body: { gap: theme.spacing.sm, paddingHorizontal: theme.spacing.lg },
  // 글자 링크도 누르는 영역은 44px입니다.
  link: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
  linkRow: { flexDirection: 'row', gap: 6 },
  linkText: { textDecorationLine: 'underline' },
}));
