// 검색 결과에서 검색어가 맞은 글자를 굵게·밑줄로 강조합니다.

import { Text } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { sansFont } from '@/shared/config';
import { matchRange } from '../lib/matchRange';

type Props = { text: string; query: string };

/**
 * AppText 안에 넣어 씁니다. 맞은 부분만 안쪽 Text로 감싸 모양을 바꾸고, 나머지 글자와 글꼴·색은 바깥 AppText를 따릅니다.
 * 색만으로 구분하지 않도록(WCAG 1.4.1) 굵기와 밑줄로 강조합니다. 글자 내용은 그대로라 화면 낭독기가 읽는 글도 같습니다.
 */
export function Highlight({ text, query }: Props) {
  const range = matchRange(text, query);
  // 맞은 곳이 없으면(예: 가수 이름으로 찾은 곡의 제목) 그대로 둡니다.
  if (!range) return text;
  // matchRange는 NFC로 맞춘 글에서의 위치를 주므로, 자를 때도 같은 글을 씁니다.
  const value = text.normalize('NFC');
  return (
    <>
      {value.slice(0, range.start)}
      <Text style={styles.mark}>{value.slice(range.start, range.end)}</Text>
      {value.slice(range.end)}
    </>
  );
}

const styles = StyleSheet.create({
  // sansFont('700')는 웹에서는 굵기만, 앱에서는 굵은 글꼴 파일을 고릅니다(앱의 글꼴은 굵기마다 파일이 따로라서).
  mark: { ...sansFont('700'), textDecorationLine: 'underline' },
});
