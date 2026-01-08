import type { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";

export type WorkingHeroProps = SliceComponentProps<Content.WorkingHeroSlice>;

const WorkingHero = ({ slice }: WorkingHeroProps) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative w-full h-[500px] sm:h-[600px] md:h-[700px] lg:h-[850px] overflow-hidden bg-[#202020]"
    >
      {/* Video Background - covers full container, positioned to show lower part */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover object-[center_70%] lg:object-[center_60%]"
      >
        <source src="/videos/working-with-freeda.mp4" type="video/mp4" />
      </video>

      {/* Dark Content Box - Bottom Right Corner */}
      <div className="absolute bg-[#202020] h-full sm:h-[400px] md:h-[450px] lg:h-[500px] right-0 bottom-0 left-0 sm:left-auto overflow-clip sm:rounded-tl-[10px] w-full sm:w-[350px] md:w-[450px] lg:w-[564px]">
        <div className="flex flex-col gap-6 md:gap-8 items-start px-6 sm:px-8 md:px-10 lg:px-[66px] justify-center h-full w-full">
          {/* Title */}
          <div className="flex flex-col font-trap font-semibold justify-center leading-[1.1] relative shrink-0 text-[36px] sm:text-[44px] md:text-[52px] lg:text-[64px] text-white tracking-[-1.6px] w-full">
            <h1 className="block mb-0">{`Working `}</h1>
            <h1 className="block">with Freeda</h1>
          </div>

          {/* Description */}
          <div className="flex flex-col font-sans font-normal justify-center relative shrink-0 text-[16px] sm:text-[18px] md:text-[20px] lg:text-[24px] text-white/65 tracking-[-0.12px] w-full">
            <p className="leading-[1.45]">
              {slice.primary.description ||
                "Freeda is designed for teams dealing with complex projects, multiple stakeholders and regulatory constraints. We don't just deliver analyses. We help structure how risk is managed at the design stage."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkingHero;
