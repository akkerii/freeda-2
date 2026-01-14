"use client";

import { useEffect, useRef, useState, ReactNode } from "react";

interface SmoothScrollProps {
  children: ReactNode;
}

export const SmoothScroll = ({ children }: SmoothScrollProps) => {
  const [scrollY, setScrollY] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    setViewportHeight(window.innerHeight);

    const updateContentHeight = () => {
      if (contentRef.current) {
        setContentHeight(contentRef.current.scrollHeight);
      }
    };

    updateContentHeight();

    // Smooth scroll with lerp (linear interpolation)
    let currentScroll = 0;
    let targetScroll = 0;
    let rafId: number;

    const lerp = (start: number, end: number, factor: number) => {
      return start + (end - start) * factor;
    };

    const smoothScroll = () => {
      targetScroll = window.scrollY;
      currentScroll = lerp(currentScroll, targetScroll, 0.1);

      setScrollY(currentScroll);

      rafId = requestAnimationFrame(smoothScroll);
    };

    smoothScroll();

    const handleResize = () => {
      setViewportHeight(window.innerHeight);
      updateContentHeight();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="smooth-scroll-container">
      <div
        ref={contentRef}
        className="smooth-scroll-content"
        style={{
          transform: `translateY(${-scrollY * 0.02}px)`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

// Section that reveals with parallax as you scroll
interface ParallaxSectionProps {
  children: ReactNode;
  className?: string;
  speed?: number; // 0 = no parallax, 1 = full parallax
  fadeIn?: boolean;
}

export const ParallaxSection = ({
  children,
  className = "",
  speed = 0.1,
  fadeIn = true,
}: ParallaxSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const [opacity, setOpacity] = useState(fadeIn ? 0 : 1);
  const [scale, setScale] = useState(fadeIn ? 0.98 : 1);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate how far through the viewport the section is
      const progress = 1 - (rect.top / windowHeight);

      // Parallax offset
      const parallaxOffset = (rect.top - windowHeight / 2) * speed;
      setOffset(parallaxOffset);

      // Fade and scale based on visibility
      if (fadeIn) {
        if (rect.top < windowHeight * 0.9 && rect.bottom > 0) {
          const fadeProgress = Math.min(1, Math.max(0, (windowHeight * 0.9 - rect.top) / (windowHeight * 0.3)));
          setOpacity(fadeProgress);
          setScale(0.98 + (fadeProgress * 0.02));
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [speed, fadeIn]);

  return (
    <div
      ref={sectionRef}
      className={`parallax-section ${className}`}
      style={{
        transform: `translateY(${offset}px) scale(${scale})`,
        opacity,
        transition: "opacity 0.1s ease-out, transform 0.1s ease-out",
        willChange: "transform, opacity",
      }}
    >
      {children}
    </div>
  );
};

export default SmoothScroll;
