import React from 'react';
import { testimonials } from '../data/constants';

const TestimonialsSection: React.FC = () => {
  return (
    <section
      id="testimonials"
      className="px-page-margin py-section lg:py-section-lg lg:px-gutter-xl"
    >
      <div className="max-w-[1200px] mx-auto flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm max-w-prose">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            מה אומרים עלינו
          </h2>
          <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant">
            לקוחות ממליצים עלינו מניסיון אישי.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 items-stretch gap-gutter-md lg:gap-gutter-lg">
          {testimonials.map((item) => (
            <blockquote
              key={item.name}
              className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div
                  className="flex items-center gap-gutter-xs text-light-secondary"
                  aria-label={`דירוג ${item.rating} מתוך 5`}
                >
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <span
                      key={idx}
                      className="material-symbols-outlined icon-filled text-title-md"
                      aria-hidden="true"
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="font-headline text-title-md lg:text-title-lg text-light-on-surface">
                  &ldquo;{item.text}&rdquo;
                </p>
              </div>
              <footer className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                <span
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-variant text-light-primary font-headline text-label-lg"
                  aria-hidden="true"
                >
                  {item.initial}
                </span>
                <cite className="not-italic font-body text-label-lg text-light-on-surface">
                  {item.name}
                </cite>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
