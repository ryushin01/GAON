// 화면 맨 위의 제목 줄입니다.

import type { ReactNode } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { goBackOr } from '../lib/navigation';

import { AppText } from './AppText';
import { Cursor } from './Cursor';
import { IconButton } from './IconButton';

type Props = {
  title: string;
  /** 뒤로 버튼을 보여 줍니다. */
  back?: boolean;
  /** 제목 오른쪽에 놓을 요소입니다(설정 버튼 등). */
  trailing?: ReactNode;
  /** 제목 위의 고정폭 머리말입니다. 지정하지 않으면 `GAON /`을 씁니다. */
  eyebrow?: string;
};

/** 화면 제목입니다. 고정폭 머리말 아래에 가는 큰 제목과 깜빡이는 커서를 둡니다. */
export function ScreenHeader({ title, back = false, trailing, eyebrow = 'GAON /' }: Props) {
  return (
    <View style={styles.root}>
      {/* 뒤로 가기: 돌아갈 화면이 없으면(주소로 바로 들어온 경우) 홈으로 갑니다. */}
      {back && <IconButton icon="chevron-back" label="뒤로" onPress={() => goBackOr()} />}
      <View style={styles.text}>
        <AppText variant="label" tone="muted" numberOfLines={1}>{eyebrow}</AppText>
        <View style={styles.titleRow}>
          {/* 화면마다 하나뿐인 가장 큰 제목(1단계)입니다. 길면 한 줄에서 말줄임표로 자릅니다(numberOfLines). */}
          <AppText variant="title" role="heading" aria-level={1} numberOfLines={1} style={styles.title}>
            {title}
          </AppText>
          <Cursor textStyle={titleCursor} />
        </View>
      </View>
      {trailing}
    </View>
  );
}

// 커서를 제목과 같은 크기로 맞춥니다.
const titleCursor = { fontSize: 30, lineHeight: 36, fontWeight: '300' } as const;

const styles = StyleSheet.create((theme) => ({
  root: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.xs, minHeight: 72, paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.md },
  text: { flex: 1, minWidth: 0 },
  titleRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 2 },
  title: { flexShrink: 1 },
}));
