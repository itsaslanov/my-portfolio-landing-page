"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/app/context/LanguageContext";
import { usePortfolioData } from "@/app/context/PortfolioDataContext";

export default function Footer() {
  const { locale } = useLanguage();
  const { data } = usePortfolioData();
  const { social } = data;

  return (
    <motion.footer
      className="md:mb-[40px] mb-[30px] mt-[34px]"
      initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="h-px w-full bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />

      <div className="flex flex-wrap items-center gap-2 py-5">
        <div className="mr-auto text-sm font-semibold text-neutral-500">
          {locale === "ko" ? "2019년부터" : "Est. 2019"}
        </div>

        {social.map((item) => (
          <motion.a
            key={item._id}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 items-center rounded-full border border-white/[0.08] bg-black/25 px-3 py-1.5 text-sm font-bold text-neutral-400 transition-colors duration-100 hover:bg-white/[0.04] hover:text-white"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            {item.name}
          </motion.a>
        ))}
      </div>
    </motion.footer>
  );
}
