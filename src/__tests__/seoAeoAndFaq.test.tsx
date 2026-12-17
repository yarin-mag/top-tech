import fs from 'node:fs';
import path from 'node:path';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FaqSection from '../components/FaqSection';
import { faqItems } from '../data/constants';
import { render as renderSsr } from '../entry-server';

describe('SEO, AEO (FAQ + Crawlers + B2C/B2B) & Build-Time SSG Pre-rendering', () => {
  const root = process.cwd();

  it('renders FaqSection covering singular "תותבת שיניים חדשה" and plural "תותבות שיניים" with semantic details/summary', () => {
    const { container } = render(<FaqSection />);
    expect(
      screen.getByRole('heading', { level: 2, name: /שאלות נפוצות על תותבות שיניים/ })
    ).toBeInTheDocument();

    const detailsElements = container.querySelectorAll('details');
    expect(detailsElements.length).toBe(faqItems.length);
    expect(faqItems.length).toBeGreaterThanOrEqual(5);

    const fullText = container.textContent ?? '';
    expect(fullText).toContain('תותבת שיניים חדשה');
    expect(fullText).toContain('תותבות שיניים');
    expect(fullText).toContain('למטופלים פרטיים ולמרפאות שיניים');
  });

  it('keeps FAQPage JSON-LD in index.html aligned with faqItems and serves both direct patients and clinics', () => {
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    expect(html).toContain('למטופלים פרטיים ולמרפאות שיניים');
    expect(html).toContain('"@type": "FAQPage"');

    for (const item of faqItems) {
      expect(html).toContain(item.question);
    }
  });

  it('allows OAI-SearchBot, ClaudeBot, Google-Extended in robots.txt, updates llms.txt & sitemap.xml', () => {
    const robots = fs.readFileSync(path.join(root, 'public/robots.txt'), 'utf8');
    expect(robots).toContain('OAI-SearchBot');
    expect(robots).toContain('ClaudeBot');
    expect(robots).toContain('Google-Extended');

    const llms = fs.readFileSync(path.join(root, 'public/llms.txt'), 'utf8');
    expect(llms).toContain('מחפש תותבת שיניים חדשה');
    expect(llms).toContain('למטופלים פרטיים ולמרפאות שיניים');

    const sitemap = fs.readFileSync(path.join(root, 'public/sitemap.xml'), 'utf8');
    expect(sitemap).toContain('<lastmod>2026-12-17</lastmod>');
  });

  it('renders full static Hebrew HTML via entry-server SSR for non-JS AI crawlers without turnaround chips', () => {
    const ssrHtml = renderSsr();
    expect(ssrHtml).toContain('החיוך שלך הוא המומחיות שלנו');
    expect(ssrHtml).toContain('שאלות נפוצות על תותבות שיניים');
    expect(ssrHtml).toContain('תותבת שיניים חדשה');
    expect(ssrHtml).not.toContain('>באותו היום<');
    expect(ssrHtml).not.toContain('>תוך חצי שעה<');
    expect(ssrHtml).not.toContain('>במקום<');
  });
});
