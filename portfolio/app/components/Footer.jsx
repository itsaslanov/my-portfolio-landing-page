'use client';

import { SOCIAL_API } from "@/app/utils/ClientApi";
import { useState, useEffect } from "react";

export default function Footer() {
  const [socialNetwork, setSocialNetwork] = useState([])

  useEffect(() => {
    const fetchSocialLinks = async () => {
      const socialNetwork = await SOCIAL_API();
      setSocialNetwork(socialNetwork);
    }

    fetchSocialLinks();
  }, []);

  return (
    <>
    <div className="bg-gradient-to-r from-transparent via-neutral-700 md:mb-[40px] mb-[30px] to transparent h-[1px] w-full" />


      <div className="social flex gap-2 justify-end md:mb-[40px] mb-[30px]">
        <div className="font-semibold text-sm mr-auto">
            Est. 2019
        </div>

        {socialNetwork.map((social, _id) => (
          <a
            key={social._id}
            href={social.link}
            target="_blank"
            className="font-semibold text-sm hover:opacity-[0.5] transition"
          >
            {/* Display the name of the social network */}
            {social.name}
          </a>
        ))}
      </div>
    </>
  )
}