'use client';

import { useEffect, useState } from 'react';
import { useLoader } from '@/app/context/LoaderContext';

export default function TopLoader() {
  const { loadingKey } = useLoader();

  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let value = 0;
    setVisible(true);
    setProgress(0);

    const interval = setInterval(() => {
      value += Math.random() * 10;
      if (value >= 90) value = 90;
      setProgress(value);
    }, 200);

    const finish = () => {
      clearInterval(interval);
      setProgress(100);
      setTimeout(() => setVisible(false), 400);
    };

    const timeout = setTimeout(finish, 800);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [loadingKey]); // 🔥 IMPORTANT PART

  if (!visible) return null;

  return (
    <div className="fixed top-0 left-0 w-full h-[1.5px] z-[9999] overflow-hidden">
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