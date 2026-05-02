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
      className="group flex justify-start pt-7 md:gap-10 md:pt-[40px]"
    >
      <div className="sticky top-40 z-40 flex max-w-xs flex-col items-center self-start md:w-full md:flex-row lg:max-w-sm">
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

        <div className="hidden min-w-0 flex-col font-bold md:flex md:pl-10">
          <span className="mb-3 w-fit rounded-full border border-white/[0.08] bg-black/25 px-2.5 py-1 text-[11px] font-bold uppercase leading-none text-neutral-500">
            Entry {entryNumber}
          </span>
          <span className="text-xl font-semibold leading-tight text-white">
            {dateRange}
          </span>
          <span className="mt-1 text-xl font-semibold leading-tight text-neutral-300">
            {item.title}
          </span>
          <span className="mt-2 max-w-[230px] text-sm font-bold uppercase leading-snug tracking-[0.08em] text-neutral-600">
            {item.company}
          </span>
        </div>
      </div>

      <div className="relative w-full pl-7 md:pl-4">
        <div className="mb-4 block text-left font-bold md:hidden">
          <span className="mb-2 inline-flex rounded-full border border-white/[0.08] bg-black/25 px-2.5 py-1 text-[10px] font-bold uppercase leading-none text-neutral-500">
            Entry {entryNumber}
          </span>
          <br />
          <span className="text-[15px] font-semibold leading-6 text-white">
            {dateRange}
          </span>
          <br />
          <span className="text-[15px] font-semibold leading-6 text-neutral-200">
            {item.title}
          </span>
          <br />
          <span className="text-xs font-bold uppercase tracking-[0.08em] text-neutral-500">
            {item.company}
          </span>
        </div>

        <motion.div
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative overflow-hidden rounded-sm border border-white/[0.055] bg-black/20 p-3.5 backdrop-blur-sm transition-colors duration-150 group-hover:border-white/[0.1] group-hover:bg-white/[0.018] sm:p-4 md:p-5"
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
          <div className="pointer-events-none absolute right-4 top-4 hidden grid-cols-3 gap-2 opacity-[0.12] sm:grid">
            {Array.from({ length: 9 }).map((_, dotIndex) => (
              <span key={dotIndex} className="size-1 rounded-full bg-white" />
            ))}
          </div>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-150 group-hover:opacity-100" />
          <div className="pointer-events-none absolute left-2 top-2 size-4 border-l border-t border-white/[0.12] opacity-0 transition-opacity duration-150 group-hover:opacity-100" />
          <div className="pointer-events-none absolute bottom-2 right-2 size-4 border-b border-r border-white/[0.12] opacity-0 transition-opacity duration-150 group-hover:opacity-100" />

          <p className="relative z-10 text-sm font-normal leading-6 text-neutral-400 transition-colors duration-150 group-hover:text-neutral-300 sm:text-base sm:leading-relaxed">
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
          <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.07] bg-black/25 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-500 sm:px-3 sm:text-[11px] sm:tracking-[0.16em]">
            <motion.span
              className="size-1.5 rounded-full bg-[#2F44CE]"
              animate={{ opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />
            Timeline
          </span>
          <h2 className="mt-3 text-lg font-bold text-white sm:text-xl">
            {locale === "ko" ? "경력" : "Experience"}
          </h2>
        </div>
        <span className="hidden rounded-full border border-white/[0.08] bg-black/25 px-3 py-1 text-xs font-bold text-neutral-500 sm:inline-flex">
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
