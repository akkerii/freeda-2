"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import type { DocumentFeaturesSlice } from "@/prismicio-types";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

export type DocumentFeaturesProps = SliceComponentProps<DocumentFeaturesSlice>;

const DocumentFeatures = ({ slice }: DocumentFeaturesProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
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
    setActiveIndex(index);
  }, []);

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
      className="relative bg-[#f5f5f3] py-24 md:py-32 overflow-hidden"
    >
      {/* Subtle gradient background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 60% 50% at 70% 20%, rgba(201, 210, 231, 0.2) 0%, transparent 50%),
            radial-gradient(ellipse 50% 50% at 20% 80%, rgba(232, 90, 79, 0.05) 0%, transparent 50%)
          `,
        }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-8 md:px-16 lg:px-20">

        {/* Header */}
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
              Features
            </span>
            <div className="w-8 h-[1px] bg-[#181520]/15" />
          </div>

          <h2 className="font-trap text-[clamp(2rem,5vw,3rem)] font-medium tracking-[-0.02em] text-[#181520]">
            {primary.title || "What we analyze"}
          </h2>
        </div>

        {/* Main Content Grid */}
        <div
          className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
          }}
        >

          {/* Left - Feature list */}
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
                    className={`relative p-5 rounded-xl border transition-all duration-400 ${
                      isActive
                        ? 'bg-white border-[#181520]/[0.08] shadow-lg shadow-[#181520]/[0.03]'
                        : 'bg-transparent border-transparent hover:bg-white/50'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      {/* Number */}
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-400 ${
                          isActive ? 'bg-[#e85a4f]' : 'bg-[#181520]/[0.04]'
                        }`}
                      >
                        <span
                          className={`text-[12px] font-bold transition-colors duration-300 ${
                            isActive ? 'text-white' : 'text-[#181520]/30'
                          }`}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <h3
                          className={`font-trap text-[15px] font-medium leading-[1.3] mb-1 transition-colors duration-300 ${
                            isActive ? 'text-[#181520]' : 'text-[#181520]/50'
                          }`}
                        >
                          {feature.title}
                        </h3>

                        {/* Description - only shown when active */}
                        <div
                          className={`overflow-hidden transition-all duration-400 ${
                            isActive ? 'max-h-24 opacity-100 mt-2' : 'max-h-0 opacity-0'
                          }`}
                        >
                          {feature.description && (
                            <div className="text-[13px] leading-[1.7] text-[#181520]/50 [&_p]:m-0">
                              <PrismicRichText field={feature.description} />
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Arrow */}
                      <svg
                        className={`w-4 h-4 flex-shrink-0 mt-1 transition-all duration-300 ${
                          isActive ? 'text-[#e85a4f] rotate-0' : 'text-[#181520]/20 -rotate-45'
                        }`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </button>
              );
            })}

            {/* Progress dots */}
            <div className="flex items-center gap-2 pt-4 px-5">
              {allFeatures.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleFeatureClick(index)}
                  className={`transition-all duration-400 ${
                    activeIndex === index
                      ? 'w-6 h-1.5 bg-[#e85a4f] rounded-full'
                      : 'w-1.5 h-1.5 bg-[#181520]/10 rounded-full hover:bg-[#181520]/20'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right - Image */}
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-[#e8e8e6] to-[#ddd]">
            {/* Image layers with crossfade */}
            {allFeatures.map((feature, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-500 ${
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
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="font-trap text-[80px] font-medium text-[#181520]/[0.03] select-none">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                )}
              </div>
            ))}

            {/* Gradient overlay */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(180deg, transparent 60%, rgba(24, 21, 32, 0.2) 100%)',
              }}
            />

            {/* Counter badge */}
            <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm">
              <div className="flex items-center gap-1.5">
                <span className="font-trap text-[13px] font-medium text-[#181520]">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <span className="text-[#181520]/30">/</span>
                <span className="text-[12px] text-[#181520]/40">
                  {String(allFeatures.length).padStart(2, '0')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DocumentFeatures;
