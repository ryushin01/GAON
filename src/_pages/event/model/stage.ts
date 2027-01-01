// 휴대폰 앱의 청음 공간입니다. 공간은 브라우저에서 도는 그림·소리라 앱 안에 넣지 않고 웹 판을 엽니다. (웹·PC 앱은 stage.web.ts)

import { Linking } from 'react-native';

import type { Stage } from './stageType';

const WEB_EVENT_URL = 'https://ryushin01.github.io/GAON/event';

export const stage: Stage = {
  inApp: false,
  enter: async () => {
    await Linking.openURL(WEB_EVENT_URL);
  },
  compare: async () => {},
  close: () => {},
};
