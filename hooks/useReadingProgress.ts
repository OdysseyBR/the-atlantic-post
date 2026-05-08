"use client";

import { useState, useEffect } from "react";

export function useReadingProgress(): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const article = document.querySelector("article");
    if (!article) return;

    const updateProgress = () => {
      const articleRect = article.getBoundingClientRect();
      const articleTop = article.offsetTop;
      const articleHeight = article.offsetHeight;
      const windowHeight = window.innerHeight;
      const scrolled = window.scrollY;

      const start = articleTop;
      const end = articleTop + articleHeight - windowHeight;

      if (scrolled < start) {
        setProgress(0);
      } else if (scrolled > end) {
        setProgress(100);
      } else {
        const current = ((scrolled - start) / (end - start)) * 100;
        setProgress(Math.min(100, Math.max(0, current)));
      }
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return progress;
}
