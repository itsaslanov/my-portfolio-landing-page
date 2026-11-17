"use client";

import {
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  motion,
} from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/app/context/LanguageContext";
import { usePortfolioData } from "@/app/context/PortfolioDataContext";
import { formatDateRange } from "../utils/formatDateRange";
import SectionHeading from "./SectionHeading";
const headerMotion = {
  hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const itemMotion = {
  hidden: { opacity: 0, y: 26, filter: "blur(10px)" },
  show: (index) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.62,
      delay: index * 0.04,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

// company (eyebrow) → role (item-title) → date range (meta), 8px apart.
function EntryHeading({ className, entryNumber, item, dateRange }) {
  return (
    <div className={`min-w-0 flex-col gap-2 text-left ${className}`}>
      <p className="type-eyebrow">
        <span className="mr-2 text-[#71717a]">{entryNumber}</span>
        {item.company}
      </p>
      <h3 className="type-item-title">{item.title}</h3>
      <p className="type-meta">{dateRange}</p>
    </div>
  );
}

function ExperienceGlassCard({ item, index, locale }) {
  const cardRef = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const opacity = useMotionValue(0);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 180, damping: 28 });
  const y = useSpring(rawY, { stiffness: 180, damping: 28 });
  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 24 });
  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${x}px ${y}px, rgba(47, 68, 206, 0.18), rgba(255, 255, 255, 0.035) 42%, transparent 74%)`;
  const entryNumber = String(index + 1).padStart(2, "0");
  const dateRange = formatDateRange(item.periodStart, item.periodEnd, locale);

  const handlePointerMove = (event) => {
    const rect = cardRef.current?.getBoundingClientRect();

    if (!rect) return;

    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;

    rawX.set(localX);
    rawY.set(localY);
    rawRotateY.set(((localX - rect.width / 2) / rect.width) * 2.4);
    rawRotateX.set(((rect.height / 2 - localY) / rect.height) * 2.4);
    opacity.set(1);
  };

  const handlePointerLeave = () => {
    opacity.set(0);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.article
      custom={index}
      variants={itemMotion}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className="group flex justify-start py-8 md:gap-6"
    >
      <div className="sticky top-40 z-40 flex max-w-xs flex-col items-center self-start md:w-[300px] md:max-w-none md:shrink-0 md:flex-row">
        <div className="absolute -left-[6px] top-0 flex size-5 items-center justify-center rounded-full bg-black">
          <motion.div
            className="relative size-[12px] rounded-full border border-white/20 bg-black/70 shadow-[0_0_22px_rgba(47,68,206,0.45)] backdrop-blur"
            whileInView={{ scale: [0.8, 1.15, 1] }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.05 }}
          >
            <span className="absolute inset-[3px] rounded-full bg-[#2F44CE]" />
            <motion.span
              className="absolute inset-[-5px] rounded-full border border-[#2F44CE]/25"
              animate={{ scale: [0.72, 1.45], opacity: [0.55, 0] }}
              transition={{
                duration: 1.8,
                delay: index * 0.18,
                repeat: Infinity,
                repeatDelay: 2.2,
                ease: "easeOut",
              }}
            />
          </motion.div>
        </div>

        <EntryHeading
          className="hidden md:flex md:pl-10"
          entryNumber={entryNumber}
          item={item}
          dateRange={dateRange}
        />
      </div>

      <div className="relative min-w-0 flex-1 pl-7 md:pl-0">
        <EntryHeading
          className="mb-4 flex md:hidden"
          entryNumber={entryNumber}
          item={item}
          dateRange={dateRange}
        />

        <motion.div
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative overflow-hidden rounded-sm border border-white/[0.055] bg-black/20 p-3.5 backdrop-blur-sm transition-colors duration-150 group-hover:border-white/[0.1] group-hover:bg-white/[0.018] p-6"
          whileHover={{ y: -3, scale: 1.006 }}
          transition={{ type: "spring", stiffness: 240, damping: 22 }}
          style={{
            rotateX,
            rotateY,
            transformPerspective: 1200,
            transformStyle: "preserve-3d",
          }}
        >
          <motion.div
            className="pointer-events-none absolute inset-0"
            style={{ background: spotlight, opacity }}
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-150 group-hover:opacity-100" />
          <div className="pointer-events-none absolute left-2 top-2 size-4 border-l border-t border-white/[0.12] opacity-0 transition-opacity duration-150 group-hover:opacity-100" />
          <div className="pointer-events-none absolute bottom-2 right-2 size-4 border-b border-r border-white/[0.12] opacity-0 transition-opacity duration-150 group-hover:opacity-100" />

          <p className="type-body relative z-10">
            {item.description}
          </p>

        </motion.div>
      </div>
    </motion.article>
  );
}

export function ExperienceComponent() {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);

  const { locale } = useLanguage();
  const { data } = usePortfolioData();
  const { experience: items } = data;

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [items]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 12%", "end 54%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.12], [0, 1]);
  return (
    <section className="c-space section-spacing relative mb-14 md:mb-0" ref={containerRef}>
      <motion.div
        className="mb-6 flex items-end justify-between gap-4 md:mb-[36px]"
        variants={headerMotion}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
      >
        <div>
          <SectionHeading index="02">
            {locale === "ko" ? "경력" : "Experience"}
          </SectionHeading>
        </div>
        <span className="hidden text-[13px] text-[#8a8a8a] tabular-nums sm:inline">
          {items.length} {locale === "ko" ? "개" : "items"}
        </span>
      </motion.div>

      <div ref={ref} className="relative mb-8 md:mb-[40px]">
        {items.map((item, index) => (
          <ExperienceGlassCard
            key={item._id}
            item={item}
            index={index}
            locale={locale}
          />
        ))}

        <div
          style={{ height: `${height}px` }}
          className="absolute left-[3px] top-0 w-px overflow-hidden bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-800 to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] md:left-[3px]"
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] rounded-full bg-gradient-to-t from-[#2F44CE] via-white/25 to-transparent"
          />
          <motion.div
            style={{
              y: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute -left-[5px] top-0 size-3 rounded-full border border-[#2F44CE]/40 bg-black shadow-[0_0_24px_rgba(47,68,206,0.7)]"
          />
        </div>
      </div>
    </section>
  );
}

export default ExperienceComponent;
