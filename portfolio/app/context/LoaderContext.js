'use client';

import { createContext, useCallback, useContext, useState } from 'react';

const LoaderContext = createContext();

export function LoaderProvider({ children }) {
  const [loadingKey, setLoadingKey] = useState(0);
  const [activeLoads, setActiveLoads] = useState(0);

  const startLoading = useCallback(() => {
    setActiveLoads((prev) => prev + 1);
    setLoadingKey(prev => prev + 1);
  }, []);

  const finishLoading = useCallback(() => {
    setActiveLoads((prev) => Math.max(0, prev - 1));
  }, []);

  return (
    <LoaderContext.Provider
      value={{
        loading: activeLoads > 0,
        loadingKey,
        startLoading,
        finishLoading,
      }}
    >
      {children}
    </LoaderContext.Provider>
  );
}

export const useLoader = () => useContext(LoaderContext);
