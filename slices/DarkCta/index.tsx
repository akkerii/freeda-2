import type { DarkCtaSlice } from "@/prismicio-types";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink, PrismicNextImage } from "@prismicio/next";

export type DarkCtaProps = SliceComponentProps<DarkCtaSlice>;

const DarkCta = ({ slice }: DarkCtaProps) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-[#202020] overflow-hidden"
    >
      {/* Content Container */}
      <div className="relative z-10 max-w-[1512px] mx-auto px-5 md:px-[64px] pt-[40px] md:pt-[50px] pb-0">
        {/* Header Section */}
        <div className="flex flex-col items-center gap-[10px] mb-[24px]">
          {/* Title */}
          {slice.primary.title && (
            <h2 className="font-trap text-3xl sm:text-4xl md:text-[50px] font-semibold leading-[110%] tracking-[-0.02em] text-white text-center m-0 whitespace-pre-line">
              {slice.primary.title}
            </h2>
          )}

          {/* Description */}
          {slice.primary.description && (
            <div className="font-inter text-sm sm:text-base md:text-[18px] font-normal leading-[145%] tracking-[-0.09px] text-white/65 text-center max-w-[705px] [&_p]:m-0">
              <PrismicRichText field={slice.primary.description} />
            </div>
          )}
        </div>

        {/* Main Content Area - Image Group + Use Cases on Right */}
        <div className="relative">
          {/* Image and Use Cases Container */}
          <div className="relative w-full">
            {/* Main composed image - compact size like Figma, cropped to show ~90% */}
            <div className="relative w-full max-w-[900px] mx-auto overflow-hidden h-[500px] md:h-[640px]">
              <img
                src={slice.primary.image?.url || "/images/dark-cta-hero.svg"}
                alt={slice.primary.image?.alt || "Use Cases Composition"}
                className="w-full h-auto"
              />

              {/* CTA Button - centered horizontally, overlapping bottom of image */}
              {slice.primary.button_text && (
                <div className="hidden xl:flex absolute left-1/2 -translate-x-1/2 bottom-[15%] z-10">
                  <PrismicNextLink
                    field={slice.primary.button_link}
                    className="inline-flex items-center justify-center px-[24px] py-[14px] bg-[#F02C2C] rounded-[9px] font-mono text-[18px] font-normal leading-[110%] text-white no-underline hover:opacity-90 transition-opacity"
                  >
                    {slice.primary.button_text}
                  </PrismicNextLink>
                </div>
              )}
            </div>

            {/* Use Cases List - Desktop: positioned along right side of building image */}
            {slice.items && slice.items.length > 0 && (
              <div className="hidden xl:flex flex-col justify-between absolute right-[12%] top-[-5%] bottom-[5%]">
                {slice.items.map((item, index) => (
                  <div key={index} className="flex flex-col items-center w-[140px]">
                    {/* Red Dot - above text */}
                    <div className="w-[18px] h-[18px] rounded-full bg-[#F02C2C] flex-shrink-0 mb-3" />
                    {/* Label - center aligned */}
                    <span className="font-mono text-[16px] font-normal leading-[140%] text-white text-center whitespace-pre-line">
                      {item.use_case_label}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Mobile CTA Button */}
          {slice.primary.button_text && (
            <div className="flex xl:hidden justify-center mt-6 mb-6">
              <PrismicNextLink
                field={slice.primary.button_link}
                className="inline-flex items-center justify-center px-[16px] py-[12px] bg-[#F02C2C] rounded-[9px] font-mono text-sm sm:text-base md:text-[16px] font-normal leading-[110%] text-white no-underline hover:opacity-90 transition-opacity"
              >
                {slice.primary.button_text}
              </PrismicNextLink>
            </div>
          )}

          {/* Mobile Use Cases - Below image */}
          {slice.items && slice.items.length > 0 && (
            <div className="flex xl:hidden flex-wrap justify-center gap-6 py-6">
              {slice.items.map((item, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="w-[14px] h-[14px] rounded-full bg-[#F02C2C] flex-shrink-0 mb-2" />
                  <span className="font-mono text-sm font-normal leading-[145%] text-white text-center max-w-[100px]">
                    {item.use_case_label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default DarkCta;
