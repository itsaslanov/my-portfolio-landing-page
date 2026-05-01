'use client';

import { useEffect } from "react";

export function useTitleEffects(title) {
  useEffect(() => {
    const handleBlur = () => {
      document.title = "See you soon!";
    };

    const handleFocus = () => {
      document.title = title;
    };

    window.addEventListener("blur", handleBlur);
    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("blur", handleBlur);
      window.removeEventListener("focus", handleFocus);
    };
  }, [title]);
}
