"use client";

import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";

/**
 * Props for `CaseStudyHero`.
 */
export type CaseStudyHeroProps =
  SliceComponentProps<Content.CaseStudyHeroSlice>;

// SVG path for logo
const logoPath = "M34.2811 6.17671H42V0H33.3012L21 12.3052L8.69879 0H0V6.17671H7.71887C11.6426 6.17671 14.8233 9.35743 14.8233 13.2811V28.7189C14.8233 32.6426 11.6426 35.8233 7.71887 35.8233H0V42H8.69879L21 29.6988L33.3012 42H42V35.8233H34.2811C30.3574 35.8233 27.1767 32.6426 27.1767 28.7189V13.2811C27.1767 9.35743 30.3574 6.17671 34.2811 6.17671Z";

// Image paths
const imgChatGptImage = "/images/6c7c028e74db5ea2c485a653344802bd08faf5a5.png";
const imgReportInteractif = "/images/6478d52c5db017fb5e4c6a867bd0123e67f6bc69.png";
const imgScreenshot = "/images/67b9bbfe06c9bbfdd83967f7ba2e655e69ba1480.png";

/**
 * Component for "CaseStudyHero" Slices.
 * Based on exact Figma export
 */
const CaseStudyHero: FC<CaseStudyHeroProps> = ({ slice }) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="bg-[#202020] relative w-full h-[982px] overflow-hidden"
    >
      {/* Background decorative image - mix-blend-lighten */}
      <div className="absolute left-0 mix-blend-lighten w-[712px] h-[712px] top-[131px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none w-full h-full top-0" src={imgChatGptImage} />
        </div>
      </div>

      {/* Logo centered */}
      <div className="absolute contents left-[calc(50%+0.5px)] top-[48px] translate-x-[-50%]">
        <div className="absolute h-[42px] left-[43.72%] right-[53.51%] top-[52px]">
          <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42 42">
            <path d={logoPath} fill="#EC0606" />
          </svg>
        </div>
        <div className="absolute flex flex-col font-frama h-[50px] justify-center leading-[0] left-[719px] not-italic text-[40.2px] text-white top-[73px] tracking-[-2.01px] translate-y-[-50%] w-[133px]">
          <p className="leading-[normal]">{(slice.primary as any).logo_text || "Freeda."}</p>
        </div>
      </div>

      {/* Report image (grayscale) - extends beyond left edge */}
      <div className="absolute h-[674px] left-[calc(50%-678.53px)] pointer-events-none rounded-[10px] top-[232px] translate-x-[-50%] w-[1138.935px]">
        <img
          alt=""
          className="absolute inset-0 max-w-none object-center object-cover rounded-[10px] w-full h-full grayscale"
          src={imgReportInteractif}
        />
        <div aria-hidden="true" className="absolute border-8 border-[rgba(0,0,0,0.02)] border-solid inset-[-8px] rounded-[18px]" />
      </div>

      {/* Screenshot - stairs image */}
      <div className="absolute h-[553px] left-[377px] rounded-[10px] top-[292px] w-[407px]">
        <img
          alt=""
          className="absolute inset-0 max-w-none object-center object-cover pointer-events-none rounded-[10px] w-full h-full"
          src={imgScreenshot}
        />
      </div>

      {/* Main Content - RIGHT side, vertically centered */}
      <div className="absolute content-stretch flex flex-col gap-[29px] items-start left-[852px] top-1/2 translate-y-[-50%] w-[523px]">
        {/* Uses cases badge */}
        <div className="bg-[#555] content-stretch flex gap-[10px] items-center justify-center overflow-clip px-[16px] py-[7px] relative rounded-[5px] shrink-0">
          <div className="relative shrink-0 w-[8px] h-[8px]">
            <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
              <circle cx="4" cy="4" fill="#F02C2C" r="4" />
            </svg>
          </div>
          <p className="font-mono leading-[1.2] not-italic relative shrink-0 text-[18px] text-nowrap text-white">Uses cases</p>
        </div>

        {/* Text content */}
        <div className="content-stretch flex flex-col gap-[21px] h-[265px] items-start leading-[0] not-italic relative shrink-0 w-full">
          {/* Title - Trap SemiBold 64px */}
          <div className="flex flex-col font-trap h-[139px] justify-center leading-[1.1] relative shrink-0 text-[64px] text-white tracking-[-1.6px] w-full font-semibold">
            <h1 className="block mb-0">Real use. </h1>
            <h1 className="block">Real impact.</h1>
          </div>

          {/* Description - Inter 24px, 65% white */}
          <div className="flex flex-col font-inter font-normal justify-center relative shrink-0 text-[24px] text-[rgba(255,255,255,0.65)] tracking-[-0.12px] w-full">
            <p className="leading-[1.45]">
              {(slice.primary as any).description || "Freeda is not used in theory. It is applied on real projects, under real regulatory and operational constraints."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudyHero;
