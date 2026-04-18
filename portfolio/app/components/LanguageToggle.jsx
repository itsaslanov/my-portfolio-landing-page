'use client';

import { useLanguage } from '@/app/context/LanguageContext';
import { useLoader } from '@/app/context/LoaderContext';

export default function LanguageToggle() {

  const { locale, setLanguage } = useLanguage();
  const { startLoading } = useLoader();

  const handleChange = (lang) => {
    if (lang === locale) return;

    startLoading();
    setLanguage(lang);
  };


  return (
    <div
      style={{
        position: 'fixed',
        top: 20,
        right: 20,
        display: 'flex',
        gap: 6,
        padding: 4,
        borderRadius: 999,
        background: 'rgba(0,0,0,0.4)',
        backdropFilter: 'blur(2.5px)',
        zIndex: 1
      }}
    >
      {/* KO */}
      <button
        onClick={() => handleChange('ko')}
        style={{
          padding: '6px 10px',
          borderRadius: 999,
          fontSize: 12,
          fontWeight: '600',
          border: 'none',
          cursor: 'pointer',
          background: locale === 'ko' ? '#fff' : 'transparent',
          color: locale === 'ko' ? '#000' : '#aaa',
          transition: 'all 0.2s ease',
        }}
      >
        Korean
      </button>
      {/* EN */}
      <button
        onClick={() => handleChange('en')}
        style={{
          padding: '6px 10px',
          borderRadius: 999,
          fontSize: 12,
          fontWeight: '600',
          border: 'none',
          cursor: 'pointer',
          background: locale === 'en' ? '#fff' : 'transparent',
          color: locale === 'en' ? '#000' : '#aaa',
          transition: 'all 0.2s ease',
        }}
      >
        English
      </button>


    </div>
  );
}

