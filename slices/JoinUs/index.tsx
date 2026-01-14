"use client";

import { useEffect, useRef, useState } from "react";
import type { JoinUsSlice } from "@/prismicio-types";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage, PrismicNextLink } from "@prismicio/next";

export type JoinUsProps = SliceComponentProps<JoinUsSlice>;

const JoinUs = ({ slice }: JoinUsProps) => {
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

  const perks = [
    { icon: '🚀', title: 'Growth', desc: 'Career advancement' },
    { icon: '🌍', title: 'Remote', desc: 'Work from anywhere' },
    { icon: '💡', title: 'Impact', desc: 'Shape the industry' },
  ];

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-gradient-to-b from-[#f5f5f3] to-[#c9d2e7] py-32 md:py-44 overflow-hidden section-entrance"
      style={{ '--section-bg': '#f5f5f3' } as React.CSSProperties}
    >
      {/* Floating gradient orbs */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full opacity-30 blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(201, 210, 231, 0.8) 0%, transparent 70%)',
          top: '-10%',
          right: '10%',
          transform: `translate(${-scrollY * 30}px, ${scrollY * 25}px)`,
        }}
      />
      <div
        className="absolute w-[400px] h-[400px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(232, 90, 79, 0.4) 0%, transparent 70%)',
          bottom: '10%',
          left: '-5%',
          transform: `translate(${scrollY * 20}px, ${-scrollY * 15}px)`,
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-16 lg:px-20">
        {/* Header */}
        {slice.primary.title && (
          <div
            className={`text-center mb-16 md:mb-20 transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
            }`}
          >
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-2 h-2 rounded-full bg-[#e85a4f]" />
              <span className="text-[11px] tracking-[0.3em] uppercase text-[#181520]/40 font-medium">
                Careers
              </span>
            </div>
            <h2 className="font-trap text-[clamp(2rem,5vw,3.5rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#181520] max-w-[700px] mx-auto">
              {slice.primary.title}
            </h2>
          </div>
        )}

        {/* Perks row */}
        <div
          className={`flex flex-wrap justify-center gap-4 md:gap-6 mb-16 transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '100ms' }}
        >
          {perks.map((perk, index) => (
            <div
              key={index}
              className="flex items-center gap-3 px-5 py-3 bg-white/60 backdrop-blur-sm border border-[#181520]/[0.06] rounded-full"
            >
              <span className="text-lg">{perk.icon}</span>
              <div>
                <span className="text-[13px] font-medium text-[#181520]">{perk.title}</span>
                <span className="text-[12px] text-[#181520]/40 ml-1.5">{perk.desc}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-12 gap-5 lg:gap-6">
          {/* Large image card */}
          {slice.primary.image_1?.url && (
            <div
              className={`md:col-span-7 relative aspect-[16/10] rounded-[24px] overflow-hidden group transition-all duration-1000 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
              }`}
              style={{
                transitionDelay: '200ms',
                transform: `translateY(${scrollY * -10}px)`,
              }}
            >
              <PrismicNextImage
                field={slice.primary.image_1}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                fallbackAlt=""
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181520]/40 via-transparent to-transparent" />

              {/* Floating label */}
              <div className="absolute bottom-5 left-5 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full">
                <span className="text-[12px] font-medium text-[#181520]">Our Team</span>
              </div>
            </div>
          )}

          {/* Text Card */}
          <div
            className={`md:col-span-5 p-7 rounded-[24px] bg-white/70 backdrop-blur-sm border border-[#181520]/[0.06] flex flex-col justify-between transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            <div>
              {slice.primary.card_title && (
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#e85a4f]" />
                  <h3 className="font-trap text-lg md:text-xl font-medium tracking-[-0.02em] text-[#181520]">
                    {slice.primary.card_title}
                  </h3>
                </div>
              )}
              {slice.primary.card_description && (
                <p className="text-[14px] leading-[1.7] text-[#181520]/50">
                  {slice.primary.card_description}
                </p>
              )}
            </div>

            <div className="flex items-center gap-3 mt-6 pt-5 border-t border-[#181520]/[0.06]">
              <div className="flex -space-x-2">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-[#c9d2e7] to-[#e85a4f]/30 border-2 border-white" />
                ))}
              </div>
              <span className="text-[12px] text-[#181520]/40">12+ team members</span>
            </div>
          </div>

          {/* Small image */}
          {slice.primary.image_2?.url && (
            <div
              className={`md:col-span-5 relative aspect-[4/3] rounded-[24px] overflow-hidden group transition-all duration-1000 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
              }`}
              style={{
                transitionDelay: '400ms',
                transform: `translateY(${scrollY * -15}px)`,
              }}
            >
              <PrismicNextImage
                field={slice.primary.image_2}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                fallbackAlt=""
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181520]/30 via-transparent to-transparent" />
            </div>
          )}

          {/* CTA Card */}
          <div
            className={`md:col-span-7 p-7 rounded-[24px] bg-[#181520] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
            }`}
            style={{ transitionDelay: '500ms' }}
          >
            <div>
              <h4 className="font-trap text-lg font-medium text-white mb-2">Ready to join us?</h4>
              <p className="text-[14px] leading-[1.7] text-white/40 max-w-[320px]">
                Help shape the future of construction risk management.
              </p>
            </div>
            {slice.primary.button_text && (
              <PrismicNextLink
                field={slice.primary.button_link}
                className="group inline-flex items-center gap-3 flex-shrink-0"
              >
                <span className="relative px-6 py-3 bg-[#e85a4f] text-white text-[12px] tracking-[0.15em] uppercase rounded-full overflow-hidden transition-all duration-500">
                  <span className="relative z-10 transition-colors duration-500 group-hover:text-[#181520]">
                    {slice.primary.button_text}
                  </span>
                  <span className="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out origin-left" />
                </span>
                <span className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center transition-all duration-500 group-hover:border-[#e85a4f] group-hover:bg-[#e85a4f]">
                  <svg
                    className="w-3.5 h-3.5 text-white/50 transition-all duration-500 group-hover:text-white group-hover:translate-x-0.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </PrismicNextLink>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinUs;
