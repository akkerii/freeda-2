"use client";

import { useEffect } from "react";

// Global scroll observer that triggers animations when elements enter viewport
export const ScrollObserver = () => {
  useEffect(() => {
    // Observe elements with data-scroll, section-entrance, and other scroll classes
    const observeElements = () => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-inview", "in-view");
            }
          });
        },
        {
          threshold: 0.1,
          rootMargin: "0px 0px -10% 0px",
        }
      );

      // Select all elements that need scroll-triggered animations
      const selectors = [
        "[data-scroll]",
        ".section-entrance",
        ".scroll-fade-up",
        ".scroll-scale-in",
        ".scroll-blur-in",
        ".scroll-slide-left",
        ".scroll-slide-right",
        ".scroll-clip-up",
        ".scroll-clip-down",
        ".stagger-container",
        ".scroll-reveal-horizontal",
        ".scroll-reveal-horizontal-right",
        ".scroll-zoom-out",
        ".scroll-focus",
        ".line-reveal",
        ".section-entrance-rotate",
        ".reveal",
        ".reveal-left",
        ".reveal-right",
        ".reveal-scale",
        ".reveal-on-scroll",
        ".stagger-children",
      ];

      const elements = document.querySelectorAll(selectors.join(", "));
      elements.forEach((el) => observer.observe(el));

      return () => observer.disconnect();
    };

    // Initial observation
    const cleanup = observeElements();

    // Re-observe on DOM changes (for dynamically loaded content)
    const mutationObserver = new MutationObserver(() => {
      observeElements();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      if (cleanup) cleanup();
      mutationObserver.disconnect();
    };
  }, []);

  return null;
};

export default ScrollObserver;
