"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/app/context/LanguageContext";
import { usePortfolioData } from "@/app/context/PortfolioDataContext";
import LanguageToggle from "@/app/components/LanguageToggle";

const heroContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function UserComponent() {
  const { locale } = useLanguage();
  const { data } = usePortfolioData();
  const { user, experience, work, social } = data;

  const [isExpanded, setIsExpanded] = useState(false);

  const toggleReadMore = () => {
    setIsExpanded((prev) => !prev);
  };

  function shortText(text) {
    if (typeof text !== "string") return "";

    const maxLength = 90;

    if (text.length <= maxLength) return text;

    return text.slice(0, maxLength);
  }

  const shortened = shortText(user.about);
  const isShortened = shortened.length < user.about.length;
  const stats = [
    { label: locale === "ko" ? "경력" : "Experience", value: experience.length },
    { label: locale === "ko" ? "작업" : "Projects", value: work.length },
    { label: locale === "ko" ? "링크" : "Links", value: social.length },
  ];

  useEffect(() => {
    setIsExpanded(false);
  }, [locale]);

  return (
    <motion.section
      className="header mt-[30px] md:mt-[40px]"
      variants={heroContainer}
      initial="hidden"
      animate="show"
    >
      <div className="relative overflow-hidden rounded-sm border border-white/[0.08] bg-black/20 p-4 backdrop-blur-sm sm:p-5">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-600 to-transparent" />

        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start"
          variants={heroItem}
        >
          <div className="order-2 flex min-w-0 items-center gap-4 sm:order-1">
            <motion.div
              className="relative flex shrink-0 items-center"
              whileHover={{ scale: 1.04, rotate: -1 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
            >
              <div className="absolute inset-0 rounded-full border border-white/[0.08]" />
              <img
                className="relative w-[76px] rounded-full border border-white/[0.1] bg-black/30 p-1"
                src="user.png"
                alt={user.fullName}
              />
              <span className="absolute -right-1 bottom-1 size-3 rounded-full border border-black bg-[#2F44CE]" />
            </motion.div>

            <div className="min-w-0">
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                <span className="size-1.5 rounded-full bg-[#2F44CE]" />
                Portfolio
              </div>

              <div className="flex min-w-0 items-center gap-1.5">
                <h1 className="min-w-0 text-lg font-bold leading-tight text-white sm:text-xl [overflow-wrap:anywhere]">
                  {user.fullName}
                </h1>
                <img
                  className="h-auto w-[18px] shrink-0 sm:w-[20px]"
                  src="verified.png"
                  alt="Verified badge"
                />
              </div>

              <p className="mt-1 max-w-xl break-words text-sm leading-snug text-neutral-400 sm:text-base sm:leading-normal">
                {user.headline}
              </p>
            </div>
          </div>

          <motion.div variants={heroItem} className="order-1 justify-self-end sm:order-2">
            <LanguageToggle className="sm:mt-1" />
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-5 border-t border-white/[0.06] pt-5"
          variants={heroItem}
        >
          <div className="hidden md:block">
            <span className="leading-[1.8] text-neutral-400">
              {user.about}
            </span>
          </div>

          <div className="block md:hidden">
            <span className="break-words text-[15px] leading-[1.75] sm:text-[14px]">
              {isExpanded ? user.about : shortened}
              {!isExpanded && isShortened && "..."}
            </span>

            <button
              onClick={toggleReadMore}
              className="ml-1 text-[15px] font-semibold text-white underline decoration-white/20 underline-offset-4 transition-opacity duration-100 hover:opacity-60 sm:text-[14px]"
            >
              {isExpanded
                ? (locale === "ko" ? "접기" : "Read less")
                : (locale === "ko" ? "더 보기" : "Read more")}
            </button>
          </div>
        </motion.div>

        <motion.div
          className="mt-5 grid grid-cols-3 overflow-hidden rounded-sm border border-white/[0.06] bg-white/[0.012]"
          variants={heroItem}
        >
          {stats.map((item) => (
            <div
              key={item.label}
              className="border-r border-white/[0.06] px-3 py-3 last:border-r-0 sm:px-4"
            >
              <div className="text-lg font-bold text-white">{item.value}</div>
              <div className="mt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-600">
                {item.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
