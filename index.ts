// 앱이 켜질 때 가장 먼저 실행되는 파일입니다(package.json의 "main").
// import는 위에서 아래로 차례대로 실행되므로, 이 세 줄의 "순서"가 곧 앱의 시작 순서입니다.

// 1) 스타일 설정: 테마(라이트·다크)와 화면 너비 구간을 Unistyles에 알려 줍니다.
//    화면 코드가 StyleSheet.create를 부르기 전에 끝나 있어야 해서 맨 위에 둡니다.
import './src/shared/config/unistyles';
// 2) 카탈로그 미리 받기: 라우터가 화면 코드를 준비하는 동안 네트워크 요청을 먼저 보내 둡니다.
//    기다리는 시간을 겹쳐 쓰는 것이라 홈의 첫 디스크가 그만큼 빨리 나옵니다.
import './src/_app/prefetch';
// 3) 라우터 시작: app/ 폴더의 파일을 주소로 바꿔 화면을 그리기 시작합니다.
import 'expo-router/entry';
