'use client';

import { useLanguage } from '@/app/context/LanguageContext';
import { useLoader } from '@/app/context/LoaderContext';
import { motion } from 'framer-motion';

export default function LanguageToggle() {

  const { locale, setLanguage } = useLanguage();
  const { startLoading } = useLoader();

  const handleChange = (lang) => {
    if (lang === locale) return;

    startLoading();
    setLanguage(lang);
  };

  const buttonStyle = (active) => ({
    padding: '6px 10px',
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 600,
    border: 'none',
    cursor: 'pointer',
    background: active ? '#fff' : 'transparent',
    color: active ? '#000' : '#aaa',
  });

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
      {['ko', 'en'].map((lang) => {
        const active = locale === lang;

        return (
          <motion.button
            key={lang}
            onClick={() => handleChange(lang)}
            whileTap={{ scale: 0.92 }}
            whileHover={{ scale: 1.05 }}
            animate={{
              backgroundColor: active ? '#ffffff' : 'transparent',
              color: active ? '#000000' : '#aaa',
            }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            style={buttonStyle(active)}
          >
            {lang === 'ko' ? 'Korean' : 'English'}
          </motion.button>
        );
      })}
    </div>
  );
}