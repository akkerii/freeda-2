import type { DarkCtaSlice } from "@/prismicio-types";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink, PrismicNextImage } from "@prismicio/next";

export type DarkCtaProps = SliceComponentProps<DarkCtaSlice>;

const DarkCta = ({ slice }: DarkCtaProps) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-[#202020] overflow-hidden py-16 md:py-24 lg:py-[120px]"
    >
      {/* Vertical Gradient Line - Left side */}
      <div className="hidden lg:block absolute left-[13%] top-0 bottom-0 w-[1.26px] bg-gradient-to-b from-[#EC0606] to-white/10" />

      {/* Content Container */}
      <div className="relative z-10 max-w-[1512px] mx-auto px-5 md:px-16">
        {/* Header Section */}
        <div className="flex flex-col items-center gap-4 mb-10 md:mb-14">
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

        {/* Main Content Area with Image and Use Cases */}
        <div className="relative flex flex-col lg:flex-row justify-center items-center gap-8 lg:gap-0 mb-10 md:mb-14">
          {/* Background Image - Grayscale with white border */}
          {slice.primary.image?.url && (
            <div className="w-full max-w-[749px] aspect-[749/443] rounded-[10px] overflow-hidden border-[5px] border-white flex-shrink-0">
              <PrismicNextImage
                field={slice.primary.image}
                className="w-full h-full object-cover grayscale"
                fallbackAlt=""
              />
            </div>
          )}

          {/* Use Cases List - Right Side on desktop, below image on mobile */}
          {slice.items && slice.items.length > 0 && (
            <div className="lg:absolute lg:right-[5%] xl:right-[10%] lg:top-1/2 lg:-translate-y-1/2">
              <div className="flex flex-row flex-wrap lg:flex-col items-start gap-6 lg:gap-10">
                {/* Use Case Items */}
                {slice.items.map((item, index) => (
                  <div key={index} className="flex items-center">
                    {/* Red Dot */}
                    <div className="w-[14px] h-[14px] rounded-full bg-[#F02C2C] mr-3 flex-shrink-0" />
                    {/* Label */}
                    <span className="text-white text-sm font-medium whitespace-pre-line leading-tight">
                      {item.use_case_label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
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
