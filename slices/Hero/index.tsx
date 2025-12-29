import type { HeroSlice } from "@/prismicio-types";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage, PrismicNextLink } from "@prismicio/next";

export type HeroProps = SliceComponentProps<HeroSlice>;

const Hero = ({ slice }: HeroProps) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative w-full h-[700px] sm:h-[800px] md:h-[900px] xl:h-[982px] bg-[#EDEDED] overflow-hidden"
    >
      {/* Topographic Background Pattern */}
      <div
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{
          backgroundImage: 'url(/images/hero-bg-pattern.svg)',
          backgroundSize: '135%',
          backgroundPosition: 'center top',
          backgroundRepeat: 'no-repeat',
          mixBlendMode: 'color-dodge',
          opacity: 0.4,
        }}
      />

      {/* Red Vertical Line - Left (coming from below - red at bottom) */}
      <div
        className="absolute left-[28%] bottom-0 w-[1.26px] h-[80%] pointer-events-none hidden lg:block z-30"
        style={{
          background: 'linear-gradient(to top, #EC0606 0%, rgba(255,255,255,0.1) 100%)',
        }}
      />

      {/* Red Vertical Line - Right (coming from above - red at top) */}
      <div
        className="absolute right-[26%] top-0 w-[1.26px] h-[80%] pointer-events-none hidden lg:block z-30"
        style={{
          background: 'linear-gradient(to bottom, #EC0606 0%, rgba(255,255,255,0.1) 100%)',
        }}
      />

      {/* Decorative Red Dots with Numbers */}
      {/* Top Left */}
      <div className="absolute left-[30%] top-[18%] hidden lg:flex items-center gap-2 pointer-events-none z-30">
        <div className="w-[5px] h-[5px] rounded-full bg-[#F02C2C]" />
        <span className="font-mono text-[20px] text-[#F02C2C] tracking-[-1px]">12300</span>
      </div>

      {/* Top Right */}
      <div className="absolute right-[24%] top-[14%] hidden lg:flex items-center gap-2 pointer-events-none z-30">
        <div className="w-[5px] h-[5px] rounded-full bg-[#F02C2C]" />
        <span className="font-mono text-[20px] text-[#F02C2C] tracking-[-1px]">12300</span>
      </div>

      {/* Middle Left */}
      <div className="absolute left-[30%] top-[45%] hidden lg:flex items-center gap-2 pointer-events-none z-30">
        <div className="w-[5px] h-[5px] rounded-full bg-[#F02C2C]" />
        <span className="font-mono text-[20px] text-[#F02C2C] tracking-[-1px]">12300</span>
      </div>

      {/* Bottom Left */}
      <div className="absolute left-[14%] top-[58%] hidden lg:flex items-center gap-2 pointer-events-none z-30">
        <div className="w-[5px] h-[5px] rounded-full bg-[#F02C2C]" />
        <span className="font-mono text-[20px] text-[#F02C2C] tracking-[-1px]">12300</span>
      </div>

      {/* Bottom Right */}
      <div className="absolute right-[10%] top-[55%] hidden lg:flex items-center gap-2 pointer-events-none z-30">
        <div className="w-[5px] h-[5px] rounded-full bg-[#F02C2C]" />
        <span className="font-mono text-[20px] text-[#F02C2C] tracking-[-1px]">12300</span>
      </div>

      {/* Middle Right near image */}
      <div className="absolute right-[24%] top-[68%] hidden lg:flex items-center gap-2 pointer-events-none z-30">
        <div className="w-[5px] h-[5px] rounded-full bg-[#F02C2C]" />
        <span className="font-mono text-[20px] text-[#F02C2C] tracking-[-1px]">12300</span>
      </div>

      {/* Header - Full width */}
      <div className="relative z-10 flex items-center justify-between px-5 md:px-10 py-6 md:py-8">
        {/* Left: Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="/use-cases" className="font-mono text-[16px] text-black no-underline hover:opacity-70 transition-opacity">
            Use Cases
          </a>
          <a href="/working-with-freeda" className="font-mono text-[16px] text-black no-underline hover:opacity-70 transition-opacity">
            Working with Freeda
          </a>
          <a href="/resources" className="font-mono text-[16px] text-black no-underline hover:opacity-70 transition-opacity">
            Resources
          </a>
        </nav>

        {/* Center: Logo */}
        <a href="/" className="flex items-center gap-3 md:gap-4 no-underline hover:opacity-80 transition-opacity absolute left-1/2 -translate-x-1/2">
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
          <span className="font-frama text-2xl md:text-3xl lg:text-[40px] font-normal tracking-[-2px] text-[#0F0F0F] whitespace-nowrap">
            {slice.primary.logo_text || "Freeda."}
          </span>
        </a>

        {/* Right: Button */}
        <a
          href="#contact"
          className="hidden sm:flex items-center justify-center px-4 py-3 bg-[#EDEDED] border-2 border-black/15 rounded-[9px] font-mono text-sm lg:text-[18px] text-black no-underline hover:bg-black/5 transition-colors"
        >
          Another button
        </a>
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-[1512px] mx-auto px-5 md:px-10">
        {/* Hero Content */}
        <div className="flex flex-col items-center text-center pt-8 md:pt-12 lg:pt-16 xl:pt-20">
          {/* Title */}
          <h1 className="font-trap text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[64px] font-semibold leading-[1.1] tracking-[-1.6px] text-black max-w-[1152px] whitespace-pre-line">
            {slice.primary.heading || "You build.\nWe double-check."}
          </h1>

          {/* Description */}
          <div className="mt-4 md:mt-6 max-w-[705px] font-inter text-sm sm:text-base md:text-lg xl:text-[18px] font-normal leading-[1.45] tracking-[-0.09px] text-black/65 [&_p]:m-0">
            <PrismicRichText field={slice.primary.description} />
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-6 md:mt-8">
            {slice.primary.primary_button_text && (
              <PrismicNextLink
                field={slice.primary.primary_button_link}
                className="inline-flex items-center justify-center h-[50px] px-4 bg-[#F02C2C] rounded-[9px] font-mono text-base md:text-lg xl:text-[18px] text-white hover:bg-[#d92626] transition-colors"
              >
                {slice.primary.primary_button_text}
              </PrismicNextLink>
            )}
            {slice.primary.secondary_button_text && (
              <PrismicNextLink
                field={slice.primary.secondary_button_link}
                className="inline-flex items-center justify-center h-[50px] px-4 bg-[#EDEDED] border-2 border-black/15 rounded-[9px] font-mono text-base md:text-lg xl:text-[18px] text-black hover:border-black/30 transition-colors"
              >
                {slice.primary.secondary_button_text}
              </PrismicNextLink>
            )}
          </div>

          {/* Hero Image - extends beyond section (cut off at bottom) */}
          <div className="relative z-10 w-full max-w-[1139px] mt-12 md:mt-16 lg:mt-20 xl:mt-24 pb-[200px]">
            {slice.primary.hero_image?.url ? (
              <PrismicNextImage
                field={slice.primary.hero_image}
                className="w-full h-auto rounded-t-[9px] grayscale shadow-[0_2px_9.6px_5px_rgba(0,0,0,0.25)]"
                priority
                fallbackAlt=""
              />
            ) : (
              <img
                src="/images/hero-dashboard.png"
                alt="Freeda Dashboard"
                className="w-full h-auto rounded-t-[9px] grayscale shadow-[0_2px_9.6px_5px_rgba(0,0,0,0.25)]"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
