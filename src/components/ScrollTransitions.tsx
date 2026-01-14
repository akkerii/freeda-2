"use client";

import { useEffect, useRef, useState, ReactNode, createContext, useContext } from "react";

// Scroll context to share scroll position across components
interface ScrollContextType {
  scrollY: number;
  smoothScrollY: number;
  scrollProgress: number;
  viewportHeight: number;
}

const ScrollContext = createContext<ScrollContextType>({
  scrollY: 0,
  smoothScrollY: 0,
  scrollProgress: 0,
  viewportHeight: 0,
});

export const useScroll = () => useContext(ScrollContext);

interface ScrollTransitionsProps {
  children: ReactNode;
}

export const ScrollTransitions = ({ children }: ScrollTransitionsProps) => {
  const [scrollY, setScrollY] = useState(0);
  const [smoothScrollY, setSmoothScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(0);
  const rafRef = useRef<number>();

  useEffect(() => {
    setViewportHeight(window.innerHeight);

    let currentScroll = 0;

    const lerp = (start: number, end: number, factor: number) => {
      return start + (end - start) * factor;
    };

    const updateScroll = () => {
      const targetScroll = window.scrollY;
      currentScroll = lerp(currentScroll, targetScroll, 0.08);

      setScrollY(targetScroll);
      setSmoothScrollY(currentScroll);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (targetScroll / docHeight) * 100 : 0;
      setScrollProgress(progress);

      // Trigger in-view animations
      const elements = document.querySelectorAll("[data-scroll]");
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const threshold = parseFloat(el.getAttribute("data-scroll-threshold") || "0.15");

        if (rect.top < windowHeight * (1 - threshold) && rect.bottom > 0) {
          el.classList.add("is-inview");
        }
      });

      rafRef.current = requestAnimationFrame(updateScroll);
    };

    updateScroll();

    const handleResize = () => {
      setViewportHeight(window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <ScrollContext.Provider value={{ scrollY, smoothScrollY, scrollProgress, viewportHeight }}>
      <div className="scroll-container">
        {/* Scroll Progress Bar */}
        <div
          className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-[#e85a4f] to-[#e85a4f]/50 z-[9999] origin-left"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
        {children}
      </div>
    </ScrollContext.Provider>
  );
};

// Scroll-triggered section wrapper with Noomo-style animations
interface ScrollSectionProps {
  children: ReactNode;
  className?: string;
  animation?: "fade-up" | "fade-scale" | "parallax" | "reveal" | "none";
  parallaxSpeed?: number;
  delay?: number;
  threshold?: number;
}

export const ScrollSection = ({
  children,
  className = "",
  animation = "fade-up",
  parallaxSpeed = 0.05,
  delay = 0,
  threshold = 0.15,
}: ScrollSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const { smoothScrollY, viewportHeight } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();

      // Check if in view
      if (rect.top < viewportHeight * (1 - threshold) && rect.bottom > 0) {
        setIsInView(true);
      }

      // Calculate parallax
      if (animation === "parallax") {
        const centerOffset = rect.top - viewportHeight / 2 + rect.height / 2;
        setParallaxOffset(centerOffset * parallaxSpeed);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [animation, parallaxSpeed, threshold, viewportHeight]);

  const getAnimationStyles = () => {
    const baseTransition = `opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`;

    switch (animation) {
      case "fade-up":
        return {
          opacity: isInView ? 1 : 0,
          transform: isInView ? "translateY(0)" : "translateY(60px)",
          transition: baseTransition,
        };
      case "fade-scale":
        return {
          opacity: isInView ? 1 : 0,
          transform: isInView ? "scale(1)" : "scale(0.95)",
          transition: baseTransition,
        };
      case "parallax":
        return {
          transform: `translateY(${parallaxOffset}px)`,
          transition: "transform 0.1s linear",
        };
      case "reveal":
        return {
          clipPath: isInView ? "inset(0 0 0 0)" : "inset(100% 0 0 0)",
          transition: `clip-path 1s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        };
      default:
        return {};
    }
  };

  return (
    <div
      ref={sectionRef}
      className={`scroll-section ${className}`}
      style={{
        willChange: animation !== "none" ? "transform, opacity" : "auto",
        ...getAnimationStyles(),
      }}
      data-scroll
      data-scroll-threshold={threshold}
    >
      {children}
    </div>
  );
};

// Stagger children animation
interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

export const StaggerContainer = ({
  children,
  className = "",
  staggerDelay = 100,
}: StaggerContainerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`stagger-container ${isInView ? "is-inview" : ""} ${className}`}
      style={{ "--stagger-delay": `${staggerDelay}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  );
};

// Magnetic hover effect for buttons/links (Noomo style)
interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export const Magnetic = ({ children, className = "", strength = 0.3 }: MagneticProps) => {
  const magnetRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!magnetRef.current) return;

    const rect = magnetRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) * strength;
    const deltaY = (e.clientY - centerY) * strength;

    setPosition({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <div
      ref={magnetRef}
      className={`magnetic ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {children}
    </div>
  );
};

// Text reveal animation (character by character)
interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

export const TextReveal = ({ text, className = "", delay = 0 }: TextRevealProps) => {
  const containerRef = useRef<HTMLSpanElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.5 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <span ref={containerRef} className={`text-reveal ${className}`}>
      {text.split("").map((char, index) => (
        <span
          key={index}
          className="inline-block overflow-hidden"
        >
          <span
            className="inline-block"
            style={{
              transform: isInView ? "translateY(0)" : "translateY(100%)",
              transition: `transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay + index * 30}ms`,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        </span>
      ))}
    </span>
  );
};

export default ScrollTransitions;
