"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useLanguage } from "@/app/context/LanguageContext";
import {
  getWorkCategoryLabel,
  getWorkCategoryBadgeClass,
  getWorkCategoryAccentClass,
} from "@/app/utils/workCategories";

// The panel opens as a card and springs out to fill the viewport. Staggering
// the content until after the surface has mostly expanded is what sells it —
// otherwise the text animates while the shape is still moving under it.
const panelTransition = {
  type: "spring",
  stiffness: 230,
  damping: 30,
  mass: 0.9,
};

const contentVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06, delayChildren: 0.14 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22, filter: "blur(7px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function WorkDetails({
  projectName,
  category,
  description,
  projectImage,
  projectPreview,
  closeModal,
  techList = [],
}) {
  const { locale } = useLanguage();
  // Derived here rather than passed in as a ready-made string. This component
  // already owns `locale` (it localises "View Project" below), so having the
  // parent hand it an English literal was the only reason the badge never
  // followed the language toggle.
  const categoryLabel = getWorkCategoryLabel(category, locale);

  const modalRef = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const opacity = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 180, damping: 28 });
  const y = useSpring(rawY, { stiffness: 180, damping: 28 });
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${x}px ${y}px, rgba(47, 68, 206, 0.16), rgba(255, 255, 255, 0.03) 38%, transparent 72%)`;

  // Fullscreen owns the viewport, so the page behind must not scroll under it,
  // and Escape is the expected way out of a full-bleed surface.
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event) => {
      if (event.key === "Escape") closeModal();
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [closeModal]);

  const handlePointerMove = (event) => {
    const rect = modalRef.current?.getBoundingClientRect();

    if (!rect) return;

    rawX.set(event.clientX - rect.left);
    rawY.set(event.clientY - rect.top);
    opacity.set(1);
  };

  const handlePointerLeave = () => {
    opacity.set(0);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-hidden bg-[#07070a]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
    >
      <motion.div
        ref={modalRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="absolute inset-0 overflow-y-auto overscroll-contain"
        style={{ transformOrigin: "center" }}
        initial={{ opacity: 0, scale: 0.94, borderRadius: 28 }}
        animate={{ opacity: 1, scale: 1, borderRadius: 0 }}
        exit={{ opacity: 0, scale: 0.965, borderRadius: 22 }}
        transition={panelTransition}
      >
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{ background: spotlight, opacity }}
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
        <div className="pointer-events-none absolute left-2 top-2 size-5 border-l border-t border-white/[0.14]" />
        <div className="pointer-events-none absolute bottom-2 right-2 size-5 border-b border-r border-white/[0.14]" />

        <motion.button
          type="button"
          onClick={closeModal}
          aria-label={locale === "ko" ? "프로젝트 상세 닫기" : "Close project details"}
          /* Circular glass rather than a hard-edged square: it sits over a photo,
             and it matches the circular controls used elsewhere in the UI. The
             glyph is inline SVG rather than close.svg so it inherits
             currentColor — it can rest dimmed and brighten on hover, which an
             <img> could not do. */
          className="group fixed right-4 top-4 z-10 inline-flex size-11 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.05] backdrop-blur-md transition-colors duration-200 hover:border-white/[0.18] hover:bg-white/[0.1] sm:right-6 sm:top-6"
          style={{
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.09), 0 6px 20px -8px rgba(0,0,0,0.6)",
          }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 380, damping: 24 }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="text-white/60 transition-all duration-300 ease-out group-hover:rotate-90 group-hover:text-white"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </motion.button>

        <motion.div
          className="relative mx-auto flex min-h-full w-full max-w-5xl flex-col"
          variants={contentVariants}
          initial="hidden"
          animate="show"
        >
          {projectImage && (
            <motion.div
              variants={itemVariants}
              className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-white/[0.02] sm:aspect-[21/9]"
            >
              <motion.img
                src={projectImage}
                alt={projectName}
                className="h-full w-full object-cover grayscale-[0.25]"
                initial={{ scale: 1.04 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Scrim so the close button and badge stay legible over any image. */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07070a] via-[#07070a]/25 to-black/45" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />
            </motion.div>
          )}

          <div className="flex flex-1 flex-col justify-center px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-7 sm:px-8 sm:pb-16 sm:pt-12">
            <motion.div
              variants={itemVariants}
              className={`inline-flex w-fit items-center gap-2 self-start rounded-full border px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] backdrop-blur-md sm:text-xs sm:tracking-[0.16em] ${getWorkCategoryBadgeClass(category)}`}
            >
              <motion.span
                className={`size-1.5 rounded-full ${getWorkCategoryAccentClass(category)}`}
                animate={{ opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              />
              {categoryLabel}
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="mt-5 text-[26px] font-semibold leading-[1.15] tracking-tight text-white sm:text-4xl md:text-5xl md:leading-[1.08]"
            >
              {projectName}
            </motion.h2>

            {description && (
              <motion.p
                variants={itemVariants}
                className="mt-5 max-w-2xl text-[15px] leading-7 text-neutral-400 sm:text-base sm:leading-8"
              >
                {description}
              </motion.p>
            )}

            {techList.length > 0 && (
              <motion.div
                variants={itemVariants}
                className="mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-2.5"
              >
                {techList.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#2F44CE]/20 bg-[#2F44CE]/10 px-3 py-1.5 text-xs font-bold text-[#7f8cff] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur sm:text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </motion.div>
            )}

            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10"
            >
              {projectPreview && (
                <motion.a
                  target="_blank"
                  href={projectPreview}
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-white/[0.08] bg-white/[0.025] px-5 py-2.5 text-sm font-bold text-neutral-200 transition-colors duration-150 hover:bg-white/[0.06] hover:text-white sm:text-[15px]"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 280, damping: 22 }}
                >
                  {locale === "ko" ? "프로젝트 보기" : "View Project"}
                  <img src="arrow-up.svg" className="size-4" alt="" />
                </motion.a>
              )}
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}