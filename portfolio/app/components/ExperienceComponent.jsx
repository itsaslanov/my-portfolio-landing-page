"use client";

import { useScroll, useTransform, motion } from "framer-motion";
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
    <section className="c-space section-spacing mb-[80px] md:mb-0" ref={containerRef}>
      <motion.div
        className="mb-[30px] flex items-end justify-between gap-4 md:mb-[36px]"
        variants={headerMotion}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
      >
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.07] bg-black/25 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-500">
            <span className="size-1.5 rounded-full bg-[#2F44CE]" />
            Timeline
          </span>
          <h2 className="mt-3 text-base font-bold text-white sm:text-lg">
            {locale === "ko" ? "경력" : "Experience"}
          </h2>
        </div>
        <span className="hidden rounded-full border border-white/[0.08] bg-black/25 px-3 py-1 text-xs font-bold text-neutral-500 sm:inline-flex">
          {items.length} {locale === "ko" ? "개" : "items"}
        </span>
      </motion.div>

      <div ref={ref} className="relative mb-[30px] md:mb-[40px]">
        {items.map((item, index) => (
          <motion.article
            key={item._id}
            custom={index}
            variants={itemMotion}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="group flex justify-start pt-[30px] md:gap-10 md:pt-[40px]"
          >
            <div className="sticky top-40 z-40 flex max-w-xs flex-col items-center self-start md:w-full md:flex-row lg:max-w-sm">
              <div className="absolute -left-[6px] top-0 flex size-5 items-center justify-center rounded-full bg-black">
                <motion.div
                  className="size-[12px] rounded-full border border-white/20 bg-black/70 backdrop-blur"
                  whileInView={{ scale: [0.8, 1.15, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                />
              </div>

              <div className="hidden flex-col gap-1 font-bold md:flex md:pl-10">
                <span className="text-xl font-semibold text-white">
                  {formatDateRange(item.periodStart, item.periodEnd, locale)}
                </span>
                <span className="text-xl font-semibold text-neutral-300">{item.title}</span>
                <span className="text-base font-normal uppercase text-neutral-500">
                  {item.company}
                </span>
              </div>
            </div>

            <div className="relative w-full pl-8 md:pl-4">
              <div className="mb-4 block text-left font-bold md:hidden">
                <span className="text-base font-semibold text-white">
                  {formatDateRange(item.periodStart, item.periodEnd, locale)}
                </span>
                <br />
                <span className="text-base font-semibold text-neutral-200">{item.title}</span>
                <br />
                <span className="text-sm font-normal uppercase text-neutral-500">
                  {item.company}
                </span>
              </div>

              <motion.div
                className="relative overflow-hidden rounded-sm border border-white/[0.055] bg-black/20 p-4 backdrop-blur-sm transition-colors duration-150 group-hover:bg-white/[0.018] md:p-5"
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 240, damping: 22 }}
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-150 group-hover:opacity-100" />
                <p className="font-normal leading-relaxed text-neutral-400">
                  {item.description}
                </p>
              </motion.div>
            </div>
          </motion.article>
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
        </div>
      </div>
    </section>
  );
}

export default ExperienceComponent;
