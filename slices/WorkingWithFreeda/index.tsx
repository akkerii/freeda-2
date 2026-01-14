"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink, PrismicNextImage } from "@prismicio/next";

export type WorkingWithFreedaProps = SliceComponentProps<Content.WorkingWithFreedaSlice>;

const WorkingWithFreeda = ({ slice }: WorkingWithFreedaProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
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

  // Auto-cycle steps
  useEffect(() => {
    if (!isVisible) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(interval);
  }, [isVisible]);

  const steps = [
    {
      number: "01",
      title: "Discovery",
      desc: "We analyze your project requirements and documentation workflow",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
      ),
    },
    {
      number: "02",
      title: "Integration",
      desc: "Seamless setup with your existing tools and processes",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 16.875h3.375m0 0h3.375m-3.375 0V13.5m0 3.375v3.375M6 10.5h2.25a2.25 2.25 0 002.25-2.25V6a2.25 2.25 0 00-2.25-2.25H6A2.25 2.25 0 003.75 6v2.25A2.25 2.25 0 006 10.5zm0 9.75h2.25A2.25 2.25 0 0010.5 18v-2.25a2.25 2.25 0 00-2.25-2.25H6a2.25 2.25 0 00-2.25 2.25V18A2.25 2.25 0 006 20.25zm9.75-9.75H18a2.25 2.25 0 002.25-2.25V6A2.25 2.25 0 0018 3.75h-2.25A2.25 2.25 0 0013.5 6v2.25a2.25 2.25 0 002.25 2.25z" />
        </svg>
      ),
    },
    {
      number: "03",
      title: "Optimization",
      desc: "Continuous improvement based on your feedback",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
      ),
    },
  ];

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-gradient-to-b from-[#f5f5f3] to-[#c9d2e7] py-32 md:py-44 overflow-visible section-entrance"
      style={{ '--section-bg': '#f5f5f3' } as React.CSSProperties}
    >
      {/* Curved top edge that overlaps previous dark section */}
      <div
        className="absolute -top-16 left-0 right-0 h-20 bg-[#f5f5f3] pointer-events-none"
        style={{
          borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
        }}
      />

      {/* Floating gradient orbs */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full opacity-30 blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(201, 210, 231, 0.8) 0%, transparent 70%)',
          top: '-10%',
          left: '-5%',
          transform: `translate(${scrollY * 30}px, ${scrollY * 20}px)`,
        }}
      />
      <div
        className="absolute w-[500px] h-[500px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(232, 90, 79, 0.4) 0%, transparent 70%)',
          bottom: '0%',
          right: '-10%',
          transform: `translate(${-scrollY * 25}px, ${-scrollY * 20}px)`,
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-16 lg:px-20">
        {/* Header - Centered */}
        <div
          className={`text-center mb-16 md:mb-20 transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-2 h-2 rounded-full bg-[#e85a4f]" />
            <span className="text-[11px] tracking-[0.3em] uppercase text-[#181520]/40 font-medium">
              Partnership
            </span>
          </div>
          <h2 className="font-trap text-[clamp(2rem,5vw,3.5rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#181520] max-w-[800px] mx-auto">
            Working with Freeda
          </h2>
          <p className="mt-6 text-[15px] leading-[1.8] text-[#181520]/50 max-w-[600px] mx-auto">
            {slice.primary.description ||
              "We partner with teams dealing with complex projects. Our approach ensures seamless integration and continuous value delivery."}
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid lg:grid-cols-12 gap-5 lg:gap-6">
          {/* Main image card */}
          <div
            className={`lg:col-span-7 relative rounded-[28px] overflow-hidden transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
            }`}
            style={{
              transitionDelay: '200ms',
              transform: `translateY(${scrollY * -10}px)`,
            }}
          >
            <div className="relative aspect-[4/3]">
              {slice.primary.background_image?.url ? (
                <PrismicNextImage
                  field={slice.primary.background_image}
                  className="w-full h-full object-cover"
                  fallbackAlt=""
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#181520] to-[#2a2835]">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover opacity-80"
                  >
                    <source src="/videos/working-with-freeda.mp4" type="video/mp4" />
                  </video>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#181520]/60 via-transparent to-transparent" />

              {/* Overlay content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <div className="flex items-end justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-2 h-2 rounded-full bg-[#e85a4f] animate-pulse" />
                      <span className="text-[11px] tracking-[0.15em] uppercase text-white/70">Live Platform</span>
                    </div>
                    <h3 className="font-trap text-xl md:text-2xl font-medium text-white">
                      Real-time Analysis
                    </h3>
                  </div>
                  <div className="hidden md:flex items-center gap-3">
                    <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full">
                      <span className="text-[12px] font-medium text-white">24/7 Support</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Steps column */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {steps.map((step, index) => {
              const isActive = activeStep === index;

              return (
                <button
                  key={index}
                  onClick={() => setActiveStep(index)}
                  className={`group relative text-left p-5 rounded-[20px] border transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                  } ${
                    isActive
                      ? 'bg-white border-[#181520]/[0.08] shadow-lg shadow-[#181520]/[0.04]'
                      : 'bg-white/50 border-[#181520]/[0.04] hover:bg-white hover:border-[#181520]/[0.06]'
                  }`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-500 ${
                        isActive ? 'bg-[#e85a4f]' : 'bg-[#181520]/[0.04] group-hover:bg-[#181520]/[0.08]'
                      }`}
                    >
                      <span className={`transition-colors duration-500 ${isActive ? 'text-white' : 'text-[#181520]/40'}`}>
                        {step.icon}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <span className={`text-[11px] font-medium tracking-wider transition-colors duration-500 ${
                          isActive ? 'text-[#e85a4f]' : 'text-[#181520]/30'
                        }`}>
                          {step.number}
                        </span>
                        <h4 className={`font-trap text-[16px] font-medium tracking-[-0.01em] transition-colors duration-500 ${
                          isActive ? 'text-[#181520]' : 'text-[#181520]/60 group-hover:text-[#181520]/80'
                        }`}>
                          {step.title}
                        </h4>
                      </div>
                      <p className={`text-[13px] leading-[1.6] transition-colors duration-500 ${
                        isActive ? 'text-[#181520]/60' : 'text-[#181520]/40'
                      }`}>
                        {step.desc}
                      </p>
                    </div>
                    <svg
                      className={`w-4 h-4 flex-shrink-0 mt-1 transition-all duration-500 ${
                        isActive ? 'text-[#e85a4f] rotate-0' : 'text-[#181520]/20 -rotate-45 group-hover:rotate-0'
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                  </div>

                  {/* Progress bar */}
                  {isActive && (
                    <div className="mt-4 h-1 rounded-full bg-[#181520]/[0.06] overflow-hidden">
                      <div
                        className="h-full bg-[#e85a4f]"
                        style={{
                          width: '100%',
                          animation: 'progress 4s linear forwards',
                        }}
                      />
                    </div>
                  )}
                </button>
              );
            })}

            {/* Stats card */}
            <div
              className={`p-5 rounded-[20px] bg-[#181520] transition-all duration-1000 ease-out ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}
              style={{ transitionDelay: '600ms' }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div>
                    <div className="font-trap text-2xl font-medium text-white">98%</div>
                    <div className="text-[10px] tracking-[0.1em] uppercase text-white/40">Success</div>
                  </div>
                  <div className="w-px h-10 bg-white/10" />
                  <div>
                    <div className="font-trap text-2xl font-medium text-white">50+</div>
                    <div className="text-[10px] tracking-[0.1em] uppercase text-white/40">Projects</div>
                  </div>
                </div>
                {slice.primary.button_text && (
                  <PrismicNextLink
                    field={slice.primary.button_link}
                    className="group inline-flex items-center gap-2"
                  >
                    <span className="text-[12px] tracking-[0.1em] uppercase text-white/60 group-hover:text-white transition-colors duration-300">
                      {slice.primary.button_text}
                    </span>
                    <svg
                      className="w-4 h-4 text-[#e85a4f] group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </PrismicNextLink>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CSS for progress animation */}
      <style jsx>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </section>
  );
};

export default WorkingWithFreeda;
