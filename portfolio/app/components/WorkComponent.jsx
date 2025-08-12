'use client';

import { fetchAllWork } from "@/app/utils/apiClient";
import { useState, useEffect } from "react";


export default function WorkComponent() {

  const [work, setWork] = useState([]);


  useEffect(() => {
    const fetchedAllWork = async () => {
      const data = await fetchAllWork();
      setWork(data);
    }

    fetchedAllWork();

  }, [])


  return (
    <>
      <h2 className="sm:text-lg text-base font-bold text-white md:mb-[40px] mb-[30px]">Work</h2>

      {work.map((card, index) => (
        <div key={index} className="work-container">
          <div className="bg-gradient-to-r from-transparent via-neutral-700 to transparent h-[1px] w-full" />
          <div className="flex justify-between md:py-[30px] py-[20px] items-center">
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
            <div className="right-side">
              <button className="text-sm flex items-center gap-1 cursor-pointer transition-opacity duration-100 hover:opacity-50">
                  Read more <img className="w-5" src="arrow-right.svg" alt="arrow right" />
              </button>
            </div>
          </div>
        </div>
      ))}


    </>
  );
}