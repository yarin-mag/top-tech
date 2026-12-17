import { useState } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import tailwindConfig from '../../tailwind.config.js';
import App from '../App';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import WhatsAppWidget from '../components/WhatsAppWidget';
import NavigationModal from '../components/NavigationModal';

describe('Whole-branch review & visual QA regression fixes', () => {
  it('uses rem units (not px) for every Stitch fontSize and lineHeight token so a11y-large-text scales text', () => {
    const fontSizes = (tailwindConfig.theme?.extend?.fontSize ?? {}) as Record<
      string,
      [string, { lineHeight: string }]
    >;
    const entries = Object.entries(fontSizes);
    expect(entries.length).toBeGreaterThanOrEqual(12);

    for (const [token, [size, meta]] of entries) {
      expect(size, `${token} fontSize`).toMatch(/rem$/);
      expect(meta.lineHeight, `${token} lineHeight`).toMatch(/rem$/);
    }
  });

  it('keeps AccessibilityToolbar inside the sticky top wrapper alongside Header', () => {
    render(<App />);
    const toggleBtn = screen.getByRole('button', { name: 'פתח תפריט נגישות' });
    fireEvent.click(toggleBtn);

    const panel = screen.getByRole('region', { name: 'אפשרויות נגישות' });
    const header = screen.getByRole('banner');
    expect(panel.parentElement).toBe(header.parentElement);
    expect(header.parentElement?.className).toContain('sticky');
    expect(header.parentElement?.className).toContain('top-0');
  });

  it('avoids low-contrast hover:bg-light-primary-container on primary Call buttons in dark/high-contrast mode', () => {
    render(
      <>
        <Header />
        <HeroSection />
      </>
    );

    const callLinks = screen
      .getAllByRole('link')
      .filter((el) => el.getAttribute('href')?.startsWith('tel:'));
    expect(callLinks.length).toBeGreaterThanOrEqual(3);

    for (const link of callLinks) {
      expect(link.className).not.toContain('hover:bg-light-primary-container');
    }
  });

  it('renders every business-hours range 08:00-18:00 with dir="ltr" and tabular-nums across Contact, Footer, and WhatsAppWidget', () => {
    render(
      <>
        <ContactSection />
        <Footer />
        <WhatsAppWidget />
      </>
    );

    fireEvent.click(screen.getByRole('button', { name: /פתח צ'אט מהיר בוואטסאפ/ }));

    const hoursNodes = screen.getAllByText('08:00-18:00');
    expect(hoursNodes.length).toBe(3);
    for (const node of hoursNodes) {
      expect(node).toHaveAttribute('dir', 'ltr');
      expect(node.className).toContain('tabular-nums');
    }
  });

  it('does not steal focus back to close button when NavigationModal parent re-renders with inline onClose', () => {
    function RerenderHarness() {
      const [count, setCount] = useState(0);
      const [open, setOpen] = useState(true);
      return (
        <div>
          <button type="button" onClick={() => setCount((c) => c + 1)}>
            rerender-{count}
          </button>
          <NavigationModal
            isOpen={open}
            onClose={() => setOpen(false)}
            address="בית הפועלים 6, רחובות"
          />
        </div>
      );
    }

    render(<RerenderHarness />);
    const wazeBtn = screen.getByRole('button', { name: /פתח ב-Waze/ });
    wazeBtn.focus();
    expect(document.activeElement).toBe(wazeBtn);

    // Trigger parent state update creating a brand-new inline onClose callback
    fireEvent.click(screen.getByRole('button', { name: /rerender-0/ }));
    wazeBtn.focus();
    fireEvent.click(screen.getByRole('button', { name: /rerender-1/ }));

    // Focus must NOT be yanked back to the modal Close button by useEffect re-running
    const closeBtn = screen.getByRole('button', { name: 'סגור חלון ניווט' });
    expect(document.activeElement).not.toBe(closeBtn);
  });

  it('adds bottom clearance padding on Footer so floating WhatsApp button never occludes הצהרת נגישות on desktop', () => {
    const { container } = render(<Footer />);
    const footer = container.querySelector('footer');
    expect(footer?.className).toMatch(/pb-24|lg:pb-28/);
  });
});
