"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";

export type StatementProps = SliceComponentProps<any>;

const Statement = ({ slice }: StatementProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const variation = slice.variation || "default";
  const isDark = variation === "dark";

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className={`relative py-24 md:py-32 lg:py-40 overflow-hidden ${
        isDark ? "bg-[#0A0A0A]" : "bg-[#FAFAFA]"
      }`}
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient orbs */}
        <div className={`absolute top-1/4 -left-32 w-64 h-64 rounded-full blur-[100px] ${
          isDark ? "bg-[#F02C2C]/10" : "bg-[#F02C2C]/5"
        }`} />
        <div className={`absolute bottom-1/4 -right-32 w-64 h-64 rounded-full blur-[100px] ${
          isDark ? "bg-[#F02C2C]/10" : "bg-[#F02C2C]/5"
        }`} />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 md:px-10">
        <div className="flex flex-col items-center text-center">
          {/* Main Statement */}
          <h2
            className={`font-trap text-3xl sm:text-4xl md:text-5xl lg:text-[64px] xl:text-[72px] font-semibold leading-[1.1] tracking-[-0.02em] max-w-[1100px] transition-all duration-1000 ${
              isDark ? "text-white" : "text-black"
            } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            {slice.primary.statement || "Made for Fast Growing Teams that Need to Deliver Projects in Weeks, not Months."}
          </h2>

          {/* Optional subtitle */}
          {slice.primary.subtitle && (
            <p
              className={`mt-8 font-inter text-lg md:text-xl leading-[1.6] max-w-[600px] transition-all duration-1000 ${
                isDark ? "text-white/50" : "text-black/50"
              } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: "200ms" }}
            >
              {slice.primary.subtitle}
            </p>
          )}

          {/* Decorative line */}
          <div
            className={`mt-12 w-16 h-1 rounded-full transition-all duration-1000 ${
              isDark ? "bg-[#F02C2C]" : "bg-[#F02C2C]"
            } ${isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`}
            style={{ transitionDelay: "400ms" }}
          />
        </div>
      </div>
    </section>
  );
};

export default Statement;
