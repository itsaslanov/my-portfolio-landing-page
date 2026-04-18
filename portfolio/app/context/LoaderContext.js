'use client';

import { createContext, useContext, useState } from 'react';

const LoaderContext = createContext();

export function LoaderProvider({ children }) {
  const [loadingKey, setLoadingKey] = useState(0);

  const startLoading = () => {
    setLoadingKey(prev => prev + 1);
  };

  return (
    <LoaderContext.Provider value={{ loadingKey, startLoading }}>
      {children}
    </LoaderContext.Provider>
  );
}

export const useLoader = () => useContext(LoaderContext);