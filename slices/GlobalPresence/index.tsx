"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import type { GlobalPresenceSlice } from "@/prismicio-types";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink, PrismicNextImage } from "@prismicio/next";

export type GlobalPresenceProps = SliceComponentProps<GlobalPresenceSlice>;

const GlobalPresence = ({ slice }: GlobalPresenceProps) => {
  const [activeLocation, setActiveLocation] = useState<number | null>(null);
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

  const markers =
    slice.items && slice.items.length > 0
      ? slice.items.map((item) => ({
          x: item.position_x || 50,
          y: item.position_y || 50,
          name: item.location_name,
        }))
      : [];

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-[#f5f5f3] py-32 md:py-44 overflow-hidden"
    >
      {/* Subtle gradient */}
      <div
        className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full opacity-30 pointer-events-none blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(201, 210, 231, 0.5) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-16 lg:px-20">
        {/* Header */}
        <div
          className={`text-center mb-16 md:mb-24 transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
          }`}
        >
          <div className="inline-flex items-center gap-3 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#e85a4f]" />
            <span className="text-[11px] tracking-[0.3em] uppercase text-[#181520]/30">
              Worldwide
            </span>
          </div>
          {slice.primary.title && (
            <h2 className="font-trap text-[clamp(2rem,5vw,4rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#181520] mb-4">
              {slice.primary.title}
            </h2>
          )}
          {slice.primary.description && (
            <p className="text-[16px] leading-[1.8] text-[#181520]/50 max-w-[500px] mx-auto">
              {slice.primary.description}
            </p>
          )}
        </div>

        {/* Map Container */}
        <div
          className={`relative transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
          }`}
          style={{ transitionDelay: '200ms' }}
        >
          <div className="relative w-full aspect-[2/1] max-h-[500px]">
            {/* World Map */}
            <Image
              src="/world-map.svg"
              alt="World Map"
              fill
              className="object-contain opacity-20"
              priority
            />

            {/* Location Markers */}
            {markers.map((marker, index) => (
              <button
                key={index}
                className={`absolute z-20 group transition-all duration-500 ${
                  isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                }`}
                style={{
                  left: `${marker.x}%`,
                  top: `${marker.y}%`,
                  transform: 'translate(-50%, -50%)',
                  transitionDelay: `${400 + index * 100}ms`,
                }}
                onClick={() => setActiveLocation(activeLocation === index ? null : index)}
              >
                {/* Pulse rings */}
                <span className="absolute inset-0 w-4 h-4 rounded-full bg-[#e85a4f] animate-ping opacity-30" />
                <span className="absolute inset-0 w-4 h-4 rounded-full bg-[#e85a4f] animate-ping opacity-20 animation-delay-300" />

                {/* Main dot */}
                <span
                  className={`relative block w-4 h-4 rounded-full transition-all duration-300 ${
                    activeLocation === index
                      ? 'bg-[#e85a4f] scale-150 ring-4 ring-[#e85a4f]/20'
                      : 'bg-[#e85a4f] group-hover:scale-125'
                  }`}
                />

                {/* Tooltip */}
                {marker.name && (
                  <div
                    className={`absolute left-1/2 -translate-x-1/2 bottom-full mb-3 px-4 py-2 bg-[#181520] text-white text-[12px] tracking-wide rounded-lg whitespace-nowrap transition-all duration-300 ${
                      activeLocation === index
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-2 pointer-events-none'
                    }`}
                  >
                    {marker.name}
                    <span className="absolute left-1/2 -translate-x-1/2 top-full border-4 border-transparent border-t-[#181520]" />
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Location cards - horizontal scroll on mobile */}
          {slice.items && slice.items.length > 0 && (
            <div className="mt-12 flex gap-4 overflow-x-auto pb-4 -mx-8 px-8 md:mx-0 md:px-0 md:grid md:grid-cols-3 lg:grid-cols-4 md:overflow-visible">
              {slice.items.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setActiveLocation(activeLocation === index ? null : index)}
                  className={`flex-shrink-0 w-[200px] md:w-auto p-5 rounded-2xl border text-left transition-all duration-500 ${
                    activeLocation === index
                      ? 'bg-white border-[#181520]/10 shadow-lg shadow-black/5'
                      : 'bg-transparent border-[#181520]/5 hover:border-[#181520]/10'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                        activeLocation === index ? 'bg-[#e85a4f]' : 'bg-[#181520]/20'
                      }`}
                    />
                    <span className="text-[13px] font-medium text-[#181520]">
                      {item.location_name}
                    </span>
                  </div>
                  {item.project_title && (
                    <p className="text-[12px] text-[#181520]/50 line-clamp-2">
                      {item.project_title}
                    </p>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* CTA */}
        {slice.primary.button_text && (
          <div
            className={`text-center mt-16 transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '600ms' }}
          >
            <PrismicNextLink
              field={slice.primary.button_link}
              className="group inline-flex items-center gap-6"
            >
              <span className="relative px-8 py-4 bg-[#e85a4f] text-white text-[12px] tracking-[0.15em] uppercase rounded-full overflow-hidden transition-all duration-500">
                <span className="relative z-10">{slice.primary.button_text}</span>
                <span className="absolute inset-0 bg-[#181520] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out origin-left" />
              </span>
            </PrismicNextLink>
          </div>
        )}
      </div>
    </section>
  );
};

export default GlobalPresence;
