"use client";

import { useState } from "react";
import type { ValuePropositionSlice } from "@/prismicio-types";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

export type ValuePropositionProps = SliceComponentProps<ValuePropositionSlice>;

const ValueProposition = ({ slice }: ValuePropositionProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const cards = slice.primary.cards || [];

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="w-full bg-white py-16 md:py-24 lg:py-32"
    >
      <div className="max-w-[1250px] mx-auto px-5 md:px-10">
        {/* Section Header */}
        <div className="text-center mb-14 md:mb-20">
          <h2 className="font-trap text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-semibold leading-[110%] text-black max-w-[884px] mx-auto whitespace-pre-line">
            {slice.primary.section_heading || "From plans & documents to decisions"}
          </h2>
          <div className="mt-8 font-inter text-base md:text-lg text-black/65 leading-[145%] tracking-[-0.09px] max-w-[705px] mx-auto [&_p]:m-0">
            {slice.primary.section_description && slice.primary.section_description.length > 0 ? (
              <PrismicRichText field={slice.primary.section_description} />
            ) : (
              <p>Freeda analyses plans and cross-references them with technical, project & regulatory documents to detect errors and inconsistencies.</p>
            )}
          </div>
        </div>

        {/* Cards Section */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-0 items-center lg:items-stretch">
          {/* Image - Left Side */}
          <div className="w-full lg:w-[706px] h-[300px] sm:h-[400px] lg:h-[525px] flex-shrink-0">
            {cards[activeIndex]?.card_image?.url ? (
              <PrismicNextImage
                field={cards[activeIndex].card_image}
                className="w-full h-full object-cover rounded-[10px]"
                fallbackAlt=""
              />
            ) : (
              <div className="w-full h-full bg-[#F2F2F2] rounded-[10px]" />
            )}
          </div>

          {/* Cards - Right Side */}
          <div className="w-full lg:flex-1 relative lg:pl-[111px]">
            {/* Vertical Gradient Line */}
            <div
              className="hidden lg:block absolute left-[46px] top-0 w-[2px] h-[278px]"
              style={{
                background: "linear-gradient(to bottom, #EC0606 0%, rgba(255,255,255,0.1) 100%)"
              }}
            />

            {/* Card List */}
            <div className="flex flex-col gap-10">
              {cards.map((card, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className="text-left w-full transition-all duration-300"
                >
                  {/* Card Title */}
                  <h3
                    className={`font-trap text-2xl sm:text-3xl lg:text-[36px] font-semibold leading-[120%] transition-colors duration-300 ${
                      activeIndex === index ? "text-black" : "text-[#8B9187]"
                    }`}
                  >
                    {card.card_title}
                  </h3>

                  {/* Card Description - Only show for active card */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      activeIndex === index
                        ? "max-h-[200px] opacity-100 mt-6"
                        : "max-h-0 opacity-0 mt-0"
                    }`}
                  >
                    <div className="font-inter text-lg md:text-xl lg:text-2xl text-black/55 leading-[121%] tracking-[-0.12px] [&_p]:m-0">
                      <PrismicRichText field={card.card_description} />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
