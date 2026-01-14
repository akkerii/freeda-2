"use client";

import { FC, useState, useEffect, useRef } from "react";
import { isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

export type UseCaseCardsProps = SliceComponentProps<any>;

const UseCaseCards: FC<UseCaseCardsProps> = ({ slice }) => {
  const cards = slice.items || [];
  const [selectedIndex, setSelectedIndex] = useState(0);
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

  if (cards.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-[#fafafa] py-32 md:py-40 overflow-hidden"
    >
      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-[0.3] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-[1600px] mx-auto px-8 md:px-16 lg:px-24">
        {/* Header */}
        <div className={`mb-16 md:mb-24 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          {/* Eyebrow */}
          <div className="flex items-center gap-4 mb-6">
            <span className="w-8 h-[1px] bg-[#F02C2C]" />
            <span className="text-[11px] tracking-[0.3em] uppercase text-black/30">
              Applications
            </span>
          </div>

          {slice.primary.section_title && (
            <h2 className="font-trap text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.05] tracking-[-0.04em] text-black max-w-[700px]">
              {slice.primary.section_title}
            </h2>
          )}
        </div>

        {/* Cards Grid */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-6">
          {/* Main Selected Card */}
          <div className={`lg:col-span-7 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <div className="group relative h-full">
              <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[600px] rounded-[20px] overflow-hidden">
                {isFilled.image(cards[selectedIndex]?.card_image) ? (
                  <PrismicNextImage
                    field={cards[selectedIndex].card_image}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority
                    fallbackAlt=""
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a]" />
                )}

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Content overlay */}
                <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
                  {/* Active indicator */}
                  <div className="absolute top-6 right-6 flex items-center gap-3 bg-[#F02C2C] rounded-full px-4 py-2">
                    <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    <span className="text-[10px] tracking-[0.15em] uppercase text-white font-medium">
                      Selected
                    </span>
                  </div>

                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-[10px] tracking-[0.15em] uppercase text-white/70 mb-4">
                      {cards[selectedIndex]?.coming_soon ? 'Coming Soon' : 'Active'}
                    </span>

                    <h3 className="font-trap text-2xl md:text-4xl font-bold tracking-[-0.03em] text-white mb-4">
                      {cards[selectedIndex]?.card_title}
                    </h3>

                    {/* Application details */}
                    <div className="grid grid-cols-2 gap-6 mt-6">
                      <div>
                        <p className="text-[10px] tracking-[0.15em] uppercase text-white/40 mb-1">Application</p>
                        <p className="text-sm text-white/70">{cards[selectedIndex]?.application_text}</p>
                      </div>
                      <div>
                        <p className="text-[10px] tracking-[0.15em] uppercase text-white/40 mb-1">Documents</p>
                        <p className="text-sm text-white/70">{cards[selectedIndex]?.documents_text}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Side Cards */}
          <div className={`lg:col-span-5 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-5 h-full">
              {cards.map((card: any, index: number) => {
                if (index === selectedIndex) return null;

                return (
                  <button
                    key={index}
                    onClick={() => setSelectedIndex(index)}
                    className="group relative text-left"
                  >
                    <div className="relative aspect-[4/3] lg:aspect-[16/9] rounded-[16px] overflow-hidden">
                      {isFilled.image(card.card_image) ? (
                        <PrismicNextImage
                          field={card.card_image}
                          fill
                          className="object-cover transition-all duration-500 group-hover:scale-105"
                          fallbackAlt=""
                        />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-[#e5e5e5] to-[#d5d5d5]" />
                      )}

                      {/* Overlay */}
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-500" />

                      {/* Coming soon overlay */}
                      {card.coming_soon && (
                        <div className="absolute inset-0 bg-white/50 backdrop-blur-[2px]" />
                      )}

                      {/* Content */}
                      <div className="absolute inset-0 p-5 flex flex-col justify-between">
                        {/* Top - Number */}
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] text-white/50">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <div className="w-3 h-3 rounded-full bg-[#F02C2C]" />
                        </div>

                        {/* Bottom - Title */}
                        <div>
                          {card.coming_soon && (
                            <span className="inline-block px-2 py-0.5 rounded-full bg-black/20 text-[9px] tracking-[0.1em] uppercase text-white/70 mb-2">
                              Coming Soon
                            </span>
                          )}
                          <h4 className="font-trap text-lg md:text-xl font-semibold tracking-[-0.02em] text-white">
                            {card.card_title}
                          </h4>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Detail Section */}
        {cards[selectedIndex] && (
          <div className={`mt-20 md:mt-28 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            {/* Detail Header */}
            {cards[selectedIndex].detail_title && (
              <div className="text-center mb-16 md:mb-20">
                <h3 className="font-trap text-2xl md:text-4xl font-bold tracking-[-0.03em] text-black mb-4">
                  {cards[selectedIndex].detail_title}
                </h3>
                {cards[selectedIndex].detail_description && (
                  <p className="text-lg md:text-xl text-black/40 max-w-[700px] mx-auto">
                    {cards[selectedIndex].detail_description}
                  </p>
                )}
              </div>
            )}

            {/* Steps */}
            <div className="space-y-20 md:space-y-28">
              {slice.primary.steps
                ?.filter((step: any) => step.card_id === cards[selectedIndex].card_id)
                .map((step: any, stepIndex: number) => {
                  if (!step.step_title) return null;

                  const isImageLeft = stepIndex % 2 === 0;

                  return (
                    <div
                      key={stepIndex}
                      className={`grid lg:grid-cols-12 gap-12 lg:gap-20 items-center ${isImageLeft ? '' : 'direction-rtl'}`}
                    >
                      {/* Image */}
                      <div className={`lg:col-span-6 ${isImageLeft ? 'lg:order-1' : 'lg:order-2'}`}>
                        <div className="relative rounded-[20px] overflow-hidden bg-[#f0f0f0]">
                          {isFilled.image(step.step_image) ? (
                            <PrismicNextImage
                              field={step.step_image}
                              className="w-full h-auto"
                              fallbackAlt=""
                            />
                          ) : (
                            <div className="aspect-[4/3] bg-gradient-to-br from-[#e5e5e5] to-[#d5d5d5]" />
                          )}
                        </div>
                      </div>

                      {/* Content */}
                      <div className={`lg:col-span-6 ${isImageLeft ? 'lg:order-2' : 'lg:order-1'}`}>
                        <div className="flex items-center gap-4 mb-6">
                          <span className="w-10 h-10 rounded-full bg-[#F02C2C] flex items-center justify-center">
                            <span className="font-mono text-[11px] font-medium text-white">
                              {String(stepIndex + 1).padStart(2, '0')}
                            </span>
                          </span>
                          <div className="h-[1px] flex-1 bg-black/10" />
                        </div>

                        <h4 className="font-trap text-xl md:text-2xl font-semibold tracking-[-0.02em] text-black mb-4">
                          {step.step_title}
                        </h4>

                        {step.step_description && (
                          <div className="text-base md:text-lg text-black/40 leading-[1.7] mb-6">
                            {step.step_description.map((block: any, idx: number) => (
                              block.type === 'paragraph' && (
                                <p key={idx} className="mb-3">{block.text}</p>
                              )
                            ))}
                          </div>
                        )}

                        {/* Tags */}
                        {(step.tags_section1 || step.tags_section2 || step.tags_section3) && (
                          <div className="flex flex-wrap gap-2">
                            {[step.tags_section1, step.tags_section2, step.tags_section3]
                              .filter(Boolean)
                              .flatMap((tags: string) => tags.split(','))
                              .map((tag: string, idx: number) => (
                                <span
                                  key={idx}
                                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/5 text-sm text-black/60"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#F02C2C]" />
                                  {tag.trim()}
                                </span>
                              ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default UseCaseCards;
