"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useLanguage } from "@/app/context/LanguageContext";
import { usePortfolioData } from "@/app/context/PortfolioDataContext";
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

export default function WorkComponent() {
  const { locale } = useLanguage();
  const { data } = usePortfolioData();
  const { work } = data;

  const [selectedWork, setSelectedWork] = useState(null);
  const [preview, setPreview] = useState(null);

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
        className="mb-[30px] flex items-end justify-between gap-4 md:mb-[40px]"
        variants={sectionMotion}
      >
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.07] bg-black/25 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-500">
            <span className="size-1.5 rounded-full bg-[#2F44CE]" />
            Selected
          </span>
          <h2 className="mt-3 text-base font-bold text-white sm:text-lg">
            {locale === "ko" ? "프로젝트" : "Work"}
          </h2>
        </div>
        <span className="hidden rounded-full border border-white/[0.08] bg-black/25 px-3 py-1 text-xs font-bold text-neutral-500 sm:inline-flex">
          {work.length} {locale === "ko" ? "개" : "projects"}
        </span>
      </motion.div>

      <div className="overflow-hidden rounded-sm border border-white/[0.07] bg-black/15 backdrop-blur-sm">
        {work.map((card, index) => {
          const techList = card.usedTech
            ? card.usedTech.split(",").map((tech) => tech.trim()).filter(Boolean)
            : [];
          const rowGridClass = card.projectImage
            ? "grid gap-4 px-4 py-5 transition-colors duration-150 group-hover:bg-white/[0.018] sm:px-5 md:grid-cols-[104px_minmax(0,1fr)_auto] md:items-center md:py-6"
            : "grid gap-4 px-4 py-5 transition-colors duration-150 group-hover:bg-white/[0.018] sm:px-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:py-6";

          return (
            <motion.article
              key={card._id}
              custom={index}
              variants={rowMotion}
              className="group relative border-b border-white/[0.06] last:border-b-0"
              onMouseEnter={() => {
                if (canShowHoverPreview() && card.projectImage) setPreview(card);
              }}
              onMouseLeave={() => setPreview(null)}
              whileHover={{ x: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
            >
              {/* <div className="pointer-events-none absolute inset-y-0 left-2 w-[2px] bg-[#2F44CE] opacity-0 transition-opacity duration-150 group-hover:opacity-100" /> */}

              <div className={rowGridClass}>
                {card.projectImage && (
                  <motion.div
                    className="relative aspect-[16/10] overflow-hidden rounded-sm border border-white/[0.08] bg-white/[0.02] md:aspect-[4/3]"
                    whileHover={{ scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  >
                    <img
                      className="h-full w-full object-cover opacity-85 transition duration-200 group-hover:opacity-100"
                      src={card.projectImage}
                      alt={card.projectName}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  </motion.div>
                )}

                <div className="min-w-0">
                  <h3 className="text-base font-semibold text-white md:text-xl">
                    {card.projectName}
                  </h3>

                  {card.description && (
                    <p className="mt-2 max-w-[440px] text-sm leading-6 text-neutral-500">
                      {card.description}
                    </p>
                  )}

                  {techList.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {techList.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#2F44CE]/20 bg-[#2F44CE]/10 px-2.5 py-1 text-xs font-bold text-[#7f8cff]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 md:justify-end">
                  <button
                    className="hidden min-h-9 items-center justify-center rounded-sm border border-white/[0.08] bg-black/25 px-3 py-2 text-sm font-bold text-neutral-300 transition-colors duration-100 hover:bg-white/[0.04] hover:text-white md:inline-flex"
                    onClick={() => setSelectedWork(card)}
                  >
                    {locale === "ko" ? "자세히 보기" : "Read more"}
                  </button>
                  <a
                    target="_blank"
                    href={card.projectPreview}
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center justify-center rounded-sm border border-white/[0.08] bg-black/25 px-3 py-2 text-sm font-bold text-neutral-300 transition-colors duration-100 hover:bg-white/[0.04] hover:text-white md:hidden"
                  >
                    {locale === "ko" ? "프로젝트 보기" : "View Project"}
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedWork && (
          <WorkDetails
            projectName={selectedWork.projectName}
            description={selectedWork.description}
            projectImage={selectedWork.projectImage}
            projectPreview={selectedWork.projectPreview}
            closeModal={() => setSelectedWork(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {preview && (
          <motion.div
            className="pointer-events-none fixed left-0 top-0 z-20 hidden w-80 overflow-hidden rounded-sm border border-white/[0.1] bg-black/80 backdrop-blur-md md:block"
            style={{ x: springX, y: springY }}
            initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.94, filter: "blur(8px)" }}
            transition={{ duration: 0.18 }}
          >
            <img
              className="aspect-[16/10] w-full object-cover"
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
