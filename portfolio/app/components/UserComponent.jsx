"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useLanguage } from "@/app/context/LanguageContext";
import { usePortfolioData } from "@/app/context/PortfolioDataContext";
import LanguageToggle from "@/app/components/LanguageToggle";
import { sortSocialLinks } from "@/app/utils/socialLinks";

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
    transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] },
  },
};

const statMotion = {
  hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
  show: (index) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.48,
      delay: 0.26 + index * 0.05,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const CONTACT_EMAIL = "its.aslanov@gmail.com";

// The bio text comes from the database (en / ko). Any mention of
// myspeak.team in it becomes a link.
const BIO_LINK_TEXT = "myspeak.team";
const BIO_LINK_URL = "https://myspeak.team";

function withBioLinks(text) {
  return text.split(BIO_LINK_TEXT).flatMap((part, index) =>
    index === 0
      ? [part]
      : [
          <a
            key={index}
            href={BIO_LINK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-neutral-200 underline decoration-white/20 underline-offset-4 transition-colors duration-150 hover:text-white hover:decoration-white/50"
          >
            {BIO_LINK_TEXT}
          </a>,
          part,
        ]
  );
}

// Link row order; anything not listed keeps its original order after these.
export default function UserComponent() {
  const { locale } = useLanguage();
  const { data } = usePortfolioData();
  const { user, work, social } = data;
  const isKo = locale === "ko";
  const cardRef = useRef(null);
  const rawSpotlightX = useMotionValue(0);
  const rawSpotlightY = useMotionValue(0);
  const spotlightOpacity = useMotionValue(0);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const spotlightX = useSpring(rawSpotlightX, { stiffness: 180, damping: 28 });
  const spotlightY = useSpring(rawSpotlightY, { stiffness: 180, damping: 28 });
  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 24 });
  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${spotlightX}px ${spotlightY}px, rgba(47, 68, 206, 0.18), rgba(255, 255, 255, 0.035) 38%, transparent 72%)`;

  const [isExpanded, setIsExpanded] = useState(false);

  const toggleReadMore = () => {
    setIsExpanded((prev) => !prev);
  };

  function shortText(text) {
    if (typeof text !== "string") return "";

    const maxLength = 104;

    if (text.length <= maxLength) return text;

    return text.slice(0, maxLength);
  }

  const shortened = shortText(user.about);
  const isShortened = shortened.length < user.about.length;
  const visibleLinks = sortSocialLinks(social).slice(0, 3);
  const stats = [
    { label: isKo ? "경력 (년)" : "Years experience", value: "4+" },
    {
      label: isKo ? "프로젝트" : "Projects",
      value: String(work.length).padStart(2, "0"),
    },
    { label: isKo ? "활동 지역" : "Based in", value: isKo ? "부산" : "Busan" },
  ];

  const handlePointerMove = (event) => {
    const rect = cardRef.current?.getBoundingClientRect();

    if (!rect) return;

    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;

    rawSpotlightX.set(localX);
    rawSpotlightY.set(localY);
    rawRotateY.set(((localX - rect.width / 2) / rect.width) * 3.5);
    rawRotateX.set(((rect.height / 2 - localY) / rect.height) * 3.5);
    spotlightOpacity.set(1);
  };

  const handlePointerLeave = () => {
    spotlightOpacity.set(0);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  useEffect(() => {
    setIsExpanded(false);
  }, [locale]);

  return (
    <motion.section
      className="header mt-5 sm:mt-[30px] md:mt-[40px]"
      variants={heroContainer}
      initial="hidden"
      animate="show"
    >
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="group relative overflow-hidden rounded-sm border border-white/[0.08] bg-black/20 p-3.5 backdrop-blur-sm transition-colors duration-200 hover:border-white/[0.12] sm:p-5"
        whileHover={{ y: -2 }}
        transition={{ type: "spring", stiffness: 240, damping: 24 }}
        style={{
          rotateX,
          rotateY,
          transformPerspective: 1200,
          transformStyle: "preserve-3d",
        }}
      >
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{ background: spotlight, opacity: spotlightOpacity }}
        />
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:linear-gradient(115deg,rgba(255,255,255,0.04),transparent_34%,rgba(255,255,255,0.018)_68%,transparent)]" />
        <div
          className="pointer-events-none absolute right-4 top-[54px] hidden grid-cols-4 gap-2 opacity-[0.13] sm:grid"
          aria-hidden="true"
        >
          {Array.from({ length: 16 }).map((_, index) => (
            <span key={index} className="size-1 rounded-full bg-white" />
          ))}
        </div>
        <div className="pointer-events-none absolute left-2 top-2 size-5 border-l border-t border-white/[0.14]" />
        <div className="pointer-events-none absolute bottom-2 right-2 size-5 border-b border-r border-white/[0.14]" />

        <motion.div
          className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-transparent via-white/35 to-transparent"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.div
          className="relative z-10 flex items-start justify-end"
          variants={heroItem}
        >
          <LanguageToggle className="mt-[-2px]" />
        </motion.div>

        <div className="relative z-10 mt-4 grid grid-cols-[64px_minmax(0,1fr)] gap-3 sm:mt-5 sm:gap-4 md:grid-cols-[88px_minmax(0,1fr)] md:gap-6">
          <motion.div
            className="relative flex items-center md:block"
            variants={heroItem}
          >
            <motion.div
              className="relative size-16 shrink-0 overflow-hidden rounded-full border border-white/[0.1] bg-black/30 p-1 md:size-[78px]"
              whileHover={{
                scale: 1.05,
                rotate: -1.5,
                boxShadow: "0 0 34px rgba(47, 68, 206, 0.28)",
              }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
            >
              <motion.span
                className="absolute inset-0 rounded-full border border-white/[0.08]"
                animate={{ rotate: 360 }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                style={{ borderTopColor: "rgba(47, 68, 206, 0.78)" }}
              />
              <img
                className="relative h-full w-full rounded-full object-cover grayscale transition duration-200 group-hover:grayscale-0"
                src="user.png"
                alt={user.fullName}
              />
              {/* Availability isn't stored in the data yet, so this always shows. */}
              <span
                role="img"
                aria-label={isKo ? "구직 중" : "Available for work"}
                title={isKo ? "구직 중" : "Available for work"}
                className="absolute bottom-1.5 right-1.5 size-3 rounded-full bg-[#22c55e] ring-2 ring-black"
              />
            </motion.div>
          </motion.div>

          <div className="min-w-0">
            <motion.div
              className="flex min-w-0 items-end gap-2"
              variants={heroItem}
            >
              <h1 className="group/name min-w-0 text-[22px] font-bold leading-none text-white sm:text-[32px] [overflow-wrap:anywhere]">
                {(user.fullName || "").split("").map((letter, index) => (
                  <motion.span
                    key={`${letter}-${index}`}
                    className="inline-block"
                    whileHover={{
                      y: -3,
                      color: "#ffffff",
                      textShadow: "0 0 18px rgba(47, 68, 206, 0.38)",
                    }}
                    transition={{ type: "spring", stiffness: 420, damping: 22 }}
                  >
                    {letter === " " ? "\u00A0" : letter}
                  </motion.span>
                ))}
              </h1>
            </motion.div>

            <motion.p
              className="mt-2 max-w-[620px] text-[15px] font-semibold leading-6 text-neutral-200 sm:mt-2.5 sm:text-lg sm:leading-7"
              variants={heroItem}
            >
              {user.headline}
            </motion.p>

            <motion.div
              className="mt-4 border-t border-white/[0.06] pt-4 sm:mt-5 sm:pt-5"
              variants={heroItem}
            >
              <div className="hidden md:block">
                <span className="leading-[1.85] text-neutral-400 [text-wrap:pretty]">
                  {withBioLinks(user.about)}
                </span>
              </div>

              <div className="block md:hidden">
                <span className="break-words text-sm leading-6 sm:text-[14px] sm:leading-[1.75]">
                  {withBioLinks(isExpanded ? user.about : shortened)}
                  {!isExpanded && isShortened && "..."}
                </span>

                <button
                  type="button"
                  onClick={toggleReadMore}
                  className="ml-1 text-sm font-semibold text-white underline decoration-white/20 underline-offset-4 transition-opacity duration-100 hover:opacity-60 sm:text-[14px]"
                >
                  {isExpanded
                    ? (locale === "ko" ? "접기" : "Read less")
                    : (locale === "ko" ? "더 보기" : "Read more")}
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="relative z-10 mt-5 grid grid-cols-3 overflow-hidden border-y border-white/[0.06] sm:mt-6"
          variants={heroItem}
        >
          {stats.map((item, index) => (
            <motion.div
              key={item.label}
              custom={index}
              variants={statMotion}
              className="group/stat border-r border-white/[0.06] px-2.5 py-3 last:border-r-0 sm:px-4"
              whileHover={{ y: -2, backgroundColor: "rgba(255,255,255,0.018)" }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
            >
              <div className="overflow-hidden text-[15px] font-bold leading-none text-white sm:text-lg">
                {item.value}
              </div>
              <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.08em] text-neutral-600 transition-colors duration-150 group-hover/stat:text-neutral-400 sm:text-[11px] sm:tracking-[0.14em]">
                {item.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="relative z-10 mt-4 flex flex-wrap items-center gap-2 sm:gap-x-4"
          variants={heroItem}
        >
          {/* Full width on its own line on mobile; inline from 640px. */}
          <motion.a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex min-h-8 w-full items-center justify-center rounded-full bg-[#f0efea] px-3.5 py-1.5 text-xs font-medium text-[#0b0b0b] outline-none transition-colors duration-150 hover:bg-[#e4e4e7] focus-visible:ring-2 focus-visible:ring-white/50 sm:min-h-9 sm:w-auto sm:text-[13px]"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
          >
            {isKo ? "연락하기" : "Contact me"}
          </motion.a>

          {visibleLinks.map((item) => (
              <motion.a
                key={item._id}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link relative inline-flex min-h-8 items-center gap-1.5 overflow-hidden rounded-full border border-white/[0.08] bg-black/25 px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-neutral-400 backdrop-blur transition-colors duration-100 hover:border-white/[0.14] hover:bg-white/[0.045] hover:text-white sm:min-h-9 sm:gap-2 sm:text-xs sm:tracking-[0.12em]"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
              >
                <span className="pointer-events-none absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent transition-transform duration-500 group-hover/link:translate-x-[120%]" />
                <span className="relative z-10">{item.name}</span>
                <span className="relative z-10 inline-flex size-5 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.025] transition-colors duration-100 group-hover/link:border-[#2F44CE]/40 group-hover/link:bg-[#2F44CE]/20 sm:size-6">
                  <img src="arrow-up.svg" className="size-3 sm:size-3.5" alt="" />
                </span>
              </motion.a>
            ))}
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
