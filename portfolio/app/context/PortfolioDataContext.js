'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useLanguage } from './LanguageContext';
import { useLoader } from './LoaderContext';
import { getEmptyPortfolioData } from '@/app/utils/portfolioSupabase';

const PortfolioDataContext = createContext(null);

export function PortfolioDataProvider({ children }) {
  const { locale, isSwitching } = useLanguage();
  const { finishLoading, startLoading } = useLoader();
  const [data, setData] = useState(() => getEmptyPortfolioData());
  const [status, setStatus] = useState('idle');
  const [loadedLocale, setLoadedLocale] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const fallback = getEmptyPortfolioData();

    startLoading();
    setStatus('loading');

    fetch(`/api/public-data?locale=${locale}`, { cache: 'no-store' })
      .then((response) => response.json())
      .then((payload) => {
        if (cancelled) return;

        setData(payload.data || fallback);
        setStatus(payload.source || 'ready');
        setLoadedLocale(locale);
      })
      .catch(() => {
        if (cancelled) return;

        setData(fallback);
        setStatus('fallback');
        setLoadedLocale(locale);
      })
      .finally(() => {
        if (!cancelled) {
          finishLoading();
        }
      });

    return () => {
      cancelled = true;
      finishLoading();
    };
  }, [finishLoading, locale, startLoading]);

  // Hide the page only until the first load. On a language switch, keep the
  // current content on screen until the new locale's data arrives.
  const dataIsReady = loadedLocale !== null;
  // Language switch: hidden while fading out and while the new language's
  // data loads, so the page never shows a mix of both languages.
  const swapState = isSwitching || loadedLocale !== locale ? 'out' : 'in';

  return (
    <PortfolioDataContext.Provider value={{ data, status }}>
      {dataIsReady ? (
        <div className="lang-swap" data-lang-state={swapState} aria-busy={swapState === 'out'}>
          {children}
        </div>
      ) : null}
    </PortfolioDataContext.Provider>
  );
}

export function usePortfolioData() {
  const context = useContext(PortfolioDataContext);

  if (!context) {
    throw new Error('usePortfolioData must be used inside PortfolioDataProvider');
  }

  return context;
}
