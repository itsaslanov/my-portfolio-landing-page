"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/app/context/LanguageContext";

export default function WorkDetails({
  projectName,
  description,
  projectImage,
  projectPreview,
  closeModal,
}) {
  const { locale } = useLanguage();

  return (
    <motion.div
      className="fixed inset-0 z-50 flex h-full w-full items-center justify-center overflow-hidden bg-black/70 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={closeModal}
    >
      <motion.div
        className="relative w-full max-w-2xl overflow-hidden rounded-sm border border-white/[0.1] bg-black/90"
        initial={{ opacity: 0, y: 24, scale: 0.96, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: 12, scale: 0.97, filter: "blur(8px)" }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          onClick={closeModal}
          className="absolute right-4 top-4 z-10 inline-flex size-10 items-center justify-center rounded-sm border border-white/[0.1] bg-black/60 transition-colors duration-100 hover:bg-white/[0.08]"
          aria-label="Close project details"
        >
          <img src="close.svg" className="size-5" alt="" />
        </button>

        {projectImage && (
          <div className="relative aspect-[16/10] overflow-hidden border-b border-white/[0.08] bg-white/[0.02]">
            <img src={projectImage} alt={projectName} className="h-full w-full object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
          </div>
        )}

        <div className="p-5 sm:p-6">
          <h2 className="mb-[15px] text-base font-semibold text-white md:text-xl">
            {projectName}
          </h2>

          <p className="text-sm font-normal leading-6 text-neutral-400">
            {description}
          </p>

          <div className="mt-[18px] flex items-center justify-between">
            <a
              target="_blank"
              href={projectPreview}
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-2 rounded-sm border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-sm font-bold text-neutral-200 transition-colors duration-100 hover:bg-white/[0.05] hover:text-white"
            >
              {locale === "ko" ? "프로젝트 보기" : "View Project"}
              <img src="arrow-up.svg" className="size-4" alt="" />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
