import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";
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
  const imageLeft = slice.primary.image_left;
  const imageCenter = slice.primary.image_center;
  const imageRight = slice.primary.image_right;

  return (
    <div className="bg-[#202020] relative size-full" data-name="Hero">
      {/* Navigation */}
      <Navigation />
      {(imageLeft?.url || isFilled.image(imageLeft)) && (
        <div className="absolute left-0 mix-blend-lighten size-[712px] top-[131px]" data-name="ChatGPT Image 2 déc. 2025, 16_50_59 2">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {imageLeft?.url && typeof imageLeft.url === 'string' ? (
              <img src={imageLeft.url} alt="" className="absolute left-0 max-w-none size-full top-0" />
            ) : (
              <PrismicNextImage field={imageLeft} alt="" className="absolute left-0 max-w-none size-full top-0" fallbackAlt="" />
            )}
          </div>
        </div>
      )}
      <div className="absolute contents left-[calc(50%+0.5px)] top-[48px] translate-x-[-50%]">
        <div className="absolute h-[42px] left-[43.72%] right-[53.51%] top-[52px]" data-name="Layer 1">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42 42">
            <g id="Layer 1">
              <path d={svgPaths.p8198700} fill="var(--fill-0, #EC0606)" id="shape013" />
            </g>
          </svg>
        </div>
        <div className="absolute flex flex-col font-['PP_Frama:Regular',sans-serif] h-[50px] justify-center leading-[0] left-[719px] not-italic text-[40.2px] text-white top-[73px] tracking-[-2.01px] translate-y-[-50%] w-[133px]">
          <p className="leading-[normal]">Freeda.</p>
        </div>
      </div>
      {(imageCenter?.url || isFilled.image(imageCenter)) && (
        <div className="absolute h-[674px] left-[calc(50%-678.53px)] pointer-events-none rounded-[10px] top-[232px] translate-x-[-50%] w-[1138.935px]" data-name="Report Interactif 1">
          {imageCenter?.url && typeof imageCenter.url === 'string' ? (
            <img src={imageCenter.url} alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover rounded-[10px] size-full" />
          ) : (
            <PrismicNextImage field={imageCenter} alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover rounded-[10px] size-full" fallbackAlt="" />
          )}
          <div aria-hidden="true" className="absolute border-8 border-[rgba(0,0,0,0.02)] border-solid inset-[-8px] rounded-[18px]" />
        </div>
      )}
      {(imageRight?.url || isFilled.image(imageRight)) && (
        <div className="absolute h-[553px] left-[377px] rounded-[10px] top-[292px] w-[407px]" data-name="Capture d'écran 2025-12-02 à 15.27.29 2">
          {imageRight?.url && typeof imageRight.url === 'string' ? (
            <img src={imageRight.url} alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[10px] size-full" />
          ) : (
            <PrismicNextImage field={imageRight} alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[10px] size-full" fallbackAlt="" />
          )}
        </div>
      )}
      <div className="absolute flex h-[977.217px] items-center justify-center left-[559.52px] top-0 w-0">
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
      <div className="absolute left-[557px] size-[5.037px] top-[404.75px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.0372 5.0372">
          <circle cx="2.5186" cy="2.5186" fill="var(--fill-0, #EC0606)" id="Ellipse 3" r="2.5186" />
        </svg>
      </div>
      <div className="absolute flex flex-col font-['Space_Mono:Regular',sans-serif] h-[20.149px] justify-center leading-[0] left-[579.67px] not-italic text-[#ec0606] text-[20px] top-[406px] tracking-[-1px] translate-y-[-50%] uppercase w-[60.446px]">
        <p className="leading-[normal]">
          {slice.primary.counter_number || "1345"}
        </p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[29px] items-start left-[852px] top-1/2 translate-y-[-50%] w-[523px]">
        <div className="bg-[#555] content-stretch flex gap-[10px] items-center justify-center overflow-clip px-[16px] py-[7px] relative rounded-[5px] shrink-0">
          <div className="relative shrink-0 size-[8px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
              <circle cx="4" cy="4" fill="var(--fill-0, #F02C2C)" id="Ellipse 15" r="4" />
            </svg>
          </div>
          <p className="font-['Space_Mono:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[18px] text-nowrap text-white">
            {slice.primary.badge_text || "Uses cases"}
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[21px] h-[265px] items-start leading-[0] not-italic relative shrink-0 w-full">
          <div className="flex flex-col font-['Trap:Semi_Bold',sans-serif] h-[139px] justify-center leading-[1.1] relative shrink-0 text-[64px] text-white tracking-[-1.6px] w-full">
            {(Array.isArray(slice.primary.heading) && slice.primary.heading[0]?.text) ? (
              <h1 className="block">{slice.primary.heading[0].text}</h1>
            ) : (
              <>
                <h1 className="block mb-0">{`Real use. `}</h1>
                <h1 className="block">Real impact.</h1>
              </>
            )}
          </div>
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[24px] text-[rgba(255,255,255,0.65)] tracking-[-0.12px] w-full">
            <p className="leading-[1.45]">
              {(Array.isArray(slice.primary.description) && slice.primary.description[0]?.text)
                ? slice.primary.description[0].text
                : "Freeda is not used in theory. It is applied on real projects, under real regulatory and operational constraints."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UseCaseHero;
