import { useState } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HeroSection from '../components/HeroSection';
import ServicesSection from '../components/ServicesSection';
import WhyUsSection from '../components/WhyUsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import ContactSection from '../components/ContactSection';
import NavigationModal from '../components/NavigationModal';
import { contactInfo } from '../data/constants';

function LocationHarness() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <HeroSection onOpenLocation={() => setOpen(true)} />
      <ContactSection onOpenLocation={() => setOpen(true)} />
      <NavigationModal isOpen={open} onClose={() => setOpen(false)} address={contactInfo.address} />
    </>
  );
}

describe('Stitch Sections & NavigationModal', () => {
  it('renders HeroSection with optimized WebP photo, headline, and dir="ltr" tabular-nums metrics', () => {
    render(<HeroSection onOpenLocation={() => {}} />);

    const img = screen.getByRole('img', { name: /מעבדת שיניים טופ-טק ברחובות/ });
    expect(img).toHaveAttribute('src', '/images/hero-lab.webp');

    expect(
      screen.getByRole('heading', { level: 1, name: 'החיוך שלך הוא המומחיות שלנו' })
    ).toBeInTheDocument();

    for (const metric of ['40+', '10,000+', '08:00-18:00']) {
      const nodes = screen.getAllByText(metric);
      expect(nodes.length).toBeGreaterThan(0);
      for (const node of nodes) {
        expect(node).toHaveAttribute('dir', 'ltr');
        expect(node.className).toContain('tabular-nums');
      }
    }
  });

  it('renders numbered 1-2-3 ServicesSection WITHOUT turnaround chips and renders WhyUsSection cards', () => {
    render(
      <>
        <ServicesSection />
        <WhyUsSection />
        <TestimonialsSection />
      </>
    );

    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.queryByText('באותו היום')).not.toBeInTheDocument();
    expect(screen.queryByText('תוך חצי שעה')).not.toBeInTheDocument();
    expect(screen.queryByText('במקום')).not.toBeInTheDocument();

    expect(screen.getByText('למה לבחור במעבדת שיניים טופ-טק?')).toBeInTheDocument();
    expect(screen.getByText('פסיה שמעוני')).toBeInTheDocument();
    expect(screen.getByText('עמי טל')).toBeInTheDocument();
    expect(screen.getByText('אילה בר')).toBeInTheDocument();
  });

  it('preserves real Facebook Messenger URL, WhatsApp URL, and dir="ltr" phone in ContactSection', () => {
    render(<ContactSection onOpenLocation={() => {}} />);

    const fbLink = screen.getByRole('link', { name: /פייסבוק/ });
    expect(fbLink).toHaveAttribute('href', 'https://m.me/elimagdaci');

    const waLink = screen.getByRole('link', { name: /וואטסאפ/ });
    expect(waLink).toHaveAttribute('href', 'https://wa.me/972544933286');

    const phoneSpan = screen.getByText('054-493-3286');
    expect(phoneSpan).toHaveAttribute('dir', 'ltr');
    expect(phoneSpan.className).toContain('tabular-nums');
  });

  it('opens NavigationModal with Waze, Google Maps, Apple Maps, Moovit and closes on Escape restoring focus', () => {
    render(<LocationHarness />);

    const locationTriggers = screen.getAllByRole('button', { name: /מיקום|ניווט למעבדה|בית הפועלים 6/ });
    const trigger = locationTriggers[0];
    trigger.focus();
    fireEvent.click(trigger);

    const dialog = screen.getByRole('dialog', { name: /בחר אפליקציית ניווט/ });
    expect(dialog).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Waze/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Google Maps/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Apple Maps/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Moovit/ })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog', { name: /בחר אפליקציית ניווט/ })).not.toBeInTheDocument();
    expect(document.activeElement).toBe(trigger);
  });
});
