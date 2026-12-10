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
import { getWorkCategoryDotColor } from "@/app/utils/workCategories";
import {
  FEATURED_PROJECT_COPY,
  FEATURED_PROJECT_SLUG,
  FEATURED_PROJECT_TAGS,
  FEATURED_PROJECT_URL,
} from "@/app/utils/featuredProject";
import { PROJECT_QUERY_PARAM } from "@/app/utils/workSlug";
import { isPlainLeftClick, openProjectInUrl } from "@/app/utils/projectUrl";
import { TECH_TAG_CLASS } from "./WorkComponent";
import SectionHeading from "./SectionHeading";

// Same reveal as the Work section header and rows.
const sectionMotion = {
  hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const cardMotion = {
  hidden: { opacity: 0, y: 24, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.58, delay: 0.05, ease: [0.22, 1, 0.36, 1] },
  },
};

// Same sizes as the hero's "Contact me" button.
const BUTTON_BASE =
  "inline-flex min-h-8 w-full items-center justify-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium outline-none transition-colors duration-150 sm:min-h-9 sm:w-auto sm:text-[13px]";
const BUTTON_FILLED = `${BUTTON_BASE} bg-[#f0efea] text-[#0b0b0b] hover:bg-[#e4e4e7] focus-visible:ring-2 focus-visible:ring-white/50`;
const BUTTON_OUTLINED = `${BUTTON_BASE} border border-white/25 bg-transparent text-neutral-200 hover:border-white/45 hover:text-white focus-visible:ring-2 focus-visible:ring-white/40`;

const buttonMotion = {
  whileHover: { y: -2 },
  whileTap: { scale: 0.98 },
  transition: { type: "spring", stiffness: 300, damping: 24 },
};

function ArrowUpRightIcon() {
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
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export default function FeaturedProject() {
  const { locale } = useLanguage();
  const { data } = usePortfolioData();
  const copy = FEATURED_PROJECT_COPY[locale] || FEATURED_PROJECT_COPY.en;
  const project = data.work.find((card) => card.slug === FEATURED_PROJECT_SLUG);

  const cardRef = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const spotlightOpacity = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 180, damping: 28 });
  const y = useSpring(rawY, { stiffness: 180, damping: 28 });
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, rgba(47, 68, 206, 0.14), rgba(255, 255, 255, 0.03) 42%, transparent 74%)`;

  // No project data (e.g. unpublished): no card.
  if (!project) return null;

  const handlePointerMove = (event) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    rawX.set(event.clientX - rect.left);
    rawY.set(event.clientY - rect.top);
    spotlightOpacity.set(1);
  };

  // Opens the same modal as the Work list (and sets ?project=myspeak).
  const handleReadMoreClick = (event) => {
    if (!isPlainLeftClick(event)) return;

    event.preventDefault();
    openProjectInUrl(project.slug, event.currentTarget);
  };

  return (
    // Same gap to Experience as the removed divider left (2 × its margin).
    <section className="mb-[60px] md:mb-[80px]">
      <motion.div
        className="mb-6 md:mb-[36px]"
        variants={sectionMotion}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
      >
        <SectionHeading index="01">{copy.heading}</SectionHeading>
      </motion.div>

      <motion.article
        ref={cardRef}
        variants={cardMotion}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => spotlightOpacity.set(0)}
        className="group relative grid overflow-hidden rounded-md border border-[#262626] bg-[#0a0a0a] transition-colors duration-150 hover:border-[#333] md:grid-cols-2"
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{ background: spotlight, opacity: spotlightOpacity }}
        />

        {/* Image: on top on mobile, fills the left column on desktop. */}
        <div className="relative aspect-video border-b border-[#262626] md:aspect-auto md:border-b-0 md:border-r">
          {project.projectImage && (
            <img
              className="absolute inset-0 h-full w-full object-cover featured-img"
              src={project.projectImage}
              alt={project.projectName}
            />
          )}
        </div>

        <div className="relative z-20 min-w-0 p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="type-eyebrow flex items-center gap-2">
              <span
                aria-hidden="true"
                className="size-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: getWorkCategoryDotColor("development") }}
              />
              <span>{copy.label}</span>
            </p>
            <span className="inline-flex h-5 items-center gap-1.5 rounded-full border border-[#4ade80]/25 bg-[#4ade80]/10 px-2 text-[11px] font-medium text-[#4ade80]">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[#4ade80]" />
              {copy.status}
            </span>
          </div>

          <h3 className="type-item-title mt-3 text-[26px] sm:text-[28px]">
            {copy.title}
          </h3>

          <p className="type-body mt-2">{copy.description}</p>

          <ul aria-label={copy.highlightsLabel} className="type-body mt-4 space-y-1.5">
            {copy.highlights.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-[9px] size-1 shrink-0 rounded-full bg-[#52525b]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {FEATURED_PROJECT_TAGS.map((tech) => (
              <span key={tech} className={TECH_TAG_CLASS}>
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <motion.a
              href={`?${PROJECT_QUERY_PARAM}=${project.slug}`}
              onClick={handleReadMoreClick}
              className={BUTTON_FILLED}
              {...buttonMotion}
            >
              {copy.readMore}
            </motion.a>
            <motion.a
              href={FEATURED_PROJECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={BUTTON_OUTLINED}
              {...buttonMotion}
            >
              {copy.visitSite}
              <ArrowUpRightIcon />
            </motion.a>
          </div>
        </div>
      </motion.article>
    </section>
  );
}
