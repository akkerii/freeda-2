"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";

export type HowItWorksProps = SliceComponentProps<Content.HowItWorksSlice>;

const HowItWorks = ({ slice }: HowItWorksProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [scrollY, setScrollY] = useState(0);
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

  // Auto-cycle through steps
  useEffect(() => {
    if (!isVisible || slice.items.length === 0) return;

    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % slice.items.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isVisible, slice.items.length]);

  const stepIcons = [
    <svg key="upload" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg>,
    <svg key="analyze" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" /></svg>,
    <svg key="report" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" /></svg>,
  ];

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-[#181520] py-32 md:py-44 overflow-visible section-entrance"
      style={{ '--section-bg': '#181520' } as React.CSSProperties}
    >
      {/* Curved top edge that overlaps previous section */}
      <div
        className="absolute -top-16 left-0 right-0 h-20 bg-[#181520] pointer-events-none"
        style={{
          borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
        }}
      />

      {/* Floating gradient orbs with parallax */}
      <div
        className="absolute w-[700px] h-[700px] rounded-full opacity-[0.1] blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(232, 90, 79, 0.6) 0%, transparent 70%)',
          top: '-15%',
          left: '-10%',
          transform: `translate(${scrollY * 40}px, ${scrollY * 30}px)`,
        }}
      />
      <div
        className="absolute w-[600px] h-[600px] rounded-full opacity-[0.08] blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(201, 210, 231, 0.5) 0%, transparent 70%)',
          bottom: '-10%',
          right: '-5%',
          transform: `translate(${-scrollY * 30}px, ${-scrollY * 25}px)`,
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-16 lg:px-20">
        {/* Header */}
        <div
          className={`text-center mb-20 md:mb-24 transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
          }`}
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-2 h-2 rounded-full bg-[#e85a4f]" />
            <span className="text-[11px] tracking-[0.3em] uppercase text-white/30 font-medium">
              Process
            </span>
          </div>

          {slice.primary.title && (
            <h2 className="font-trap text-[clamp(2rem,5vw,3.5rem)] font-medium leading-[1.1] tracking-[-0.03em] text-white max-w-[800px] mx-auto">
              {slice.primary.title}
            </h2>
          )}
        </div>

        {/* Steps - Cards layout */}
        <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
          {slice.items.map((item, index) => {
            const isActive = activeStep === index;

            return (
              <button
                key={index}
                onClick={() => setActiveStep(index)}
                className={`group relative text-left transition-all duration-700 ease-out ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <div
                  className={`relative p-7 rounded-[24px] border transition-all duration-500 h-full ${
                    isActive
                      ? 'bg-white/[0.06] border-white/[0.1]'
                      : 'bg-white/[0.02] border-white/[0.04] hover:bg-white/[0.04] hover:border-white/[0.08]'
                  }`}
                >
                  {/* Top row: number + icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                        isActive
                          ? 'bg-[#e85a4f]'
                          : 'bg-white/[0.04] group-hover:bg-white/[0.08]'
                      }`}
                    >
                      <span className={`transition-colors duration-500 ${isActive ? 'text-white' : 'text-white/40'}`}>
                        {stepIcons[index] || stepIcons[0]}
                      </span>
                    </div>
                    <span
                      className={`text-[11px] font-medium tracking-wider transition-colors duration-500 ${
                        isActive ? 'text-[#e85a4f]' : 'text-white/20'
                      }`}
                    >
                      STEP {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Content */}
                  <h3
                    className={`font-trap text-lg md:text-xl font-medium tracking-[-0.02em] mb-3 transition-all duration-500 ${
                      isActive ? 'text-white' : 'text-white/50 group-hover:text-white/70'
                    }`}
                  >
                    {item.step_title}
                  </h3>

                  <p
                    className={`text-[14px] leading-[1.7] transition-all duration-500 ${
                      isActive ? 'text-white/50' : 'text-white/25'
                    }`}
                  >
                    {item.step_description}
                  </p>

                  {/* Progress bar at bottom */}
                  <div className="mt-6 h-1 rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className={`h-full bg-[#e85a4f] transition-all ${
                        isActive ? 'w-full' : index < activeStep ? 'w-full' : 'w-0'
                      }`}
                      style={{
                        transitionDuration: isActive ? '5000ms' : '300ms',
                        transitionTimingFunction: isActive ? 'linear' : 'ease-out',
                      }}
                    />
                  </div>
                </div>

                {/* Connector line (hidden on last item) */}
                {index < slice.items.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 lg:-right-3 w-6 h-px">
                    <div className={`h-full transition-all duration-500 ${
                      index < activeStep ? 'bg-[#e85a4f]/50' : 'bg-white/[0.08]'
                    }`} />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom stats or CTA */}
        <div
          className={`mt-16 md:mt-20 flex flex-col md:flex-row items-center justify-between gap-8 pt-12 border-t border-white/[0.06] transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '600ms' }}
        >
          {/* Mini stats */}
          <div className="flex items-center gap-8 md:gap-12">
            {[
              { value: '< 5min', label: 'Upload time' },
              { value: '99.5%', label: 'Accuracy' },
              { value: '24/7', label: 'Available' },
            ].map((stat, index) => (
              <div key={index} className="text-center md:text-left">
                <div className="font-trap text-xl md:text-2xl font-medium text-white mb-1">{stat.value}</div>
                <div className="text-[11px] tracking-[0.1em] uppercase text-white/30">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTA */}
          {slice.primary.button_text && (
            <PrismicNextLink
              field={slice.primary.button_link}
              className="group inline-flex items-center gap-4"
            >
              <span className="relative px-7 py-3.5 bg-[#e85a4f] text-white text-[12px] tracking-[0.15em] uppercase rounded-full overflow-hidden transition-all duration-500">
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
          )}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
