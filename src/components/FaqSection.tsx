import React from 'react';
import { faqItems } from '../data/constants';

const FaqSection: React.FC = () => {
  return (
    <section
      id="faq"
      className="px-page-margin py-section lg:py-section-lg lg:px-gutter-xl bg-light-surface border-t border-light-outline-variant"
    >
      <div className="max-w-[1200px] mx-auto flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm max-w-prose">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            שאלות נפוצות על תותבות שיניים
          </h2>
          <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant">
            מידע מקצועי וברור למחפשים תותבת שיניים חדשה, תיקון או ריפוד תותבות.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm lg:gap-gutter-md max-w-4xl">
          {faqItems.map((item, idx) => (
            <details
              key={item.question}
              open={idx === 0}
              className="group rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm overflow-hidden"
            >
              <summary className="min-h-[56px] cursor-pointer list-none px-gutter-md py-gutter-md lg:px-gutter-lg flex items-center justify-between gap-gutter-md font-headline text-title-md lg:text-title-lg text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span
                  className="material-symbols-outlined text-headline-md text-light-primary shrink-0 transition-transform duration-surface-enter ease-surface-enter group-open:rotate-180"
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </summary>
              <div className="px-gutter-md pb-gutter-md lg:px-gutter-lg lg:pb-gutter-lg pt-gutter-xs border-t border-light-outline-variant/60">
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
