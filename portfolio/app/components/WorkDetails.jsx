'use client';

import { motion } from "framer-motion";
import { useLanguage } from '@/app/context/LanguageContext';

export default function WorkDetails({
  projectName,
  description,
  projectImage,
  projectPreview,
  closeModal,
}) {

  const { locale } = useLanguage();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center w-full h-full overflow-hidden backdrop-blur-sm">
      
      <motion.div
        className="relative border shadow-sm bg-gradient-to-l from-midnight to-navy border-white/10"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
      >

        {/* Close button */}
        <button
          onClick={closeModal}
          className="absolute p-2 rounded-sm top-5 right-5 bg-midnight hover:bg-gray-500"
        >
          <img src="close.svg" className="w-6 h-6" alt="Close" />
        </button>

        {/* Image */}
        <img src={projectImage} alt={projectName} className="w-full" />

        <div className="p-5">

          {/* Title */}
          <h2 className="md:text-xl text-base text-white font-semibold mb-[15px]">
            {projectName}
          </h2>

          {/* Description */}
          <p className="font-normal text-sm text-neutral-400">
            {description}
          </p>

          {/* Link */}
          <div className="flex items-center justify-between mt-[15px]">
            <a
              target="_blank"
              href={projectPreview}
              rel="noopener noreferrer"
              className="text-sm text-neutral-300 inline-flex items-center gap-[5px] cursor-pointer transition-opacity duration-100 hover:opacity-50"
            >
              {locale === 'ko' ? '프로젝트 보기' : 'View Project'}
              <img src="arrow-up.svg" className="size-4" alt="" />
            </a>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
