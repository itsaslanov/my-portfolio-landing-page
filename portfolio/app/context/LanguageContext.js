'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const LanguageContext = createContext();

// How long the page fades out before the language actually changes.
// Keep in sync with `.lang-swap[data-lang-state="out"]` in globals.css.
export const LANGUAGE_FADE_OUT_MS = 200;

export function LanguageProvider({ children }) {
  const [locale, setLocale] = useState(null);
  // The language the user just picked, while the page is fading out.
  const [pendingLocale, setPendingLocale] = useState(null);
  const switchTimerRef = useRef(0);

  useEffect(() => {
    const saved = localStorage.getItem('locale') || 'ko';
    setLocale(saved);
  }, []);

  useEffect(() => {
    if (locale) {
      localStorage.setItem('locale', locale);
    }
  }, [locale]);

  useEffect(() => () => clearTimeout(switchTimerRef.current), []);

  // Fade the page out first, then switch. The page fades back in once the
  // new language's data has loaded (see PortfolioDataContext).
  const setLanguage = useCallback(
    (lang) => {
      const target = pendingLocale ?? locale;
      if (lang === target) return;

      clearTimeout(switchTimerRef.current);

      // Clicked back to the current language mid-fade: just cancel.
      if (lang === locale) {
        setPendingLocale(null);
        return;
      }

      setPendingLocale(lang);
      switchTimerRef.current = setTimeout(() => {
        setLocale(lang);
        setPendingLocale(null);
      }, LANGUAGE_FADE_OUT_MS);
    },
    [locale, pendingLocale]
  );

  const toggleLanguage = () => {
    setLanguage((pendingLocale ?? locale) === 'ko' ? 'en' : 'ko');
  };

  if (!locale) return null;

  return (
    <LanguageContext.Provider
      value={{
        locale,
        // The language being switched to (or the current one): use this for
        // the toggle's active state so it responds immediately.
        selectedLocale: pendingLocale ?? locale,
        isSwitching: pendingLocale !== null,
        toggleLanguage,
        setLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
