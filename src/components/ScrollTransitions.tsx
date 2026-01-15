"use client";

import { useEffect, useRef, useState, ReactNode, createContext, useContext, useCallback } from "react";

// Enhanced scroll context with velocity tracking - Awwwards level
interface ScrollContextType {
  scrollY: number;
  smoothScrollY: number;
  scrollProgress: number;
  viewportHeight: number;
  scrollVelocity: number;
  normalizedVelocity: number; // 0-1 for easier use
  scrollDirection: "up" | "down" | "none";
  isScrolling: boolean;
  scrollAcceleration: number;
}

const ScrollContext = createContext<ScrollContextType>({
  scrollY: 0,
  smoothScrollY: 0,
  scrollProgress: 0,
  viewportHeight: 0,
  scrollVelocity: 0,
  normalizedVelocity: 0,
  scrollDirection: "none",
  isScrolling: false,
  scrollAcceleration: 0,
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
  const [scrollVelocity, setScrollVelocity] = useState(0);
  const [normalizedVelocity, setNormalizedVelocity] = useState(0);
  const [scrollDirection, setScrollDirection] = useState<"up" | "down" | "none">("none");
  const [isScrolling, setIsScrolling] = useState(false);
  const [scrollAcceleration, setScrollAcceleration] = useState(0);

  const rafRef = useRef<number | undefined>(undefined);
  const lastScrollY = useRef(0);
  const lastTime = useRef(Date.now());
  const lastVelocity = useRef(0);
  const scrollTimeout = useRef<NodeJS.Timeout | undefined>(undefined);
  const velocityHistory = useRef<number[]>([]);

  useEffect(() => {
    setViewportHeight(window.innerHeight);

    let currentScroll = 0;

    const lerp = (start: number, end: number, factor: number) => {
      return start + (end - start) * factor;
    };

    const updateScroll = () => {
      const targetScroll = window.scrollY;
      const now = Date.now();
      const deltaTime = Math.max(now - lastTime.current, 1);
      const deltaScroll = targetScroll - lastScrollY.current;

      // Calculate velocity (pixels per ms, normalized)
      const instantVelocity = Math.abs(deltaScroll / deltaTime) * 100;

      // Keep velocity history for smoothing
      velocityHistory.current.push(instantVelocity);
      if (velocityHistory.current.length > 5) {
        velocityHistory.current.shift();
      }

      // Average velocity for smoothness
      const avgVelocity = velocityHistory.current.reduce((a, b) => a + b, 0) / velocityHistory.current.length;

      // Calculate acceleration (change in velocity)
      const acceleration = avgVelocity - lastVelocity.current;
      lastVelocity.current = avgVelocity;

      // Smooth scroll with adaptive lerp based on velocity
      const lerpFactor = Math.min(0.15, 0.06 + avgVelocity * 0.001);
      currentScroll = lerp(currentScroll, targetScroll, lerpFactor);

      setScrollY(targetScroll);
      setSmoothScrollY(currentScroll);
      setScrollVelocity(Math.min(avgVelocity, 100)); // Cap at 100 for safety
      setNormalizedVelocity(Math.min(avgVelocity / 50, 1)); // Normalized 0-1
      setScrollAcceleration(acceleration);

      // Scroll direction
      if (deltaScroll > 0) {
        setScrollDirection("down");
      } else if (deltaScroll < 0) {
        setScrollDirection("up");
      }

      // Calculate progress
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (targetScroll / docHeight) * 100 : 0;
      setScrollProgress(progress);

      // Mark as scrolling
      setIsScrolling(true);
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
      scrollTimeout.current = setTimeout(() => {
        setIsScrolling(false);
        setScrollDirection("none");
        velocityHistory.current = [];
      }, 150);

      // Trigger in-view animations with stagger
      const elements = document.querySelectorAll("[data-scroll]");
      elements.forEach((el, index) => {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const threshold = parseFloat(el.getAttribute("data-scroll-threshold") || "0.15");
        const staggerDelay = parseFloat(el.getAttribute("data-scroll-stagger") || "0") * index;

        if (rect.top < windowHeight * (1 - threshold) && rect.bottom > 0) {
          setTimeout(() => {
            el.classList.add("is-inview");
          }, staggerDelay);
        }
      });

      // Apply velocity-based effects to elements
      const velocityElements = document.querySelectorAll("[data-scroll-velocity]");
      velocityElements.forEach((el) => {
        const htmlEl = el as HTMLElement;
        const effect = el.getAttribute("data-scroll-velocity");
        const intensity = parseFloat(el.getAttribute("data-velocity-intensity") || "1");

        if (effect === "blur") {
          const blurAmount = Math.min(avgVelocity * 0.05 * intensity, 4);
          htmlEl.style.filter = `blur(${blurAmount}px)`;
        } else if (effect === "opacity") {
          const opacityAmount = Math.max(1 - avgVelocity * 0.01 * intensity, 0.3);
          htmlEl.style.opacity = String(opacityAmount);
        } else if (effect === "scale") {
          const scaleAmount = 1 - Math.min(avgVelocity * 0.001 * intensity, 0.05);
          htmlEl.style.transform = `scale(${scaleAmount})`;
        }
      });

      lastScrollY.current = targetScroll;
      lastTime.current = now;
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
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, []);

  return (
    <ScrollContext.Provider
      value={{
        scrollY,
        smoothScrollY,
        scrollProgress,
        viewportHeight,
        scrollVelocity,
        normalizedVelocity,
        scrollDirection,
        isScrolling,
        scrollAcceleration
      }}
    >
      <div className="scroll-container" data-scrolling={isScrolling}>
        {/* Enhanced Scroll Progress Bar */}
        <div className="fixed top-0 left-0 right-0 h-[3px] z-[9999] overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#e85a4f] via-[#ff7b6b] to-[#e85a4f] origin-left transition-transform duration-100"
            style={{
              transform: `scaleX(${scrollProgress / 100})`,
              boxShadow: isScrolling ? '0 0 20px rgba(232, 90, 79, 0.8)' : 'none'
            }}
          />
        </div>

        {/* Scroll velocity indicator (subtle) */}
        <div
          className="fixed right-6 top-1/2 -translate-y-1/2 w-1 h-32 rounded-full bg-white/5 z-[9998] overflow-hidden opacity-0 transition-opacity duration-300"
          style={{ opacity: isScrolling ? 0.6 : 0 }}
        >
          <div
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#e85a4f] to-transparent rounded-full transition-all duration-150"
            style={{ height: `${Math.min(scrollVelocity, 100)}%` }}
          />
        </div>

        {children}
      </div>
    </ScrollContext.Provider>
  );
};

// Sticky Header Component
interface StickyHeaderProps {
  children: ReactNode;
  className?: string;
  hideOnScroll?: boolean;
  blurOnScroll?: boolean;
}

export const StickyHeader = ({
  children,
  className = "",
  hideOnScroll = true,
  blurOnScroll = true,
}: StickyHeaderProps) => {
  const { scrollY, scrollDirection, scrollVelocity, isScrolling } = useScroll();
  const [isVisible, setIsVisible] = useState(true);
  const [isCompact, setIsCompact] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    // Show/hide based on scroll direction
    if (hideOnScroll) {
      if (scrollDirection === "down" && scrollY > 100) {
        setIsVisible(false);
      } else if (scrollDirection === "up" || scrollY < 100) {
        setIsVisible(true);
      }
    }

    // Compact mode after scrolling past hero
    setIsCompact(scrollY > 50);
    lastScrollY.current = scrollY;
  }, [scrollY, scrollDirection, hideOnScroll]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${className}`}
      style={{
        transform: isVisible ? "translateY(0)" : "translateY(-100%)",
        backdropFilter: blurOnScroll && isCompact ? "blur(20px)" : "blur(0px)",
        backgroundColor: isCompact ? "rgba(24, 21, 32, 0.8)" : "transparent",
        padding: isCompact ? "12px 0" : "20px 0",
      }}
    >
      {children}
    </header>
  );
};

// Enhanced Scroll Section with more animations
interface ScrollSectionProps {
  children: ReactNode;
  className?: string;
  animation?: "fade-up" | "fade-scale" | "parallax" | "reveal" | "slide-left" | "slide-right" | "blur-in" | "rotate" | "none";
  parallaxSpeed?: number;
  delay?: number;
  threshold?: number;
  once?: boolean;
}

export const ScrollSection = ({
  children,
  className = "",
  animation = "fade-up",
  parallaxSpeed = 0.05,
  delay = 0,
  threshold = 0.15,
  once = true,
}: ScrollSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const { smoothScrollY, viewportHeight, scrollVelocity } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();

      // Check if in view
      const inView = rect.top < viewportHeight * (1 - threshold) && rect.bottom > 0;

      if (inView) {
        setIsInView(true);
      } else if (!once) {
        setIsInView(false);
      }

      // Calculate parallax with smooth easing
      if (animation === "parallax") {
        const centerOffset = rect.top - viewportHeight / 2 + rect.height / 2;
        setParallaxOffset(centerOffset * parallaxSpeed);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [animation, parallaxSpeed, threshold, viewportHeight, once]);

  const getAnimationStyles = () => {
    const baseTransition = `all 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`;

    switch (animation) {
      case "fade-up":
        return {
          opacity: isInView ? 1 : 0,
          transform: isInView ? "translateY(0)" : "translateY(80px)",
          transition: baseTransition,
        };
      case "fade-scale":
        return {
          opacity: isInView ? 1 : 0,
          transform: isInView ? "scale(1)" : "scale(0.92)",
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
          transition: `clip-path 1.2s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        };
      case "slide-left":
        return {
          opacity: isInView ? 1 : 0,
          transform: isInView ? "translateX(0)" : "translateX(-80px)",
          transition: baseTransition,
        };
      case "slide-right":
        return {
          opacity: isInView ? 1 : 0,
          transform: isInView ? "translateX(0)" : "translateX(80px)",
          transition: baseTransition,
        };
      case "blur-in":
        return {
          opacity: isInView ? 1 : 0,
          filter: isInView ? "blur(0)" : "blur(10px)",
          transform: isInView ? "translateY(0)" : "translateY(40px)",
          transition: baseTransition,
        };
      case "rotate":
        return {
          opacity: isInView ? 1 : 0,
          transform: isInView ? "translateY(0) rotate(0deg)" : "translateY(60px) rotate(-3deg)",
          transition: baseTransition,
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
        willChange: animation !== "none" ? "transform, opacity, filter" : "auto",
        ...getAnimationStyles(),
      }}
      data-scroll
      data-scroll-threshold={threshold}
    >
      {children}
    </div>
  );
};

// Split text animation for headings
interface SplitTextProps {
  children: string;
  className?: string;
  type?: "chars" | "words" | "lines";
  delay?: number;
  staggerDelay?: number;
}

export const SplitText = ({
  children,
  className = "",
  type = "chars",
  delay = 0,
  staggerDelay = 30,
}: SplitTextProps) => {
  const containerRef = useRef<HTMLSpanElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const splitContent = () => {
    if (type === "chars") {
      return children.split("").map((char, index) => (
        <span key={index} className="inline-block overflow-hidden">
          <span
            className="inline-block"
            style={{
              transform: isInView ? "translateY(0) rotate(0deg)" : "translateY(120%) rotate(8deg)",
              opacity: isInView ? 1 : 0,
              transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay + index * staggerDelay}ms`,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        </span>
      ));
    } else if (type === "words") {
      return children.split(" ").map((word, index) => (
        <span key={index} className="inline-block overflow-hidden mr-[0.25em]">
          <span
            className="inline-block"
            style={{
              transform: isInView ? "translateY(0)" : "translateY(120%)",
              opacity: isInView ? 1 : 0,
              transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay + index * (staggerDelay * 2)}ms`,
            }}
          >
            {word}
          </span>
        </span>
      ));
    } else {
      // Lines - treat the whole text as one line
      return (
        <span className="inline-block overflow-hidden">
          <span
            className="inline-block"
            style={{
              transform: isInView ? "translateY(0)" : "translateY(120%)",
              opacity: isInView ? 1 : 0,
              transition: `all 1s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
            }}
          >
            {children}
          </span>
        </span>
      );
    }
  };

  return (
    <span ref={containerRef} className={`split-text ${className}`}>
      {splitContent()}
    </span>
  );
};

// Counter animation for numbers
interface CounterProps {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export const Counter = ({
  end,
  duration = 2000,
  prefix = "",
  suffix = "",
  className = "",
}: CounterProps) => {
  const counterRef = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          const startTime = Date.now();
          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(end);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, [end, duration, hasAnimated]);

  return (
    <span ref={counterRef} className={className}>
      {prefix}{count}{suffix}
    </span>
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

// Enhanced Magnetic hover effect
interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  innerStrength?: number;
}

export const Magnetic = ({
  children,
  className = "",
  strength = 0.3,
  innerStrength = 0.15
}: MagneticProps) => {
  const magnetRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [innerPosition, setInnerPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!magnetRef.current) return;

    const rect = magnetRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;

    setPosition({ x: deltaX * strength, y: deltaY * strength });
    setInnerPosition({ x: deltaX * innerStrength, y: deltaY * innerStrength });
  }, [strength, innerStrength]);

  const handleMouseLeave = useCallback(() => {
    setPosition({ x: 0, y: 0 });
    setInnerPosition({ x: 0, y: 0 });
    setIsHovered(false);
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  return (
    <div
      ref={magnetRef}
      className={`magnetic ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        transition: isHovered ? "transform 0.15s cubic-bezier(0.16, 1, 0.3, 1)" : "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      <div
        style={{
          transform: `translate(${innerPosition.x}px, ${innerPosition.y}px)`,
          transition: isHovered ? "transform 0.1s cubic-bezier(0.16, 1, 0.3, 1)" : "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {children}
      </div>
    </div>
  );
};

// Parallax Image component
interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  speed?: number;
  scale?: number;
}

export const ParallaxImage = ({
  src,
  alt,
  className = "",
  speed = 0.1,
  scale = 1.2,
}: ParallaxImageProps) => {
  const imageRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!imageRef.current) return;

      const rect = imageRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const elementCenter = rect.top + rect.height / 2;
      const windowCenter = windowHeight / 2;

      const distance = elementCenter - windowCenter;
      setOffset(distance * speed);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [speed]);

  return (
    <div ref={imageRef} className={`overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        style={{
          transform: `translateY(${offset}px) scale(${scale})`,
          transition: "transform 0.1s linear",
        }}
      />
    </div>
  );
};

// Premium cursor follower component - Noomo/Awwwards style
interface CursorFollowerProps {
  children?: ReactNode;
}

export const CursorFollower = ({ children }: CursorFollowerProps) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [smoothPosition, setSmoothPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [hoverText, setHoverText] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    let currentX = 0;
    let currentY = 0;

    const lerp = (start: number, end: number, factor: number) => start + (end - start) * factor;

    const animate = () => {
      currentX = lerp(currentX, position.x, 0.15);
      currentY = lerp(currentY, position.y, 0.15);
      setSmoothPosition({ x: currentX, y: currentY });
      rafRef.current = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [position]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);

    // Check for hover elements
    const handleHoverCheck = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hoverTarget = target.closest('[data-cursor-hover]');
      const textTarget = target.closest('[data-cursor-text]');

      setIsHovering(!!hoverTarget);
      setHoverText(textTarget ? textTarget.getAttribute('data-cursor-text') : null);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseover", handleHoverCheck);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseover", handleHoverCheck);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  // Hide on mobile/touch devices
  const [isTouchDevice, setIsTouchDevice] = useState(true);
  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window);
  }, []);

  if (isTouchDevice) return <>{children}</>;

  return (
    <>
      {/* Outer ring - smooth follow */}
      <div
        className="fixed pointer-events-none z-[9999] mix-blend-difference hidden lg:block"
        style={{
          left: smoothPosition.x,
          top: smoothPosition.y,
          transform: `translate(-50%, -50%) scale(${isPressed ? 0.9 : 1})`,
          opacity: isVisible ? 1 : 0,
          transition: "opacity 0.3s, transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <div
          className="rounded-full border border-white/80 flex items-center justify-center"
          style={{
            width: isHovering ? (hoverText ? 100 : 70) : 40,
            height: isHovering ? (hoverText ? 100 : 70) : 40,
            transition: "width 0.4s cubic-bezier(0.16, 1, 0.3, 1), height 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          {hoverText && (
            <span
              className="text-white text-[10px] tracking-[0.15em] uppercase font-medium"
              style={{
                opacity: isHovering ? 1 : 0,
                transform: `scale(${isHovering ? 1 : 0.8})`,
                transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              {hoverText}
            </span>
          )}
        </div>
      </div>

      {/* Inner dot - instant follow */}
      <div
        className="fixed pointer-events-none z-[9999] bg-white rounded-full mix-blend-difference hidden lg:block"
        style={{
          left: position.x,
          top: position.y,
          width: isHovering ? 6 : 8,
          height: isHovering ? 6 : 8,
          transform: `translate(-50%, -50%) scale(${isHovering && hoverText ? 0 : 1})`,
          opacity: isVisible ? 1 : 0,
          transition: "opacity 0.3s, transform 0.2s, width 0.3s, height 0.3s",
        }}
      />

      {children}
    </>
  );
};

// Text reveal animation (character by character) - keeping original for backward compatibility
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

// Horizontal scroll section
interface HorizontalScrollProps {
  children: ReactNode;
  className?: string;
}

export const HorizontalScroll = ({ children, className = "" }: HorizontalScrollProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const containerHeight = containerRef.current.offsetHeight;

      // Calculate how far through the container we are
      const start = windowHeight;
      const end = -containerHeight;
      const current = rect.top;

      const progress = Math.max(0, Math.min(1, (start - current) / (start - end)));
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`} style={{ height: "300vh" }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <div
          className="flex h-full"
          style={{
            transform: `translateX(-${scrollProgress * 66.66}%)`,
            transition: "transform 0.1s linear",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

// Scroll-based mask reveal - Noomo style
interface MaskRevealProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
  delay?: number;
}

export const MaskReveal = ({
  children,
  className = "",
  direction = "up",
  delay = 0,
}: MaskRevealProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const getClipPath = () => {
    if (!isInView) {
      switch (direction) {
        case "up": return "inset(100% 0 0 0)";
        case "down": return "inset(0 0 100% 0)";
        case "left": return "inset(0 100% 0 0)";
        case "right": return "inset(0 0 0 100%)";
      }
    }
    return "inset(0 0 0 0)";
  };

  return (
    <div
      ref={containerRef}
      className={`overflow-hidden ${className}`}
    >
      <div
        style={{
          clipPath: getClipPath(),
          transition: `clip-path 1.2s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

// Parallax depth layer - for creating depth in sections
interface DepthLayerProps {
  children: ReactNode;
  className?: string;
  depth?: number; // 0 = no movement, 1 = full movement
  direction?: "vertical" | "horizontal" | "both";
}

export const DepthLayer = ({
  children,
  className = "",
  depth = 0.5,
  direction = "vertical",
}: DepthLayerProps) => {
  const layerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      if (!layerRef.current) return;

      const rect = layerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const elementCenter = rect.top + rect.height / 2;
      const windowCenter = windowHeight / 2;
      const distance = (elementCenter - windowCenter) * depth * 0.1;

      if (direction === "vertical" || direction === "both") {
        setOffset(prev => ({ ...prev, y: distance }));
      }
      if (direction === "horizontal" || direction === "both") {
        setOffset(prev => ({ ...prev, x: distance * 0.5 }));
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [depth, direction]);

  return (
    <div
      ref={layerRef}
      className={className}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: "transform 0.1s linear",
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
};

// Scroll-triggered gradient animation
interface GradientShiftProps {
  children: ReactNode;
  className?: string;
  colors?: string[];
}

export const GradientShift = ({
  children,
  className = "",
  colors = ["#e85a4f", "#c9d2e7", "#181520"],
}: GradientShiftProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [gradientPosition, setGradientPosition] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const progress = Math.max(0, Math.min(1, 1 - rect.top / windowHeight));
      setGradientPosition(progress * 100);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        background: `linear-gradient(${135 + gradientPosition}deg, ${colors.join(", ")})`,
        backgroundSize: "200% 200%",
        backgroundPosition: `${gradientPosition}% ${gradientPosition}%`,
        transition: "background-position 0.3s ease-out",
      }}
    >
      {children}
    </div>
  );
};

// Scroll-based skew effect
interface ScrollSkewProps {
  children: ReactNode;
  className?: string;
  maxSkew?: number;
}

export const ScrollSkew = ({
  children,
  className = "",
  maxSkew = 3,
}: ScrollSkewProps) => {
  const { scrollVelocity, scrollDirection } = useScroll();

  const skewAmount = scrollDirection === "down"
    ? Math.min(scrollVelocity * 0.05, maxSkew)
    : scrollDirection === "up"
    ? -Math.min(scrollVelocity * 0.05, maxSkew)
    : 0;

  return (
    <div
      className={className}
      style={{
        transform: `skewY(${skewAmount}deg)`,
        transition: "transform 0.15s ease-out",
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
};

// Floating element with mouse parallax
interface FloatingElementProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
  rotateIntensity?: number;
}

export const FloatingElement = ({
  children,
  className = "",
  intensity = 20,
  rotateIntensity = 5,
}: FloatingElementProps) => {
  const elementRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState({ x: 0, y: 0, rotateX: 0, rotateY: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!elementRef.current) return;

      const rect = elementRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) / window.innerWidth;
      const deltaY = (e.clientY - centerY) / window.innerHeight;

      setTransform({
        x: deltaX * intensity,
        y: deltaY * intensity,
        rotateX: -deltaY * rotateIntensity,
        rotateY: deltaX * rotateIntensity,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [intensity, rotateIntensity]);

  return (
    <div
      ref={elementRef}
      className={className}
      style={{
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0) rotateX(${transform.rotateX}deg) rotateY(${transform.rotateY}deg)`,
        transition: "transform 0.3s ease-out",
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
};

// Scroll-based section pinning
interface PinnedSectionProps {
  children: ReactNode;
  className?: string;
  pinDuration?: number; // in vh units
}

export const PinnedSection = ({
  children,
  className = "",
  pinDuration = 100,
}: PinnedSectionProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const containerHeight = containerRef.current.offsetHeight;
      const viewportHeight = window.innerHeight;

      // Calculate progress through the pinned section
      const start = viewportHeight;
      const end = -containerHeight + viewportHeight;
      const current = rect.top;

      const prog = Math.max(0, Math.min(1, (start - current) / (start - end)));
      setProgress(prog);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      style={{ height: `${pinDuration}vh` }}
    >
      <div
        className="sticky top-0 h-screen overflow-hidden"
        style={{ "--pin-progress": progress } as React.CSSProperties}
      >
        {children}
      </div>
    </div>
  );
};

// Line draw animation on scroll
interface LineDrawProps {
  className?: string;
  direction?: "horizontal" | "vertical";
  color?: string;
  thickness?: number;
}

export const LineDraw = ({
  className = "",
  direction = "horizontal",
  color = "#e85a4f",
  thickness = 1,
}: LineDrawProps) => {
  const lineRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const ratio = entry.intersectionRatio;
          setProgress(Math.min(ratio * 2, 1));
        }
      },
      { threshold: Array.from({ length: 20 }, (_, i) => i / 20) }
    );

    if (lineRef.current) {
      observer.observe(lineRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={lineRef}
      className={className}
      style={{
        width: direction === "horizontal" ? "100%" : `${thickness}px`,
        height: direction === "vertical" ? "100%" : `${thickness}px`,
        backgroundColor: color,
        transform: direction === "horizontal"
          ? `scaleX(${progress})`
          : `scaleY(${progress})`,
        transformOrigin: direction === "horizontal" ? "left" : "top",
        transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    />
  );
};

export default ScrollTransitions;
