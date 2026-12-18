import React from 'react';
import { companyInfo, contactInfo } from '../data/constants';

export interface HeaderProps {
  isA11yOpen?: boolean;
  onToggleA11y?: () => void;
}

const navLinks = [
  { href: '#services', label: 'שירותים' },
  { href: '#why-us', label: 'למה אנחנו' },
  { href: '#testimonials', label: 'המלצות' },
  { href: '#faq', label: 'שאלות נפוצות' },
  { href: '#contact', label: 'צור קשר' },
];

const Header: React.FC<HeaderProps> = ({ isA11yOpen = false, onToggleA11y }) => {
  return (
    <header className="bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-[1200px] mx-auto px-page-margin py-gutter-xs lg:px-gutter-md xl:px-gutter-xl lg:py-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm xl:gap-gutter-lg">
        {/* Brand */}
        <a
          href="#"
          className="shrink-0 flex items-center gap-gutter-sm min-h-[48px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 lg:w-10 lg:h-10 rounded-md bg-light-primary text-light-on-primary shrink-0">
            <span
              className="material-symbols-outlined text-title-md lg:text-title-lg"
              aria-hidden="true"
            >
              dentistry
            </span>
          </span>
          <div className="flex flex-col">
            <span className="lg:hidden whitespace-nowrap font-headline text-title-md text-light-on-surface">
              {companyInfo.mobileTitle}
            </span>
            <span className="hidden lg:inline whitespace-nowrap font-headline text-title-lg text-light-on-surface">
              {companyInfo.name}
            </span>
            <span className="lg:hidden whitespace-nowrap font-body text-label-sm text-light-on-surface-variant">
              {contactInfo.address}
            </span>
            <span className="hidden lg:inline whitespace-nowrap font-body text-label-sm text-light-on-surface-variant">
              {companyInfo.tagline}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="ניווט ראשי" className="hidden lg:flex items-center gap-gutter-xs xl:gap-gutter-md">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap min-h-[48px] inline-flex items-center px-gutter-xs xl:px-gutter-sm font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions: Accessibility, WhatsApp (Desktop), Call */}
        <div className="shrink-0 flex items-center gap-gutter-xs xl:gap-gutter-sm">
          <button
            id="btn-a11y-toggle"
            type="button"
            aria-label="פתח תפריט נגישות"
            aria-expanded={isA11yOpen}
            aria-controls="a11y-panel"
            onClick={onToggleA11y}
            className="shrink-0 inline-flex items-center justify-center w-[48px] h-[48px] rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              accessibility_new
            </span>
          </button>

          <a
            href={contactInfo.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex shrink-0 whitespace-nowrap items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-md xl:px-gutter-lg py-gutter-sm rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg transition-opacity duration-state-change ease-state-change hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
          >
            <span className="material-symbols-outlined shrink-0 text-title-md" aria-hidden="true">
              chat
            </span>
            <span className="leading-none">וואטסאפ</span>
          </a>

          {/* Mobile Compact Call Icon */}
          <a
            href={`tel:${contactInfo.phone}`}
            aria-label={`התקשר למעבדה ${contactInfo.phoneDisplay}`}
            className="lg:hidden shrink-0 inline-flex items-center justify-center w-[48px] h-[48px] rounded-full bg-light-primary text-light-on-primary transition-opacity duration-state-change ease-state-change hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              call
            </span>
          </a>

          {/* Desktop Labeled Call Pill */}
          <a
            href={`tel:${contactInfo.phone}`}
            className="hidden lg:inline-flex shrink-0 whitespace-nowrap items-center justify-center gap-gutter-xs xl:gap-gutter-sm min-h-[48px] px-gutter-md xl:px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-opacity duration-state-change ease-state-change hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined shrink-0 text-title-md" aria-hidden="true">
              call
            </span>
            <span className="tabular-nums whitespace-nowrap leading-none" dir="ltr">
              {contactInfo.phoneDisplay}
            </span>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
