'use client';

import { USER_API } from '@/app/utils/ClientApi';
import { useEffect, useState } from "react";

export default function UserComponent() {

  const [user, setUser] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const getUser = async () => {
      const fetchedUser = await USER_API();
      setUser(fetchedUser);
    }

    getUser();
  }, [])

  const toggleReadMore = () => {
    setIsExpanded(prev => !prev);
  };

  function shortText(text) {
    if (typeof text !== 'string') return ''
    return text.split(". Currently")[0];
  }


  return (
    <>
      <div className="header">
        {/* User picture, NAME and JOB */}
        <div className="flex items-center gap-[16px] md:mt-[40px] mt-[30px]">
          <div className="flex items-center">
            <img className="w-[70px]" src="user.png" alt="user png" />
          </div>
          <div>
            <div className="flex items-center gap-1" >
              <span className="sm:text-lg text-base font-bold text-white">{user.fullName}</span>
              <img className="w-[20px]" src="verified.png" />
            </div>
            <p>{user.headline}</p>
          </div>
        </div>

        {/* User BIO */}
        <div className="user__bio md:mt-[40px] mt-[30px] hidden md:block">
          <span className="leading-relaxed">
            {user.about}
          </span>
        </div>

        <div className="user__bio md:mt-[40px] mt-[30px] block md:hidden">
          <span className="leading-relaxed sm:text-[14px] text-[15px]">
            {isExpanded ? user.about : `${shortText(user.about)}...`}
          </span>
          <button className='sm:text-[14px] text-[15px]' onClick={toggleReadMore} style={{ cursor: "pointer", textDecoration: "underline", border: "none", padding: "0 0px" }}>
            {isExpanded ? "Read less" : " Read more"}
          </button>
        </div>
      </div>
    </>
  );
}
