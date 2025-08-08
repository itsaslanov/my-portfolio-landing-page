'use client';

import { motion } from "motion/react"

import { fetchUser } from "../utils/apiClient";
import { useEffect, useState } from "react";

export default function UserComponent() {

  const [user, setUser] = useState('');

  useEffect(() => {
    const getUser = async () => {
      const fetchedUser = await fetchUser();
      setUser(fetchedUser);
    }

    getUser();
  }, [])

  return (
    <>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
      className="header">
        {/* User picture, NAME and JOB */}
        <div className="flex items-center gap-[16px] mt-[40px]">
          <div className="flex items-center">
            <img className="w-[70px]" src="user.png" alt="user png" />
          </div>
          <div>
            <div className="flex items-center" >
              <span className="sm:text-lg text-base font-bold text-white">{user.fullName}</span>
            </div>
            <p>{user.headline}</p>
          </div>
        </div>

        {/* User BIO */}
        <div className="user__bio mt-[40px]">
          <span>
            {user.about}
          </span>
        </div>
      </motion.div>
    </>
  );
}
