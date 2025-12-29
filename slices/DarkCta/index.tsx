// @ts-nocheck
import type { DarkCtaSlice } from "@/prismicio-types";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";

export type DarkCtaProps = SliceComponentProps<DarkCtaSlice>;

const DarkCta = ({ slice }: DarkCtaProps) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-[#202020] overflow-hidden"
    >
      {/* Vertical Gradient Line - Left side */}
      <div className="hidden lg:block absolute left-[13%] top-0 bottom-0 w-[1.26px] bg-gradient-to-b from-[#EC0606] to-white/10" />

      {/* Right Side Labels */}
      <div className="hidden xl:flex flex-col gap-8 absolute right-[5%] top-1/2 -translate-y-1/2">
        {[
          "Technical specifications",
          "Building codes & regulations",
          "Certifications & labels",
          "Accessibility & design compliance",
          "Project briefs & programs",
        ].map((label, index) => (
          <div key={index} className="flex flex-col items-center gap-2">
            <div className="w-[19px] h-[19px] rounded-full bg-[#F02C2C]" />
            <span className="font-inter text-lg text-white text-center max-w-[160px]">
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-[1384px] mx-auto px-5 md:px-16 pt-20 md:pt-[120px] pb-16 md:pb-20">
        {/* Header Section */}
        <div className="flex flex-col items-center gap-4 md:gap-4 mb-10 md:mb-14">
          {/* Title */}
          {slice.primary.title && (
            <h2 className="font-trap text-3xl sm:text-4xl md:text-5xl lg:text-[64px] font-semibold leading-[1.1] tracking-[-1.28px] text-white text-center m-0">
              {slice.primary.title}
            </h2>
          )}

          {/* Description */}
          {slice.primary.description && (
            <div className="font-inter text-sm sm:text-base md:text-lg font-normal leading-[1.45] tracking-[-0.09px] text-white/65 text-center max-w-[705px] [&_p]:m-0">
              <PrismicRichText field={slice.primary.description} />
            </div>
          )}
        </div>

        {/* Background Image - Grayscale with white border */}
        <div className="relative flex justify-center mb-10 md:mb-14">
          <div className="w-full max-w-[749px] aspect-[749/443] rounded-[10px] overflow-hidden border-[5px] border-white">
            <img
              src={slice.primary.image?.url || "/images/use-cases-bg.png"}
              alt={slice.primary.image?.alt || "Use cases background"}
              className="w-full h-full object-cover grayscale"
            />
          </div>
        </div>

        {/* CTA Button */}
        {slice.primary.button_text && (
          <div className="flex justify-center">
            <PrismicNextLink
              field={slice.primary.button_link}
              className="inline-flex items-center justify-center px-4 py-3 bg-[#F02C2C] rounded-[9px] font-mono text-base md:text-lg font-normal text-white no-underline hover:opacity-90 transition-opacity"
            >
              {slice.primary.button_text}
            </PrismicNextLink>
          </div>
        )}
      </div>
    </section>
  );
};

export default DarkCta;
