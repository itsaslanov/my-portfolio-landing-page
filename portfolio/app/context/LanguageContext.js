'use client';

import { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [locale, setLocale] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('locale') || 'en';
    setLocale(saved);
  }, []);

  useEffect(() => {
    if (locale) {
      localStorage.setItem('locale', locale);
    }
  }, [locale]);

  const toggleLanguage = () => {
    setLocale((prev) => (prev === 'en' ? 'ko' : 'en'));
  };

  // ✅ ADD THIS
  const setLanguage = (lang) => {
    setLocale(lang);
  };

  if (!locale) return null;

  return (
    <LanguageContext.Provider value={{ locale, toggleLanguage, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}