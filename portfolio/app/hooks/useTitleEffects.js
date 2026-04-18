'use client';

import { useEffect } from "react";

export function useTitleEffects(title) {
  useEffect(() => {
    let text = title + " ";

    const handleBlur = () => {
      document.title = "See you soon!";
    };

    const handleFocus = () => {
      document.title = title;
    };

    window.addEventListener("blur", handleBlur);
    window.addEventListener("focus", handleFocus);

    return () => {
      clearInterval(interval);
      window.removeEventListener("blur", handleBlur);
      window.removeEventListener("focus", handleFocus);
    };
  }, [title]);
}