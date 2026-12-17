import React from 'react';
import { contactInfo, stats } from '../data/constants';

export interface HeroSectionProps {
  onOpenLocation?: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onOpenLocation }) => {
  return (
    <section className="px-page-margin py-gutter-lg lg:py-section-lg lg:px-gutter-xl bg-light-surface-container-low border-b border-light-outline-variant">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-lg lg:gap-gutter-xl">
        {/* Photo Card — Top on Mobile (order-1), Left Column in RTL on Desktop (lg:order-2) */}
        <div className="order-1 lg:order-2 lg:col-span-6">
          <div className="rounded-xl overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
            <img
              src="/images/hero-lab.webp"
              alt="מעבדת שיניים טופ-טק ברחובות — סביבת עבודה מקצועית ומדויקת לייצור ותיקון תותבות"
              width={1200}
              height={896}
              fetchPriority="high"
              className="w-full aspect-[16/10] lg:aspect-[4/3] object-cover"
            />
          </div>
        </div>

        {/* Copy, Pill CTAs & Trust Metrics — Bottom on Mobile (order-2), Right Column in RTL on Desktop (lg:order-1) */}
        <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <button
              type="button"
              onClick={onOpenLocation}
              className="hidden lg:inline-flex self-start items-center gap-gutter-xs min-h-[36px] px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md transition-opacity duration-state-change ease-state-change hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                location_on
              </span>
              <span>{contactInfo.address}</span>
            </button>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              החיוך שלך הוא המומחיות שלנו
            </h1>

            <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              מעבדת שיניים טופ-טק ברחובות — מובילה באיכות, בדיוק ובשירות אישי בתחום תותבות השיניים. ייצור תותבת שיניים חדשה, תיקון וריפוד תותבות למטופלים פרטיים ולמרפאות שיניים.
            </p>
          </div>

          {/* Mobile Above-the-Fold Actions: Full-width WhatsApp + 2-col Call & Directions */}
          <div className="flex flex-col gap-gutter-sm pt-gutter-xs lg:hidden">
            <a
              href={contactInfo.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm w-full min-h-[48px] px-gutter-lg py-gutter-sm rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg transition-opacity duration-state-change ease-state-change hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                chat
              </span>
              <span>שלח הודעה בוואטסאפ</span>
            </a>

            <div className="grid grid-cols-2 gap-gutter-sm">
              <a
                href={`tel:${contactInfo.phone}`}
                className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-opacity duration-state-change ease-state-change hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  call
                </span>
                <span>התקשר עכשיו</span>
              </a>

              <button
                type="button"
                onClick={onOpenLocation}
                className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-md rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  location_on
                </span>
                <span>ניווט למעבדה</span>
              </button>
            </div>
          </div>

          {/* Desktop Pill CTAs */}
          <div className="hidden lg:flex flex-wrap items-center gap-gutter-md">
            <a
              href={contactInfo.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl py-gutter-sm rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg transition-opacity duration-state-change ease-state-change hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                chat
              </span>
              <span>שלח הודעה בוואטסאפ</span>
            </a>

            <a
              href={`tel:${contactInfo.phone}`}
              className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                call
              </span>
              <span>התקשר עכשיו</span>
            </a>
          </div>

          {/* Trust Metrics Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="p-gutter-md lg:p-0 rounded-lg lg:rounded-none bg-light-surface-container-lowest lg:bg-transparent border lg:border-0 border-light-outline-variant flex flex-col gap-gutter-xs"
              >
                <span
                  className="text-right font-headline text-headline-lg-mobile lg:text-headline-lg text-light-primary tabular-nums"
                  dir="ltr"
                >
                  {stat.number}
                </span>
                <span className="font-body text-label-md text-light-on-surface-variant">
                  {stat.label}
                </span>
              </div>
            ))}

            <div className="hidden lg:flex flex-col gap-gutter-xs">
              <span
                className="text-right font-headline text-title-lg text-light-on-surface tabular-nums"
                dir="ltr"
              >
                {contactInfo.hours}
              </span>
              <span className="font-body text-label-md text-light-on-surface-variant">
                שעות פעילות א&apos;-ה&apos;
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
