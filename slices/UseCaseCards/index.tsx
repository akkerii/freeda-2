"use client";

import { FC, useState } from "react";
import { isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";
import clsx from "clsx";

// Type will be generated after pushing to Prismic
export type UseCaseCardsProps = SliceComponentProps<any>;

const UseCaseCards: FC<UseCaseCardsProps> = ({ slice }) => {
  const cards = slice.items || [];
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (cards.length === 0) return null;

  // Reorder cards so selected is always first (left position)
  const reorderedCards = [
    cards[selectedIndex],
    ...cards.filter((_: any, i: number) => i !== selectedIndex)
  ];

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative w-full bg-white py-16 md:py-20 lg:py-24 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-[67px]">
        {/* Section Title */}
        {slice.primary.section_title && (
          <h2 className="font-trap text-3xl md:text-4xl lg:text-[50px] font-semibold text-black mb-10 md:mb-16 leading-[1.1]">
            {slice.primary.section_title}
          </h2>
        )}

        {/* Cards Container - Horizontal layout matching Figma */}
        <div className="flex flex-col lg:flex-row gap-5 items-start">
          {reorderedCards.map((card: any, displayIndex: number) => {
            const isSelected = displayIndex === 0; // First card is always selected
            const isComingSoon = card.coming_soon;
            const originalIndex = cards.indexOf(card);

            return (
              <button
                key={originalIndex}
                onClick={() => setSelectedIndex(originalIndex)}
                className={clsx(
                  "flex flex-col gap-8 items-start relative rounded-lg shrink-0 transition-all duration-500 ease-in-out text-left cursor-pointer hover:opacity-90",
                  isSelected
                    ? "w-full lg:w-[524px]"
                    : "w-full lg:w-[343px] lg:min-w-[336px] lg:max-w-[388px]"
                )}
              >
                {/* Card Image - Figma specs: selected 524x698, regular 343x456 */}
                <div
                  className={clsx(
                    "relative overflow-hidden rounded-[10px] w-full shrink-0",
                    isSelected ? "h-[500px] lg:h-[698px]" : "h-[400px] lg:h-[456px]"
                  )}
                >
                  {isFilled.image(card.card_image) ? (
                    <PrismicNextImage
                      field={card.card_image}
                      fill
                      className="object-cover"
                      priority={displayIndex === 0}
                      fallbackAlt=""
                    />
                  ) : (
                    <div className="w-full h-full bg-[#F5F5F5]" />
                  )}

                  {/* Red dot indicator for selected card - 26x26px, top-right */}
                  {isSelected && !isComingSoon && (
                    <div className="absolute top-[22px] right-[22px] w-[26px] h-[26px] rounded-full bg-[#F02C2C]" />
                  )}

                  {/* Coming Soon overlay - rgba(255,255,255,0.8) */}
                  {isComingSoon && (
                    <div className="absolute inset-0 bg-white/80 rounded-[10px]" />
                  )}
                </div>

                {/* Coming Soon Badge - 13px red dot + Space Mono text */}
                {isComingSoon && (
                  <div className="flex items-center gap-[11px]">
                    <div className="w-[13px] h-[13px] rounded-full bg-[#F02C2C]" />
                    <p className="font-mono text-[13px] text-black/50 leading-[1.45] tracking-[-0.065px] m-0">
                      Coming Soon
                    </p>
                  </div>
                )}

                {/* Card Text Content - gap 16px */}
                <div className="flex flex-col gap-4 items-start w-full">
                  {/* Card Title - Trap SemiBold 24px, line-height 120% */}
                  <h5 className="font-trap text-2xl font-semibold text-black leading-[1.2] m-0">
                    {card.card_title}
                  </h5>

                  {/* Card Description - Inter 18px, opacity 55% */}
                  <div className="flex flex-col text-lg text-black/55 leading-[normal]">
                    {/* Application */}
                    <p className="font-inter font-bold m-0">Application</p>
                    <p className="font-inter font-normal m-0 mb-4">
                      {card.application_text}
                    </p>

                    {/* Documents Analysed */}
                    <p className="font-inter font-bold m-0">Documents analysed</p>
                    <p className="font-inter font-normal m-0">
                      {card.documents_text}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Detail View - Dynamic Steps Section */}
        {cards[selectedIndex] && (
          <div className="mt-16 md:mt-20 lg:mt-24">
            {/* Detail Title */}
            {cards[selectedIndex].detail_title && (
              <h3 className="font-trap text-2xl md:text-3xl lg:text-[40px] font-semibold text-black mb-12 md:mb-16 leading-[1.1]">
                {cards[selectedIndex].detail_title}
              </h3>
            )}

            {/* Steps Container */}
            <div className="flex flex-col gap-16 md:gap-20 lg:gap-24">
              {/* Filter and render steps for the selected card */}
              {slice.primary.steps
                ?.filter((step: any) => step.card_id === cards[selectedIndex].card_id)
                .map((step: any, stepIndex: number) => {
                  // Skip if step doesn't have a title
                  if (!step.step_title) return null;

                  // Alternate layout: odd steps (1,3,5) = Image Left, even steps (2,4,6) = Image Right
                  const stepNum = stepIndex + 1;
                  const isImageLeft = stepNum % 2 === 1;

                  return (
                    <div
                      key={stepIndex}
                      className={clsx(
                        "flex flex-col gap-8 lg:gap-12 items-start",
                        isImageLeft ? "lg:flex-row" : "lg:flex-row-reverse"
                      )}
                    >
                      {/* Image */}
                      {isFilled.image(step.step_image) && (
                        <div className="relative w-full lg:w-[523px] h-[400px] lg:h-[560px] shrink-0 rounded-[10px] overflow-hidden">
                          <PrismicNextImage
                            field={step.step_image}
                            fill
                            className="object-cover grayscale"
                            fallbackAlt=""
                          />
                        </div>
                      )}

                      {/* Content */}
                      <div className="flex flex-col gap-6 flex-1">
                        {/* Icon Badge */}
                        <div className="w-[76px] h-[76px] rounded-full bg-[#F02C2C] flex items-center justify-center shrink-0">
                          <span className="font-trap text-white text-2xl font-semibold">{stepNum}</span>
                        </div>

                        {/* Title */}
                        <h4 className="font-trap text-xl md:text-2xl font-semibold text-black leading-[1.2]">
                          {step.step_title}
                        </h4>

                        {/* Description */}
                        {isFilled.richText(step.step_description) && (
                          <div className="prose prose-lg text-black/70 leading-relaxed">
                            {step.step_description.map((block: any, idx: number) => {
                              if (block.type === 'paragraph') {
                                return <p key={idx} className="font-inter text-lg text-black/70 mb-4">{block.text}</p>;
                              }
                              if (block.type === 'list-item') {
                                return <li key={idx} className="font-inter text-lg text-black/70">{block.text}</li>;
                              }
                              return null;
                            })}
                          </div>
                        )}

                        {/* Tag Sections */}
                        <div className="flex flex-col gap-4 mt-2">
                          {/* Section 1 */}
                          {step.tags_section1 && (
                            <div>
                              {step.tags_section1_title && (
                                <p className="font-inter text-sm font-semibold text-black/80 mb-2">{step.tags_section1_title}</p>
                              )}
                              <div className="flex flex-wrap gap-2">
                                {step.tags_section1.split(',').map((tag: string, idx: number) => (
                                  <div key={idx} className="flex items-center gap-2 px-4 py-2 bg-[#F5F5F5] rounded-full">
                                    <div className="w-[6px] h-[6px] rounded-full bg-[#F02C2C]" />
                                    <span className="font-inter text-sm text-black/70">{tag.trim()}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Section 2 */}
                          {step.tags_section2 && (
                            <div>
                              {step.tags_section2_title && (
                                <p className="font-inter text-sm font-semibold text-black/80 mb-2">{step.tags_section2_title}</p>
                              )}
                              <div className="flex flex-wrap gap-2">
                                {step.tags_section2.split(',').map((tag: string, idx: number) => (
                                  <div key={idx} className="flex items-center gap-2 px-4 py-2 bg-[#F5F5F5] rounded-full">
                                    <div className="w-[6px] h-[6px] rounded-full bg-[#F02C2C]" />
                                    <span className="font-inter text-sm text-black/70">{tag.trim()}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Section 3 */}
                          {step.tags_section3 && (
                            <div>
                              {step.tags_section3_title && (
                                <p className="font-inter text-sm font-semibold text-black/80 mb-2">{step.tags_section3_title}</p>
                              )}
                              <div className="flex flex-wrap gap-2">
                                {step.tags_section3.split(',').map((tag: string, idx: number) => (
                                  <div key={idx} className="flex items-center gap-2 px-4 py-2 bg-[#F5F5F5] rounded-full">
                                    <div className="w-[6px] h-[6px] rounded-full bg-[#F02C2C]" />
                                    <span className="font-inter text-sm text-black/70">{tag.trim()}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              }
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default UseCaseCards;
