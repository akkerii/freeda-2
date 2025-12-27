import type { HeroSlice } from "@/prismicio-types";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage, PrismicNextLink } from "@prismicio/next";

export type HeroProps = SliceComponentProps<HeroSlice>;

const Hero = ({ slice }: HeroProps) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative w-full min-h-screen bg-[#EDEDED] overflow-hidden"
    >
      {/* Gradient Lines - Desktop only */}
      <div className="hidden xl:block absolute left-[28.17%] top-[5px] w-[1.26px] h-[calc(100%-10px)] max-h-[977px] bg-gradient-to-b from-[#EC0606] to-white/10 z-[1]" />
      <div className="hidden xl:block absolute left-[73.87%] top-[5px] w-[1.26px] h-[calc(100%-10px)] max-h-[977px] bg-gradient-to-t from-[#EC0606] to-white/10 z-[1]" />

      {/* Decorative Images - Desktop only */}
      {slice.primary.decorative_image_1?.url && (
        <div className="hidden xl:block absolute left-[8.73%] top-[243px] w-[295px] h-[353px] z-[2]">
          <PrismicNextImage
            field={slice.primary.decorative_image_1}
            className="w-full h-full object-cover"
            fallbackAlt=""
          />
        </div>
      )}
      {slice.primary.decorative_image_2?.url && (
        <div className="hidden xl:block absolute right-[2.77%] top-[519px] w-[296px] h-[249px] z-[2]">
          <PrismicNextImage
            field={slice.primary.decorative_image_2}
            className="w-full h-full object-cover"
            fallbackAlt=""
          />
        </div>
      )}
      {slice.primary.decorative_image_3?.url && (
        <div className="hidden xl:block absolute left-[3.24%] top-[518px] w-[243px] h-[268px] z-[2]">
          <PrismicNextImage
            field={slice.primary.decorative_image_3}
            className="w-full h-full object-cover"
            fallbackAlt=""
          />
        </div>
      )}

      {/* Red Dot Labels - Desktop only */}
      {[
        { left: "28.04%", top: "172px" },
        { left: "28.04%", top: "633px" },
        { left: "28.04%", top: "724px" },
        { left: "73.74%", top: "140px" },
        { left: "14.15%", top: "798px" },
        { left: "78.24%", top: "590px" },
        { left: "71.23%", top: "264px" },
      ].map((pos, i) => (
        <div
          key={i}
          className="hidden xl:flex absolute items-center gap-2 z-[3]"
          style={{ left: pos.left, top: pos.top }}
        >
          <div className="w-[5px] h-[5px] rounded-full bg-[#F02C2C] shrink-0" />
          <span className="font-mono text-xl font-normal text-[#F02C2C] tracking-[-1px] uppercase whitespace-nowrap">
            123OO
          </span>
        </div>
      ))}

      {/* Header - Full width */}
      <div className="relative z-10 flex items-center justify-between px-5 md:px-10 py-8 md:py-12">
        {/* Left: Nav Links */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-8">
          {["Use Cases", "Working with Freeda", "Resources"].map((text) => (
            <a
              key={text}
              href={`/${text.toLowerCase().replace(/ /g, "-")}`}
              className="font-mono text-sm lg:text-base text-black no-underline hover:opacity-70 transition-opacity"
            >
              {text}
            </a>
          ))}
        </nav>

        {/* Center: Logo - absolutely positioned */}
        <a href="/" className="absolute left-1/2 -translate-x-1/2 flex items-center gap-3 md:gap-4 no-underline hover:opacity-80 transition-opacity">
          <svg
            width="32"
            height="32"
            viewBox="0 0 42 42"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8 md:w-10 md:h-10 shrink-0"
          >
            <path
              d="M34.2811 6.17671L42 6.17671L42 0L33.3012 0L21 12.3052L8.69879 0L0 0L0 6.17671L7.71887 6.17671C11.6426 6.17671 14.8233 9.35743 14.8233 13.2811L14.8233 28.7189C14.8233 32.6426 11.6426 35.8233 7.71887 35.8233L0 35.8233L0 42L8.69879 42L21 29.6988L33.3012 42L42 42L42 35.8233L34.2811 35.8233C30.3574 35.8233 27.1767 32.6426 27.1767 28.7189L27.1767 13.2811C27.1767 9.35743 30.3574 6.17671 34.2811 6.17671Z"
              fill="#F02C2C"
            />
          </svg>
          <span className="text-2xl md:text-3xl lg:text-[40px] font-normal tracking-[-2px] text-[#0F0F0F] whitespace-nowrap">
            {slice.primary.logo_text || "Freeda."}
          </span>
        </a>

        {/* Right: Button */}
        <a
          href="#contact"
          className="hidden sm:flex items-center justify-center px-4 py-3 border-2 border-black/15 rounded-[9px] font-mono text-sm lg:text-base text-black no-underline hover:bg-black/5 transition-colors ml-auto"
        >
          Another button
        </a>
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-[1512px] mx-auto px-5 md:px-10">

        {/* Hero Content */}
        <div className="flex flex-col items-center text-center pt-16 md:pt-24 lg:pt-32 xl:pt-36">
          {/* Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[64px] font-semibold leading-[1.1] tracking-[-1.6px] text-black max-w-[1152px]">
            {slice.primary.heading || "You build.  We double-check."}
          </h1>

          {/* Description */}
          <div className="mt-4 md:mt-6 max-w-[705px] text-sm sm:text-base md:text-lg font-normal leading-[1.45] tracking-[-0.09px] text-black/65 [&_p]:m-0">
            <PrismicRichText field={slice.primary.description} />
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-6 md:mt-8">
            {slice.primary.primary_button_text && (
              <PrismicNextLink
                field={slice.primary.primary_button_link}
                className="inline-flex items-center justify-center min-w-[160px] h-[50px] px-6 bg-[#F02C2C] rounded-[9px] font-mono text-base md:text-lg text-white hover:bg-[#d92626] transition-colors"
              >
                {slice.primary.primary_button_text}
              </PrismicNextLink>
            )}
            {slice.primary.secondary_button_text && (
              <PrismicNextLink
                field={slice.primary.secondary_button_link}
                className="inline-flex items-center justify-center min-w-[160px] h-[50px] px-6 border-2 border-black/15 rounded-[9px] font-mono text-base md:text-lg text-black hover:border-black/30 transition-colors"
              >
                {slice.primary.secondary_button_text}
              </PrismicNextLink>
            )}
          </div>

          {/* Hero Image */}
          {slice.primary.hero_image?.url && (
            <div className="w-full max-w-[1139px] mt-10 md:mt-16 lg:mt-20 mb-10 md:mb-16 lg:mb-20 aspect-[1139/674]">
              <PrismicNextImage
                field={slice.primary.hero_image}
                className="w-full h-full object-cover rounded-[9px] grayscale shadow-[0_2px_9.6px_5px_rgba(0,0,0,0.25)]"
                priority
                fallbackAlt=""
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
