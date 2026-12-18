import React, { useEffect, useRef } from 'react';
import { contactInfo } from '../data/constants';

export interface AccessibilityModalProps {
  onClose: () => void;
}

const AccessibilityModal: React.FC<AccessibilityModalProps> = ({ onClose }) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('keydown', handleKey);
      openerRef.current?.focus();
    };
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="accessibility-title"
      dir="rtl"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-page-margin lg:p-gutter-lg bg-light-on-surface/50"
    >
      <div className="w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md shadow-lg">
        <div className="flex items-center justify-between gap-gutter-md">
          <h2
            id="accessibility-title"
            className="font-headline text-headline-md text-light-on-surface"
          >
            הצהרת נגישות
          </h2>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="סגור הצהרת נגישות"
            className="inline-flex items-center justify-center w-[48px] h-[48px] rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <section className="flex flex-col gap-gutter-xs">
          <h3 className="font-headline text-title-md text-light-on-surface">כללי</h3>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            מעבדת שיניים טופ-טק פועלת להנגשת האתר והמעבדה ברחובות לכלל הציבור, בהתאם לתקן ישראלי ת&quot;י 5568 והמלצות תקן WCAG 2.1 ברמת AA.
          </p>
        </section>

        <section className="flex flex-col gap-gutter-xs">
          <h3 className="font-headline text-title-md text-light-on-surface">
            התאמות הנגישות באתר
          </h3>
          <ul className="list-disc pr-5 flex flex-col gap-gutter-xs font-body text-body-md text-light-on-surface-variant">
            <li>שפת האתר מוגדרת כעברית וכיוון הקריאה מימין לשמאל</li>
            <li>תפריט התאמות נגישות להגדלת טקסט, ניגודיות גבוהה והדגשת קישורים</li>
            <li>ניווט מקלדת מלא וקישור דילוג ישיר לתוכן המרכזי</li>
            <li>כותרות מובנות בהיררכיה ותיאורים חלופיים לתמונות</li>
            <li>אזורי לחיצה מרווחים בגובה מינימלי של 48 פיקסלים</li>
          </ul>
        </section>

        <section className="flex flex-col gap-gutter-xs">
          <h3 className="font-headline text-title-md text-light-on-surface">פניות בנושא נגישות</h3>
          <p className="font-body text-body-md text-light-on-surface-variant">
            לפניות בנושא נגישות או סיוע בהגעה למעבדה ({contactInfo.address}):{' '}
            <a
              href={`tel:${contactInfo.phone}`}
              className="tabular-nums whitespace-nowrap font-semibold text-light-primary hover:underline"
              dir="ltr"
            >
              {contactInfo.phoneDisplay}
            </a>
            .
          </p>
        </section>

        <p className="font-body text-label-sm text-light-on-surface-variant pt-gutter-xs border-t border-light-outline-variant">
          תאריך עדכון הצהרה: דצמבר 2026
        </p>
      </div>
    </div>
  );
};

export default AccessibilityModal;
