"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useLanguage } from "@/app/context/LanguageContext";

export default function WorkDetails({
  projectName,
  description,
  projectImage,
  projectPreview,
  closeModal,
}) {
  const { locale } = useLanguage();
  const modalRef = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const opacity = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 180, damping: 28 });
  const y = useSpring(rawY, { stiffness: 180, damping: 28 });
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, rgba(47, 68, 206, 0.18), rgba(255, 255, 255, 0.035) 38%, transparent 72%)`;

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
      className="fixed inset-0 z-50 flex h-full w-full items-center justify-center overflow-hidden bg-black/70 px-3 backdrop-blur-sm sm:px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={closeModal}
    >
      <motion.div
        ref={modalRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative max-h-[88svh] w-full max-w-2xl overflow-hidden rounded-sm border border-white/[0.12] bg-black/85 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-md"
        initial={{ opacity: 0, y: 24, scale: 0.96, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: 12, scale: 0.97, filter: "blur(8px)" }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
      >
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{ background: spotlight, opacity }}
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        <div className="pointer-events-none absolute left-2 top-2 size-5 border-l border-t border-white/[0.14]" />
        <div className="pointer-events-none absolute bottom-2 right-2 size-5 border-b border-r border-white/[0.14]" />

        <motion.button
          onClick={closeModal}
          className="absolute right-3 top-3 z-10 inline-flex size-9 items-center justify-center rounded-sm border border-white/[0.1] bg-black/60 transition-colors duration-100 hover:bg-white/[0.08] sm:right-4 sm:top-4 sm:size-10"
          aria-label="Close project details"
          whileHover={{ rotate: 90, scale: 1.04 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
        >
          <img src="close.svg" className="size-5" alt="" />
        </motion.button>

        {projectImage && (
          <div className="relative aspect-[16/11] overflow-hidden border-b border-white/[0.08] bg-white/[0.02] sm:aspect-[16/10]">
            <motion.img
              src={projectImage}
              alt={projectName}
              className="h-full w-full object-cover grayscale-[0.25]"
              initial={{ scale: 1.04 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />
          </div>
        )}

        <div className="relative z-10 p-4 sm:p-6">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-neutral-500 sm:text-[11px] sm:tracking-[0.14em]">
            <motion.span
              className="size-1.5 rounded-full bg-[#2F44CE]"
              animate={{ opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />
            Case
          </div>

          <h2 className="mb-3 text-base font-semibold leading-6 text-white md:text-xl md:leading-tight">
            {projectName}
          </h2>

          <p className="text-[13px] font-normal leading-6 text-neutral-400 sm:text-sm">
            {description}
          </p>

          <div className="mt-4 flex items-center justify-between sm:mt-[18px]">
            <motion.a
              target="_blank"
              href={projectPreview}
              rel="noopener noreferrer"
              className="inline-flex min-h-9 w-full items-center justify-center gap-2 rounded-sm border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-sm font-bold text-neutral-200 transition-colors duration-100 hover:bg-white/[0.06] hover:text-white sm:w-auto"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
            >
              {locale === "ko" ? "프로젝트 보기" : "View Project"}
              <img src="arrow-up.svg" className="size-4" alt="" />
            </motion.a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
