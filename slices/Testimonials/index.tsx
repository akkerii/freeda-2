"use client";

import { useState, useRef, useEffect } from "react";
import type { Content } from "@prismicio/client";
import { isFilled } from "@prismicio/client";
import { SliceComponentProps, PrismicRichText } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

export type TestimonialsProps = SliceComponentProps<Content.TestimonialsSlice>;

const Testimonials = ({ slice }: TestimonialsProps) => {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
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

  const items = (slice.items || []) as any[];
  const primary = slice.primary as any;

  const handleSelect = (index: number) => {
    if (index === selectedIndex || isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setSelectedIndex(index);
      setIsTransitioning(false);
    }, 300);
  };

  const activeItem = items[selectedIndex];
  const activeTestimonial = activeItem
    ? {
        logo: activeItem.company_logo,
        quote: activeItem.quote,
        authorImage: activeItem.author_image,
        authorName: activeItem.author_name,
        authorTitle: activeItem.author_title,
      }
    : null;

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-[#f5f5f3] py-32 md:py-44 overflow-hidden"
    >
      {/* Subtle gradient */}
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full opacity-30 pointer-events-none blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(201, 210, 231, 0.5) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-16 lg:px-20">
        {/* Header */}
        {primary.title && (
          <div
            className={`text-center mb-20 md:mb-28 transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
            }`}
          >
            <div className="inline-flex items-center gap-3 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#e85a4f]" />
              <span className="text-[11px] tracking-[0.3em] uppercase text-[#181520]/30">
                Testimonials
              </span>
            </div>
            <h2 className="font-trap text-[clamp(2rem,5vw,4rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#181520]">
              {primary.title}
            </h2>
          </div>
        )}

        {/* Testimonial Content */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left - Quote */}
          <div
            className={`transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            {activeTestimonial && (
              <div className={`transition-opacity duration-300 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
                {/* Large quote mark */}
                <div className="mb-8">
                  <span className="text-[120px] leading-none text-[#e85a4f]/20 font-serif">"</span>
                </div>

                {/* Quote */}
                {isFilled.richText(activeTestimonial.quote) && (
                  <div className="mb-12 -mt-16">
                    <div className="text-[clamp(1.25rem,3vw,2rem)] font-trap font-medium leading-[1.4] tracking-[-0.02em] text-[#181520] [&_p]:m-0">
                      <PrismicRichText field={activeTestimonial.quote} />
                    </div>
                  </div>
                )}

                {/* Author */}
                <div className="flex items-center gap-5">
                  {isFilled.image(activeTestimonial.authorImage) && (
                    <div className="w-14 h-14 rounded-full overflow-hidden bg-[#181520]/5">
                      <PrismicNextImage
                        field={activeTestimonial.authorImage}
                        className="w-full h-full object-cover"
                        fallbackAlt=""
                      />
                    </div>
                  )}
                  <div>
                    {activeTestimonial.authorName && (
                      <p className="font-trap text-[16px] font-medium text-[#181520] mb-1">
                        {activeTestimonial.authorName}
                      </p>
                    )}
                    {activeTestimonial.authorTitle && (
                      <p className="text-[14px] text-[#181520]/50">
                        {activeTestimonial.authorTitle}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right - Selector */}
          <div
            className={`transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            <div className="space-y-4">
              {items.map((item: any, index: number) => {
                const isActive = index === selectedIndex;

                return (
                  <button
                    key={index}
                    onClick={() => handleSelect(index)}
                    className={`group w-full text-left p-6 rounded-2xl border transition-all duration-500 ${
                      isActive
                        ? 'bg-white border-[#181520]/10 shadow-lg shadow-black/5'
                        : 'bg-transparent border-transparent hover:bg-white/50'
                    }`}
                  >
                    <div className="flex items-center gap-6">
                      {/* Company Logo */}
                      <div className="w-24 h-8 flex-shrink-0">
                        {isFilled.image(item.company_logo) && (
                          <PrismicNextImage
                            field={item.company_logo}
                            className={`h-full w-auto object-contain object-left transition-all duration-500 ${
                              isActive ? 'opacity-70 grayscale-0' : 'opacity-30 grayscale group-hover:opacity-50'
                            }`}
                            fallbackAlt=""
                          />
                        )}
                      </div>

                      {/* Arrow indicator */}
                      <div className="flex-1" />
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
                          isActive
                            ? 'bg-[#e85a4f]'
                            : 'bg-[#181520]/5 group-hover:bg-[#181520]/10'
                        }`}
                      >
                        <svg
                          className={`w-4 h-4 transition-all duration-500 ${
                            isActive ? 'text-white' : 'text-[#181520]/30'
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
