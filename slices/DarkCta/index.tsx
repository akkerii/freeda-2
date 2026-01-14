"use client";

import { useEffect, useRef, useState } from "react";
import type { DarkCtaSlice } from "@/prismicio-types";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink, PrismicNextImage } from "@prismicio/next";

export type DarkCtaProps = SliceComponentProps<DarkCtaSlice>;

const DarkCta = ({ slice }: DarkCtaProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeUseCase, setActiveUseCase] = useState(0);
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

  // Auto-cycle use cases
  useEffect(() => {
    if (!isVisible || !slice.items || slice.items.length === 0) return;

    const interval = setInterval(() => {
      setActiveUseCase((prev) => (prev + 1) % slice.items.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isVisible, slice.items]);

  const useCaseIcons = [
    <svg key="doc" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>,
    <svg key="shield" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>,
    <svg key="chart" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" /></svg>,
    <svg key="cog" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.077l1.41-.513m14.095-5.13l1.41-.513M5.106 17.785l1.15-.964m11.49-9.642l1.149-.964M7.501 19.795l.75-1.3m7.5-12.99l.75-1.3m-6.063 16.658l.26-1.477m2.605-14.772l.26-1.477m0 17.726l-.26-1.477M10.698 4.614l-.26-1.477M16.5 19.794l-.75-1.299M7.5 4.205L12 12m6.894 5.785l-1.149-.964M6.256 7.178l-1.15-.964m15.352 8.864l-1.41-.513M4.954 9.435l-1.41-.514M12.002 12l-3.75 6.495" /></svg>,
  ];

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-gradient-to-b from-[#181520] to-[#1a1925] py-32 md:py-44 overflow-visible section-entrance"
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
        className="absolute w-[800px] h-[800px] rounded-full opacity-[0.08] blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(232, 90, 79, 0.5) 0%, transparent 70%)',
          top: '10%',
          right: '-20%',
          transform: `translate(${-scrollY * 50}px, ${scrollY * 40}px)`,
        }}
      />
      <div
        className="absolute w-[600px] h-[600px] rounded-full opacity-[0.06] blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(201, 210, 231, 0.5) 0%, transparent 70%)',
          bottom: '0%',
          left: '-10%',
          transform: `translate(${scrollY * 30}px, ${-scrollY * 25}px)`,
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-16 lg:px-20">
        {/* Header */}
        <div
          className={`text-center max-w-[800px] mx-auto mb-16 md:mb-20 transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
          }`}
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-2 h-2 rounded-full bg-[#e85a4f]" />
            <span className="text-[11px] tracking-[0.3em] uppercase text-white/30 font-medium">
              Use Cases
            </span>
          </div>

          {slice.primary.title && (
            <h2 className="font-trap text-[clamp(2rem,5vw,3.5rem)] font-medium leading-[1.1] tracking-[-0.03em] text-white mb-5">
              {slice.primary.title}
            </h2>
          )}

          {slice.primary.description && (
            <div className="text-[15px] leading-[1.8] text-white/40 [&_p]:m-0">
              <PrismicRichText field={slice.primary.description} />
            </div>
          )}
        </div>

        {/* Bento Grid Layout */}
        <div className="grid lg:grid-cols-12 gap-5 lg:gap-6">
          {/* Main image card */}
          <div
            className={`lg:col-span-7 relative rounded-[24px] overflow-hidden transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
            }`}
            style={{
              transitionDelay: '200ms',
              transform: `translateY(${scrollY * -15}px)`,
            }}
          >
            {slice.primary.image?.url ? (
              <div className="relative aspect-[4/3]">
                <PrismicNextImage
                  field={slice.primary.image}
                  className="w-full h-full object-cover"
                  fallbackAlt=""
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181520]/80 via-[#181520]/20 to-transparent" />

                {/* Floating stat */}
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                  <div className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full">
                    <span className="text-[12px] font-medium text-white">AI-Powered Analysis</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-[#e85a4f]/20 backdrop-blur-md rounded-full">
                    <div className="w-2 h-2 rounded-full bg-[#e85a4f] animate-pulse" />
                    <span className="text-[12px] font-medium text-[#e85a4f]">Live Demo</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="aspect-[4/3] bg-gradient-to-br from-[#c9d2e7]/10 to-[#e85a4f]/5 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/[0.04] flex items-center justify-center">
                    <svg className="w-8 h-8 text-white/20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                    </svg>
                  </div>
                  <span className="text-[14px] text-white/30">Visual Preview</span>
                </div>
              </div>
            )}
          </div>

          {/* Use cases column */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {slice.items && slice.items.length > 0 ? (
              slice.items.slice(0, 4).map((item, index) => {
                const isActive = activeUseCase === index;

                return (
                  <button
                    key={index}
                    onClick={() => setActiveUseCase(index)}
                    className={`group relative text-left p-5 rounded-[20px] border transition-all duration-500 ${
                      isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                    } ${
                      isActive
                        ? 'bg-white/[0.06] border-white/[0.1]'
                        : 'bg-white/[0.02] border-white/[0.04] hover:bg-white/[0.04] hover:border-white/[0.08]'
                    }`}
                    style={{ transitionDelay: `${300 + index * 100}ms` }}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-500 ${
                          isActive ? 'bg-[#e85a4f]' : 'bg-white/[0.04] group-hover:bg-white/[0.08]'
                        }`}
                      >
                        <span className={`transition-colors duration-500 ${isActive ? 'text-white' : 'text-white/40'}`}>
                          {useCaseIcons[index] || useCaseIcons[0]}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className={`font-trap text-[15px] font-medium tracking-[-0.01em] transition-colors duration-500 ${
                          isActive ? 'text-white' : 'text-white/60 group-hover:text-white/80'
                        }`}>
                          {item.use_case_label}
                        </h4>
                      </div>
                      <svg
                        className={`w-4 h-4 flex-shrink-0 transition-all duration-500 ${
                          isActive ? 'text-[#e85a4f] rotate-0' : 'text-white/20 -rotate-45 group-hover:rotate-0'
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
                      <div className="mt-4 h-0.5 rounded-full bg-white/[0.06] overflow-hidden">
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
              })
            ) : (
              // Fallback use cases
              ['Plan Verification', 'Risk Assessment', 'Compliance Check', 'Document Analysis'].map((label, index) => (
                <div
                  key={index}
                  className={`p-5 rounded-[20px] bg-white/[0.02] border border-white/[0.04] transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                  }`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-white/[0.04] flex items-center justify-center">
                      <span className="text-white/40">{useCaseIcons[index]}</span>
                    </div>
                    <span className="font-trap text-[15px] font-medium text-white/60">{label}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Bottom CTA row */}
        <div
          className={`mt-12 md:mt-16 flex flex-col md:flex-row items-center justify-between gap-8 pt-10 border-t border-white/[0.06] transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '700ms' }}
        >
          <p className="text-[15px] text-white/40 max-w-[400px] text-center md:text-left">
            Discover how Freeda transforms construction risk management across industries.
          </p>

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

export default DarkCta;
