import React from 'react';
import { contactInfo } from '../data/constants';

export interface ContactSectionProps {
  onOpenLocation?: () => void;
}

const ContactSection: React.FC<ContactSectionProps> = ({ onOpenLocation }) => {
  return (
    <section
      id="contact"
      className="px-page-margin py-section lg:py-section-lg lg:px-gutter-xl bg-light-surface-container-low border-t border-light-outline-variant"
    >
      <div className="max-w-[1200px] mx-auto flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm max-w-prose">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            אתם גם רוצים שנעזור לכם לחייך?
          </h2>
          <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant">
            צרו קשר בכל דרך שנוחה לכם — זמינים בימים א&apos;-ה&apos; בין השעות{' '}
            <span className="tabular-nums" dir="ltr">
              {contactInfo.hours}
            </span>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-stretch gap-gutter-sm lg:gap-gutter-md">
          <a
            href={`tel:${contactInfo.phone}`}
            className="h-full min-h-[56px] flex flex-row sm:flex-col items-center sm:items-start justify-between sm:justify-start gap-gutter-sm p-gutter-md lg:p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-lg text-light-primary"
                aria-hidden="true"
              >
                call
              </span>
              <span className="font-headline text-title-md text-light-on-surface">טלפון</span>
            </span>
            <span
              className="font-body text-body-md text-light-primary sm:text-light-on-surface-variant tabular-nums whitespace-nowrap"
              dir="ltr"
            >
              {contactInfo.phoneDisplay}
            </span>
          </a>

          <a
            href={contactInfo.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="h-full min-h-[56px] flex flex-row sm:flex-col items-center sm:items-start justify-between sm:justify-start gap-gutter-sm p-gutter-md lg:p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-lg text-light-secondary"
                aria-hidden="true"
              >
                chat
              </span>
              <span className="font-headline text-title-md text-light-on-surface">וואטסאפ</span>
            </span>
            <span className="font-body text-body-md text-light-secondary sm:text-light-on-surface-variant">
              שלח הודעה מהירה
            </span>
          </a>

          <a
            href={contactInfo.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="h-full min-h-[56px] flex flex-row sm:flex-col items-center sm:items-start justify-between sm:justify-start gap-gutter-sm p-gutter-md lg:p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-lg text-light-primary"
                aria-hidden="true"
              >
                forum
              </span>
              <span className="font-headline text-title-md text-light-on-surface">פייסבוק</span>
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">Messenger</span>
          </a>

          <button
            type="button"
            onClick={onOpenLocation}
            className="h-full min-h-[56px] text-right flex flex-row sm:flex-col items-center sm:items-start justify-between sm:justify-start gap-gutter-sm p-gutter-md lg:p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-lg text-light-primary"
                aria-hidden="true"
              >
                location_on
              </span>
              <span className="font-headline text-title-md text-light-on-surface">מיקום</span>
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">
              {contactInfo.address}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
