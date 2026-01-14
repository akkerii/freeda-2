"use client";

import { useEffect, useRef, useState } from "react";
import type { FeaturesSlice } from "@/prismicio-types";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

export type FeaturesProps = SliceComponentProps<FeaturesSlice>;

const Features = ({ slice }: FeaturesProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-[#1a1a1a] py-32 md:py-40 lg:py-48 overflow-hidden"
    >
      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-[0.3] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-[1800px] mx-auto px-8 md:px-12 lg:px-20">
        {/* Section Header */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 mb-20 md:mb-28">
          <div className="lg:col-span-5">
            <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              <span className="inline-flex items-center gap-4 text-[11px] tracking-[0.25em] uppercase text-white/30 mb-8">
                <span className="w-8 h-[1px] bg-[#E63B2E]" />
                Why Freeda
              </span>
              {slice.primary.title && (
                <h2 className="font-trap text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-white">
                  {slice.primary.title}
                </h2>
              )}
            </div>
          </div>
          <div className="lg:col-span-7 lg:pt-16">
            <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              {slice.primary.description && (
                <div className="text-lg md:text-xl leading-[1.7] text-white/40 max-w-[600px] [&_p]:m-0">
                  <PrismicRichText field={slice.primary.description} />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* Left - Visual */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              <div className="relative aspect-[4/3] bg-[#252525] rounded-[20px] overflow-hidden">
                {/* Document stack */}
                <div className="absolute inset-8 md:inset-12">
                  {slice.primary.document_image_1?.url && (
                    <div
                      className="absolute w-[55%] transition-all duration-700 hover:z-20"
                      style={{
                        top: '10%',
                        left: '5%',
                        transform: 'rotate(-8deg)',
                      }}
                    >
                      <div className="relative rounded-lg overflow-hidden shadow-2xl transition-transform duration-500 hover:scale-105 hover:rotate-0">
                        <PrismicNextImage
                          field={slice.primary.document_image_1}
                          className="w-full h-auto"
                          fallbackAlt=""
                        />
                      </div>
                    </div>
                  )}
                  {slice.primary.document_image_2?.url && (
                    <div
                      className="absolute w-[50%] z-10 transition-all duration-700 hover:z-20"
                      style={{
                        top: '5%',
                        right: '5%',
                        transform: 'rotate(6deg)',
                      }}
                    >
                      <div className="relative rounded-lg overflow-hidden shadow-2xl transition-transform duration-500 hover:scale-105 hover:rotate-0">
                        <PrismicNextImage
                          field={slice.primary.document_image_2}
                          className="w-full h-auto"
                          fallbackAlt=""
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Floating accent */}
                <div className="absolute bottom-8 left-8 flex items-center gap-3 bg-[#E63B2E] rounded-full px-5 py-3">
                  <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  <span className="text-[11px] tracking-[0.1em] uppercase text-white font-medium">
                    AI Analysis Active
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Features List */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              {/* Main Feature */}
              <div className="mb-12 pb-12 border-b border-white/10">
                {slice.primary.main_feature_title && (
                  <h3 className="font-trap text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-white mb-4">
                    {slice.primary.main_feature_title}
                  </h3>
                )}
                {slice.primary.main_feature_description && (
                  <div className="text-base md:text-lg leading-[1.7] text-white/40 [&_p]:m-0">
                    <PrismicRichText field={slice.primary.main_feature_description} />
                  </div>
                )}
              </div>

              {/* Feature List */}
              <div className="space-y-6">
                {slice.items.map((item, index) => (
                  <div
                    key={index}
                    className="group cursor-pointer"
                    onMouseEnter={() => setActiveIndex(index)}
                  >
                    <div className="flex items-center gap-4">
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all duration-500 ${activeIndex === index ? 'bg-[#E63B2E] text-white' : 'bg-white/5 text-white/30'}`}>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h4 className={`font-trap text-xl md:text-2xl font-medium tracking-[-0.01em] transition-colors duration-500 ${activeIndex === index ? 'text-white' : 'text-white/30'}`}>
                        {item.feature_title}
                      </h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
