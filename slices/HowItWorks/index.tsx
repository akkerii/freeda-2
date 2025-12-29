// @ts-nocheck
import type { HowItWorksSlice } from "@/prismicio-types";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink, PrismicNextImage } from "@prismicio/next";
import { PrismicRichText } from "@prismicio/react";

export type HowItWorksProps = SliceComponentProps<HowItWorksSlice>;

const HowItWorks = ({ slice }: HowItWorksProps) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="bg-[#F2F2F2] w-full py-12 md:py-[72px] pb-24 md:pb-[184px]"
    >
      <div className="max-w-[1250px] mx-auto px-5 md:px-6 flex flex-col items-center gap-10 md:gap-14">
        {/* Title - Figma: Trap SemiBold 64px, mixed case (H/O/W uppercase) */}
        {slice.primary.title && (
          <h2 className="font-trap text-3xl sm:text-4xl md:text-5xl lg:text-[64px] font-semibold leading-[1.1] text-black text-center m-0">
            <span className="uppercase">H</span>
            <span className="lowercase">ow</span>
            {" "}
            <span className="uppercase">I</span>
            <span className="lowercase">t</span>
            {" "}
            <span className="uppercase">W</span>
            <span className="lowercase">orks</span>
          </h2>
        )}

        {/* Cards Grid */}
        <div className="flex flex-col md:flex-row justify-center items-start gap-5 w-full">
          {slice.items.map((item, index) => (
            <div
              key={index}
              className="w-full md:w-[336px] lg:w-[343px] max-w-[388px] flex flex-col items-center gap-6 md:gap-8 rounded-lg mx-auto"
            >
              {/* Icon Container */}
              <div className="relative w-[120px] h-[120px] md:w-[143px] md:h-[143px]">
                <div className="absolute inset-0 bg-[#202020] rounded-[5px]" />
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 md:w-[68px] md:h-[68px] bg-white rounded-[10.88px] flex items-center justify-center">
                  {item.step_icon?.url && (
                    <PrismicNextImage
                      field={item.step_icon}
                      className="w-9 h-9 md:w-11 md:h-11 object-contain"
                      fallbackAlt=""
                    />
                  )}
                </div>
                <div className="absolute left-[44%] top-[23%] w-4 h-4 md:w-[19px] md:h-[19px] rounded-full bg-[#F02C2C]" />
              </div>

              {/* Text Content - Figma: 16px gap between title and description */}
              <div className="flex flex-col items-center gap-3 md:gap-4 w-full">
                {item.step_title && (
                  <h3 className="font-trap text-lg sm:text-xl md:text-2xl font-semibold leading-[1.2] text-black text-center m-0">
                    {item.step_title}
                  </h3>
                )}
                {item.step_description && (
                  <div className="font-inter text-sm sm:text-base md:text-lg text-black/55 text-center [&_p]:m-0">
                    <PrismicRichText field={item.step_description} />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        {slice.primary.button_text && (
          <PrismicNextLink
            field={slice.primary.button_link}
            className="inline-flex items-center justify-center px-4 py-3 border-2 border-black/15 rounded-[9px] font-mono text-base md:text-lg text-black hover:border-black/30 transition-colors mt-8 md:mt-14"
          >
            {slice.primary.button_text}
          </PrismicNextLink>
        )}
      </div>
    </section>
  );
};

export default HowItWorks;
