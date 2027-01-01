// 청음 행사에서 들려주는 아홉 곡입니다. 공간(public/event/content.js의 TRACKS)과 같은 곡·같은 질문이고, 둘이 같은지는 songs.test.ts가 확인합니다.

/** key는 공간 안에서 곡을 가리키는 이름, id는 카탈로그의 곡, ask는 들을 때 귀 기울일 곳입니다. */
export const EVENT_SONGS = [
  { key: 'light', id: 'bit-1', ask: '목소리처럼 떠 있는 가락 뒤로, 잔향이 사라지는 끝을 들어 보세요' },
  { key: 'tide', id: 'tide-pool-3', ask: '낮은 물소리가 좌우로 번지는 폭을 견줘 보세요' },
  { key: 'bike', id: 'paper-moon-2', ask: '줄을 튕기는 첫 순간이 또렷한 쪽은 어디인가요' },
  { key: 'platform', id: 'north-line-1', ask: '솔이 심벌을 쓰는 높은 소리의 결을 들어 보세요' },
  { key: 'neon', id: 'glass-city-1', ask: '빠르게 쏟아지는 소리가 뭉치지 않고 낱낱이 들리나요' },
  { key: 'radio', id: 'small-orbit-1', ask: '북소리가 시작되고 멈추는 빠르기를 견줘 보세요' },
  { key: 'shadow', id: 'bit-2', ask: '가장 작은 소리에서 배경이 얼마나 고요한지 들어 보세요' },
  { key: 'garden', id: 'glass-city-2', ask: '악기마다 앞뒤로 놓인 거리를 짚어 보세요' },
  { key: 'salt', id: 'tide-pool-2', ask: '가늘게 이어지는 높은 소리가 끝까지 남는지 들어 보세요' },
] as const;
