"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useLanguage } from "@/app/context/LanguageContext";
import { usePortfolioData } from "@/app/context/PortfolioDataContext";
import {
  getWorkCategoryLabel,
  getWorkCategoryBadgeClass,
  normalizeWorkCategory,
} from "@/app/utils/workCategories";
import WorkDetails from "./WorkDetails";

const sectionMotion = {
  hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const rowMotion = {
  hidden: { opacity: 0, y: 24, filter: "blur(10px)" },
  show: (index) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.58,
      delay: index * 0.05,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const WORK_FILTERS = [
  {
    value: "all",
    labels: {
      en: "All",
      ko: "\uc804\uccb4",
    },
  },
  {
    value: "design",
    labels: {
      en: "Design",
      ko: "\ub514\uc790\uc778",
    },
  },
  {
    value: "development",
    labels: {
      en: "Development",
      ko: "\uac1c\ubc1c",
    },
  },
];

function matchesWorkFilter(card, filter) {
  const category = normalizeWorkCategory(card.workCategory);

  if (filter === "design") {
    return category === "design";
  }

  if (filter === "development") {
    return category === "development";
  }

  return true;
}

function CategoryBadge({ category, label }) {
  return (
    <span
      className={`inline-flex h-5 items-center rounded-full border px-2 text-[9px] font-bold uppercase tracking-[0.14em] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-md ${getWorkCategoryBadgeClass(category)}`}
    >
      {label}
    </span>
  );
}

function WorkRow({
  card,
  index,
  locale,
  canShowHoverPreview,
  setPreview,
  setSelectedWork,
}) {
  const rowRef = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const opacity = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 180, damping: 28 });
  const y = useSpring(rawY, { stiffness: 180, damping: 28 });
  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${x}px ${y}px, rgba(47, 68, 206, 0.14), rgba(255, 255, 255, 0.03) 42%, transparent 74%)`;
  const category = normalizeWorkCategory(card.workCategory);
  const categoryLabel = getWorkCategoryLabel(category, locale);

   const techList = card.usedTech
    ? card.usedTech.split(",").map((tech) => tech.trim()).filter(Boolean)
    : [];

  const rowGridClass = card.projectImage
    ? "relative z-10 grid gap-3.5 px-3.5 py-4 transition-colors duration-150 sm:gap-4 sm:px-5 sm:py-5 md:grid-cols-[104px_minmax(0,1fr)_auto] md:items-center md:py-6"
    : "relative z-10 grid gap-3.5 px-3.5 py-4 transition-colors duration-150 sm:gap-4 sm:px-5 sm:py-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:py-6";

  const handlePointerMove = (event) => {
    const rect = rowRef.current?.getBoundingClientRect();

    if (!rect) return;

    rawX.set(event.clientX - rect.left);
    rawY.set(event.clientY - rect.top);
    opacity.set(1);
  };

  const handlePointerLeave = () => {
    opacity.set(0);
    setPreview(null);
  };

  return (
    <motion.article
      ref={rowRef}
      custom={index}
      variants={rowMotion}
      initial="hidden"
      animate="show"
      className="group relative overflow-hidden border-b border-white/[0.06] last:border-b-0"
      onPointerMove={handlePointerMove}
      onMouseEnter={() => {
        if (canShowHoverPreview() && card.projectImage) setPreview(card);
      }}
      onMouseLeave={handlePointerLeave}
      whileHover={{ x: 2 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ background: spotlight, opacity }}
      />
      <div className="pointer-events-none absolute inset-y-3 left-0 w-px bg-[#2F44CE]/70 opacity-0 transition-opacity duration-150 group-hover:opacity-100" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-150 group-hover:opacity-100" />

      <div className={rowGridClass}>
        {card.projectImage && (
          <motion.div
            className="relative aspect-[16/10] overflow-hidden rounded-sm border border-white/[0.08] bg-white/[0.02] md:aspect-[4/3]"
            whileHover={{
              scale: 1.035,
              boxShadow: "0 0 28px rgba(47, 68, 206, 0.16)",
            }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            <img
              className="h-full w-full object-cover opacity-80 grayscale transition duration-300 group-hover:scale-[1.04] group-hover:opacity-100 group-hover:grayscale-0"
              src={card.projectImage}
              alt={card.projectName}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-white/[0.04]" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          </motion.div>
        )}

        <div className="min-w-0">
          <h3 className="text-[15px] font-semibold leading-6 text-white sm:text-base md:text-xl md:leading-tight">
            {card.projectName}
          </h3>
          <div className="mt-2 flex min-h-5 items-center">
            <CategoryBadge category={category} label={categoryLabel} />
          </div>

          {card.description && (
            <p className="mt-2 max-w-[440px] text-[13px] leading-6 text-neutral-500 transition-colors duration-150 group-hover:text-neutral-400 sm:text-sm">
              {card.description}
            </p>
          )}

          {techList.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5 sm:gap-2">
              {techList.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#2F44CE]/20 bg-[#2F44CE]/10 px-2 py-1 text-[11px] font-bold text-[#7f8cff] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur sm:px-2.5 sm:text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 md:justify-end">
          <motion.button
            className="hidden min-h-9 items-center justify-center rounded-sm border border-white/[0.08] bg-black/25 px-3 py-2 text-sm font-bold text-neutral-300 transition-colors duration-100 hover:bg-white/[0.055] hover:text-white md:inline-flex"
            onClick={() => setSelectedWork(card)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
          >
            {locale === "ko" ? "자세히 보기" : "Read more"}
          </motion.button>
          <motion.a
            target="_blank"
            href={card.projectPreview}
            rel="noopener noreferrer"
            className="inline-flex min-h-9 w-full items-center justify-center rounded-sm border border-white/[0.08] bg-black/25 px-3 py-2 text-sm font-bold text-neutral-300 transition-colors duration-100 hover:bg-white/[0.055] hover:text-white sm:w-auto md:hidden"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
          >
            {locale === "ko" ? "프로젝트 보기" : "View Project"}
          </motion.a>
        </div>
      </div>
    </motion.article>
  );
}

export default function WorkComponent() {
  const { locale } = useLanguage();
  const { data } = usePortfolioData();
  const { work } = data;
  const [selectedWork, setSelectedWork] = useState(null);
  const [preview, setPreview] = useState(null);
  
  const filterCounts = {
    all: work.length,
    design: work.filter((card) => normalizeWorkCategory(card.workCategory) === "design").length,
    development: work.filter((card) => normalizeWorkCategory(card.workCategory) === "development").length,
  };
  const [activeFilter, setActiveFilter] = useState("all");
  const filteredWork = work.filter((card) =>
    matchesWorkFilter(card, activeFilter)
  );



   const category = normalizeWorkCategory(selectedWork?.workCategory);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { damping: 18, stiffness: 170 });
  const springY = useSpring(y, { damping: 18, stiffness: 170 });

  const canShowHoverPreview = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const handleMouseMove = (event) => {
    if (!canShowHoverPreview()) return;

    x.set(event.clientX + 22);
    y.set(event.clientY + 22);
  };

  return (
    <motion.section
      onMouseMove={handleMouseMove}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-90px" }}
    >
      <motion.div
        className="mb-6 flex items-end justify-between gap-4 md:mb-[40px]"
        variants={sectionMotion}
      >
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.07] bg-black/25 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-500 sm:px-3 sm:text-[11px] sm:tracking-[0.16em]">
            <motion.span
              className="size-1.5 rounded-full bg-[#2F44CE]"
              animate={{ opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />
            {locale === "ko" ? "선택됨" : "Selected"}
          </span>
          <h2 className="mt-3 text-lg font-bold text-white sm:text-xl">
            {locale === "ko" ? "프로젝트" : "Work"}
          </h2>
        </div>
        <span className="hidden rounded-full border border-white/[0.08] bg-black/25 px-3 py-1 text-xs font-bold text-neutral-500 sm:inline-flex">
          {filteredWork.length} {locale === "ko" ? "개" : "projects"}
        </span>
      </motion.div>

      <motion.div className="mb-4 flex flex-wrap gap-2" variants={sectionMotion}>
        {WORK_FILTERS.map((filter) => {
          const active = activeFilter === filter.value;

          return (
            <button
              key={filter.value}
              type="button"
              onClick={() => {
                setPreview(null);
                setActiveFilter(filter.value);
              }}
              className={`min-h-9 rounded-full border px-3.5 py-2 text-sm font-bold transition-colors duration-150 ${
                active
                  ? "border-white/70 bg-white text-black shadow-[0_10px_30px_rgba(255,255,255,0.08)]"
                  : "border-white/[0.08] bg-black/25 text-neutral-500 hover:border-white/[0.16] hover:bg-white/[0.045] hover:text-neutral-200"
              }`}
              aria-pressed={active}
            >
              <span>{filter.labels[locale] || filter.labels.en}</span>
              <span
                className={`ml-2 inline-flex min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] ${
                  active
                    ? "bg-black/10 text-black"
                    : "bg-white/[0.055] text-neutral-500"
                }`}
              >
                {filterCounts[filter.value] || 0}
              </span>
            </button>
          );
        })}
      </motion.div>

      <div className="relative overflow-hidden rounded-sm border border-white/[0.07] bg-black/15 backdrop-blur-sm">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        {filteredWork.length === 0 ? (
          <p className="px-3.5 py-5 text-sm font-semibold text-neutral-500 sm:px-5">
            {locale === "ko" ? "\uc774 \ubdf0\uc5d0 \ud45c\uc2dc\ud560 \uc791\uc5c5\uc774 \uc544\uc9c1 \uc5c6\uc2b5\ub2c8\ub2e4." : "No posts in this view yet."}
          </p>
        ) : filteredWork.map((card, index) => (
          <WorkRow
            key={card._id}
            card={card}
            index={index}
            locale={locale}
            canShowHoverPreview={canShowHoverPreview}
            setPreview={setPreview}
            setSelectedWork={setSelectedWork}
          />
        ))}
      </div>

      <AnimatePresence>
        {selectedWork && (
          <WorkDetails
            projectName={selectedWork.projectName}
            description={selectedWork.description}
            projectImage={selectedWork.projectImage}
            techList={selectedWork.usedTech ? selectedWork.usedTech.split(",").map((tech) => tech.trim()).filter(Boolean) : []}
            category={category}
            projectPreview={selectedWork.projectPreview}
            closeModal={() => setSelectedWork(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {preview && (
          <motion.div
            className="pointer-events-none fixed left-0 top-0 z-20 hidden w-80 overflow-hidden rounded-sm border border-white/[0.12] bg-black/70 shadow-[0_24px_70px_rgba(0,0,0,0.45)] backdrop-blur-md md:block"
            style={{ x: springX, y: springY }}
            initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.94, filter: "blur(8px)" }}
            transition={{ duration: 0.18 }}
          >
            <img
              className="aspect-[16/10] w-full object-cover grayscale-[0.2]"
              src={preview.projectImage}
              alt={preview.projectName}
            />
            <div className="border-t border-white/[0.08] px-3 py-2">
              <p className="text-sm font-bold text-white">{preview.projectName}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
