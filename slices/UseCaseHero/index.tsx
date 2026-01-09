import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage, PrismicNextLink } from "@prismicio/next";
import Navigation from "@/components/Navigation";

/**
 * Props for `UseCaseHero`.
 */
export type UseCaseHeroProps = SliceComponentProps<Content.UseCaseHeroSlice>;

/**
 * Component for "UseCaseHero" Slices.
 */
const UseCaseHero: FC<UseCaseHeroProps> = ({ slice }) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="bg-[#202020] relative w-full overflow-hidden"
    >
      {/* Navigation */}
      <Navigation theme="dark" />

      {/* Content Container */}
      <div className="max-w-[1512px] mx-auto px-5 md:px-[64px] pt-[120px] pb-[80px] flex flex-col items-center min-h-[900px]">
        {/* Text Content - Centered at top */}
        <div className="flex flex-col items-center gap-[16px] text-center mb-[56px]">
          {/* Title */}
          <h1 className="font-trap text-3xl sm:text-4xl md:text-[50px] font-semibold leading-[110%] text-white text-center m-0 whitespace-pre-line">
            {(slice.primary as any).title || "Use Cases\n& Cases Study"}
          </h1>

          {/* Description */}
          <p className="font-inter text-base md:text-[18px] font-normal leading-[145%] tracking-[-0.09px] text-white/65 text-center max-w-[705px] m-0 whitespace-pre-line">
            {(slice.primary as any).description || "Concrete applications, real projects\nFreeda is used across a wide range of applications"}
          </p>
        </div>

        {/* Image Composition Section */}
        <div className="relative w-full max-w-[900px] h-[450px] md:h-[560px] mx-auto mb-[56px]">

          {/* Right side - Grayscale building image */}
          <div className="absolute right-0 top-0 w-[55%] md:w-[523px] h-full rounded-[10px] overflow-hidden">
            {isFilled.image((slice.primary as any).background_image) ? (
              <PrismicNextImage
                field={(slice.primary as any).background_image}
                className="w-full h-full object-cover grayscale"
                fallbackAlt=""
              />
            ) : (
              <div className="w-full h-full bg-[#333] rounded-[10px]" />
            )}
          </div>

          {/* Left side - White report card */}
          <div className="absolute left-0 top-[80px] md:top-[95px] w-[55%] md:w-[400px] bg-white rounded-[10px] p-5 md:p-6 shadow-xl z-10">
            <h3 className="font-trap text-[16px] md:text-[18px] font-semibold text-[#F02C2C] mb-3">Detailed Report</h3>

            <div className="space-y-1 text-[11px] md:text-[12px] text-black/70 mb-4">
              <p className="m-0">Study Name: Analysis for Project 257 (Floors 1 to 6)</p>
              <p className="m-0">Study conducted by: Freeda</p>
              <p className="m-0">Study conducted on: November 16, 2025</p>
              <p className="m-0">Requirements: Project Specifications / Accessibility standards</p>
            </div>

            <div className="flex gap-8 mb-4">
              <div>
                <p className="text-[11px] text-black/50 m-0">Number of checks</p>
                <p className="text-[18px] font-semibold text-black m-0">27</p>
              </div>
              <div>
                <p className="text-[11px] text-black/50 m-0">Compliant</p>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  <span className="text-[14px] font-medium">9</span>
                </div>
              </div>
              <div>
                <p className="text-[11px] text-black/50 m-0">Non</p>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-red-500"></span>
                  <span className="text-[14px] font-medium">9</span>
                </div>
              </div>
            </div>

            <div className="border-t border-black/10 pt-3">
              <h4 className="font-semibold text-[13px] text-black mb-2">Accessibility Standards</h4>
              <p className="text-[10px] text-black/60 m-0">Turning Circle</p>
              <div className="flex gap-4 text-[10px] text-black/50 mt-1">
                <span>Overview</span>
                <span>Status</span>
                <span>Response</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                <span className="text-[10px] text-black/70">Non Compliant</span>
              </div>
              <p className="text-[9px] text-black/50 mt-2 m-0">The turning circle shown on the plan measures 147 cm,<br/>the minimum required diameter is 150 cm.</p>
            </div>
          </div>

          {/* Freeda logo icon - red circle */}
          <div className="absolute left-[10%] top-[40px] md:top-[50px] w-[50px] md:w-[70px] h-[50px] md:h-[70px] bg-[#F02C2C] rounded-full flex items-center justify-center z-20">
            <svg className="w-[24px] md:w-[34px] h-[24px] md:h-[30px]" viewBox="0 0 34 30" fill="none">
              <path d="M16.773 11.268L22.05 16.545L16.773 11.268Z" fill="white"/>
              <path d="M11.268 16.773L16.773 11.268V0L0 16.773H11.268Z" fill="white"/>
              <path d="M22.05 16.545L16.773 21.822V30L34 13.227H22.05L16.773 18.504" fill="white"/>
            </svg>
          </div>

          {/* Pop-up notification card - top */}
          <div className="absolute left-[25%] md:left-[180px] top-[20px] md:top-[30px] bg-white rounded-lg p-3 shadow-lg z-30 max-w-[280px] md:max-w-[320px]">
            <div className="flex items-start gap-2">
              <span className="text-red-500 text-[10px]">●</span>
              <div>
                <p className="text-[11px] md:text-[12px] font-semibold text-black m-0">Kitchen wheelchair turning circle (Ø 1.5 m)</p>
                <p className="text-[9px] md:text-[10px] text-black/60 m-0 mt-1">The wheelchair turning circle shown on the plan has a diameter of 147 cm, which is below the minimum required 150 cm.</p>
                <p className="text-[9px] text-black/40 m-0 mt-1">⌀ 147 cm</p>
              </div>
            </div>
          </div>

          {/* Non-Compliant badge */}
          <div className="absolute right-[30%] md:right-[200px] top-[120px] md:top-[150px] bg-white rounded-full px-3 py-1 shadow-md z-30 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-red-500"></span>
            <span className="text-[10px] font-medium text-black">Non-Compliant</span>
          </div>

          {/* Red circle highlight on image */}
          <div className="absolute right-[15%] md:right-[120px] top-[180px] md:top-[220px] w-[50px] md:w-[65px] h-[50px] md:h-[65px] border-[3px] border-red-500 rounded-full bg-red-500/20 z-20"></div>

        </div>

        {/* CTA Button */}
        <PrismicNextLink
          field={(slice.primary as any).button_link}
          className="inline-flex items-center justify-center px-[16px] py-[12px] bg-[#F02C2C] rounded-[9px] font-mono text-[14px] md:text-[16px] leading-[110%] text-white no-underline hover:opacity-90 transition-opacity"
        >
          {(slice.primary as any).button_text || "→ Explore Use Cases & Cases Study"}
        </PrismicNextLink>
      </div>
    </section>
  );
};

export default UseCaseHero;
