import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

describe('Vite migration, security remediation & static SEO', () => {
  const root = process.cwd();

  it('removes react-scripts and webpack-dev-middleware from lockfile', () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
    const lock = fs.readFileSync(path.join(root, 'package-lock.json'), 'utf8');
    expect(pkg.dependencies?.['react-scripts']).toBeUndefined();
    expect(pkg.devDependencies?.['react-scripts']).toBeUndefined();
    expect(lock).not.toContain('"webpack-dev-middleware"');
  });

  it('preserves Hebrew RTL, static JSON-LD, Fonts, and resolves all %PUBLIC_URL% placeholders in root index.html', () => {
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    expect(html).toContain('lang="he" dir="rtl"');
    expect(html).not.toContain('%PUBLIC_URL%');
    expect(html).toContain('"@type": ["LocalBusiness", "MedicalOrganization"]');
    expect(html).toContain('https://www.top-tech-lab.net');
    expect(html).toContain('Rubik');
    expect(html).toContain('Noto+Sans+Hebrew');
    expect(html).toContain('Material+Symbols+Outlined');
  });

  it('includes optimized hero-lab.webp under 250KB and preserves public SEO files', () => {
    const heroStat = fs.statSync(path.join(root, 'public/images/hero-lab.webp'));
    expect(heroStat.size).toBeGreaterThan(5_000);
    expect(heroStat.size).toBeLessThan(250_000);
    for (const file of ['CNAME', 'robots.txt', 'sitemap.xml', 'llms.txt']) {
      expect(fs.existsSync(path.join(root, 'public', file))).toBe(true);
    }
  });
});
