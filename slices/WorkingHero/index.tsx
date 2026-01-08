import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import Navigation from "@/components/Navigation";

/**
 * Props for `WorkingHero`.
 */
export type WorkingHeroProps = SliceComponentProps<Content.WorkingHeroSlice>;

/**
 * Component for "WorkingHero" Slices.
 */
const WorkingHero: FC<WorkingHeroProps> = ({ slice }) => {
  return (
    <div className="relative w-full h-[982px]" data-name="Hero">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/working-with-freeda.mp4" type="video/mp4" />
      </video>

      {/* Navigation */}
      <Navigation theme="light" />

      {/* Dark Content Box - Bottom Right */}
      <div className="absolute bg-[#202020] h-[537px] left-[948px] overflow-clip rounded-br-[10px] rounded-tl-[10px] top-[445px] w-[564px]">
        <div className="absolute content-stretch flex flex-col gap-[32px] items-start leading-[0] left-1/2 not-italic top-[calc(50%+0.5px)] translate-x-[-50%] translate-y-[-50%] w-[432px]">
          {/* Title */}
          <div className="flex flex-col font-trap font-semibold justify-center leading-[1.1] relative shrink-0 text-[64px] text-white tracking-[-1.6px] w-full">
            <h1 className="block mb-0">{`Working `}</h1>
            <h1 className="block">with Freeda</h1>
          </div>

          {/* Description */}
          <div className="flex flex-col font-sans font-normal justify-center relative shrink-0 text-[24px] text-white/65 tracking-[-0.12px] w-full">
            <p className="leading-[1.45]">Freeda is designed for teams dealing with complex projects, multiple stakeholders and regulatory constraints. We don't just deliver analyses. We help structure how risk is managed at the design stage.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkingHero;
