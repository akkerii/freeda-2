import type { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";

export type WorkingHeroProps = SliceComponentProps<Content.WorkingHeroSlice>;

const WorkingHero = ({ slice }: WorkingHeroProps) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative w-full min-h-[600px] md:min-h-[700px] lg:min-h-[850px] overflow-hidden bg-[#202020]"
    >
      {/* Main Container - Two Column Layout */}
      <div className="max-w-[1512px] mx-auto h-full flex flex-col lg:flex-row">
        {/* Left: Video Section */}
        <div className="relative w-full lg:w-1/2 h-[300px] sm:h-[350px] md:h-[400px] lg:h-auto lg:min-h-[850px]">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/videos/working-with-freeda.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Right: Dark Content Box */}
        <div className="w-full lg:w-1/2 bg-[#202020] flex items-center">
          <div className="flex flex-col gap-6 md:gap-8 lg:gap-10 items-start px-6 sm:px-10 md:px-14 lg:px-[80px] py-12 md:py-16 lg:py-20 w-full">
            {/* Title */}
            <div className="flex flex-col font-trap font-semibold leading-[1.1] text-[36px] sm:text-[44px] md:text-[52px] lg:text-[64px] text-white tracking-[-1.6px]">
              <h1 className="block mb-0">Working</h1>
              <h1 className="block">with Freeda</h1>
            </div>

            {/* Description */}
            <p className="font-inter font-normal text-[16px] sm:text-[18px] md:text-[20px] lg:text-[24px] text-white/65 leading-[1.45] max-w-[500px]">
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
