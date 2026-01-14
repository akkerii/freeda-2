"use client";

import { useEffect, useRef, useState } from "react";
import type { LogoCloudSlice } from "@/prismicio-types";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

export type LogoCloudProps = SliceComponentProps<LogoCloudSlice>;

const LogoCloud = ({ slice }: LogoCloudProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, 1 - rect.top / window.innerHeight));
        setScrollY(progress);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const hasLogos = slice.items && slice.items.length > 0 && slice.items.some(item => item.logo?.url);

  const stats = [
    { value: "50+", label: "Projects Analyzed" },
    { value: "2M+", label: "Documents Processed" },
    { value: "98%", label: "Accuracy Rate" },
  ];

  const companies = ["Multiplex", "Lendlease", "Buildcorp", "Roberts Co", "Hutchinson"];

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-gradient-to-b from-[#c9d2e7] to-[#f5f5f3] py-20 md:py-28 overflow-hidden section-entrance"
    >
      {/* Floating gradient orbs - continuing from hero */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(180,190,220,0.8) 0%, transparent 70%)',
          top: '-20%',
          left: '10%',
          transform: `translate(${scrollY * 30}px, ${scrollY * 20}px)`,
        }}
      />
      <div
        className="absolute w-[400px] h-[400px] rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(232, 90, 79, 0.3) 0%, transparent 70%)',
          bottom: '0%',
          right: '5%',
          transform: `translate(${-scrollY * 20}px, ${-scrollY * 15}px)`,
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-16 lg:px-20">
        {/* Stats Row */}
        <div
          className={`flex flex-wrap justify-center gap-12 md:gap-20 lg:gap-28 mb-16 transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center"
              style={{
                transitionDelay: `${index * 150}ms`,
                transform: `translateY(${isVisible ? 0 : 20}px)`,
              }}
            >
              <div className="font-trap text-4xl md:text-5xl lg:text-6xl font-medium tracking-[-0.03em] text-[#181520] mb-2">
                {stat.value}
              </div>
              <div className="text-[11px] tracking-[0.2em] uppercase text-[#181520]/40">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div
          className={`flex items-center justify-center gap-6 mb-12 transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: '400ms' }}
        >
          <div className="flex-1 max-w-[200px] h-px bg-gradient-to-r from-transparent via-[#181520]/10 to-transparent" />
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#181520]/30">
            {slice.primary.title || "Trusted by industry leaders"}
          </span>
          <div className="flex-1 max-w-[200px] h-px bg-gradient-to-r from-transparent via-[#181520]/10 to-transparent" />
        </div>

        {/* Logos/Companies */}
        <div
          className={`flex flex-wrap items-center justify-center gap-x-12 gap-y-6 md:gap-x-16 lg:gap-x-20 transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '600ms' }}
        >
          {hasLogos ? (
            slice.items.slice(0, 6).map((item, index) => (
              item.logo?.url && (
                <div
                  key={index}
                  className="group"
                  style={{
                    transitionDelay: `${600 + index * 100}ms`,
                  }}
                >
                  <PrismicNextImage
                    field={item.logo}
                    className="h-6 md:h-8 w-auto object-contain opacity-30 grayscale hover:opacity-60 hover:grayscale-0 transition-all duration-500"
                    fallbackAlt=""
                  />
                </div>
              )
            ))
          ) : (
            companies.map((company, index) => (
              <span
                key={index}
                className="font-trap text-base md:text-lg font-medium text-[#181520]/20 hover:text-[#181520]/50 transition-colors duration-500 cursor-default"
                style={{
                  transitionDelay: `${600 + index * 100}ms`,
                }}
              >
                {company}
              </span>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default LogoCloud;
