"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";
import { useScroll } from "@/components/ScrollTransitions";

export type HowItWorksProps = SliceComponentProps<Content.HowItWorksSlice>;

const HowItWorks = ({ slice }: HowItWorksProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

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

  // Auto-advance through steps
  useEffect(() => {
    if (!isVisible || slice.items.length === 0) return;

    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % slice.items.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isVisible, slice.items.length]);

  const stepIcons = [
    // Upload
    <svg key="upload" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
    </svg>,
    // Analyze
    <svg key="analyze" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>,
    // Report
    <svg key="report" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
    </svg>,
  ];

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-[#181520] py-24 md:py-32 overflow-hidden"
    >
      {/* Curved top edge */}
      <div
        className="absolute -top-12 left-0 right-0 h-16 bg-[#181520] pointer-events-none"
        style={{
          borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
        }}
      />

      {/* Subtle gradient accent */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full opacity-[0.06] blur-[100px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(232, 90, 79, 0.8) 0%, transparent 70%)',
          top: '-20%',
          left: '-10%',
        }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-8 md:px-16 lg:px-20">

        {/* Header */}
        <div
          className="text-center mb-16 md:mb-20"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-8 h-[1px] bg-white/10" />
            <span className="text-[11px] tracking-[0.25em] uppercase text-white/30 font-medium">
              Simple Process
            </span>
            <div className="w-8 h-[1px] bg-white/10" />
          </div>

          <h2 className="font-trap text-[clamp(2rem,5vw,3rem)] font-medium tracking-[-0.02em] text-white">
            {slice.primary.title || "How it works"}
          </h2>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {slice.items.map((item, index) => {
            const isActive = activeStep === index;

            return (
              <button
                key={index}
                onClick={() => setActiveStep(index)}
                className="group text-left"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                  transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 100}ms`,
                }}
              >
                <div
                  className={`relative p-8 rounded-2xl border transition-all duration-500 h-full ${
                    isActive
                      ? 'bg-white/[0.06] border-white/[0.1]'
                      : 'bg-white/[0.02] border-white/[0.04] hover:bg-white/[0.04]'
                  }`}
                >
                  {/* Step number & icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 ${
                        isActive ? 'bg-[#e85a4f]' : 'bg-white/[0.04]'
                      }`}
                    >
                      <span className={`transition-colors duration-300 ${isActive ? 'text-white' : 'text-white/30'}`}>
                        {stepIcons[index] || stepIcons[0]}
                      </span>
                    </div>
                    <span
                      className={`text-[11px] font-medium tracking-[0.15em] transition-colors duration-300 ${
                        isActive ? 'text-[#e85a4f]' : 'text-white/15'
                      }`}
                    >
                      STEP {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Content */}
                  <h3
                    className={`font-trap text-lg font-medium tracking-[-0.01em] mb-3 transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-white/50'
                    }`}
                  >
                    {item.step_title}
                  </h3>

                  <p
                    className={`text-[14px] leading-[1.7] transition-colors duration-300 ${
                      isActive ? 'text-white/50' : 'text-white/25'
                    }`}
                  >
                    {item.step_description}
                  </p>

                  {/* Progress bar */}
                  <div className="mt-6 h-[2px] rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className={`h-full bg-[#e85a4f] rounded-full transition-all ${
                        isActive ? 'w-full' : index < activeStep ? 'w-full' : 'w-0'
                      }`}
                      style={{
                        transitionDuration: isActive ? '4000ms' : '300ms',
                        transitionTimingFunction: isActive ? 'linear' : 'ease-out',
                      }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* CTA */}
        {slice.primary.button_text && (
          <div
            className="mt-12 md:mt-16 text-center"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s',
            }}
          >
            <PrismicNextLink
              field={slice.primary.button_link}
              className="group inline-flex items-center gap-3"
            >
              <span className="relative px-6 py-3 bg-[#e85a4f] text-white text-[12px] tracking-[0.1em] uppercase rounded-full overflow-hidden transition-all duration-500">
                <span className="relative z-10 transition-colors duration-500 group-hover:text-[#181520]">
                  {slice.primary.button_text}
                </span>
                <span className="absolute inset-0 bg-white scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-out origin-bottom" />
              </span>
              <span className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center transition-all duration-500 group-hover:border-[#e85a4f] group-hover:bg-[#e85a4f]">
                <svg
                  className="w-4 h-4 text-white/40 transition-all duration-500 group-hover:text-white group-hover:translate-x-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </PrismicNextLink>
          </div>
        )}
      </div>
    </section>
  );
};

export default HowItWorks;
