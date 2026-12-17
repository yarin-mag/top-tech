import React from 'react';
import { services } from '../data/constants';

const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="px-page-margin py-section lg:py-section-lg lg:px-gutter-xl">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm max-w-prose">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            השירותים שלנו
          </h2>
          <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant">
            פתרונות מתקדמים ומקצועיים לכל צרכי התותבות — בשירות מהיר, אמין ומותאם אישית.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 items-stretch gap-gutter-md lg:gap-gutter-lg">
          {services.map((service) => (
            <article
              key={service.step}
              className="h-full flex flex-col justify-between gap-gutter-sm lg:gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm"
            >
              <div className="flex flex-col gap-gutter-sm lg:gap-gutter-md">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <span
                    className="inline-flex items-center justify-center w-8 h-8 shrink-0 rounded-full bg-light-surface-variant text-light-primary font-label text-label-md tabular-nums"
                    dir="ltr"
                  >
                    {service.step}
                  </span>
                  <span className="inline-flex items-center h-8 px-gutter-md rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
                    {service.badge}
                  </span>
                </header>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    {service.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {service.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
