'use client';

import { useEffect, useState } from 'react';
import { useLoader } from '@/app/context/LoaderContext';

export default function TopLoader() {
  const { loading, loadingKey } = useLoader();

  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!loading || loadingKey === 0) return;

    setVisible(true);
    setProgress(8);

    const interval = setInterval(() => {
      setProgress((current) => Math.min(current + Math.random() * 10, 90));
    }, 200);

    return () => {
      clearInterval(interval);
    };
  }, [loading, loadingKey]);

  useEffect(() => {
    if (loading || !visible) return;

    setProgress(100);
    const timeout = setTimeout(() => setVisible(false), 400);

    return () => {
      clearTimeout(timeout);
    };
  }, [loading, visible]);

  if (!visible) return null;

  return (
    <div className="fixed top-0 left-0 w-full h-[1px] z-[9999] overflow-hidden">
      <div
        className="h-full transition-all duration-300 ease-out"
        style={{
          width: `${progress}%`,
          background: 'linear-gradient(to right, transparent, #a855f7, rgba(200,162,255,0.5), transparent)',
        }}
      />
    </div>
  );
}
