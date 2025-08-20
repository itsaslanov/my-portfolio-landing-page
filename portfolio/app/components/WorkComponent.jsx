'use client';

import { fetchAllWork } from "@/app/utils/apiClient";
import { useState, useEffect } from "react";
import WorkDetails from "./WorkDetails";
import { motion, useMotionValue, useSpring } from "motion/react";


export default function WorkComponent() {

  const [work, setWork] = useState([]);
  const [selectedWork, setSelectedWork] = useState(null);
  const [preview, setPreview] = useState(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { damping: 10, stiffness: 50 });
  const springY = useSpring(y, { damping: 10, stiffness: 50 });

  const handleMouseMove = (e) => {
    x.set(e.clientX + 20);
    y.set(e.clientY + 20);
  };


  useEffect(() => {
    const fetchedAllWork = async () => {
      const data = await fetchAllWork();
      setWork(data);
    }

    fetchedAllWork();

  }, [])


  return (
    <section onMouseMove={handleMouseMove}>
      <h2 className="sm:text-lg text-base font-bold text-white md:mb-[40px] mb-[30px]">Work</h2>


      {work.map((card, index) => (
        <div key={index} onMouseEnter={() => setPreview(card.projectImage)}
          onMouseLeave={() => setPreview(null)}>
          <div className="work-container">
            <div className="bg-gradient-to-r from-transparent via-neutral-700 to transparent h-[1px] w-full" />
            <div className="md:flex flex-wrap justify-between md:py-[30px] py-[20px] items-center">
              <div className="left-side">
                <h2 className="md:text-xl text-base text-white font-semibold">{card.projectName}</h2>
                <div className="flex gap-2 mt-[5px]">
                  {card.usedTech && card.usedTech.split(', ').map((tech, index) => (
                    <span key={index} className="tech__color md:text-sm text-xs font-semibold">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="right-side md:mt-0 mt-[20px]">
                <button
                  className="text-sm cursor-pointer transition-opacity duration-100 hover:opacity-50"
                  onClick={() => setSelectedWork(card)}
                >
                  Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {selectedWork && (
        <WorkDetails
          projectName={selectedWork.projectName}
          description={selectedWork.description}
          projectImage={selectedWork.projectImage}
          projectPreview={selectedWork.projectPreview}
          closeModal={() => setSelectedWork(null)} />
      )}

      {preview && (
        <motion.img
          className="fixed top-0 left-0 z-50 object-cover h-56 rounded-lg shadow-lg pointer-events-none w-80"
          src={preview}
          style={{ x: springX, y: springY }}
        />
      )}

    </section>
  );
}