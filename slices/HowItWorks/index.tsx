import type { Content } from "@prismicio/client";
import { SliceComponentProps, PrismicRichText } from "@prismicio/react";
import { PrismicNextLink, PrismicNextImage } from "@prismicio/next";

export type HowItWorksProps = SliceComponentProps<Content.HowItWorksSlice>;

const HowItWorks = ({ slice }: HowItWorksProps) => {
  // Detect layout based on number of items
  const isHorizontalLayout = slice.items.length === 3;
  const isGridLayout = slice.items.length === 4;

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className={isHorizontalLayout ? "bg-[#F2F2F2] w-full py-12 md:py-16 lg:py-20" : "bg-white w-full py-12 md:py-16 lg:py-20"}
    >
      <div className="max-w-[1250px] mx-auto px-5 md:px-6 flex flex-col items-center gap-10 md:gap-12 lg:gap-16">
        {/* Header */}
        <div className="flex flex-col items-center gap-6 max-w-[900px]">
          {/* Title */}
          {slice.primary.title && (
            <h2 className="font-trap text-3xl sm:text-4xl md:text-5xl lg:text-[64px] font-semibold leading-[1.1] tracking-[0] text-black text-center m-0">
              {slice.primary.title}
            </h2>
          )}
        </div>

        {/* Cards - Dynamic Layout */}
        {isHorizontalLayout ? (
          // Horizontal Layout for 3 items (Key Metrics style)
          <div className="flex flex-col lg:flex-row items-center justify-center gap-5 w-full">
            {slice.items.map((item, index) => (
              <article
                key={index}
                className="flex flex-col items-center gap-6 w-full max-w-[343px] h-auto lg:h-[264px]"
              >
                {/* Icon Image */}
                {item.icon?.url && (
                  <PrismicNextImage
                    field={item.icon}
                    className="w-[143px] h-[143px] object-contain"
                    fallbackAlt=""
                  />
                )}

                {/* Step Title */}
                {item.step_title && (
                  <h3 className="font-trap text-2xl font-semibold leading-[1.2] text-black text-center m-0">
                    {item.step_title}
                  </h3>
                )}

                {/* Description */}
                {item.step_description && (
                  <p className="font-inter text-lg text-black/55 leading-[145%] text-center m-0">
                    {item.step_description}
                  </p>
                )}
              </article>
            ))}
          </div>
        ) : (
          // Grid Layout for 4 items (OUR METHOD style)
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full max-w-[1100px]">
            {slice.items.map((item, index) => (
              <article
                key={index}
                className="relative w-full h-[361px] bg-black/5 rounded-[10px] flex flex-col overflow-hidden"
              >
                {/* Text Content */}
                <div className="flex flex-col gap-2 p-8">
                  {/* Step Title */}
                  {item.step_title && (
                    <h3 className="font-trap text-xl md:text-2xl font-semibold leading-[1.2] tracking-[-0.48px] text-black m-0 max-w-[402px]">
                      {item.step_title}
                    </h3>
                  )}

                  {/* Description */}
                  {item.step_description && (
                    <p className="font-inter text-base md:text-lg font-normal text-black/55 leading-[145%] tracking-[-0.09px] m-0">
                      {item.step_description}
                    </p>
                  )}

                  {/* Red Dot */}
                  <div className="absolute right-[15px] top-[15px] w-[17px] h-[17px]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 17">
                      <circle cx="8.5" cy="8.5" fill="#F02C2C" r="8.5" />
                    </svg>
                  </div>
                </div>

                {/* Icon Container - Bottom Left */}
                <div
                  className="absolute bottom-0 left-0 w-[121px] h-[122px] bg-[#202020] flex items-center justify-center"
                  style={{ borderRadius: "0 10px 0 10px" }}
                >
                  {/* Icon */}
                  {item.icon?.url && (
                    <PrismicNextImage
                      field={item.icon}
                      className="w-[70px] h-[70px] object-contain"
                      style={{ filter: "brightness(0) invert(1)" }}
                      fallbackAlt=""
                    />
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Button */}
        {slice.primary.button_text && (
          <PrismicNextLink
            field={slice.primary.button_link}
            className="inline-flex items-center justify-center px-6 py-3 border-2 border-black/15 rounded-[9px] font-mono text-base md:text-lg text-black hover:border-black/30 transition-colors"
          >
            {slice.primary.button_text}
          </PrismicNextLink>
        )}
      </div>
    </section>
  );
};

export default HowItWorks;
