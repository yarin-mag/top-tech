import { render, screen, fireEvent } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';

describe('Full Home Page Integration, WhatsAppWidget & AccessibilityModal', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders complete page landmarks, skip link, all Stitch sections, footer, and floating WhatsApp widget', () => {
    render(<App />);

    expect(screen.getByRole('link', { name: 'דלג לתוכן המרכזי' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
    expect(
      screen.getByRole('heading', { level: 1, name: 'החיוך שלך הוא המומחיות שלנו' })
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'השירותים שלנו' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'למה לבחור במעבדת שיניים טופ-טק?' })
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'מה אומרים עלינו' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'אתם גם רוצים שנעזור לכם לחייך?' })
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /פתח צ'אט מהיר בוואטסאפ/ })).toBeInTheDocument();
  });

  it('populates WhatsApp quick-chat input from topic chip and encodes message on submit', () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    render(<App />);

    const waToggle = screen.getByRole('button', { name: /פתח צ'אט מהיר בוואטסאפ/ });
    fireEvent.click(waToggle);

    const dialog = screen.getByRole('dialog', { name: /צ'אט מהיר בוואטסאפ/ });
    expect(dialog).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'תיקון תותבת' }));
    const input = screen.getByPlaceholderText('כתבו הודעה קצרה...') as HTMLInputElement;
    expect(input.value).toBe('שלום, אשמח לברר לגבי תיקון תותבת תוך חצי שעה');

    fireEvent.click(screen.getByRole('button', { name: /שלח בוואטסאפ/ }));
    expect(openSpy).toHaveBeenCalledWith(
      `https://wa.me/972544933286?text=${encodeURIComponent(
        'שלום, אשמח לברר לגבי תיקון תותבת תוך חצי שעה'
      )}`,
      '_blank',
      'noopener,noreferrer'
    );
  });

  it('falls back to default Hebrew greeting when WhatsApp quick-chat input is empty or whitespace-only', () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /פתח צ'אט מהיר בוואטסאפ/ }));
    const input = screen.getByPlaceholderText('כתבו הודעה קצרה...');
    fireEvent.change(input, { target: { value: '   ' } });

    fireEvent.click(screen.getByRole('button', { name: /שלח בוואטסאפ/ }));
    expect(openSpy).toHaveBeenCalledWith(
      `https://wa.me/972544933286?text=${encodeURIComponent(
        'שלום, אשמח לייעוץ לגבי תותבות שיניים'
      )}`,
      '_blank',
      'noopener,noreferrer'
    );
  });

  it('closes WhatsAppWidget and AccessibilityModal on Escape and restores focus to trigger buttons', () => {
    render(<App />);

    // WhatsAppWidget Escape + focus return
    const waToggle = screen.getByRole('button', { name: /פתח צ'אט מהיר בוואטסאפ/ });
    waToggle.focus();
    fireEvent.click(waToggle);
    expect(screen.getByRole('dialog', { name: /צ'אט מהיר בוואטסאפ/ })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog', { name: /צ'אט מהיר בוואטסאפ/ })).not.toBeInTheDocument();
    expect(document.activeElement).toBe(waToggle);

    // AccessibilityModal (הצהרת נגישות) Escape + focus return
    const statementBtn = screen.getByRole('button', { name: /הצהרת נגישות/ });
    statementBtn.focus();
    fireEvent.click(statementBtn);
    expect(screen.getByRole('dialog', { name: 'הצהרת נגישות' })).toBeInTheDocument();
    expect(screen.getByText(/ת"י 5568/)).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog', { name: 'הצהרת נגישות' })).not.toBeInTheDocument();
    expect(document.activeElement).toBe(statementBtn);
  });
});
