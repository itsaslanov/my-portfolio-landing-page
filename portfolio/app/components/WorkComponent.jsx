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
      <h2 className="text-lg font-bold text-white mb-[40px]">Work</h2>

      {work.map((card, index) => (
        <div key={index} className="work-container">
          <div className="bg-gradient-to-r from-transparent via-neutral-700 to transparent h-[1px] w-full" />
          <div className="flex justify-between py-[30px] items-center">
            <div className="left-side">
              <h2 className="text-xl text-white font-semibold">{card.projectName}</h2>
              <div className="flex gap-2 mt-[5px]">
                {card.usedTech && card.usedTech.split(', ').map((tech, index) => (
                  <span key={index} className="tech__color text-sm font-semibold">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="right-side">
              Read more
            </div>
          </div>
        </div>
      ))}


    </>
  );
}