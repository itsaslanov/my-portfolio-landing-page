'use client';

import { useLanguage } from '@/app/context/LanguageContext';
import { motion } from 'framer-motion';

const inactiveBackground = 'rgba(255, 255, 255, 0)';

export default function LanguageToggle({ className = '' }) {

  // selectedLocale flips immediately on click, while the page fades out.
  const { selectedLocale: locale, setLanguage } = useLanguage();

  const handleChange = (lang) => {
    if (lang === locale) return;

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
            {lang === 'ko' ? <span lang="ko">한국어</span> : 'EN'}
          </motion.button>
        );
      })}
    </div>
  );
}
