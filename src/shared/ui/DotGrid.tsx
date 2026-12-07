// 바탕에 까는 점 격자 무늬입니다.

import { Image } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

/** 관제 화면처럼 바탕에 까는 점 격자입니다. 본문 뒤에 놓여 누르기를 가로막지 않습니다(pointerEvents: 'none'). */
export function DotGrid() {
  const { theme } = useUnistyles();
  return (
    <Image
      // 작은 점 그림 한 장을 반복해 깔고(repeat), tintColor로 글자색을 입혀 테마를 따르게 합니다.
      source={require('../../../assets/dot-grid.png')}
      resizeMode="repeat"
      tintColor={theme.colors.text}
      // 꾸밈 이미지라 대체 텍스트를 비우고 보조 기술에서 숨깁니다.
      alt=""
      aria-hidden
      accessible={false}
      style={styles.grid}
      testID="dot-grid"
    />
  );
}

const styles = StyleSheet.create({
  grid: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, width: '100%', height: '100%', opacity: 0.14, pointerEvents: 'none' },
});
