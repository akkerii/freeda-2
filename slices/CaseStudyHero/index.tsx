import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import Navigation from "@/components/Navigation";

const svgPaths = {
  p8198700: "M34.2811 6.17671H42V0H33.3012L21 12.3052L8.69879 0H0V6.17671H7.71887C11.6426 6.17671 14.8233 9.35743 14.8233 13.2811V28.7189C14.8233 32.6426 11.6426 35.8233 7.71887 35.8233H0V42H8.69879L21 29.6988L33.3012 42H42V35.8233H34.2811C30.3574 35.8233 27.1767 32.6426 27.1767 28.7189V13.2811C27.1767 9.35743 30.3574 6.17671 34.2811 6.17671Z",
};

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
    <div className="bg-[#202020] relative w-full min-h-[600px] md:min-h-[800px] lg:h-[977px] overflow-hidden" data-name="Hero">
      {/* Navigation */}
      <Navigation theme="dark" />

      {/* Background decorative images - hidden on mobile */}
      <div className="hidden lg:block absolute left-0 mix-blend-lighten w-[500px] h-[500px] xl:w-[712px] xl:h-[712px] top-[131px]" data-name="ChatGPT Image 2 déc. 2025, 16_50_59 2">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src="/images/6c7c028e74db5ea2c485a653344802bd08faf5a5.png" />
        </div>
      </div>

      {/* Report images - responsive positioning */}
      <div className="hidden lg:block absolute h-[400px] lg:h-[500px] xl:h-[674px] left-1/2 pointer-events-none rounded-[10px] top-[200px] lg:top-[232px] -translate-x-1/2 w-[700px] lg:w-[900px] xl:w-[1138.935px]" data-name="Report Interactif 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover rounded-[10px] size-full" src="/images/6478d52c5db017fb5e4c6a867bd0123e67f6bc69.png" />
        <div aria-hidden="true" className="absolute border-4 lg:border-8 border-[rgba(0,0,0,0.02)] border-solid inset-[-4px] lg:inset-[-8px] rounded-[12px] lg:rounded-[18px]" />
      </div>

      <div className="hidden lg:block absolute h-[300px] lg:h-[400px] xl:h-[553px] left-[15%] xl:left-[377px] rounded-[10px] top-[250px] lg:top-[292px] w-[250px] lg:w-[320px] xl:w-[407px]" data-name="Capture d'écran 2025-12-02 à 15.27.29 2">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[10px] size-full" src="/images/67b9bbfe06c9bbfdd83967f7ba2e655e69ba1480.png" />
      </div>

      {/* Decorative line and dot - hidden on small screens */}
      <div className="hidden lg:flex absolute h-full items-center justify-center left-[40%] xl:left-[559.52px] top-0 w-0">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="h-full relative w-0">
            <div className="absolute inset-[0_-0.63px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.2593 977.217">
                <path d="M0.62965 0V977.217" stroke="url(#paint0_linear_1_38)" strokeWidth="1.2593" />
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

      <div className="hidden lg:block absolute left-[40%] xl:left-[557px] size-[5px] top-[40%] xl:top-[404.75px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.0372 5.0372">
          <circle cx="2.5186" cy="2.5186" fill="#EC0606" r="2.5186" />
        </svg>
      </div>

      <div className="hidden lg:flex absolute flex-col font-mono justify-center leading-[0] left-[41%] xl:left-[579.67px] not-italic text-[#ec0606] text-[16px] xl:text-[20px] top-[40%] xl:top-[406px] tracking-[-1px] -translate-y-1/2 uppercase">
        <p className="leading-[normal]">1345</p>
      </div>

      {/* Text content - responsive */}
      <div className="absolute flex flex-col gap-[20px] md:gap-[29px] items-start px-5 md:px-10 lg:px-0 lg:left-[60%] xl:left-[852px] top-1/2 -translate-y-1/2 w-full lg:w-[450px] xl:w-[523px]">
        <div className="bg-[#555] flex gap-[10px] items-center justify-center px-[16px] py-[7px] rounded-[5px]">
          <div className="relative shrink-0 size-[8px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
              <circle cx="4" cy="4" fill="#F02C2C" r="4" />
            </svg>
          </div>
          <p className="font-mono leading-[1.2] text-[16px] md:text-[18px] text-nowrap text-white">Uses cases</p>
        </div>

        <div className="flex flex-col gap-[16px] md:gap-[21px] items-start w-full">
          <div className="flex flex-col font-heading leading-[1.1] text-[36px] md:text-[48px] lg:text-[56px] xl:text-[64px] text-white tracking-[-1.6px] w-full">
            <h1 className="mb-0">{`Real use. `}</h1>
            <h1>Real impact.</h1>
          </div>

          <div className="font-sans font-normal text-[18px] md:text-[20px] lg:text-[22px] xl:text-[24px] text-white/65 tracking-[-0.12px] w-full">
            <p className="leading-[1.45] m-0">Freeda is not used in theory. It is applied on real projects, under real regulatory and operational constraints.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CaseStudyHero;
