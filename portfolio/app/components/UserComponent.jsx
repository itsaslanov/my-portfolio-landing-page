'use client';

import { useState, useEffect } from "react";
import { useLanguage } from '@/app/context/LanguageContext';
import { getData } from '@/app/utils/getData';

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
        <div className="flex items-center gap-[16px] md:mt-[40px] mt-[30px]">
          <div className="flex items-center">
            <img className="w-[70px]" src="user.png" alt="user png" />
          </div>

          <div>
            <div className="flex items-center gap-1">
              <span className="sm:text-lg text-base font-bold text-white">
                {user.fullName}
              </span>
              <img className="w-[20px]" src="verified.png" />
            </div>

            <p>{user.headline}</p>
          </div>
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