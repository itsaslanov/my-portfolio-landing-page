"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useLanguage } from "@/app/context/LanguageContext";
import { usePortfolioData } from "@/app/context/PortfolioDataContext";

export default function Footer() {
  const { locale } = useLanguage();
  const { data } = usePortfolioData();
  const { social } = data;
  const footerRef = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const opacity = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 180, damping: 28 });
  const y = useSpring(rawY, { stiffness: 180, damping: 28 });
  const spotlight = useMotionTemplate`radial-gradient(340px circle at ${x}px ${y}px, rgba(47, 68, 206, 0.15), rgba(255, 255, 255, 0.03) 42%, transparent 74%)`;

  const handlePointerMove = (event) => {
    const rect = footerRef.current?.getBoundingClientRect();

    if (!rect) return;

    rawX.set(event.clientX - rect.left);
    rawY.set(event.clientY - rect.top);
    opacity.set(1);
  };

  const handlePointerLeave = () => {
    opacity.set(0);
  };

  return (
    <motion.footer
      className="mb-[30px] mt-8 md:mb-[40px] md:mt-[34px]"
      initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        ref={footerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="group relative overflow-hidden rounded-sm border border-white/[0.07] bg-black/15 px-3.5 py-3.5 backdrop-blur-sm transition-colors duration-150 hover:border-white/[0.11] sm:px-5 sm:py-4"
        whileHover={{ y: -2 }}
        transition={{ type: "spring", stiffness: 240, damping: 24 }}
      >
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{ background: spotlight, opacity }}
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#2F44CE]/35 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />

        <div className="relative z-10 flex flex-wrap items-center gap-2">
          <div className="mr-auto flex w-full items-center gap-2 text-sm font-semibold text-neutral-500 sm:w-auto">
            <motion.span
              className="size-1.5 rounded-full bg-[#2F44CE]"
              animate={{ opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />
            {locale === "ko" ? "2019년부터" : "Est. 2019"}
          </div>

          {social.map((item, index) => (
            <motion.a
              key={item._id}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link relative inline-flex min-h-8 items-center gap-1.5 overflow-hidden rounded-full border border-white/[0.08] bg-black/25 px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-neutral-400 backdrop-blur transition-colors duration-100 hover:border-white/[0.14] hover:bg-white/[0.045] hover:text-white sm:min-h-9 sm:gap-2 sm:text-xs sm:tracking-[0.12em]"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
            >
              <span className="pointer-events-none absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent transition-transform duration-500 group-hover/link:translate-x-[120%]" />
              <span className="relative z-10 text-[10px] text-neutral-600 transition-colors duration-100 group-hover/link:text-[#8c97ff]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="relative z-10">{item.name}</span>
              <span className="relative z-10 inline-flex size-5 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.025] transition-colors duration-100 group-hover/link:border-[#2F44CE]/40 group-hover/link:bg-[#2F44CE]/20 sm:size-6">
                <img src="arrow-up.svg" className="size-3 sm:size-3.5" alt="" />
              </span>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </motion.footer>
  );
}
