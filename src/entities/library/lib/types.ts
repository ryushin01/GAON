// 사용자가 고른 파일을 가리키는 값입니다. 앱은 uri(파일 경로)로, 웹은 file(브라우저의 File 객체)로 읽습니다.

export type LocalFileRef = { uri: string; name: string; file?: File };
