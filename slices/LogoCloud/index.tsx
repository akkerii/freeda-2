"use client";

import { useEffect, useRef, useState } from "react";
import type { LogoCloudSlice } from "@/prismicio-types";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";
import { useScroll } from "@/components/ScrollTransitions";

export type LogoCloudProps = SliceComponentProps<LogoCloudSlice>;

const LogoCloud = ({ slice }: LogoCloudProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();

  const [sectionProgress, setSectionProgress] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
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
        const windowHeight = window.innerHeight;
        const progress = Math.max(0, Math.min(1, (windowHeight - rect.top) / (windowHeight + rect.height * 0.3)));
        setSectionProgress(progress);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const hasLogos = slice.items && slice.items.length > 0 && slice.items.some(item => item.logo?.url);

  // Construction-focused companies
  const partners = [
    "Multiplex",
    "Lendlease",
    "Buildcorp",
    "Roberts Co",
    "Hutchinson",
    "Probuild",
  ];

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative py-24 md:py-32 overflow-hidden"
      style={{
        background: `linear-gradient(180deg, #c9d2e7 0%, #f5f5f3 40%, #f5f5f3 100%)`,
      }}
    >
      {/* Subtle gradient orb */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full blur-[100px] pointer-events-none opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(201, 210, 231, 0.8) 0%, transparent 70%)',
          top: '-15%',
          left: '-10%',
          transform: `translate(${sectionProgress * 40}px, ${sectionProgress * 30}px)`,
        }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-8 md:px-16 lg:px-20">

        {/* Simple centered heading */}
        <div
          className="text-center mb-16"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-8 h-[1px] bg-[#181520]/15" />
            <span className="text-[11px] tracking-[0.25em] uppercase text-[#181520]/40 font-medium">
              {slice.primary.title || "Trusted Partners"}
            </span>
            <div className="w-8 h-[1px] bg-[#181520]/15" />
          </div>

          <h2 className="font-trap text-[clamp(1.75rem,4vw,2.5rem)] font-medium tracking-[-0.02em] text-[#181520]/80">
            Working with leading builders
          </h2>
        </div>

        {/* Logo/Partner marquee */}
        <div
          className="relative overflow-hidden py-8"
          style={{
            opacity: isVisible ? 1 : 0,
            transition: 'opacity 1s ease-out 0.3s',
          }}
        >
          {/* Gradient masks */}
          <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none" style={{ background: 'linear-gradient(90deg, #f5f5f3, transparent)' }} />
          <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none" style={{ background: 'linear-gradient(-90deg, #f5f5f3, transparent)' }} />

          {/* Scrolling partner names */}
          <div className="flex items-center gap-16 animate-marquee">
            {[...partners, ...partners, ...partners].map((partner, index) => (
              <div
                key={index}
                className="flex items-center gap-3 whitespace-nowrap"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[#e85a4f]/40" />
                <span className="font-trap text-xl md:text-2xl font-medium text-[#181520]/20 hover:text-[#181520]/40 transition-colors duration-300 cursor-default">
                  {partner}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Simple trust indicators */}
        <div
          className="flex flex-wrap items-center justify-center gap-8 md:gap-12 mt-12 pt-12 border-t border-[#181520]/[0.06]"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s',
          }}
        >
          {[
            { label: "Enterprise Ready", icon: "shield" },
            { label: "SOC 2 Compliant", icon: "lock" },
            { label: "AU & NZ Based", icon: "globe" },
          ].map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-lg bg-[#181520]/[0.03] flex items-center justify-center">
                {item.icon === "shield" && (
                  <svg className="w-4 h-4 text-[#181520]/30" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                )}
                {item.icon === "lock" && (
                  <svg className="w-4 h-4 text-[#181520]/30" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                  </svg>
                )}
                {item.icon === "globe" && (
                  <svg className="w-4 h-4 text-[#181520]/30" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                  </svg>
                )}
              </div>
              <span className="text-[13px] text-[#181520]/50 font-medium">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.33%);
          }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default LogoCloud;
