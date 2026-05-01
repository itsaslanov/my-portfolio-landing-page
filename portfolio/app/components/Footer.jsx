'use client';

import { useLanguage } from '@/app/context/LanguageContext';
import { usePortfolioData } from '@/app/context/PortfolioDataContext';

export default function Footer() {
  const { locale } = useLanguage();
  const { data } = usePortfolioData();
  const { social } = data;

  return (
    <>
      <div className="bg-gradient-to-r from-transparent via-neutral-700 md:mb-[40px] mb-[30px] to-transparent h-[1px] w-full" />

      <div className="social flex gap-2 justify-end md:mb-[40px] mb-[30px]">
        
        {/* Left side text */}
        <div className="font-semibold text-sm mr-auto">
          {locale === 'ko' ? '2019년부터' : 'Est. 2019'}
        </div>

        {/* Social links */}
        {social.map((item) => (
          <a
            key={item._id}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-sm hover:opacity-[0.5] transition"
          >
            {item.name}
          </a>
        ))}
      </div>
    </>
  );
}
