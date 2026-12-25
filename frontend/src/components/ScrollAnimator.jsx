"use client";

import { useEffect } from "react";

export default function ScrollAnimator() {
  useEffect(() => {
    const observerCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: "0px 0px -40px 0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const elements = document.querySelectorAll(
      ".animate-on-scroll, .animate-fade-in, .animate-scale-up, section, article"
    );

    elements.forEach((el) => {
      if (!el.classList.contains("animate-on-scroll") && !el.classList.contains("animate-fade-in") && !el.classList.contains("animate-scale-up")) {
        el.classList.add("animate-on-scroll");
      }
      observer.observe(el);
    });

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return null;
}
