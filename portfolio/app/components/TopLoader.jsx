'use client';

import { useEffect, useState } from 'react';

export default function TopLoader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let value = 0;

    const interval = setInterval(() => {
      value += Math.random() * 10;

      if (value >= 90) value = 90; // slow near end
      setProgress(value);
    }, 200);

    const finish = () => {
      clearInterval(interval);
      setProgress(100);

      setTimeout(() => setVisible(false), 400);
    };

    if (document.readyState === 'complete') {
      finish();
    } else {
      window.addEventListener('load', finish);
    }

    return () => {
      clearInterval(interval);
      window.removeEventListener('load', finish);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed top-0 left-0 w-full h-[3px] z-[9999] overflow-hidden">
      <div
        className="h-full transition-all duration-300 ease-out"
        style={{
          width: `${progress}%`,
          background:
            'linear-gradient(to right, transparent, #a855f7, rgba(200,162,255,0.5), transparent)',
          boxShadow: '0 0 10px rgba(168,85,247,0.6)',
        }}
      />
    </div>
  );
}