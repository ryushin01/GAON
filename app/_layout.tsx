// Expo Router는 app/ 폴더의 파일 이름을 주소로 씁니다. `_layout.tsx`는 주소가 아니라 그 폴더의 화면들을 감싸는 틀입니다.
// 이 파일은 일부러 한 줄입니다. 실제 코드는 FSD 층(src/_app)에 두고, 여기서는 "어느 주소에 무엇을 보여 줄지"만 연결합니다.
// default로 내보낸 것이 틀, ErrorBoundary라는 이름으로 내보낸 것이 화면을 그리다 오류가 났을 때의 대체 화면입니다.

export { RootLayout as default, RouteError as ErrorBoundary } from '@/_app';
