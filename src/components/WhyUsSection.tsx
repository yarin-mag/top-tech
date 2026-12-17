import React from 'react';
import { whyUsItems } from '../data/constants';

const WhyUsSection: React.FC = () => {
  return (
    <section
      id="why-us"
      className="px-page-margin py-section lg:py-section-lg lg:px-gutter-xl bg-light-surface-container-low border-y border-light-outline-variant"
    >
      <div className="max-w-[1200px] mx-auto flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm max-w-prose">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            למה לבחור במעבדת שיניים טופ-טק?
          </h2>
          <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant">
            שילוב של ניסיון רב-שנים, ציוד מתקדם ויחס אישי בגובה העיניים.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md lg:gap-gutter-lg">
          {whyUsItems.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-gutter-md p-gutter-md lg:p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 shrink-0 rounded-md bg-light-surface-variant text-light-primary">
                <span
                  className="material-symbols-outlined text-title-lg lg:text-headline-md"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-md lg:text-title-lg text-light-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
