// 정사각형 앨범 아트입니다. 이미지가 없으면 음표 아이콘을 자리 표시로 보여 줍니다.

import { Image } from 'expo-image';
import { View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icon } from './Icon';

// 컴포넌트가 받는 속성입니다. `?`가 붙은 것은 넘기지 않아도 됩니다.
type Props = {
  /** 이미지 주소입니다. 없으면 자리 표시 아이콘을 그립니다. */
  uri?: string;
  /** 지정하지 않으면 부모 너비를 채우는 정사각형이 됩니다. */
  size?: number;
  /** 대체 텍스트입니다. 옆에 곡 정보가 있어 꾸밈 이미지일 때는 비워 둡니다(같은 내용을 두 번 읽지 않게). */
  label?: string;
};

/** 앨범 프레임은 항상 정사각형입니다. */
export function AlbumArt({ uri, size, label }: Props) {
  // 지금 테마를 읽습니다. 아이콘 색처럼 스타일 시트 밖에서 테마 값이 필요할 때 씁니다.
  const { theme } = useUnistyles();
  return (
    <View
      // 스타일 배열은 뒤의 것이 앞의 것을 덮습니다. size가 있으면 그 너비로, 없으면 부모 너비를 채웁니다.
      style={[styles.frame, size ? { width: size } : styles.fill]}
      // 접근성: 이미지가 있으면 대체 텍스트를 이미지에 달고, 없으면 자리 표시 아이콘 틀이 'img' 역할과 이름을 갖습니다.
      // 이름이 없으면(꾸밈) aria-hidden으로 보조 기술에서 통째로 숨깁니다.
      role={label && !uri ? 'img' : undefined}
      aria-label={uri ? undefined : label}
      aria-hidden={label ? undefined : true}
      // 테스트가 이 요소를 찾는 손잡이입니다. 역할·이름으로 찾을 수 없는 꾸밈 요소에만 씁니다.
      testID="album-art"
    >
      {uri ? (
        // expo-image는 캐시와 부드러운 전환을 해 줍니다. recyclingKey는 목록에서 칸을 재사용할 때 옛 그림이 잠깐 보이지 않게 합니다.
        <Image accessible={Boolean(label)} accessibilityLabel={label} source={{ uri }} style={imageStyle} contentFit="cover" transition={120} recyclingKey={uri} />
      ) : (
        // 자리 표시 아이콘은 틀 크기에 맞춰 키우되 16px보다 작아지지 않게 합니다.
        <Icon aria-hidden name="musical-notes" size={size ? Math.max(16, size * 0.4) : 48} color={theme.colors.textMuted} />
      )}
    </View>
  );
}

// expo-image는 Unistyles가 다루는 기본 컴포넌트가 아니라, 바뀌지 않는 값을 일반 객체로 넘깁니다.
const imageStyle = { width: '100%', height: '100%' } as const;

// 스타일은 컴포넌트 밖에서 한 번만 만듭니다. 함수로 넘기면 테마가 바뀔 때 Unistyles가 다시 계산합니다.
const styles = StyleSheet.create((theme) => ({
  frame: {
    // 가로세로 비율 1:1(정사각형)을 지키고, 넘치는 그림은 잘라 냅니다.
    aspectRatio: 1,
    overflow: 'hidden',
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surfaceStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fill: { width: '100%' },
}));
