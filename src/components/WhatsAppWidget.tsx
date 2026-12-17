import React, { useEffect, useRef, useState } from 'react';
import {
  contactInfo,
  DEFAULT_WHATSAPP_GREETING,
  whatsappTopics,
} from '../data/constants';

const WhatsAppWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    inputRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    toggleBtnRef.current?.focus();
  };

  const handleTopicClick = (topicMessage: string) => {
    setMessage(topicMessage);
    inputRef.current?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = message.trim() || DEFAULT_WHATSAPP_GREETING;
    window.open(
      `${contactInfo.whatsapp}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="fixed bottom-4 left-4 lg:bottom-6 lg:left-6 z-40 flex flex-col items-end gap-gutter-sm">
      {isOpen && (
        <div
          id="wa-widget-panel"
          role="dialog"
          aria-label="צ'אט מהיר בוואטסאפ"
          className="w-[340px] max-w-[calc(100vw-32px)] rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-lg overflow-hidden flex flex-col"
        >
          <div className="bg-light-secondary text-light-on-secondary p-gutter-md flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="inline-flex items-center justify-center w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-light-on-secondary/15 shrink-0">
                <span
                  className="material-symbols-outlined text-title-md lg:text-title-lg"
                  aria-hidden="true"
                >
                  chat
                </span>
              </span>
              <div className="flex flex-col">
                <span className="font-headline text-title-md">טופ-טק בוואטסאפ</span>
                <span className="font-body text-label-sm opacity-90">
                  מענה מהיר • א&apos;-ה&apos;{' '}
                  <span className="tabular-nums" dir="ltr">
                    {contactInfo.hours}
                  </span>
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleClose}
              aria-label="סגור צ'אט וואטסאפ"
              className="inline-flex items-center justify-center w-[48px] h-[48px] rounded-full text-light-on-secondary hover:bg-light-on-secondary/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-secondary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <div className="p-gutter-md flex flex-col gap-gutter-sm lg:gap-gutter-md bg-light-surface-container-low">
            <p className="p-gutter-sm lg:p-gutter-md rounded-lg bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface">
              שלום! איך נוכל לעזור לחיוך שלך היום?
            </p>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant">
                נושא מהיר:
              </span>
              <div className="flex flex-wrap gap-gutter-xs">
                {whatsappTopics.map((topic) => (
                  <button
                    key={topic.label}
                    type="button"
                    onClick={() => handleTopicClick(topic.message)}
                    className="min-h-[40px] px-gutter-md rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-sm">
              <label htmlFor="wa-message-input" className="sr-only">
                הודעה לוואטסאפ
              </label>
              <input
                ref={inputRef}
                id="wa-message-input"
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="כתבו הודעה קצרה..."
                className="w-full min-h-[48px] px-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline text-light-on-surface font-body text-body-md focus:border-light-secondary focus:ring-light-secondary"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-gutter-xs w-full min-h-[48px] px-gutter-lg rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg transition-opacity duration-state-change ease-state-change hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  send
                </span>
                <span>שלח בוואטסאפ</span>
              </button>
            </form>
          </div>
        </div>
      )}

      <button
        ref={toggleBtnRef}
        id="btn-wa-toggle"
        type="button"
        aria-expanded={isOpen}
        aria-controls="wa-widget-panel"
        aria-label="פתח צ'אט מהיר בוואטסאפ"
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex items-center justify-center gap-gutter-sm w-[56px] h-[56px] lg:w-auto lg:min-h-[56px] lg:px-gutter-lg rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg shadow-lg transition-opacity duration-state-change ease-state-change hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
      >
        <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
          chat
        </span>
        <span className="hidden lg:inline">צ&apos;אט מהיר</span>
      </button>
    </div>
  );
};

export default WhatsAppWidget;
