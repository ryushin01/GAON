import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

// GitHub Pages는 응답 헤더를 정할 수 없어 HTML 메타로 넣을 수 있는 보안 정책(CSP·referrer)만 넣습니다(SECURITY.md).
const PAGES = ['public/index.html', 'admin/index.html'];

/** 메타 CSP를 지시어 이름 → 값 목록으로 나눕니다. 없으면 빈 Map입니다. */
function cspOf(html: string) {
  const content = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/)?.[1] ?? '';
  return new Map(
    content
      .split(';')
      .map((part) => part.trim().split(/\s+/))
      .filter(([name]) => name)
      .map(([name, ...values]) => [name, values]),
  );
}

describe.each(PAGES)('보안 메타 (%s)', (file) => {
  const html = readFileSync(file, 'utf8');
  const csp = cspOf(html);

  it('CSP 메타가 다른 메타·스크립트보다 먼저 와서 문서 전체에 걸린다', () => {
    const at = html.indexOf('http-equiv="Content-Security-Policy"');
    expect(at).toBeGreaterThan(-1);
    expect(at).toBeLessThan(html.indexOf('<script'));
    expect(at).toBeLessThan(html.indexOf('<link'));
  });

  it('스크립트는 앱 파일만, 플러그인·base·외부 출처 기본값은 막는다', () => {
    expect(csp.get('default-src')).toEqual(["'self'"]);
    expect(csp.get('script-src')?.[0]).toBe("'self'");
    expect(csp.get('script-src')).not.toContain("'unsafe-inline'");
    expect(csp.get('script-src')).not.toContain("'unsafe-eval'");
    expect(csp.get('object-src')).toEqual(["'none'"]);
    expect(csp.get('base-uri')).toEqual(["'self'"]);
  });

  it('메타로는 효과가 없는 frame-ancestors를 넣지 않는다', () => {
    expect(csp.has('frame-ancestors')).toBe(false);
  });

  it('다른 사이트로 갈 때 주소의 경로를 넘기지 않는다', () => {
    expect(html).toContain('<meta name="referrer" content="strict-origin-when-cross-origin" />');
  });
});

describe('웹 앱 테마 스크립트 (public/index.html)', () => {
  it('인라인 스크립트의 SHA-256 해시가 CSP script-src에 있어 실행된다', () => {
    const html = readFileSync('public/index.html', 'utf8');
    // JSON-LD 같은 데이터 블록은 실행하지 않으므로 해시가 필요 없습니다.
    // HTML 태그 이름은 대소문자를 가리지 않고 닫는 태그 끝에 공백이 올 수 있어 둘 다 받아들입니다(CodeQL js/bad-tag-filter).
    const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script[^>]*>/gi)].map(([, code]) => code);
    expect(inline).toHaveLength(1);
    // 브라우저는 줄바꿈을 LF로 맞춘 뒤 해시를 비교합니다(Windows의 CRLF 체크아웃에서도 같게, electron/main.cjs와 같은 규칙).
    const hash = `'sha256-${createHash('sha256').update(inline[0].replace(/\r\n?/g, '\n')).digest('base64')}'`;
    expect(cspOf(html).get('script-src')).toContain(hash);
  });
});
