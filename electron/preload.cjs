// preload 스크립트입니다. 화면이 뜨기 전에 실행되어, 메인 프로세스의 기능 가운데 꼭 필요한 것만 화면(window)에 내줍니다.
// contextBridge로 내준 함수만 화면에서 부를 수 있어, 화면의 코드가 Node.js나 파일에 직접 닿지 못합니다.

const { contextBridge, ipcRenderer } = require('electron');

// 재생기 실행 파일이 있을 때만 window.gaonAudio를 내줍니다. 화면은 이것이 있는지로 독점 출력을 쓸 수 있는지 압니다.
if (ipcRenderer.sendSync('audio:available')) {
  contextBridge.exposeInMainWorld('gaonAudio', {
    // invoke는 답(Promise)을 기다리는 호출이고, send는 보내기만 하는 호출입니다.
    prepareUrl: (url) => ipcRenderer.invoke('audio:prepareUrl', url),
    prepareBytes: (bytes) => ipcRenderer.invoke('audio:prepareBytes', bytes),
    load: (name) => ipcRenderer.send('audio:load', name),
    next: (name) => ipcRenderer.send('audio:next', name ?? null),
    play: () => ipcRenderer.send('audio:command', 'play'),
    pause: () => ipcRenderer.send('audio:command', 'pause'),
    stop: () => ipcRenderer.send('audio:command', 'stop'),
    seek: (seconds) => ipcRenderer.send('audio:seek', seconds),
    volume: (gain) => ipcRenderer.send('audio:volume', gain),
    // 재생기의 이벤트를 듣습니다. 구독을 끊는 함수를 돌려줍니다.
    onEvent: (listener) => {
      const handler = (_event, value) => listener(value);
      ipcRenderer.on('audio:event', handler);
      return () => ipcRenderer.removeListener('audio:event', handler);
    },
  });
}

// 소셜 로그인은 시스템 브라우저에서 하고, 앱으로 돌아온 주소를 받습니다. 화면은 이것이 있는지로 PC 앱인지 압니다.
contextBridge.exposeInMainWorld('gaonAuth', {
  signIn: (url) => ipcRenderer.invoke('auth:signIn', url),
});

// 음악 폴더입니다. 화면은 폴더 경로나 파일을 직접 고르지 못하고, 메인 프로세스가 훑은 곡만 알림으로 받습니다.
contextBridge.exposeInMainWorld('gaonFolder', {
  start: () => ipcRenderer.send('folder:start'),
  choose: () => ipcRenderer.invoke('folder:choose'),
  reset: () => ipcRenderer.invoke('folder:reset'),
  open: () => ipcRenderer.invoke('folder:open'),
  identify: (head, size) => ipcRenderer.invoke('folder:identify', head, size),
  saveLyrics: (id, text) => ipcRenderer.invoke('folder:saveLyrics', id, text),
  // 구독을 끊는 함수를 돌려줍니다.
  onUpdate: (listener) => {
    const handler = (_event, update) => listener(update);
    ipcRenderer.on('folder:update', handler);
    return () => ipcRenderer.removeListener('folder:update', handler);
  },
});

// 밖에서 온 재생 요청입니다. 정해 둔 네 낱말만 넘깁니다. 화면이 듣기 시작하면 메인 프로세스에 준비됐다고 알립니다.
const PLAYER_COMMANDS = new Set(['play', 'pause', 'next', 'previous']);
contextBridge.exposeInMainWorld('gaonPlayer', {
  onCommand: (listener) => {
    const handler = (_event, command) => {
      if (PLAYER_COMMANDS.has(command)) listener(command);
    };
    ipcRenderer.on('player:command', handler);
    ipcRenderer.send('player:ready');
    return () => ipcRenderer.removeListener('player:command', handler);
  },
});

// 작은 창(미니 재생기)을 켜고 끕니다. 창의 크기와 자리는 메인 프로세스가 정하고, 화면은 켤지 끌지만 말합니다.
contextBridge.exposeInMainWorld('gaonWindow', { mini: (on) => ipcRenderer.send('window:mini', on === true) });
