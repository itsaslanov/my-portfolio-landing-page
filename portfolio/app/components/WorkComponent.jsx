'use client';

import { useState } from "react";
import { useLanguage } from '@/app/context/LanguageContext';
import { usePortfolioData } from '@/app/context/PortfolioDataContext';
import WorkDetails from "./WorkDetails";
import { motion, useMotionValue, useSpring } from "framer-motion";



export default function WorkComponent() {


  const { locale } = useLanguage();
  const { data } = usePortfolioData();
  const { work } = data;

  const [selectedWork, setSelectedWork] = useState(null);
  const [preview, setPreview] = useState(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { damping: 10, stiffness: 50 });
  const springY = useSpring(y, { damping: 10, stiffness: 50 });

  const canShowHoverPreview = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const handleMouseMove = (e) => {
    if (!canShowHoverPreview()) return;

    x.set(e.clientX + 20);
    y.set(e.clientY + 20);
  };

  return (
    <section onMouseMove={handleMouseMove}>
      
      <h2 className="sm:text-lg text-base font-bold text-white md:mb-[40px] mb-[30px]">
        {locale === 'ko' ? '프로젝트' : 'Work'}
      </h2>

      {work.map((card) => (
        <div
          key={card._id}
          onMouseEnter={() => {
            if (canShowHoverPreview()) setPreview(card.projectImage);
          }}
          onMouseLeave={() => setPreview(null)}
        >
          <div className="work-container">
            <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full" />

            <img
              className="mt-[20px] block aspect-[16/10] w-full rounded-sm object-cover md:hidden"
              src={card.projectImage}
              alt={card.projectName}
            />

            <div className="md:flex flex-wrap justify-between md:py-[30px] py-[20px] items-center">
              
              {/* LEFT */}
              <div className="left-side">
                <h2 className="md:text-xl text-base text-white font-semibold">
                  {card.projectName}
                </h2>

                <div className="flex gap-2 mt-[5px]">
                  {card.usedTech &&
                    card.usedTech.split(', ').map((tech, i) => (
                      <span key={i} className="tech__color md:text-sm text-xs font-semibold">
                        {tech}
                      </span>
                    ))}
                </div>
              </div>

              {/* RIGHT */}
              <div className="right-side md:mt-0 mt-[20px]">
                <button
                  className="hidden md:inline text-sm cursor-pointer transition-opacity duration-100 hover:opacity-50"
                  onClick={() => setSelectedWork(card)}
                >
                  {locale === 'ko' ? '자세히 보기' : 'Read more'}
                </button>
                <a
                  target="_blank"
                  href={card.projectPreview}
                  rel="noopener noreferrer"
                  className="inline-flex md:hidden text-sm cursor-pointer transition-opacity duration-100 hover:opacity-50"
                >
                  {locale === 'ko' ? '\uD504\uB85C\uC81D\uD2B8 \uBCF4\uAE30' : 'View Project'}
                </a>
              </div>

            </div>
          </div>
        </div>
      ))}

      {/* MODAL */}
      {selectedWork && (
        <WorkDetails
          projectName={selectedWork.projectName}
          description={selectedWork.description}
          projectImage={selectedWork.projectImage}
          projectPreview={selectedWork.projectPreview}
          closeModal={() => setSelectedWork(null)}
        />
      )}

      {/* HOVER PREVIEW */}
      {preview && (
        <motion.img
          className="fixed top-0 left-0 z-50 hidden object-cover h-56 rounded-lg shadow-lg pointer-events-none w-80 md:block"
          src={preview}
          style={{ x: springX, y: springY }}
        />
      )}

    </section>
  );
}
