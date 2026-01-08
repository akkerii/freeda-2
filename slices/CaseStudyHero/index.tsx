import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import Navigation from "@/components/Navigation";

/**
 * Props for `CaseStudyHero`.
 */
export type CaseStudyHeroProps =
  SliceComponentProps<Content.CaseStudyHeroSlice>;

/**
 * Component for "CaseStudyHero" Slices.
 */
const CaseStudyHero: FC<CaseStudyHeroProps> = ({ slice }) => {
  return (
    <div className="bg-[#202020] relative w-full h-[982px] overflow-hidden" data-name="Hero">
      {/* Navigation */}
      <Navigation theme="dark" />

      {/* Background floor plan image */}
      <div className="absolute left-[116px] mix-blend-lighten size-[712px] top-[141px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src="/images/6c7c028e74db5ea2c485a653344802bd08faf5a5.png" />
        </div>
      </div>

      {/* Large grayscale screenshot - positioned to the left */}
      <div className="absolute h-[648px] left-[calc(50%-951.5px)] pointer-events-none rounded-[10px] top-[213px] translate-x-[-50%] w-[1229px]">
        <div className="absolute inset-0 overflow-hidden rounded-[10px]">
          <img alt="" className="absolute h-full left-0 max-w-none top-0 w-[100.16%] grayscale" src="/images/7cb822792a81c85b92c6b0dfcca5d9d03cf0a990.png" />
        </div>
        <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.02)] border-solid inset-[-2px] rounded-[12px]" />
      </div>

      {/* Small color screenshot - foreground */}
      <div className="absolute h-[553px] left-[342px] overflow-clip rounded-[10px] top-[260px] w-[407px]">
        <div className="absolute h-[566px] left-[-196px] top-[-13px] w-[799px]">
          <img alt="" className="absolute inset-0 max-w-none object-center object-cover pointer-events-none size-full" src="/images/1464d2a6761181a16640ae6b4d5125ddc1739c02.png" />
        </div>
      </div>

      {/* Red vertical line with gradient */}
      <div className="absolute flex h-[982px] items-center justify-center left-[559.52px] top-0 w-0">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="h-[982px] relative w-0">
            <div className="absolute inset-[0_-0.63px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.2593 982">
                <path d="M0.62965 0V982" stroke="url(#paint0_linear_case_study)" strokeWidth="1.2593" />
                <defs>
                  <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_case_study" x1="1.11405" x2="1.11405" y1="114.734" y2="953.479">
                    <stop stopColor="#EC0606" />
                    <stop offset="1" stopColor="white" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Red dot on line */}
      <div className="absolute left-[557px] size-[5.037px] top-[404.75px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.0372 5.0372">
          <circle cx="2.5186" cy="2.5186" fill="#EC0606" r="2.5186" />
        </svg>
      </div>

      {/* 1345 text */}
      <div className="absolute flex flex-col font-mono justify-center leading-[0] left-[579.67px] not-italic text-[#ec0606] text-[20px] top-[406px] tracking-[-1px] -translate-y-1/2 uppercase">
        <p className="leading-[normal]">1345</p>
      </div>

      {/* Text content - vertically centered */}
      <div className="absolute content-stretch flex flex-col gap-[25px] items-start left-[852px] top-1/2 -translate-y-1/2 w-[523px]">
        {/* Badge */}
        <div className="bg-[#555] content-stretch flex gap-[10px] items-center justify-center overflow-clip px-[16px] py-[7px] relative rounded-[5px] shrink-0">
          <div className="relative shrink-0 size-[8px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
              <circle cx="4" cy="4" fill="#F02C2C" r="4" />
            </svg>
          </div>
          <p className="font-mono leading-[1.2] not-italic relative shrink-0 text-[18px] text-nowrap text-white">Cases Study</p>
        </div>

        {/* Title */}
        <div className="flex flex-col font-trap font-semibold justify-center leading-[1.1] min-w-full not-italic relative shrink-0 text-[64px] text-white w-[min-content]">
          <h1 className="block mb-0">{`Built for `}</h1>
          <h1 className="block">real cases</h1>
        </div>

        {/* Description */}
        <div className="flex flex-col font-inter font-normal justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[24px] text-white tracking-[-0.12px] w-[min-content]">
          <p className="leading-[1.45]">Freeda is not used in theory. It is applied on real projects, under real regulatory and operational constraints.</p>
        </div>
      </div>
    </div>
  );
}

export default CaseStudyHero;
