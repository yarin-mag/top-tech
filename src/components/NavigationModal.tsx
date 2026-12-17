import React, { useEffect, useRef } from 'react';
import { getNavigationOptions } from '../utils/navigation';

export interface NavigationModalProps {
  isOpen: boolean;
  onClose: () => void;
  address: string;
}

const NavigationModal: React.FC<NavigationModalProps> = ({ isOpen, onClose, address }) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;

    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      openerRef.current?.focus();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const options = getNavigationOptions(address);

  const handleOptionClick = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="nav-modal-title"
      dir="rtl"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-page-margin lg:p-gutter-lg bg-light-on-surface/50"
    >
      <div className="w-full max-w-md rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md shadow-lg">
        <div className="flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-variant text-light-primary shrink-0">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                near_me
              </span>
            </span>
            <div className="flex flex-col">
              <h2
                id="nav-modal-title"
                className="font-headline text-headline-md text-light-on-surface"
              >
                בחר אפליקציית ניווט
              </h2>
              <span className="font-body text-label-md text-light-on-surface-variant">
                {address}
              </span>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="סגור חלון ניווט"
            className="inline-flex items-center justify-center w-[48px] h-[48px] rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          {options.map((option) => (
            <button
              key={option.name}
              type="button"
              onClick={() => handleOptionClick(option.url)}
              className="flex items-center justify-between min-h-[48px] px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline font-label text-label-lg text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-surface-container hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>פתח ב-{option.name}</span>
              <span
                className="material-symbols-outlined text-title-md text-light-primary"
                aria-hidden="true"
              >
                open_in_new
              </span>
            </button>
          ))}
        </div>

        <p className="font-body text-label-sm text-light-on-surface-variant text-center">
          על מכשיר נייד תקבל אוטומטית בחירה של אפליקציות הניווט המותקנות
        </p>
      </div>
    </div>
  );
};

export default NavigationModal;
