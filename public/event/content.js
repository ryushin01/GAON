// 청음 행사에서 보이는 글과 곡입니다. 장면 파일은 모양과 움직임만 갖고, 글은 모두 여기서 읽습니다.
// 글은 [한국어, 영어] 두 가지입니다.
(() => {
  'use strict';
  const G = window.GaonEvent;
  const STILL = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const one = (pair) => pair[G.lang === 'ko' ? 0 : 1];

  /**
   * 청음에 쓰는 곡입니다. id는 GAON 카탈로그의 곡이고, 원음은 카탈로그의 FLAC을, 견줄 소리는 listen/의 AAC를 씁니다.
   * 두 소리의 크기는 재생하기 직전에 재서 맞춥니다(compare.js).
   */
  const TRACKS = {
    light: { id: 'bit-1', title: ['빛', 'THE LIGHT'], artist: '유신', by: '유신', arr: '한결', rate: '96 kHz', genre: ['발라드', 'Ballad'], ask: ['목소리처럼 떠 있는 가락 뒤로, 잔향이 사라지는 끝을 들어 보세요', 'Follow the reverb behind the melody all the way to its end'] },
    tide: { id: 'tide-pool-3', title: ['밀물', 'RISING TIDE'], artist: '해무', by: '해무', arr: '해무', rate: '192 kHz', genre: ['앰비언트', 'Ambient'], ask: ['낮은 물소리가 좌우로 번지는 폭을 견줘 보세요', 'Compare how far the low swell spreads to each side'] },
    bike: { id: 'paper-moon-2', title: ['느린 자전거', 'SLOW BICYCLE'], artist: '윤슬', by: '도하람', arr: '도하람', rate: '88.2 kHz', genre: ['포크', 'Folk'], ask: ['줄을 튕기는 첫 순간이 또렷한 쪽은 어디인가요', 'In which one is the first touch of the string clearer?'] },
    platform: { id: 'north-line-1', title: ['눈 내리는 플랫폼', 'SNOWY PLATFORM'], artist: '오로라 클럽', by: '민경하', arr: '오로라 클럽', rate: '96 kHz', genre: ['재즈', 'Jazz'], ask: ['솔이 심벌을 쓰는 높은 소리의 결을 들어 보세요', 'Listen to the grain of the brushed cymbal'] },
    neon: { id: 'glass-city-1', title: ['네온 레인', 'NEON RAIN'], artist: '루멘 트리오', by: '루멘 트리오', arr: '루멘 트리오', rate: '192 kHz', genre: ['일렉트로닉', 'Electronic'], ask: ['빠르게 쏟아지는 소리가 뭉치지 않고 낱낱이 들리나요', 'Does the fast rain of notes stay separate, or blur?'] },
    radio: { id: 'small-orbit-1', title: ['위성 라디오', 'SATELLITE RADIO'], artist: '모노레일, 서다온', by: '모노레일', arr: '서다온', rate: '96 kHz', genre: ['신스팝', 'Synth-pop'], ask: ['북소리가 시작되고 멈추는 빠르기를 견줘 보세요', 'Compare how quickly the drum starts and stops'] },
    shadow: { id: 'bit-2', title: ['그림자가 머문 자리', 'WHERE THE SHADOW STAYED'], artist: '유신', by: '유신', arr: '유신', rate: '96 kHz', genre: ['발라드', 'Ballad'], ask: ['가장 작은 소리에서 배경이 얼마나 고요한지 들어 보세요', 'At its quietest, how silent is the background?'] },
    garden: { id: 'glass-city-2', title: ['고층의 정원', 'HIGH-RISE GARDEN'], artist: '루멘 트리오', by: '루멘 트리오', arr: '강이든', rate: '192 kHz', genre: ['일렉트로닉', 'Electronic'], ask: ['악기마다 앞뒤로 놓인 거리를 짚어 보세요', 'Point to how near or far each instrument sits'] },
    salt: { id: 'tide-pool-2', title: ['소금 냄새', 'SCENT OF SALT'], artist: '해무', by: '해무', arr: '해무', rate: '192 kHz', genre: ['앰비언트', 'Ambient'], ask: ['가늘게 이어지는 높은 소리가 끝까지 남는지 들어 보세요', 'Does the thin high tone last to the very end?'] },
  };
  const spec = (t) => `FLAC 24bit / ${t.rate}`;
  const credit = (t) => one([`작곡 ${t.by} · 편곡 ${t.arr}`, `Composed by ${t.by} · Arranged by ${t.arr}`]);

  // 자(아래의 눈금)와 머리글에 쓰는 일곱 막입니다.
  const ACTS = [
    { k: 'AWAKENING', s: 'AWAKENING', ko: '깨어남', ks: '깨어남' },
    { k: 'ACT I · SILENCE', s: 'SILENCE', ko: '1막 · 고요', ks: '고요' },
    { k: 'ACT II · DEPTH', s: 'DEPTH', ko: '2막 · 깊이', ks: '깊이' },
    { k: 'ACT III · MEMORY', s: 'MEMORY', ko: '3막 · 기억', ks: '기억' },
    { k: 'ACT IV · DIMENSION', s: 'DIMENSION', ko: '4막 · 차원', ks: '차원' },
    { k: 'ACT V · COSMOS', s: 'COSMOS', ko: '5막 · 우주', ks: '우주' },
    { k: 'RESONANCE', s: 'RESONANCE', ko: '울림', ks: '울림' },
  ];
  // 막마다 로고를 누르면 나오는 한 마디입니다.
  const LINES = [
    { en: 'Before the first note there is a breath. Press play on nothing, and listen to how full it already is', ko: '첫 음이 나기 전에 숨이 있습니다.<br>아무것도 틀지 않은 방이 이미 얼마나 차 있는지 들어 보세요' },
    { en: 'The quietest part of a song is where a recording tells the truth. What was thrown away is missed here first', ko: '노래의 가장 조용한 곳에서 녹음은 솔직해집니다.<br>덜어 낸 것은 여기서 먼저 티가 납니다' },
    { en: 'A room is not painted on a song, it is recorded with it. Sink, and the walls appear one by one', ko: '공간은 노래에 덧칠한 것이 아니라 함께 담긴 것입니다.<br>가라앉을수록 벽이 하나씩 드러납니다' },
    { en: 'We remember songs by where we stood when we heard them. Seven songs are waiting over the water', ko: '우리는 노래를, 들었던 자리로 기억합니다.<br>일곱 곡이 물 위에서 기다립니다' },
    { en: 'Time sliced, loudness stepped, and what was kept. Three measures decide how close a file comes to the air it was', ko: '시간을 자르는 간격, 크기를 나누는 계단, 그리고 남겨 둔 것.<br>이 셋이 파일을 처음의 공기에 얼마나 가깝게 할지 정합니다' },
    { en: 'The last stretch is yours: the file, the player, the wire, the ear. Nothing should be lost on the way', ko: '마지막 길은 듣는 사람의 것입니다.<br>파일에서 귀까지, 가는 길에 잃는 것이 없어야 합니다' },
    { en: 'The sound has already gone. What stays is the one who listened', ko: '소리는 이미 지나갔습니다.<br>남은 것은 들은 사람입니다' },
  ];
  // 왼쪽 아래의 계기판입니다. 지진과 물결은 공개 관측값을 받아 오고, 못 받으면 가상의 값을 씁니다.
  const INPUTS = [
    { en: 'INPUT 01 · EARTH · <b class="sz">12.4 Hz</b>', ko: '입력 01 · 땅의 떨림 · <b class="sz">12.4 Hz</b>' },
    { en: 'INPUT 02 · PULSE · <b class="hp">1.15 Hz</b>', ko: '입력 02 · 맥박 · <b class="hp">1.15 Hz</b>' },
    { en: 'INPUT 03 · OCEAN · <span class="oc"></span><b>52 Hz</b><span class="cb"> WHALE BAND</span>', ko: '입력 03 · 바다 · <span class="oc"></span><b>52 Hz</b><span class="cb"> 고래의 노래</span>' },
    { en: 'INPUT 04 · NOISE FLOOR · 24 BIT −144 dB', ko: '입력 04 · 바닥의 고요 · 24비트 −144 dB' },
  ];
  // 오른쪽 위 「목차」를 열면 나오는 다섯 줄입니다. 셋째·넷째 칸은 작은 글입니다.
  const BUSES = [
    ['TRACKS', '수록곡'],
    ['HOW TO LISTEN', '듣는 법'],
    ['INSIDE A FILE', '파일 속'],
    ['CREDITS', '만든 사람'],
    ['TOUCH A FREQUENCY', '주파수 만져 보기', 'PLAYGROUND', '놀이터'],
  ];
  const FOOT = {
    en: 'GAON LISTENING EVENT<br>Every artist, song and credit here is fictional, and the music is synthesised by code. The comparison files are matched in loudness',
    ko: '가온 청음 행사<br>가수와 곡, 만든 사람은 모두 지어낸 것이고 음악은 코드로 합성했습니다. 견주는 두 소리는 크기를 맞췄습니다',
  };
  const PLAY = {
    en: { t: 'TOUCH A FREQUENCY', p: 'Slide from 20 Hz to 20 kHz and watch the pattern a vibrating plate would draw at that pitch. Most adults stop hearing somewhere between 14 and 17 kHz. Keep the volume low at the top', noise: '', back: '← BACK TO CONTENTS' },
    ko: { t: '주파수 만져 보기', p: '20Hz에서 20kHz까지 밀어 보세요. 그 높이로 떨리는 판 위에 모래가 그리는 무늬가 함께 바뀝니다. 어른은 대개 14~17kHz 어디쯤에서 들리지 않게 됩니다. 높은 쪽에서는 소리를 작게 해 두세요', noise: '', back: '← 목차로' },
  };
  const order = ['light', 'tide', 'bike', 'platform', 'neon', 'radio', 'shadow', 'garden', 'salt'];
  const PAGES = [
    {
      n: 'BUS.01', en: 'TRACKS', ko: '수록곡',
      lead: ['Nine pieces from the GAON demo catalogue, thirty seconds each. Pick a light over the water to compare', 'GAON 데모 카탈로그의 아홉 곡, 30초씩입니다. 물 위의 불빛을 고르면 견줘 들을 수 있습니다'],
      sec: [{ h: 'Side by side', hk: '견줘 듣는 곡', it: order.map((k) => { const t = TRACKS[k]; return [`${t.title[1]}`, `${t.artist} · ${t.genre[1]}`, `${spec(t)} · Composed by ${t.by} · Arranged by ${t.arr}`, `${t.title[0]} · ${t.artist} · ${t.genre[0]} · ${spec(t)} · 작곡 ${t.by} · 편곡 ${t.arr}`]; }) }],
    },
    {
      n: 'BUS.02', en: 'HOW TO LISTEN', ko: '듣는 법',
      quote: ['“Quieter first, then longer”', '“작게, 그리고 오래”'],
      lead: ['The difference between two files is small and lives in the quiet parts. It is fine not to hear it: that is also an answer', '두 파일의 차이는 작고, 조용한 곳에 숨어 있습니다. 들리지 않아도 괜찮습니다. 그것도 하나의 답입니다'],
      sec: [
        { h: 'Before you start', hk: '시작하기 전에', li: [['Use wired headphones if you have them. Bluetooth compresses the sound once more on the way', '유선 이어폰이나 헤드폰이 있으면 쓰세요. 블루투스는 가는 길에 소리를 한 번 더 줄입니다'], ['Set the volume where you can still hear a voice in the room', '곁의 말소리가 들릴 만큼만 소리를 키우세요'], ['Turn off any equaliser or spatial effect in your system', '기기의 음장·이퀄라이저 효과는 꺼 두세요']] },
        { h: 'While comparing', hk: '견주는 동안', li: [['Choose one thing to follow: the end of a reverb, one cymbal, the first touch of a string', '한 가지만 정해 따라가세요. 잔향의 끝, 심벌 하나, 줄을 튕기는 첫 순간'], ['Switch often. The two play in step, so the song never jumps', '자주 바꿔 보세요. 두 소리는 나란히 흐르므로 노래가 건너뛰지 않습니다'], ['Try “Guess” with your eyes closed. Ten in a row is hard even for trained ears', '눈을 감고 「맞혀 보기」를 해 보세요. 열 번을 잇달아 맞히기는 훈련한 귀에도 어렵습니다']] },
      ],
    },
    {
      n: 'BUS.03', en: 'INSIDE A FILE', ko: '파일 속',
      lead: ['What the numbers beside a song mean', '곡 옆에 붙은 숫자가 뜻하는 것'],
      sec: [
        { h: 'The numbers', hk: '숫자들', kv: [['Sample rate', '표본화 주파수', ['How many times a second the wave is measured. 44.1 kHz already covers everything a person can hear; more leaves room for recording and filters', '1초에 물결을 재는 횟수입니다. 44.1kHz면 사람이 듣는 높이를 모두 담고, 그보다 높은 값은 녹음과 필터에 여유를 줍니다']], ['Bit depth', '비트 깊이', ['How finely loudness is stepped. 16 bit leaves about 96 dB between the loudest sound and the noise floor, 24 bit about 144 dB', '소리의 크기를 나누는 촘촘함입니다. 가장 큰 소리와 바닥 잡음 사이가 16비트는 약 96dB, 24비트는 약 144dB입니다']], ['Lossless', '무손실', ['FLAC packs a file the way a zip does. Unpacked, every sample is the same as before', 'FLAC은 집 파일처럼 꾸려 담습니다. 풀면 표본 하나까지 처음과 같습니다']], ['Lossy', '손실', ['AAC and MP3 throw away what the ear is likely to miss. A good encoder at a high rate is very hard to tell apart', 'AAC와 MP3는 귀가 놓칠 만한 것을 덜어 냅니다. 잘 만든 높은 비트레이트는 가려내기 매우 어렵습니다']]] },
        { h: 'In this event', hk: '이 행사에서는', kv: [['Original', '원음', 'FLAC 24bit · 88.2 / 96 / 192 kHz'], ['Everyday', '일반 음질', 'AAC 64 kbps · 44.1 kHz'], ['Loudness', '소리 크기', ['Matched to within 0.1 dB', '0.1dB 안으로 맞춤']], ['Playback', '재생', ['The browser converts both to your device’s rate here. For bit-perfect output, open the song in the GAON player', '여기서는 브라우저가 두 소리를 기기의 출력에 맞춰 바꿔 냅니다. 비트 퍼펙트로 들으려면 GAON 플레이어에서 여세요']]] },
      ],
    },
    {
      n: 'BUS.04', en: 'CREDITS', ko: '만든 사람',
      sec: [
        { h: 'Music', hk: '음악', li: order.map((k) => { const t = TRACKS[k]; return [`${t.title[1]} · ${t.artist} · Composed by ${t.by}, arranged by ${t.arr}`, `${t.title[0]} · ${t.artist} · 작곡 ${t.by}, 편곡 ${t.arr}`]; }) },
        { h: 'Scenes & sound', hk: '장면과 소리', p: ['The scenes, motion and sound design are adapted from bolisound.com by Bo Li with permission. Words, songs and pictures are GAON’s own', '장면과 움직임, 배경 소리는 Bo Li의 bolisound.com을 허락받아 옮겼습니다. 글과 곡, 그림은 GAON의 것입니다'] },
        { h: 'Live readings', hk: '실시간 값', p: ['Earthquakes: USGS · Ocean swell: Open-Meteo', '지진: 미국 지질조사국(USGS) · 물결: Open-Meteo'] },
      ],
    },
  ];
  const MARKS = [{ ko: '목소리', en: 'VOICE', f: 294 }, { ko: '기타', en: 'GUITAR', f: 1175 }, { ko: '심벌', en: 'CYMBAL', f: 4699 }];
  const PROMPTS = {
    sound: { bx: { ar: '↓', en: ['CLICK', 'NEXT SOUND'], ko: ['누르기', '다음 소리'] }, en: '↓ CLICK OR SCROLL · NEXT SOUND', ko: '↓ 누르거나 굴려 다음 소리로', enP: '↓ TAP OR SWIPE UP · NEXT SOUND', koP: '↓ 누르거나 밀어 올려 다음 소리로' },
    next: { bx: { ar: '↓', en: ['CLICK', 'NEXT SCENE'], ko: ['누르기', '다음 장면'] }, en: '↓ CLICK OR SCROLL · NEXT SCENE', ko: '↓ 누르거나 굴려 다음 장면으로', enP: '↓ TAP OR SWIPE UP · NEXT SCENE', koP: '↓ 누르거나 밀어 올려 다음 장면으로' },
    back: { bx: { ar: '↺', en: ['CLICK', 'BACK TO START'], ko: ['누르기', '처음으로'] }, en: '↺ CLICK OR SCROLL · BACK TO START', ko: '↺ 누르거나 굴려 처음으로', enP: '↺ TAP OR SWIPE UP · BACK TO START', koP: '↺ 누르거나 밀어 올려 처음으로' },
    start: { en: 'SCROLL OR CLICK TO BEGIN', ko: '굴리거나 눌러 시작', enP: 'SWIPE UP OR TAP TO BEGIN', koP: '밀어 올리거나 눌러 시작' },
    end: { en: '↓ KEEP SCROLLING · ONWARD', ko: '↓ 계속 굴려 다음으로', enP: '↑ KEEP SWIPING · ONWARD', koP: '↑ 계속 밀어 다음으로' },
    one: { en: '↓ SCROLL DOWN · THE NEXT ROOM', ko: '↓ 굴려 다음 방으로', enP: '↑ SWIPE UP · THE NEXT ROOM', koP: '↑ 밀어 올려 다음 방으로' },
    coda: { en: '↺ SCROLL OR CLICK TO START AGAIN', ko: '↺ 굴리거나 눌러 다시 처음으로', enP: '↺ SWIPE OR TAP TO START AGAIN', koP: '↺ 밀거나 눌러 다시 처음으로' },
  };
  const UI = {
    res: ['공간음', 'ROOM TONE'], off: ['고요', 'SILENT'], menu: ['목차', 'CONTENTS'], ask: ['물어보기', 'ASK'], exit: ['나가기', 'EXIT'],
    probe: ['방위각 · <b class="az">+0°</b> | 도플러 · <b class="dp">+0 Hz</b>', 'AZIMUTH · <b class="az">+0°</b> | DOPPLER · <b class="dp">+0 Hz</b>'],
    swell: ['물결 ', 'SWELL '], crT: ['주파수 공명', 'FREQUENCY RESONANCE'], crP: ['단추를 켜고 막대를 밀어 높이를 바꿔 보세요', 'Switch it on, then slide to change the pitch'], crF: ['주파수', 'Frequency'], crS: ['「공간음」을 켜야 들립니다', 'Turn on Room tone to hear it'],
    lite: [['가벼운 판', `가벼운 판으로 보고 있습니다 · ${STILL ? '움직임 줄이기 설정에' : '이 기기의 그래픽에'} 맞춰 장면을 줄였습니다`, '장면 사이의 긴 이동만 빠지고 곡은 모두 같습니다'], ['Lite version', `You are viewing the lite version · Scenes are reduced ${STILL ? 'to match your reduced-motion setting' : 'for this device’s graphics'}`, 'Only the long flights between scenes are left out. Every song is the same']],
  };
  const THEMES = { en: ['WELCOME', 'THE LIGHT', 'RISING TIDE', 'SEVEN SONGS', 'THREE MEASURES', 'THE WAY HOME', 'THANK YOU'], ko: ['어서 오세요', '빛', '밀물', '일곱 곡', '세 가지 잣대', '귀까지 가는 길', '고맙습니다'] };
  const CREDO = {
    ko: ['듣는 이에게', '소리는 나는 순간 사라지기 시작하고,', '녹음은 그 사라짐을 붙잡아 둔 것입니다', '가온은 붙잡아 둔 것을 덜어 내지 않습니다', '큰 소리보다 또렷한 소리를, 많은 곡보다 온전한 한 곡을,', '그리고 그것을 듣는 시간을 지킵니다'],
    en: ['TO THE LISTENER', 'A sound begins to vanish the moment it is made,', 'and a recording is that vanishing, held still', 'GAON does not take away from what was held', 'Clear before loud, one whole song before many,', 'and the time it takes to hear it'],
  };
  const INTRO = { ti: ['같은 노래, 두 가지 소리', 'ONE SONG, TWO SOUNDS'], fn: ['[ 일반 음질과 원음을 나란히 두고 듣는 방 ]', '[ A ROOM FOR HEARING EVERYDAY AND ORIGINAL SIDE BY SIDE ]'] };
  const KITCHEN = { dish: [['숨 고르기', 'First Breath'], ['고요의 결', 'Grain of Silence'], ['물 아래', 'Under Water'], ['바닷바람', 'Sea Wind'], ['유리 조각', 'Shards of Glass'], ['별 사이', 'Between Stars'], ['남은 울림', 'Afterglow']], a: ['밥 · 바탕', 'Rice · bed'], b: ['반찬 · 알갱이', 'Dishes · grain'], t: ['요리하기', 'COOKING'], close: ['닫기', 'Close'] };
  // 불러오는 동안 한 줄씩 나오는 이야기입니다.
  const WAITING = {
    ko: ['예열하는 동안 몇 가지만 알려 드릴게요', '머리를 똑바로 하고 들으면 좌우가 더 잘 잡힙니다', '소리는 1초에 340미터쯤 갑니다', '물속에서는 그 네 배로 빨라집니다', '두 귀에 닿는 시간의 차이를 뇌는 10마이크로초까지 가려냅니다', '그래서 헤드폰을 쓰면 공간이 더 또렷해집니다', '가장 조용한 방은 영하 24.9데시벨쯤이라고 합니다', '그 방에서는 자기 피가 도는 소리가 들린답니다', '사람이 듣는 가장 높은 소리는 어릴 때 20kHz쯤', '나이가 들면 조금씩 낮아집니다', '24비트의 가장 작은 계단은 분자가 떨리는 소리보다 작습니다', '그러니 남는 것은 여유입니다', '거의 다 왔습니다', '첫 음은 아주 작습니다'],
    en: ['A few things while it warms up', 'Keep your head straight and left and right settle into place', 'Sound travels about 340 metres a second', 'In water it goes four times faster', 'Your brain can tell a 10-microsecond gap between your two ears', 'That is why headphones make a space clearer', 'The quietest room on Earth is about −24.9 dBA', 'In there, people say, you can hear your own blood', 'A child hears up to about 20 kHz', 'With age the ceiling comes down a little at a time', 'The smallest step of 24 bits is quieter than molecules in motion', 'So what is left over is headroom', 'Almost there', 'The first note is a very quiet one'],
  };
  const LOADER = {
    en: { silent: 'If the silent switch is on you may not hear anything', loading: 'TUNING', enterSound: '[ CLICK HERE TO ENTER THE ROOM ]', enterQuiet: 'ENTER WITHOUT SOUND', note: 'The scenes are being prepared. Short pauses are normal', synth: 'The background sound is synthesised live in your browser', heat: 'Graphics-heavy scenes can warm your device', phones: 'Best with wired headphones', prolog: 'Before the first note, a breath…', warn: 'This event contains flashing light', cred: 'GAON Listening Event', lite: 'Can’t see the 3D? Listen from the list', liteBig: 'This device can’t show 3D · Listen from the list', follow: 'A single light has led me here<br>follow it', eyes: 'Close your eyes<br>and the room grows wider', hint: 'TAP HERE TO ENTER THE ROOM', egg: '' },
    ko: { silent: '무음 스위치가 켜져 있으면 들리지 않을 수 있습니다', loading: '조율', enterSound: '[ 여기를 눌러 들어가기 ]', enterQuiet: '소리 없이 들어가기', note: '장면을 준비하고 있습니다. 잠깐 멈추는 것은 정상입니다', synth: '배경 소리는 지금 이 브라우저에서 바로 합성합니다', heat: '그래픽을 많이 써서 기기가 따뜻해질 수 있습니다', phones: '유선 이어폰이나 헤드폰으로 들으면 가장 좋습니다', prolog: '첫 음이 나기 전, 숨 하나…', warn: '번쩍이는 빛이 나옵니다', cred: '가온 청음 행사', lite: '3D가 보이지 않나요? 목록에서 듣기', liteBig: '이 기기에서는 3D를 볼 수 없습니다 · 목록에서 듣기', follow: '한 줄기 빛이 여기까지 데려왔습니다<br>따라가 보세요', eyes: '눈을 감으면<br>방이 더 넓어집니다', hint: '여기를 눌러 들어가기', egg: '' },
  };
  // 해변의 여덟 불빛입니다. 일곱은 곡이고 하나는 듣는 법입니다.
  const signs = () => {
    const T = (k, x) => ({ t: one(TRACKS[k].title), role: TRACKS[k].artist, gold: 1, track: k, ...x });
    const cap = (k) => one([`${TRACKS[k].genre[0]} · FLAC 24bit / ${TRACKS[k].rate}`, `${TRACKS[k].genre[1].toUpperCase()} · FLAC 24BIT / ${TRACKS[k].rate}`]);
    return [
      T('bike', { multi: [[one(['형식', 'FORMAT']), 'FLAC'], [one(['비트 깊이', 'BIT DEPTH']), '24 BIT'], [one(['표본화 주파수', 'SAMPLE RATE']), '88.2 kHz'], [one(['장르', 'GENRE']), one(['포크', 'FOLK'])]], sub: one(['종이 달', 'PAPER MOON']), v: 'w03' }),
      T('platform', { logo: 'film/north.png', logoY: 0, logoH: 336, cap: cap('platform'), capY: 366, tY: 426, tF: 80, sY: 488, v: 'w04' }),
      T('neon', { logo: 'film/neon.png', logoY: 40, logoH: 250, cap: cap('neon'), capY: 340, v: 'w05' }),
      T('radio', { logo: 'film/orbit.png', logoY: 14, logoH: 280, cap: cap('radio'), capY: 340, v: 'w06' }),
      T('shadow', { org: 'FLAC 24BIT / 96 kHz', aw: 'THE LIGHT', sub: one(['발라드', 'BALLAD']), laurel: 0, v: 'w07' }),
      { t: one(['듣는 법', 'HOW TO LISTEN']), badge: 'A / B', cap: one(['작게, 그리고 오래', 'QUIETER FIRST, THEN LONGER']), capY: 352, tY: 428, tF: 84, sY: 490, role: one(['가온 청음 행사', 'GAON LISTENING']), gold: 1, v: null },
      T('garden', { logo: 'film/garden.png', logoY: 110, logoH: 118, cap: cap('garden'), capY: 320, v: 'w08' }),
      T('salt', { logo: 'film/salt.png', logoY: 96, logoH: 96, cap: cap('salt'), capY: 262, tY: 360, tF: 84, sY: 430, v: 'w09' }),
    ];
  };
  // 불빛을 눌렀을 때 옆에 나오는 설명입니다.
  const notes = () =>
    signs().map((s) => {
      if (!s.track) {
        const p = PAGES[1];
        return { role: one(['가온 청음 행사', 'GAON LISTENING EVENT']), aw: one([p.quote[1], p.quote[0]]), p: one([p.lead[1], p.lead[0]]), list: p.sec.flatMap((x) => x.li.map((l) => one([l[1], l[0]]))).slice(0, 5), meta: one(['안내', 'GUIDE']) };
      }
      const t = TRACKS[s.track];
      return { role: t.artist, aw: spec(t), p: one(t.ask), list: [credit(t), one(['두 소리는 크기를 맞췄고 나란히 흐릅니다', 'Both are matched in loudness and play in step'])], watch: s.track, meta: one([`${t.genre[0]} · 30초`, `${t.genre[1]} · 30 seconds`]) };
    });
  const FILM = { hint: ['굴려서 다음 불빛으로', 'SCROLL TO THE NEXT LIGHT'], watch: ['견줘 듣기', 'COMPARE'], close: ['닫기', 'Close'] };
  // 차원 장면의 세 가지 잣대입니다.
  const measures = () => ({
    NM: [one(['표본화 주파수', 'SAMPLE RATE']), one(['비트 깊이', 'BIT DEPTH']), one(['덜어 낸 것', 'WHAT WAS LEFT OUT'])],
    SUP: ['', '', ''],
    KD: [one(['시간을 자르는 간격', 'SLICES OF TIME']), one(['크기를 나누는 계단', 'STEPS OF LOUDNESS']), one(['손실과 무손실', 'LOSSY · LOSSLESS'])],
    RL: [one(['44.1 · 88.2 · 96 · 192 kHz', '44.1 · 88.2 · 96 · 192 kHz']), one(['16비트 96dB · 24비트 144dB', '16 BIT 96 dB · 24 BIT 144 dB']), one(['AAC 64kbps · FLAC', 'AAC 64 KBPS · FLAC'])],
    RF: [one(['1초에 몇 번 재는가', 'HOW OFTEN THE WAVE IS MEASURED']), one(['얼마나 촘촘히 나누는가', 'HOW FINELY LOUDNESS IS STEPPED']), one(['무엇을 남기고 무엇을 버리는가', 'WHAT IS KEPT AND WHAT IS THROWN AWAY'])],
    TX: [
      one(['소리는 이어진 물결이지만 파일은 점으로 적습니다. 1초에 44,100번이면 사람이 듣는 높이를 모두 담습니다. 88.2kHz와 192kHz로 적은 곡은 점이 더 촘촘해서, 녹음하고 다듬고 되돌리는 동안 높은 소리를 깎는 필터를 느긋하게 쓸 수 있습니다 ♪', 'Sound is one unbroken wave, but a file writes it down as points. 44,100 points a second already hold every pitch a person can hear. Songs kept at 88.2 or 192 kHz have points to spare, so the filters used while recording and playing back can work gently ♪']),
      one(['점마다 크기를 적는 눈금이 비트입니다. 16비트는 65,536칸, 24비트는 1,677만 칸입니다. 칸이 촘촘할수록 바닥의 잡음이 낮아져, 가장 작은 소리와 사라져 가는 잔향이 묻히지 않습니다 [−144 dB]', 'Bits are the marks on the ruler that measures each point. 16 bits give 65,536 marks, 24 bits give 16.7 million. The finer the ruler, the lower the noise floor, and the quietest notes and fading echoes stay above it [−144 dB]']),
      one(['일반 음질은 귀가 놓칠 만한 것을 골라 버려 크기를 열 배 넘게 줄입니다. 무손실은 하나도 버리지 않고 꾸려 담기만 합니다. 버린 것은 심벌의 끝, 넓게 퍼진 울림, 조용한 곳의 결에서 먼저 드러납니다', 'Everyday quality chooses what the ear may miss and throws it away, making the file more than ten times smaller. Lossless throws nothing away, it only packs. What is gone shows first at the edge of a cymbal, in a wide echo, in the grain of a quiet passage']),
    ],
    AW: [one(['「느린 자전거」는 88.2kHz, 「네온 레인」은 192kHz', 'SLOW BICYCLE is 88.2 kHz, NEON RAIN is 192 kHz']), one(['아홉 곡 모두 24비트', 'All nine songs are 24 bit']), one(['두 소리는 크기를 맞춰 두었습니다', 'Both are matched in loudness'])],
    LT: [one(['네온 레인으로 견주기 →', 'HEAR IT IN NEON RAIN →']), one(['그림자가 머문 자리로 견주기 →', 'HEAR IT IN WHERE THE SHADOW STAYED →']), one(['눈 내리는 플랫폼으로 견주기 →', 'HEAR IT IN SNOWY PLATFORM →'])],
    CTA: [one(['눌러서 열기 →', 'CLICK TO OPEN →']), one(['눌러서 열기 →', 'CLICK TO OPEN →']), one(['눌러서 열기 →', 'CLICK TO OPEN →'])],
    TAP2: one(['한 번 더 눌러 열기 →', 'TAP AGAIN TO OPEN →']),
    LK: ['neon', 'shadow', 'platform'],
    LG: [['wave', 'pcm'], ['hires'], ['aac', 'flac']],
  });
  // 구름 장면의 네 가지입니다. 파일에서 귀까지 가는 길에 GAON이 하는 일입니다.
  const clouds = () => ({
    ti: [one(['비트 퍼펙트', 'BIT PERFECT']), one(['빈틈없이 이어 듣기', 'GAPLESS']), one(['내 FLAC', 'YOUR OWN FLAC']), one(['오프라인 저장', 'OFFLINE'])],
    st: [one(['PC 앱 · WINDOWS · MACOS', 'DESKTOP APP · WINDOWS · MACOS']), one(['모든 기기', 'EVERY DEVICE']), one(['모든 기기', 'EVERY DEVICE']), one(['모든 기기', 'EVERY DEVICE'])],
    d: [
      [one(['파일의 표본을 하나도 바꾸지 않고', 'Samples go from the file to your DAC']), one(['소리 장치까지 그대로 보냅니다', 'without a single one being changed'])],
      [one(['곡과 곡 사이에 틈이 없습니다', 'No silence is added between songs,']), one(['공연과 이어진 앨범이 끊기지 않습니다', 'so live sets and joined albums stay whole'])],
      [one(['가지고 있는 FLAC을 가져와 함께 듣습니다', 'Bring the FLAC files you already own']), one(['폴더에 넣어 두기만 해도 됩니다', 'or just drop them in the music folder'])],
      [one(['원음 그대로 기기에 담아 두고', 'Keep the original on your device']), one(['인터넷이 없는 곳에서도 듣습니다', 'and listen where there is no network'])],
    ],
    p: [
      [one(['파일의 표본을 바꾸지 않고', 'Samples reach your DAC']), one(['소리 장치까지 보냅니다', 'without being changed'])],
      [one(['곡 사이에 틈이 없어', 'No silence is added']), one(['공연이 끊기지 않습니다', 'between songs'])],
      [one(['가지고 있는 FLAC을', 'Bring the FLAC files']), one(['가져와 함께 듣습니다', 'you already own'])],
      [one(['원음 그대로 담아 두고', 'Keep the original and']), one(['인터넷 없이 듣습니다', 'listen without a network'])],
    ],
    short: one(['PC 앱', 'DESKTOP APP']),
    labels: [one(['표본 그대로', 'SAMPLE FOR SAMPLE']), one(['파일 → 재생기 → 장치', 'FILE → PLAYER → DEVICE'])],
    note: [one(['PC 앱에서', 'IN THE DESKTOP APP']), one(['설정의 출력에서 켭니다', 'Turn it on under Output in Settings'])],
    back: [one(['← 눌러서 돌아가기', '← CLICK TO RETURN']), one(['← 눌러서 돌아가기', '← TAP TO RETURN'])],
  });
  // 눈과 바다 장면입니다.
  const EYE = { track: 'light', title: ['빛', 'THE LIGHT'], role: ['유신 · 발라드', '유신 · Ballad'], awards: [[['24비트 / 96kHz 원음', 'Original in 24 bit / 96 kHz']], [['일반 음질과 나란히 견줘 듣기', 'Side by side with everyday quality']]], view: ['견줘 듣기', 'Compare'] };
  const SEA = { track: 'tide', title: ['밀물', 'RISING<br>TIDE'], role: ['해무 · 앰비언트', '해무 · Ambient'], note: ['24비트 / 192kHz · 좌우로 번지는 물결', '24 bit / 192 kHz · a swell from side to side'], go: ['견줘 듣기', 'Compare the two'] };

  // 물어보기 창의 답입니다. 이 표에서만 찾고 밖으로 보내지 않습니다.
  const FAQ = [
    { k: '비트 퍼펙트 bitperfect bit perfect 장치 dac', a: ['비트 퍼펙트는 파일의 표본을 하나도 바꾸지 않고 소리 장치로 보내는 것입니다. 이 행사는 브라우저가 소리를 바꿔 내므로 비트 퍼펙트가 아닙니다. GAON PC 앱의 설정에서 켤 수 있습니다', 'Bit-perfect means every sample reaches your device unchanged. This event is not bit-perfect, because the browser converts the sound. You can turn it on in the GAON desktop app'] },
    { k: 'flac 플랙 무손실 lossless 원음 original', a: ['FLAC은 소리를 하나도 버리지 않고 꾸려 담는 형식입니다. 풀면 녹음한 그대로입니다', 'FLAC packs sound without throwing anything away. Unpacked, it is exactly what was recorded'] },
    { k: 'aac mp3 손실 lossy 일반 음질 everyday 압축', a: ['일반 음질은 64kbps AAC입니다. 차이를 알아차리기 쉽도록 흔히 쓰는 값보다 낮게 잡았습니다. 256kbps쯤 되면 가려내기 매우 어렵습니다', 'Everyday quality here is 64 kbps AAC, lower than usual so the difference is easier to notice. Around 256 kbps it becomes very hard to tell'] },
    { k: '차이 안 들 들려 모르겠 difference hear tell same 똑같', a: ['괜찮습니다. 차이는 작고, 기기와 나이와 곁의 소음에 따라 들리지 않을 수 있습니다. 유선 헤드폰으로 잔향의 끝만 따라가 보세요', 'That is fine. The difference is small, and the device, age and noise around you all matter. With wired headphones, try following only the end of the reverb'] },
    { k: '헤드폰 이어폰 headphone earphone 블루투스 bluetooth 무선 wireless', a: ['유선이 좋습니다. 블루투스는 보내기 전에 소리를 한 번 더 줄여서 두 소리의 차이가 작아집니다', 'Wired is best. Bluetooth compresses the sound again before sending it, so the two become more alike'] },
    { k: '샘플 표본 주파수 sample rate khz 192 96 88', a: ['표본화 주파수는 1초에 소리를 재는 횟수입니다. 44.1kHz면 사람이 듣는 높이를 모두 담습니다', 'The sample rate is how many times a second the sound is measured. 44.1 kHz already covers everything people can hear'] },
    { k: '비트 깊이 bit depth 24 16', a: ['비트 깊이는 크기를 나누는 촘촘함입니다. 24비트는 바닥 잡음이 약 −144dB로 낮아 조용한 소리가 묻히지 않습니다', 'Bit depth is how finely loudness is stepped. With 24 bits the noise floor is about −144 dB, so quiet sounds stay clear'] },
    { k: '크기 볼륨 loud volume 소리 맞춤', a: ['두 소리의 크기는 0.1dB 안으로 맞췄습니다. 조금만 커도 더 좋게 들리기 때문입니다', 'The two are matched to within 0.1 dB, because even slightly louder sounds better'] },
    { k: '누가 만든 가수 작곡 who made artist 저작권 copyright 곡 음악 music song', a: ['가수와 곡은 지어낸 것이고 음악은 코드로 합성했습니다. 만든 사람은 「목차」의 「만든 사람」에 있습니다', 'The artists and songs are fictional and the music is synthesised by code. See Credits under Contents'] },
    { k: '장면 그래픽 느려 slow 3d 렉 lag 목록 list', a: ['장면이 무거우면 「나가기」를 눌러 목록에서 들으세요. 같은 곡을 같은 방법으로 견줄 수 있습니다', 'If the scenes are heavy, press Exit and listen from the list. The songs and the comparison are the same'] },
    { k: '나가 끝 exit leave quit 돌아', a: ['왼쪽 위의 「나가기」를 누르면 GAON으로 돌아갑니다. 듣던 곡은 이어집니다', 'Press Exit at the top left to go back to GAON. The song you were playing continues'] },
  ];
  const ASKUI = {
    en: { ph: 'Ask about sound', send: 'SEND', note: 'Answers come from this page only', hello: 'Ask about the two files, headphones, or the numbers beside a song', fb: 'I don’t have an answer for that here. Try “FLAC”, “headphones” or “bit depth”', title: 'ASK GAON' },
    ko: { ph: '소리에 대해 물어보세요', send: '보내기', note: '이 화면 안에서만 답을 찾습니다', hello: '두 파일의 차이, 헤드폰, 곡 옆의 숫자에 대해 물어보세요', fb: '여기에는 답이 없습니다. 「FLAC」, 「헤드폰」, 「비트 깊이」처럼 물어보세요', title: '가온에게 물어보기' },
  };
  /** 물음에 든 낱말이 가장 많이 맞는 답을 고릅니다. */
  const answer = (q) => {
    const words = q.toLowerCase().replace(/[^\p{L}\p{N}.\s]/gu, ' ').split(/\s+/).filter((w) => w.length > 1);
    let best = null;
    for (const f of FAQ) {
      const keys = f.k.split(' ');
      const score = words.reduce((n, w) => n + (keys.some((k) => w.startsWith(k) || (k.length > 1 && w.includes(k))) ? 1 : 0), 0);
      if (score && (!best || score > best.score)) best = { score, a: f.a };
    }
    return best ? one(best.a) : ASKUI[G.lang].fb;
  };

  // 불러오는 화면의 글 표입니다. 쓰지 않는 칸은 빈 글로 답합니다.
  const filled = (o) => new Proxy(o, { get: (t, k) => t[k] ?? '' });
  const T = { en: filled(LOADER.en), ko: filled(LOADER.ko) };
  const LITE = { en: UI.lite[1], ko: UI.lite[0] };
  const CREDO_BODY = { en: CREDO.en.slice(1), ko: CREDO.ko.slice(1) };
  const eye = () => ({ i: 1, n: 9, track: EYE.track, title: one(EYE.title), titleKo: EYE.title[0], role: EYE.role[1], roleKo: EYE.role[0], awards: EYE.awards.map((a, i) => ({ img: G.url(['A/hires.png', 'A/ab.png'][i]), text: a[0][1], textKo: a[0][0] })) });
  const sea = () => ({ i: 2, n: 9, track: SEA.track, title: SEA.title[1], titleKo: SEA.title[0], role: SEA.role[1], roleKo: SEA.role[0], note: SEA.note[1], noteKo: SEA.note[0], link: '#', go: SEA.go[1], goKo: SEA.go[0] });

  G.content = { T, LITE, CREDO_BODY, eye, sea, TRACKS, ACTS, LINES, INPUTS, BUSES, FOOT, PLAY, PAGES, MARKS, PROMPTS, UI, THEMES, CREDO, INTRO, KITCHEN, WAITING, LOADER, FILM, EYE, SEA, ASKUI, signs, notes, measures, clouds, answer, one, spec, credit, order };
})();
