import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage, PrismicNextLink } from "@prismicio/next";

/**
 * Props for `CaseStudyCards`.
 */
export type CaseStudyCardsProps =
  SliceComponentProps<Content.CaseStudyCardsSlice>;

// Fallback data
const fallbackCards = [
  {
    image: {
      url: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=524&h=698&fit=crop",
      alt: "Accessibility PMR",
      dimensions: { width: 524, height: 698 },
    },
    title: "Accessibility (PMR)",
    description: "Detect accessibility non-compliances early, before permits or construction.",
    link: { url: "/case-study/accessibility-pmr" },
  },
  {
    image: {
      url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=343&h=456&fit=crop",
      alt: "Project Brief",
      dimensions: { width: 343, height: 456 },
    },
    title: "Project Brief",
    description: "Ensure consistency and compliance across large, multi-phase developments.",
    link: { url: "/case-study/project-brief" },
  },
  {
    image: {
      url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=343&h=456&fit=crop",
      alt: "CCTP analysis",
      dimensions: { width: 343, height: 456 },
    },
    title: "CCTP analysis",
    description: "Identify contradictions, missing requirements and unclear scopes.",
    link: { url: "/case-study/cctp-analysis" },
  },
];

/**
 * Component for "CaseStudyCards" Slices.
 */
const CaseStudyCards: FC<CaseStudyCardsProps> = ({ slice }) => {
  const cards = slice.primary.cards && slice.primary.cards.length > 0
    ? slice.primary.cards
    : fallbackCards;

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="w-full bg-[#202020] py-16 md:py-24"
    >
      <div className="max-w-[1512px] mx-auto px-5 md:px-10 lg:px-14">
        {/* Section Title */}
        <h2 className="font-mono text-[14px] md:text-[16px] font-bold text-white/50 tracking-[0.1em] uppercase mb-8 md:mb-12">
          {slice.primary.section_title || "USE CASES"}
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {cards.map((card: any, index: number) => (
            <a
              key={index}
              href={card.link?.url || "#"}
              className="group relative overflow-hidden rounded-[10px] bg-[#2a2a2a] hover:bg-[#333] transition-colors no-underline"
            >
              {/* Card Image */}
              <div className="relative h-[300px] md:h-[350px] lg:h-[400px] overflow-hidden">
                {card.image?.url ? (
                  <img
                    src={card.image.url}
                    alt={card.image.alt || card.title || ""}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-[#3a3a3a]" />
                )}
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#202020] via-transparent to-transparent" />
              </div>

              {/* Card Content */}
              <div className="p-5 md:p-6">
                <h3 className="font-trap text-xl md:text-2xl lg:text-[28px] font-semibold text-white leading-[1.2] tracking-[-0.5px] mb-3">
                  {card.title || "Card Title"}
                </h3>
                <p className="font-inter text-sm md:text-base text-white/65 leading-[145%]">
                  {card.description || "Card description"}
                </p>

                {/* Arrow Icon */}
                <div className="mt-4 flex items-center gap-2 text-[#F02C2C] font-mono text-sm">
                  <span>Learn more</span>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudyCards;
