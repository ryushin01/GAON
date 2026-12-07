// 차트 순위 변동 표시입니다(▲3, ▼2, NEW, -).

import { Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icon } from '@/shared/ui';

type Props = { change?: number; isNew?: boolean };

/** 화면 낭독기가 읽는 글입니다. 기호 대신 "3계단 상승"처럼 풀어 씁니다. */
export function rankChangeLabel(change = 0, isNew = false): string {
  if (isNew) return '신규 진입';
  if (change > 0) return `${change}계단 상승`;
  if (change < 0) return `${-change}계단 하락`;
  return '순위 변동 없음';
}

/** 색만으로 구분하지 않도록 방향 아이콘과 숫자를 함께 표시합니다. */
export function RankChange({ change = 0, isNew = false }: Props) {
  const { theme } = useUnistyles();
  const label = rankChangeLabel(change, isNew);
  // 기호나 줄임말은 role="img"와 aria-label로 하나의 그림처럼 읽게 합니다.
  if (isNew) {
    return <Text role="img" aria-label={label} style={styles.isNew}>NEW</Text>;
  }
  if (change === 0) {
    return <Text role="img" aria-label={label} style={styles.same}>-</Text>;
  }
  // 오르면 위쪽 세모와 상승 색, 내리면 아래쪽 세모와 하락 색입니다.
  const up = change > 0;
  return (
    <View role="img" aria-label={label} style={styles.row}>
      <Icon aria-hidden name={up ? 'caret-up' : 'caret-down'} size={12} color={up ? theme.colors.rankUp : theme.colors.rankDown} />
      <Text style={up ? styles.up : styles.down}>{Math.abs(change)}</Text>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  up: { color: theme.colors.rankUp, fontSize: 12, fontWeight: '700' },
  down: { color: theme.colors.rankDown, fontSize: 12, fontWeight: '700' },
  same: { color: theme.colors.textMuted, fontSize: 12, textAlign: 'center' },
  isNew: { color: theme.colors.rankUp, fontSize: 12, fontWeight: '800', textAlign: 'center' },
}));
