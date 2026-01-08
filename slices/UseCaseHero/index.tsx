import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import Navigation from "@/components/Navigation";

const svgPaths = {
  p8198700: "M34.2811 6.17671H42V0H33.3012L21 12.3052L8.69879 0H0V6.17671H7.71887C11.6426 6.17671 14.8233 9.35743 14.8233 13.2811V28.7189C14.8233 32.6426 11.6426 35.8233 7.71887 35.8233H0V42H8.69879L21 29.6988L33.3012 42H42V35.8233H34.2811C30.3574 35.8233 27.1767 32.6426 27.1767 28.7189V13.2811C27.1767 9.35743 30.3574 6.17671 34.2811 6.17671Z",
};

/**
 * Props for `UseCaseHero`.
 */
export type UseCaseHeroProps = SliceComponentProps<Content.UseCaseHeroSlice>;

/**
 * Component for "UseCaseHero" Slices.
 */
const UseCaseHero: FC<UseCaseHeroProps> = ({ slice }) => {
  return (
    <div className="bg-[#202020] relative w-full" data-name="Hero">
      {/* Navigation */}
      <Navigation theme="dark" />

      {/* Desktop layout (xl+) - absolute positioning */}
      <div className="hidden xl:block h-[977px]">
        {/* Background decorative image */}
        <div className="absolute left-0 mix-blend-lighten w-[712px] h-[712px] top-[131px] grayscale" data-name="ChatGPT Image">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute left-0 max-w-none size-full top-0" src="/images/6c7c028e74db5ea2c485a653344802bd08faf5a5.png" />
          </div>
        </div>

        {/* Images wrapper - both images scale together as one unit */}
        <div className="absolute left-[-200px] top-[232px] w-[984px] h-[674px] origin-top-left scale-[0.85] min-[1400px]:scale-[0.95] min-[1500px]:scale-100 min-[1600px]:scale-105 min-[1800px]:scale-110">
          {/* Report image - back */}
          <div className="absolute h-[674px] left-0 top-0 pointer-events-none rounded-[10px] w-[784px] grayscale" data-name="Report Interactif 1">
            <img alt="" className="absolute inset-0 max-w-none object-center object-cover rounded-[10px] size-full" src="/images/6478d52c5db017fb5e4c6a867bd0123e67f6bc69.png" />
            <div aria-hidden="true" className="absolute border-8 border-[rgba(0,0,0,0.02)] border-solid inset-[-8px] rounded-[18px]" />
          </div>

          {/* Screenshot overlay - front, fixed position relative to back */}
          <div className="absolute h-[553px] left-[577px] rounded-[10px] top-[60px] w-[407px] grayscale" data-name="Screenshot">
            <img alt="" className="absolute inset-0 max-w-none object-center object-cover pointer-events-none rounded-[10px] size-full" src="/images/67b9bbfe06c9bbfdd83967f7ba2e655e69ba1480.png" />
          </div>
        </div>

        {/* Vertical gradient line */}
        <div className="absolute flex h-full items-center justify-center left-[38%] top-0 w-0">
          <div className="flex-none rotate-[180deg] scale-y-[-100%]">
            <div className="h-[977.217px] relative w-0">
              <div className="absolute inset-[0_-0.63px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.2593 977.217">
                  <path d="M0.62965 0V977.217" id="Vector 7" stroke="url(#paint0_linear_1_38)" strokeWidth="1.2593" />
                  <defs>
                    <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_38" x1="1.11405" x2="1.11405" y1="114.734" y2="953.479">
                      <stop stopColor="#EC0606" />
                      <stop offset="1" stopColor="white" stopOpacity="0.1" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Red dot */}
        <div className="absolute left-[calc(38%-3px)] size-[5.037px] top-[404.75px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.0372 5.0372">
            <circle cx="2.5186" cy="2.5186" fill="#EC0606" r="2.5186" />
          </svg>
        </div>

        {/* Code number */}
        <div className="absolute flex flex-col font-mono justify-center leading-[0] left-[calc(38%+20px)] not-italic text-[#ec0606] text-[20px] top-[406px] tracking-[-1px] -translate-y-1/2 uppercase">
          <p className="leading-[normal]">1345</p>
        </div>

        {/* Text content */}
        <div className="absolute content-stretch flex flex-col gap-[16px] items-start right-[12%] top-1/2 -translate-y-1/2 w-[40%] max-w-[523px]">
          <div className="bg-[#555] content-stretch flex gap-[10px] items-center justify-center overflow-clip px-[16px] py-[7px] relative rounded-[5px] shrink-0">
            <div className="relative shrink-0 size-[8px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
                <circle cx="4" cy="4" fill="#F02C2C" r="4" />
              </svg>
            </div>
            <p className="font-mono leading-[1.2] not-italic relative shrink-0 text-[18px] text-nowrap text-white">Uses cases</p>
          </div>
          <div className="content-stretch flex flex-col gap-[21px] items-start leading-[0] not-italic relative shrink-0 w-full">
            <div className="flex flex-col font-trap font-semibold justify-center leading-[1.1] relative shrink-0 text-[64px] text-white w-full">
              <h1 className="block mb-0">{`Real use. `}</h1>
              <h1 className="block">Real impact.</h1>
            </div>
            <div className="flex flex-col font-sans font-normal justify-center relative shrink-0 text-[24px] text-white/65 tracking-[-0.12px] w-full">
              <p className="leading-[1.45] m-0">Freeda is not used in theory. It is applied on real projects, under real regulatory and operational constraints.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tablet/Mobile layout (below xl) - stacked vertical layout */}
      <div className="xl:hidden flex flex-col min-h-screen">
        {/* Images section */}
        <div className="relative w-full h-[400px] sm:h-[450px] md:h-[500px] lg:h-[550px] mt-[80px]">
          {/* Background decorative image */}
          <div className="absolute left-0 mix-blend-lighten w-[60%] max-w-[400px] aspect-square top-0 grayscale hidden md:block">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute left-0 max-w-none size-full top-0" src="/images/6c7c028e74db5ea2c485a653344802bd08faf5a5.png" />
            </div>
          </div>

          {/* Report image */}
          <div className="absolute h-[85%] left-[5%] pointer-events-none rounded-[10px] top-[10%] w-[70%] sm:w-[65%] md:w-[60%] grayscale">
            <img alt="" className="absolute inset-0 max-w-none object-center object-cover rounded-[10px] size-full" src="/images/6478d52c5db017fb5e4c6a867bd0123e67f6bc69.png" />
            <div aria-hidden="true" className="absolute border-4 border-[rgba(0,0,0,0.02)] border-solid inset-[-4px] rounded-[14px]" />
          </div>

          {/* Screenshot overlay */}
          <div className="absolute h-[70%] left-[25%] sm:left-[30%] md:left-[35%] rounded-[10px] top-[20%] w-[45%] sm:w-[40%] md:w-[35%] grayscale hidden sm:block">
            <img alt="" className="absolute inset-0 max-w-none object-center object-cover pointer-events-none rounded-[10px] size-full" src="/images/67b9bbfe06c9bbfdd83967f7ba2e655e69ba1480.png" />
          </div>
        </div>

        {/* Text content */}
        <div className="flex flex-col gap-[16px] items-start px-5 sm:px-8 md:px-12 lg:px-16 py-10 sm:py-12 md:py-16 w-full">
          <div className="bg-[#555] flex gap-[10px] items-center justify-center overflow-clip px-[12px] py-[6px] rounded-[5px]">
            <div className="size-[6px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
                <circle cx="4" cy="4" fill="#F02C2C" r="4" />
              </svg>
            </div>
            <p className="font-mono leading-[1.2] text-[14px] sm:text-[16px] text-nowrap text-white">Uses cases</p>
          </div>
          <div className="flex flex-col gap-[16px] items-start w-full">
            <div className="flex flex-col font-heading leading-[1.1] text-[36px] sm:text-[44px] md:text-[52px] lg:text-[56px] text-white tracking-[-1px] w-full">
              <h1 className="block mb-0">{`Real use. `}</h1>
              <h1 className="block">Real impact.</h1>
            </div>
            <div className="flex flex-col font-sans font-normal text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] text-white/65 tracking-[-0.12px] w-full max-w-[600px]">
              <p className="leading-[1.45] m-0">Freeda is not used in theory. It is applied on real projects, under real regulatory and operational constraints.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UseCaseHero;
