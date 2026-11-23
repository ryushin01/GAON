import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BASE = 'https://ryushin01.github.io/GAON/';
const html = readFileSync('public/index.html', 'utf8');

describe('검색·공유용 메타 (public/index.html)', () => {
  it('한국어 문서이고 제목·설명·canonical이 있다', () => {
    expect(html).toContain('<html lang="ko">');
    expect(html).toMatch(/<title>[^<]*GAON[^<]*<\/title>/);
    expect(html).toMatch(/<meta name="description" content="[^"]{30,}"/);
    expect(html).toContain(`<link rel="canonical" href="${BASE}" />`);
  });

  it('Open Graph와 트위터 카드가 절대 주소로 있다', () => {
    for (const property of ['og:title', 'og:description', 'og:type', 'og:url', 'og:image']) {
      expect(html).toMatch(new RegExp(`<meta property="${property}" content="[^"]+"`));
    }
    expect(html).toContain(`<meta property="og:image" content="${BASE}og-image.png" />`);
    expect(html).toContain('<meta name="twitter:card" content="summary_large_image" />');
  });

  it('스크립트가 꺼져도 읽히는 안내가 있다', () => {
    expect(html).toMatch(/<noscript>[\s\S]*Hi-Res FLAC[\s\S]*<\/noscript>/);
  });

  it('JSON-LD에 WebSite와 SoftwareApplication이 있다', () => {
    const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    const data = JSON.parse(match?.[1] ?? '{}');
    const types = data['@graph'].map((node: { '@type': string }) => node['@type']);
    expect(types).toEqual(['WebSite', 'SoftwareApplication']);
    for (const node of data['@graph']) {
      expect(node).toMatchObject({ name: 'GAON', url: BASE, inLanguage: 'ko' });
      expect(node.description).toBeTruthy();
    }
  });
});

describe('SEO 산출물 제너레이터 (scripts/generate-seo.py)', () => {
  it('sitemap.xml은 절대 주소만 담고 og-image.png는 1200x630 PNG이다', () => {
    const out = mkdtempSync(join(tmpdir(), 'gaon-seo-'));
    writeFileSync(join(out, 'privacy.html'), '<html></html>');
    execFileSync(process.env.PYTHON ?? 'python3', ['scripts/generate-seo.py', out], { encoding: 'utf8' });

    const locs = [...readFileSync(join(out, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs).toEqual([BASE, `${BASE}privacy.html`]);

    expect(existsSync(join(out, 'og-image.png'))).toBe(true);
    const png = readFileSync(join(out, 'og-image.png'));
    expect(png.subarray(1, 4).toString()).toBe('PNG');
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
  });
});
