import type { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";

export type WorkingWithFreedaProps =
  SliceComponentProps<Content.WorkingWithFreedaSlice>;

const WorkingWithFreeda = ({ slice }: WorkingWithFreedaProps) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative w-full h-[550px] sm:h-[650px] md:h-[750px] lg:h-[850px] overflow-hidden bg-white"
    >
      {/* Background Image - stops before white space */}
      <div className="absolute left-0 top-0 bottom-0 right-[150px] sm:right-[200px] md:right-[300px] lg:right-[400px] xl:right-[500px]">
        {slice.primary.background_image?.url ? (
          <img
            src={slice.primary.background_image.url}
            alt={slice.primary.background_image.alt || ""}
            className="w-full h-full object-cover"
          />
        ) : (
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/videos/working-with-freeda.mp4" type="video/mp4" />
          </video>
        )}
      </div>

      {/* Dark Content Box - Overlapping on Right */}
      <div className="absolute right-[50px] sm:right-[100px] md:right-[150px] lg:right-[200px] xl:right-[250px] top-0 bottom-0 w-[calc(100%-50px)] sm:w-[400px] md:w-[520px] lg:w-[650px] xl:w-[700px] bg-[#202020] h-full rounded-[10px]">
        <div className="flex flex-col gap-6 sm:gap-8 md:gap-10 lg:gap-12 items-start justify-center h-full w-full py-10 sm:py-12 px-6 sm:px-10 md:px-14 lg:px-[80px] xl:px-[100px]">
          {/* Title */}
          <h2 className="font-trap font-semibold leading-[110%] text-[32px] sm:text-[40px] md:text-[50px] lg:text-[58px] xl:text-[64px] text-white m-0">
            Working{" "}
            <br />
            with Freeda
          </h2>

          {/* Description */}
          <p className="font-inter font-normal text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] xl:text-[24px] text-white/65 leading-[150%] m-0 max-w-[500px]">
            {slice.primary.description ||
              "Freeda is designed for teams dealing with complex projects, multiple stakeholders and regulatory constraints. We don't just deliver analyses. We help structure how risk is managed at the design stage."}
          </p>

          {/* CTA Button */}
          {slice.primary.button_text && (
            <PrismicNextLink
              field={slice.primary.button_link}
              className="inline-flex items-center justify-center px-5 py-3 md:px-6 md:py-4 bg-[#F02C2C] rounded-[9px] font-mono text-[14px] sm:text-[16px] md:text-[18px] leading-[110%] text-white no-underline hover:opacity-90 transition-opacity"
            >
              {slice.primary.button_text}
            </PrismicNextLink>
          )}
        </div>
      </div>
    </section>
  );
};

export default WorkingWithFreeda;
