"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import type { DocumentFeaturesSlice } from "@/prismicio-types";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

export type DocumentFeaturesProps = SliceComponentProps<DocumentFeaturesSlice>;

const DocumentFeatures = ({ slice }: DocumentFeaturesProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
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

  const primary = slice.primary as any;
  const items = slice.items as any[];

  const allFeatures = [
    {
      title: primary.main_feature_title,
      description: primary.main_feature_description,
      image: primary.left_section_image,
    },
    ...items.map((item: any) => ({
      title: item.feature_title,
      description: item.feature_description,
      image: item.feature_image,
    })),
  ];

  const handleFeatureClick = useCallback((index: number) => {
    if (index === activeIndex) return;
    setActiveIndex(index);
  }, [activeIndex]);

  // Auto-advance timer
  useEffect(() => {
    if (!isVisible) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % allFeatures.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isVisible, allFeatures.length]);

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-[#f5f5f3] py-24 md:py-32 overflow-hidden section-entrance"
      style={{ '--section-bg': '#f5f5f3' } as React.CSSProperties}
    >
      {/* Floating gradient orbs */}
      <div
        className="absolute w-[700px] h-[700px] rounded-full opacity-[0.15] blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(201, 210, 231, 0.8) 0%, transparent 70%)',
          top: '-10%',
          right: '-15%',
          transform: `translate(${-scrollY * 50}px, ${scrollY * 40}px)`,
        }}
      />
      <div
        className="absolute w-[500px] h-[500px] rounded-full opacity-[0.12] blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(232, 90, 79, 0.4) 0%, transparent 70%)',
          bottom: '5%',
          left: '-10%',
          transform: `translate(${scrollY * 30}px, ${-scrollY * 25}px)`,
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-16 lg:px-20">
        {/* Header - Centered */}
        <div
          className={`text-center mb-20 md:mb-28 transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="max-w-[900px] mx-auto">
            {/* Label */}
            <div className="inline-flex items-center gap-3 mb-8">
              <div className="w-2 h-2 rounded-full bg-[#e85a4f]" />
              <span className="text-[11px] tracking-[0.3em] uppercase text-[#181520]/40 font-medium">
                How we work
              </span>
            </div>

            {primary.title && (
              <h2 className="font-trap text-[clamp(2rem,5vw,3.5rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#181520]">
                {primary.title}
              </h2>
            )}
          </div>
        </div>

        {/* Main Content - Bento Grid Style */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left - Feature Cards in a column */}
          <div
            className={`lg:col-span-5 transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <div className="space-y-3">
              {allFeatures.map((feature, index) => {
                const isActive = activeIndex === index;

                return (
                  <button
                    key={index}
                    onClick={() => handleFeatureClick(index)}
                    className="group w-full text-left"
                  >
                    <div
                      className={`relative p-5 rounded-2xl transition-all duration-400 ease-out border ${
                        isActive
                          ? 'bg-white border-[#181520]/[0.08] shadow-lg shadow-[#181520]/[0.03]'
                          : 'bg-transparent border-transparent hover:bg-white/60 hover:border-[#181520]/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        {/* Number badge */}
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-400 ${
                            isActive
                              ? 'bg-[#e85a4f]'
                              : 'bg-[#181520]/[0.03] group-hover:bg-[#181520]/[0.06]'
                          }`}
                        >
                          <span
                            className={`text-[12px] font-semibold transition-colors duration-300 ${
                              isActive ? 'text-white' : 'text-[#181520]/30'
                            }`}
                          >
                            {String(index + 1).padStart(2, '0')}
                          </span>
                        </div>

                        {/* Title */}
                        <h3
                          className={`flex-1 font-trap text-[15px] md:text-[16px] font-medium leading-[1.4] tracking-[-0.01em] transition-colors duration-300 ${
                            isActive
                              ? 'text-[#181520]'
                              : 'text-[#181520]/40 group-hover:text-[#181520]/60'
                          }`}
                        >
                          {feature.title}
                        </h3>

                        {/* Arrow */}
                        <svg
                          className={`w-4 h-4 flex-shrink-0 transition-all duration-300 ${
                            isActive ? 'text-[#e85a4f] rotate-0' : 'text-[#181520]/20 -rotate-45 group-hover:rotate-0'
                          }`}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </div>

                      {/* Expandable description */}
                      <div
                        className={`overflow-hidden transition-all duration-400 ease-out ${
                          isActive ? 'max-h-24 opacity-100 mt-4 pl-14' : 'max-h-0 opacity-0'
                        }`}
                      >
                        {feature.description && (
                          <div className="text-[13px] leading-[1.7] text-[#181520]/50 [&_p]:m-0">
                            <PrismicRichText field={feature.description} />
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Progress indicator */}
            <div className="mt-6 px-5">
              <div className="flex gap-2">
                {allFeatures.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => handleFeatureClick(index)}
                    className="flex-1 h-1 rounded-full overflow-hidden bg-[#181520]/[0.06]"
                  >
                    <div
                      className={`h-full bg-[#e85a4f] transition-all ${
                        index < activeIndex
                          ? 'w-full'
                          : index === activeIndex
                            ? 'w-full'
                            : 'w-0'
                      }`}
                      style={{
                        transitionDuration: index === activeIndex ? '5000ms' : '300ms',
                        transitionTimingFunction: index === activeIndex ? 'linear' : 'ease-out',
                      }}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Image Display */}
          <div
            className={`lg:col-span-7 transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            <div
              className="relative aspect-[4/3] rounded-[28px] overflow-hidden bg-[#181520]/[0.02]"
              style={{
                transform: `translateY(${scrollY * -15}px)`,
              }}
            >
              {/* Image layers */}
              {allFeatures.map((feature, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-600 ease-out ${
                    activeIndex === index
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-[1.02]'
                  }`}
                >
                  {feature.image?.url ? (
                    <PrismicNextImage
                      field={feature.image}
                      className="w-full h-full object-cover"
                      fallbackAlt=""
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#e8e8e6] to-[#ddd]">
                      <span className="font-trap text-[100px] font-medium text-[#181520]/[0.04] select-none">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                  )}
                </div>
              ))}

              {/* Subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#181520]/20 via-transparent to-transparent" />

              {/* Bottom info bar */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex items-center justify-between">
                  {/* Step dots */}
                  <div className="flex items-center gap-1.5">
                    {allFeatures.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => handleFeatureClick(index)}
                        className={`rounded-full transition-all duration-300 ${
                          activeIndex === index
                            ? 'w-5 h-1.5 bg-white'
                            : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/60'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Counter */}
                  <span className="text-[11px] font-medium text-white/70 tracking-wider">
                    {String(activeIndex + 1).padStart(2, '0')} / {String(allFeatures.length).padStart(2, '0')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DocumentFeatures;
