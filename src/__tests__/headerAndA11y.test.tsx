import { useState } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import AccessibilityToolbar from '../components/AccessibilityToolbar';
import Header from '../components/Header';

function HeaderHarness() {
  const [isA11yOpen, setIsA11yOpen] = useState(false);
  return (
    <>
      <AccessibilityToolbar isOpen={isA11yOpen} />
      <Header isA11yOpen={isA11yOpen} onToggleA11y={() => setIsA11yOpen((v) => !v)} />
    </>
  );
}

describe('Header & AccessibilityToolbar', () => {
  beforeEach(() => {
    document.documentElement.className = '';
    try {
      window.localStorage.clear();
    } catch {
      // ignore
    }
    vi.restoreAllMocks();
  });

  it('toggles accessibility toolbar visibility and aria-expanded from header button', () => {
    render(<HeaderHarness />);
    const toggleBtn = screen.getByRole('button', { name: 'פתח תפריט נגישות' });
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('region', { name: 'אפשרויות נגישות' })).not.toBeInTheDocument();

    fireEvent.click(toggleBtn);
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('region', { name: 'אפשרויות נגישות' })).toBeVisible();
  });

  it('toggles large text, high contrast (dark), link highlight classes on html and resets cleanly', () => {
    render(<AccessibilityToolbar isOpen={true} />);
    const textBtn = screen.getByRole('button', { name: /הגדל טקסט/ });
    const contrastBtn = screen.getByRole('button', { name: /ניגודיות גבוהה/ });
    const linksBtn = screen.getByRole('button', { name: /הדגש קישורים/ });
    const resetBtn = screen.getByRole('button', { name: /איפוס/ });

    fireEvent.click(textBtn);
    expect(document.documentElement.classList.contains('a11y-large-text')).toBe(true);
    expect(textBtn).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(contrastBtn);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(contrastBtn).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(linksBtn);
    expect(document.documentElement.classList.contains('a11y-highlight-links')).toBe(true);
    expect(linksBtn).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(resetBtn);
    expect(document.documentElement.classList.contains('a11y-large-text')).toBe(false);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(document.documentElement.classList.contains('a11y-highlight-links')).toBe(false);
    expect(textBtn).toHaveAttribute('aria-pressed', 'false');
    expect(contrastBtn).toHaveAttribute('aria-pressed', 'false');
    expect(linksBtn).toHaveAttribute('aria-pressed', 'false');
  });

  it('survives localStorage SecurityError when storage is blocked', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });

    render(<AccessibilityToolbar isOpen={true} />);
    const contrastBtn = screen.getByRole('button', { name: /ניגודיות גבוהה/ });
    expect(() => fireEvent.click(contrastBtn)).not.toThrow();
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('renders skip-to-content link and keeps phone number, brand, WhatsApp, and nav links on 1 line (whitespace-nowrap)', () => {
    render(<HeaderHarness />);
    const skipLink = screen.getByRole('link', { name: 'דלג לתוכן המרכזי' });
    expect(skipLink).toHaveAttribute('href', '#main-content');

    const phoneText = screen.getByText('054-493-3286');
    expect(phoneText).toHaveAttribute('dir', 'ltr');
    expect(phoneText.className).toContain('tabular-nums');
    expect(phoneText.className).toContain('whitespace-nowrap');
    expect(phoneText.closest('a')?.className).toContain('whitespace-nowrap');
    expect(phoneText.closest('a')?.className).toContain('shrink-0');

    const waLink = screen.getByRole('link', { name: 'וואטסאפ' });
    expect(waLink.className).toContain('whitespace-nowrap');

    const nav = screen.getByRole('navigation', { name: 'ניווט ראשי' });
    for (const link of Array.from(nav.querySelectorAll('a'))) {
      expect(link.className).toContain('whitespace-nowrap');
    }

    expect(screen.getByText('מעבדת שיניים טופ-טק').className).toContain('whitespace-nowrap');
    expect(screen.getByRole('banner').firstElementChild?.className).toContain('flex-wrap');
  });
});
