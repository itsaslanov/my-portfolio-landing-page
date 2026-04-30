'use client';

import { useState, useEffect } from "react";
import { useLanguage } from '@/app/context/LanguageContext';
import { getData } from '@/app/utils/getData';
import LanguageToggle from '@/app/components/LanguageToggle';

export default function UserComponent() {
  const { locale } = useLanguage();
  const { user } = getData(locale);

  const [isExpanded, setIsExpanded] = useState(false);

  const toggleReadMore = () => {
    setIsExpanded(prev => !prev);
  };

  // ✅ Language-safe text shortening
  function shortText(text) {
    if (typeof text !== 'string') return '';

    const maxLength = 90; // you can tweak this

    if (text.length <= maxLength) return text;

    return text.slice(0, maxLength);
  }

  // ✅ detect if text is shortened
  const shortened = shortText(user.about);
  const isShortened = shortened.length < user.about.length;

  // ✅ reset on language change (important UX fix)
  useEffect(() => {
    setIsExpanded(false);
  }, [locale]);

  return (
    <>
      <div className="header">
        
        {/* User picture, NAME and JOB */}
        <div className="grid grid-cols-1 gap-3 md:mt-[40px] mt-[30px] sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
          <div className="order-2 flex min-w-0 items-center gap-[16px] sm:order-1">
            <div className="flex shrink-0 items-center">
              <img className="w-[70px]" src="user.png" alt="user png" />
            </div>

            <div className="min-w-0">
              <div className="flex min-w-0 items-center gap-1">
                <h1 className="min-w-0 sm:text-lg text-base font-bold text-white leading-tight [overflow-wrap:anywhere]">
                  {user.fullName}
                </h1>
                <img
                  className="h-auto w-[18px] shrink-0 sm:w-[20px]"
                  src="verified.png"
                  alt="Verified badge"
                />
              </div>

              <p className="mt-1 break-words text-sm leading-snug sm:text-base sm:leading-normal">
                {user.headline}
              </p>
            </div>
          </div>

          <LanguageToggle className="order-1 justify-self-end sm:order-2 sm:mt-1" />
        </div>

        {/* Desktop BIO */}
        <div className="user__bio md:mt-[40px] mt-[30px] hidden md:block">
          <span className="leading-[1.7]">
            {user.about}
          </span>
        </div>

        {/* Mobile BIO */}
        <div className="user__bio md:mt-[40px] mt-[30px] block md:hidden">
          <span className="leading-[1.7] sm:text-[14px] text-[15px] break-words">
            {isExpanded ? user.about : shortened}
            {!isExpanded && isShortened && '...'}
          </span>

          <button
            onClick={toggleReadMore}
            className="sm:text-[14px] text-[15px] underline ml-1"
          >
            {isExpanded
              ? (locale === 'ko' ? '접기' : 'Read less')
              : (locale === 'ko' ? '더 보기' : 'Read more')}
          </button>
        </div>

      </div>
    </>
  );
}
