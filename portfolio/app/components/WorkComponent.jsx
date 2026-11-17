"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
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
  getWorkCategoryDotColor,
  normalizeWorkCategory,
} from "@/app/utils/workCategories";
import {
  closeProjectInUrl,
  getProjectTrigger,
  isPlainLeftClick,
  openProjectInUrl,
  useProjectSlug,
} from "@/app/utils/projectUrl";
import { FEATURED_PROJECT_SLUG } from "@/app/utils/featuredProject";
import WorkDetails from "./WorkDetails";
import SectionHeading from "./SectionHeading";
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

// Matches Tailwind's `sm` breakpoint: below 640px the card stacks.
const SMALL_SCREEN_QUERY = "(max-width: 639px)";

function subscribeToSmallScreen(onChange) {
  const media = window.matchMedia(SMALL_SCREEN_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function useIsSmallScreen() {
  return useSyncExternalStore(
    subscribeToSmallScreen,
    () => window.matchMedia(SMALL_SCREEN_QUERY).matches,
    () => false
  );
}

export function parseTechList(usedTech) {
  if (!usedTech) return [];

  // Drop duplicates (case-insensitive) so a tag typed twice shows once.
  const seen = new Set();
  return usedTech
    .split(",")
    .map((tech) => tech.trim())
    .filter((tech) => {
      const key = tech.toLowerCase();
      if (!tech || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

function CategoryEyebrow({ category, label }) {
  return (
    <p className="type-eyebrow flex items-center gap-2">
      <span
        aria-hidden="true"
        className="size-1.5 shrink-0 rounded-full"
        style={{ backgroundColor: getWorkCategoryDotColor(category) }}
      />
      <span>{label}</span>
    </p>
  );
}

const TAG_CHIP_CLASS =
  "inline-block h-6 whitespace-nowrap rounded-full border px-2.5 text-xs font-medium leading-[22px]";
// Tech tag chip as shown on the project cards (also used by FeaturedProject).
export const TECH_TAG_CLASS = `${TAG_CHIP_CLASS} border-[#1f2350] bg-[#0f1124] text-[#9aa1ff]`;

function MoreTechPopover({ tags, locale }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const lastPointerTypeRef = useRef("");
  const popoverId = useId();
  const count = tags.length;

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event) => {
      if (!wrapperRef.current?.contains(event.target)) setOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  // Mouse: hover opens/closes. Touch/pen: tap toggles. Keyboard: focus opens,
  // Enter/Space toggles, Escape or tabbing away closes.
  return (
    <div
      ref={wrapperRef}
      className="relative shrink-0"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setOpen(false);
      }}
    >
      <button
        type="button"
        aria-label={
          locale === "ko"
            ? `기술 ${count}개 더 보기`
            : `Show ${count} more technologies`
        }
        aria-expanded={open}
        aria-controls={popoverId}
        onPointerDown={(event) => {
          lastPointerTypeRef.current = event.pointerType;
        }}
        onClick={() => {
          if (lastPointerTypeRef.current === "mouse") {
            setOpen(true);
          } else {
            setOpen((value) => !value);
          }
          lastPointerTypeRef.current = "";
        }}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) setOpen(true);
        }}
        onBlur={(event) => {
          if (!wrapperRef.current?.contains(event.relatedTarget)) setOpen(false);
        }}
        className={`${TAG_CHIP_CLASS} cursor-pointer border-dashed border-[#52525b] bg-transparent text-[#d4d4d8] outline-none transition-colors duration-150 hover:border-[#a1a1aa] focus-visible:ring-2 focus-visible:ring-[#7c86ff]/60`}
      >
        +{count}
      </button>

      {open && (
        // pb-2 bridges the gap so the mouse can travel into the popover.
        <div id={popoverId} className="absolute bottom-full left-0 z-30 pb-2">
          <div className="w-max max-w-[min(260px,calc(100vw-32px))] rounded-lg border border-[#3f3f46] bg-[#18181b] p-3 shadow-[0_12px_32px_rgba(0,0,0,0.5)]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#71717a]">
              {locale === "ko" ? "추가 사용 기술" : "Also used"}
            </p>
            <p className="mt-1 text-[13px] leading-5 text-[#d4d4d8]">
              {tags.join(" · ")}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function TechTags({ tags, locale, maxTags = 3, maxTagsSmall = 2 }) {
  const isSmallScreen = useIsSmallScreen();
  const baseLimit = isSmallScreen ? Math.min(maxTags, maxTagsSmall) : maxTags;
  // A "+1" chip saves no space, so only collapse when 2 or more would hide.
  const limit = tags.length - baseLimit >= 2 ? baseLimit : tags.length;
  const visible = tags.slice(0, limit);
  const hidden = tags.slice(limit);

  // Always rendered (even when empty) so every card keeps the same height.
  return (
    <div className="mt-2 flex h-6 flex-nowrap items-center gap-1.5">
      {visible.map((tech) => (
        <span
          key={tech}
          title={tech}
          className={`${TECH_TAG_CLASS} min-w-0 truncate`}
        >
          {tech}
        </span>
      ))}
      {hidden.length > 0 && <MoreTechPopover tags={hidden} locale={locale} />}
    </div>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function WorkRow({
  card,
  index,
  locale,
  maxTags,
  canShowHoverPreview,
  setPreview,
  openDetails,
}) {
  const rowRef = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const spotlightOpacity = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 180, damping: 28 });
  const y = useSpring(rawY, { stiffness: 180, damping: 28 });
  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${x}px ${y}px, rgba(47, 68, 206, 0.14), rgba(255, 255, 255, 0.03) 42%, transparent 74%)`;
  const category = normalizeWorkCategory(card.workCategory);
  const categoryLabel = getWorkCategoryLabel(category, locale);
  const techList = parseTechList(card.usedTech);

  const handlePointerMove = (event) => {
    const rect = rowRef.current?.getBoundingClientRect();
    if (!rect) return;

    rawX.set(event.clientX - rect.left);
    rawY.set(event.clientY - rect.top);
    spotlightOpacity.set(1);
  };

  // A real link: plain left-click opens the details modal; modified or
  // middle clicks (and no-JS) go straight to the project.
  const handleReadMoreClick = (event) => {
    if (!isPlainLeftClick(event)) return;

    event.preventDefault();
    setPreview(null);
    openDetails(card, event.currentTarget);
  };

  return (
    <motion.article
      ref={rowRef}
      custom={index}
      variants={rowMotion}
      initial="hidden"
      animate="show"
      // Every row, including the last, has a divider: the last one closes
      // the list so the footer below reads as a separate section.
      className="group relative border-b border-[#1c1c1c]"
      onPointerMove={handlePointerMove}
      onMouseEnter={() => {
        if (canShowHoverPreview() && card.projectImage) setPreview(card);
      }}
      onMouseLeave={() => {
        spotlightOpacity.set(0);
        setPreview(null);
      }}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: spotlight, opacity: spotlightOpacity }}
      />

      <div className="relative z-10 grid gap-5 px-4 py-6 sm:grid-cols-[120px_minmax(0,1fr)_auto] sm:items-center sm:gap-7 sm:px-6 sm:py-7">
        <div className="aspect-video w-full overflow-hidden rounded-md border border-[#262626] bg-[#0a0a0a] sm:aspect-auto sm:h-[84px] sm:w-[120px]">
          {card.projectImage && (
            <img
              className="h-full w-full object-cover"
              src={card.projectImage}
              alt={card.projectName}
            />
          )}
        </div>

        <div className="min-w-0 sm:max-w-[500px]">
          <CategoryEyebrow
            category={category}
            label={categoryLabel}
          />

          <h3 className="type-item-title mt-2 line-clamp-2 sm:line-clamp-1">
            {card.projectName}
          </h3>

          <p className="type-body mt-1.5 line-clamp-2 min-h-[3.2em]">
            {card.description}
          </p>

          <TechTags tags={techList} locale={locale} maxTags={maxTags} />
        </div>

        <a
          href={card.projectPreview || "#"}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleReadMoreClick}
          className="inline-flex h-10 w-full items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#2a2a2a] bg-transparent px-4 text-sm font-medium text-white outline-none transition-colors duration-150 hover:border-[#52525b] focus-visible:border-[#52525b] focus-visible:ring-2 focus-visible:ring-white/20 sm:w-auto"
        >
          {locale === "ko" ? "자세히 보기" : "Read more"}
          <ArrowRightIcon />
        </a>
      </div>
    </motion.article>
  );
}

function WorkFilterTabs({ locale, counts, activeFilter, panelId, onChange }) {
  const tabRefs = useRef({});

  // Arrow keys / Home / End move between tabs (WAI-ARIA tabs pattern).
  const handleKeyDown = (event) => {
    const values = WORK_FILTERS.map((filter) => filter.value);
    const current = values.indexOf(activeFilter);
    const nextIndex = {
      ArrowRight: (current + 1) % values.length,
      ArrowLeft: (current - 1 + values.length) % values.length,
      Home: 0,
      End: values.length - 1,
    }[event.key];

    if (nextIndex === undefined) return;

    event.preventDefault();
    const next = values[nextIndex];
    onChange(next);
    tabRefs.current[next]?.focus();
  };

  return (
    // -mb-px lays the tabs over the row's bottom border, so the active
    // underline covers it exactly. Scrolls sideways on narrow screens.
    <div
      role="tablist"
      aria-label={locale === "ko" ? "프로젝트 필터" : "Filter projects"}
      onKeyDown={handleKeyDown}
      className="-mb-px flex gap-5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {WORK_FILTERS.map((filter) => {
        const active = activeFilter === filter.value;

        return (
          <button
            key={filter.value}
            ref={(node) => {
              tabRefs.current[filter.value] = node;
            }}
            id={`${panelId}-tab-${filter.value}`}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls={panelId}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(filter.value)}
            className={`relative shrink-0 whitespace-nowrap rounded-sm pb-3 pt-1 text-[13px] font-medium outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/30 sm:text-sm ${
              active ? "text-white" : "text-[#8a8a8a] hover:text-white"
            }`}
          >
            {filter.labels[locale] || filter.labels.en}
            <span
              className={`ml-1.5 tabular-nums ${
                active ? "text-[#a1a1aa]" : "text-[#5f5f5f]"
              }`}
            >
              {counts[filter.value] || 0}
            </span>
            {active && (
              <motion.span
                layoutId={`${panelId}-tab-underline`}
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-0.5 bg-white"
                transition={{ duration: 0.2, ease: "easeOut" }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

export default function WorkComponent({ maxTags = 3 }) {
  const { locale } = useLanguage();
  const { data } = usePortfolioData();
  const { work } = data;
  // Unknown slugs match nothing, so no modal opens. Looks in the full list,
  // so the featured project's modal (opened from FeaturedProject) works too.
  const selectedSlug = useProjectSlug();
  const selectedWork = selectedSlug
    ? work.find((card) => card.slug === selectedSlug) || null
    : null;
  const [preview, setPreview] = useState(null);

  // The featured project has its own card above, so it's left out here.
  const listedWork = work.filter((card) => card.slug !== FEATURED_PROJECT_SLUG);
  const filterCounts = {
    all: listedWork.length,
    design: listedWork.filter((card) => normalizeWorkCategory(card.workCategory) === "design").length,
    development: listedWork.filter((card) => normalizeWorkCategory(card.workCategory) === "development").length,
  };
  const [activeFilter, setActiveFilter] = useState("all");
  const panelId = useId();
  const filteredWork = listedWork.filter((card) =>
    matchesWorkFilter(card, activeFilter)
  );

  // The "Read more" link that opened the modal gets focus back on close.
  const openDetails = (card, trigger) => {
    openProjectInUrl(card.slug, trigger);
  };
  // Stable so the modal's open/close effect doesn't re-run on every render.
  const closeDetails = useCallback(() => closeProjectInUrl(), []);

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
        className="flex flex-col gap-4 border-b border-[#1c1c1c] sm:flex-row sm:items-end sm:justify-between sm:gap-6"
        variants={sectionMotion}
      >
        <div className="sm:pb-3">
          <SectionHeading index="03">
            {locale === "ko" ? "프로젝트" : "Work"}
          </SectionHeading>
        </div>

        <WorkFilterTabs
          locale={locale}
          counts={filterCounts}
          activeFilter={activeFilter}
          panelId={panelId}
          onChange={(value) => {
            setPreview(null);
            setActiveFilter(value);
          }}
        />
      </motion.div>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={`${panelId}-tab-${activeFilter}`}
      >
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
            maxTags={maxTags}
            canShowHoverPreview={canShowHoverPreview}
            setPreview={setPreview}
            openDetails={openDetails}
          />
        ))}
      </div>

      <AnimatePresence>
        {selectedWork && (
          <WorkDetails
            key={selectedWork._id}
            work={selectedWork}
            techList={parseTechList(selectedWork.usedTech)}
            closeModal={closeDetails}
            returnFocusEl={getProjectTrigger()}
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
