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
      {/* Vertical Gradient Line - Left side */}
      <div className="hidden lg:block absolute left-[200px] top-0 bottom-0 w-[1.26px] bg-gradient-to-b from-[#EC0606] to-white/10" />

      {/* Content Container */}
      <div className="relative z-10 max-w-[1512px] mx-auto px-5 md:px-[64px] pt-[30px] md:pt-[60px] pb-[30px] md:pb-[60px]">
        {/* Header Section */}
        <div className="flex flex-col items-center gap-[16px] mb-[56px]">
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

        {/* Main Content Area with Image and Use Cases */}
        <div className="relative mb-[56px]">
          {/* Centered Image */}
          <div className="w-full">
            {slice.primary.image?.url && (
              slice.primary.image.url.endsWith('.svg') ? (
                <object
                  data={slice.primary.image.url}
                  type="image/svg+xml"
                  className="w-full h-auto rounded-[10px]"
                  aria-label={slice.primary.image.alt || ""}
                />
              ) : (
                <img
                  src={slice.primary.image.url}
                  alt={slice.primary.image.alt || ""}
                  className="w-full h-auto rounded-[10px]"
                />
              )
            )}
          </div>

          {/* Use Cases List - Desktop: absolutely positioned to the right */}
          {slice.items && slice.items.length > 0 && (
            <div className="hidden xl:flex flex-col justify-between h-[600px] absolute right-[64px] top-[-120px]">
              {slice.items.map((item, index) => (
                <div key={index} className="flex flex-col items-center w-[160px]">
                  {/* Red Dot - above text */}
                  <div className="w-[19px] h-[19px] rounded-full bg-[#F02C2C] flex-shrink-0 mb-4" />
                  {/* Label - center aligned */}
                  <span className="font-mono text-[18px] font-normal leading-[145%] text-white text-center whitespace-pre-line">
                    {item.use_case_label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Mobile Use Cases - Below image */}
          {slice.items && slice.items.length > 0 && (
            <div className="flex xl:hidden flex-wrap justify-center gap-6 mt-8">
              {slice.items.map((item, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="w-[14px] h-[14px] rounded-full bg-[#F02C2C] flex-shrink-0 mb-2" />
                  <span className="font-mono text-sm font-normal leading-[145%] text-white text-center max-w-[120px]">
                    {item.use_case_label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* CTA Button */}
        {slice.primary.button_text && (
          <div className="flex justify-center">
            <PrismicNextLink
              field={slice.primary.button_link}
              className="inline-flex items-center justify-center px-[16px] py-[12px] bg-[#F02C2C] rounded-[9px] font-mono text-base md:text-[18px] font-normal leading-[145%] text-white no-underline hover:opacity-90 transition-opacity"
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
