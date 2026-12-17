import React, { useEffect, useState } from 'react';

interface AccessibilityState {
  largeText: boolean;
  highContrast: boolean;
  highlightLinks: boolean;
}

const STORAGE_KEY = 'toptech-a11y';

const DEFAULT_STATE: AccessibilityState = {
  largeText: false,
  highContrast: false,
  highlightLinks: false,
};

function loadInitialState(): AccessibilityState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<AccessibilityState>;
    return {
      largeText: Boolean(parsed.largeText),
      highContrast: Boolean(parsed.highContrast),
      highlightLinks: Boolean(parsed.highlightLinks),
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function saveState(next: AccessibilityState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage failures (e.g. private browsing / SecurityError)
  }
}

function applyDocumentClasses(state: AccessibilityState): void {
  const root = document.documentElement;
  root.classList.toggle('a11y-large-text', state.largeText);
  root.classList.toggle('dark', state.highContrast);
  root.classList.toggle('a11y-highlight-links', state.highlightLinks);
}

export interface AccessibilityToolbarProps {
  isOpen: boolean;
}

const AccessibilityToolbar: React.FC<AccessibilityToolbarProps> = ({ isOpen }) => {
  const [state, setState] = useState<AccessibilityState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const initial = loadInitialState();
    setState(initial);
    applyDocumentClasses(initial);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    applyDocumentClasses(state);
    saveState(state);
  }, [state, hydrated]);

  const toggleOption = (key: keyof AccessibilityState) => {
    setState((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      applyDocumentClasses(next);
      return next;
    });
  };

  const resetAll = () => {
    applyDocumentClasses(DEFAULT_STATE);
    setState(DEFAULT_STATE);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-50 focus:px-gutter-lg focus:py-gutter-sm focus:rounded-full focus:bg-light-primary focus:text-light-on-primary font-label text-label-lg shadow-lg"
      >
        דלג לתוכן המרכזי
      </a>

      {isOpen && (
        <div
          id="a11y-panel"
          role="region"
          aria-label="אפשרויות נגישות"
          className="bg-light-surface-container-low border-b border-light-outline-variant p-page-margin lg:py-gutter-md lg:px-gutter-xl"
        >
          <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row lg:flex-wrap lg:items-center lg:justify-between gap-gutter-sm lg:gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-lg text-light-primary"
                aria-hidden="true"
              >
                accessibility_new
              </span>
              <span className="font-headline text-title-md text-light-on-surface">
                התאמות נגישות
              </span>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                aria-pressed={state.largeText}
                onClick={() => toggleOption('largeText')}
                className={`inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-sm lg:px-gutter-md rounded-full border font-label text-label-md transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  state.largeText
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline hover:bg-light-surface-container'
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  text_increase
                </span>
                <span>הגדל טקסט</span>
              </button>

              <button
                type="button"
                aria-pressed={state.highContrast}
                onClick={() => toggleOption('highContrast')}
                className={`inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-sm lg:px-gutter-md rounded-full border font-label text-label-md transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  state.highContrast
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline hover:bg-light-surface-container'
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  contrast
                </span>
                <span>ניגודיות גבוהה</span>
              </button>

              <button
                type="button"
                aria-pressed={state.highlightLinks}
                onClick={() => toggleOption('highlightLinks')}
                className={`inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-sm lg:px-gutter-md rounded-full border font-label text-label-md transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  state.highlightLinks
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline hover:bg-light-surface-container'
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  link
                </span>
                <span>הדגש קישורים</span>
              </button>

              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-sm lg:px-gutter-md rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-md hover:bg-light-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>איפוס</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AccessibilityToolbar;
