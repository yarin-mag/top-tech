import React, { useState } from 'react';
import { companyInfo, contactInfo } from '../data/constants';
import AccessibilityModal from './AccessibilityModal';

const Footer: React.FC = () => {
  const [showAccessibility, setShowAccessibility] = useState(false);

  return (
    <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant px-page-margin pt-gutter-lg pb-24 lg:pt-section lg:pb-28 lg:px-gutter-xl">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-gutter-md lg:gap-gutter-lg">
        <div className="hidden lg:grid lg:grid-cols-12 gap-gutter-lg">
          <div className="col-span-6 flex flex-col gap-gutter-sm">
            <span className="font-headline text-title-lg text-light-on-surface">
              {companyInfo.name}
            </span>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              {companyInfo.description}
            </p>
          </div>

          <div className="col-span-3 flex flex-col gap-gutter-xs">
            <span className="font-headline text-title-md text-light-on-surface">שירותים</span>
            <a
              href="#services"
              className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary py-gutter-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
            >
              תותבות שיניים חדשות
            </a>
            <a
              href="#services"
              className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary py-gutter-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
            >
              תיקון שיניים תותבות
            </a>
            <a
              href="#services"
              className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary py-gutter-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
            >
              ריפוד תותבות
            </a>
          </div>

          <div className="col-span-3 flex flex-col gap-gutter-xs">
            <span className="font-headline text-title-md text-light-on-surface">פרטי קשר</span>
            <a
              href={`tel:${contactInfo.phone}`}
              className="self-start font-body text-body-md text-light-on-surface-variant hover:text-light-primary py-gutter-xs tabular-nums whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
              dir="ltr"
            >
              {contactInfo.phoneDisplay}
            </a>
            <span className="font-body text-body-md text-light-on-surface-variant">
              {contactInfo.address}
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">
              א&apos;-ה&apos;{' '}
              <span className="tabular-nums" dir="ltr">
                {contactInfo.hours}
              </span>
            </span>
          </div>
        </div>

        <div className="lg:pt-gutter-lg lg:border-t lg:border-light-outline-variant flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-sm lg:gap-gutter-md">
          <span className="font-body text-label-md text-light-on-surface-variant">
            &copy; {new Date().getFullYear()} {companyInfo.name}. כל הזכויות שמורות.
          </span>
          <button
            id="btn-a11y-statement"
            type="button"
            onClick={() => setShowAccessibility(true)}
            className="self-start lg:self-auto inline-flex items-center gap-gutter-xs min-h-[48px] lg:px-gutter-md rounded-full text-light-primary font-label text-label-md hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              accessibility_new
            </span>
            <span>הצהרת נגישות</span>
          </button>
        </div>
      </div>

      {showAccessibility && (
        <AccessibilityModal onClose={() => setShowAccessibility(false)} />
      )}
    </footer>
  );
};

export default Footer;
