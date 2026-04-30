'use client';

import { useLanguage } from '@/app/context/LanguageContext';
import { useLoader } from '@/app/context/LoaderContext';
import { motion } from 'framer-motion';

const inactiveBackground = 'rgba(255, 255, 255, 0)';

export default function LanguageToggle({ className = '' }) {

  const { locale, setLanguage } = useLanguage();
  const { startLoading } = useLoader();

  const handleChange = (lang) => {
    if (lang === locale) return;

    startLoading();
    setLanguage(lang);
  };

  const buttonStyle = (active) => ({
    padding: '5px 9px',
    borderRadius: 999,
    fontSize: 11,
    fontWeight: 600,
    border: 'none',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    background: active ? '#fff' : inactiveBackground,
    color: active ? '#000' : '#aaa',
  });

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        alignItems: 'center',
        flexShrink: 0,
        gap: 4,
        padding: 3,
        maxWidth: '100%',
        borderRadius: 999,
        background: 'rgba(0,0,0,0.4)',
        backdropFilter: 'blur(2.5px)',
        zIndex: 1
      }}
    >
      {['ko', 'en'].map((lang) => {
        const active = locale === lang;

        return (
          <motion.button
            key={lang}
            type="button"
            aria-label={lang === 'ko' ? 'Korean' : 'English'}
            onClick={() => handleChange(lang)}
            whileTap={{ scale: 0.92 }}
            whileHover={{ scale: 1.05 }}
            animate={{
              backgroundColor: active ? '#ffffff' : inactiveBackground,
              color: active ? '#000000' : '#aaa',
            }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            style={buttonStyle(active)}
          >
            <span className="hidden sm:inline">
              {lang === 'ko' ? 'Korean' : 'English'}
            </span>
            <span className="sm:hidden">
              {lang === 'ko' ? 'KO' : 'EN'}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
