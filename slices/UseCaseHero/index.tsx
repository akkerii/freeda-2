import { FC } from "react";
import { Content } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";
import Image from "next/image";

export type UseCaseHeroProps = SliceComponentProps<Content.UseCaseHeroSlice>;

const UseCaseHero: FC<UseCaseHeroProps> = ({ slice }) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative w-full bg-[#EDEDED] overflow-hidden"
    >
      {/* Background Pattern - Architectural floor plan from Figma */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ mixBlendMode: "color-dodge" }}>
        <Image
          src="/images/use-case-hero-bg.svg"
          alt=""
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Header - Navigation */}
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
        <a
          href="/"
          className="flex items-center gap-3 md:gap-4 no-underline hover:opacity-80 transition-opacity absolute left-1/2 -translate-x-1/2"
        >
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
              fill="#EC0606"
            />
          </svg>
          <span className="font-frama text-2xl md:text-3xl lg:text-[40px] font-normal tracking-[-2px] text-[#0F0F0F] whitespace-nowrap">
            Freeda.
          </span>
        </a>

        {/* Right: Button */}
        <a
          href="#contact"
          className="hidden sm:flex items-center justify-center px-4 py-3 bg-[#EDEDED] border-2 border-black/15 rounded-[9px] font-mono text-sm lg:text-[18px] text-black no-underline hover:bg-black/5 transition-colors"
        >
          Contact Us
        </a>
      </div>

      {/* Hero Content - Two Column Layout */}
      <div className="relative z-10 w-full max-w-[1512px] mx-auto px-5 md:px-10 lg:px-[56px] pt-8 pb-16 md:pt-12 md:pb-20 lg:pt-16 lg:pb-24">
        <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-0">
          {/* Left Side - Two overlapping images */}
          <div className="w-full lg:w-[60%] flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[655px] lg:max-w-none">
              {/* Main app screenshot - grayscale with border */}
              <div className="relative rounded-[10px] overflow-hidden border-[8px] border-black/5 w-full lg:w-[655px] lg:h-[690px]">
                {slice.primary.hero_image?.url ? (
                  <PrismicNextImage
                    field={slice.primary.hero_image}
                    className="w-full h-full object-cover grayscale"
                    priority
                    fallbackAlt=""
                  />
                ) : (
                  <Image
                    src="/images/use-case-hero-main.png"
                    alt="Freeda App Screenshot"
                    width={655}
                    height={690}
                    className="w-full h-full object-cover grayscale"
                    priority
                  />
                )}
              </div>

              {/* Secondary floating image (stairs/building photo) */}
              <div className="absolute right-0 lg:-right-[120px] top-[10%] lg:top-[68px] w-[180px] md:w-[280px] lg:w-[407px] h-auto lg:h-[553px] rounded-[10px] overflow-hidden shadow-xl">
                {slice.primary.secondary_image?.url ? (
                  <PrismicNextImage
                    field={slice.primary.secondary_image}
                    className="w-full h-full object-cover"
                    fallbackAlt=""
                  />
                ) : (
                  <Image
                    src="/images/use-case-hero-stairs.png"
                    alt="Architecture stairs"
                    width={407}
                    height={553}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Right Side - Text Content */}
          <div className="w-full lg:w-[40%] flex flex-col items-center lg:items-start text-center lg:text-left lg:pl-[140px] lg:pt-[100px]">
            <h1 className="font-trap text-3xl sm:text-4xl md:text-5xl lg:text-[64px] font-semibold leading-[1.1] tracking-[-1.6px] text-black m-0 max-w-[523px]">
              {slice.primary.title || "Use cases & Applications"}
            </h1>

            {slice.primary.description && (
              <div className="mt-6 md:mt-8 lg:mt-[52px] font-inter text-lg md:text-xl lg:text-[24px] text-black/65 leading-[1.45] max-w-[523px] [&_p]:m-0">
                <PrismicRichText field={slice.primary.description} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCaseHero;
