"use client";
import { useScroll, useTransform, motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import { fetchExperiences } from '@/app/utils/apiClient';
import { formatDateRange } from "../utils/formatDateRange";

export function ExperienceComponent() {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);
  const [items, setItems] = useState([]);

  useEffect(() => {
    const getExperiences = async () => {
      const data = await fetchExperiences();
      setItems(data);
    };

    getExperiences();
  }, []);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [items]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="c-space section-spacing" ref={containerRef}>
      <h2 className="text-lg font-bold text-white">Experience</h2>
      <div ref={ref} className="relative mb-[40px]">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex justify-start pt-10 md:pt-[40px] md:gap-10"
          >
            <div className="sticky z-40 flex flex-col items-center self-start max-w-xs md:flex-row top-40 lg:max-w-sm md:w-full">
              <div className="absolute flex items-center justify-center w-5 h-5 rounded-full top-[10px] -left-[6px] bg-midnight">
                <div className="w-[12px] h-[12px] border rounded-full bg-neutral-800 " />
              </div>

              <div className="flex-col hidden gap-1 text-xl font-bold md:flex md:pl-10 md:text-4xl">
                <span className="text-xl text-white font-semibold">{formatDateRange(item.periodStart, item.periodEnd)}</span>
                <span className="text-xl font-semibold">{item.title}</span>
                <span className="text-base font-normal uppercase">{item.company}</span>
              </div>
            </div>

            <div className="relative w-full pl-8 md:pl-4">
              <div className="block mb-4 font-bold text-left md:hidden ">
                <span className="text-base text-white font-semibold">{formatDateRange(item.periodStart, item.periodEnd)}</span>
                <br />
                <span className="text-base font-semibold">{item.title}</span>
                <br />
                <span className="text-base font-normal uppercase">{item.company}</span>
              </div>
              <p className="mb-3 font-normal">
                {item.description}
              </p>
            </div>
          </div>
        ))}
        <div
          style={{
            height: height + "px",
          }}
          className="absolute md:left-[3px] left-[3px] top-0
          overflow-hidden w-[1px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))]
          from-transparent from-[0%] via-neutral-700 to-transparent to-[99%]
          [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] "
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0  w-[2px]
            bg-gradient-to-t from-purple-500 via-lavender/50
            to-transparent from-[0%] via-[10%] rounded-full"
          />
        </div>
      </div>
    </motion.div>
  );
};

export default ExperienceComponent;