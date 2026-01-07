import type { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage, PrismicNextLink } from "@prismicio/next";
import Image from "next/image";

export type WorkingWithFreedaProps =
  SliceComponentProps<Content.WorkingWithFreedaSlice>;

const WorkingWithFreeda = ({ slice }: WorkingWithFreedaProps) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="wwf-section relative w-full h-[700px] sm:h-[800px] md:h-[900px] xl:h-[982px] overflow-hidden"
    >
      {/* Background Image */}
      <div className="wwf-bg absolute inset-0 z-0">
        {slice.primary.background_image?.url ? (
          <PrismicNextImage
            field={slice.primary.background_image}
            fill
            className="wwf-bg-image object-cover"
            priority
            fallbackAlt=""
          />
        ) : (
          <Image
            src="/images/working-with-freeda-bg.png"
            alt=""
            fill
            className="wwf-bg-image object-cover"
            priority
          />
        )}
      </div>

      {/* Dark Content Card - on the right, full height */}
      <div
        className="wwf-card absolute right-0 top-0 bottom-0 w-full sm:w-[400px] lg:w-[564px] bg-[#1A1A1A] z-10 flex items-center"
        style={{ borderRadius: "10px 0 10px 0" }}
      >
        <div className="wwf-card-content flex flex-col gap-8 px-6 sm:px-10 lg:px-[66px] py-10 lg:py-0 w-full lg:max-w-[432px]">
          {/* Title */}
          <h2 className="wwf-title font-heading text-[36px] sm:text-[48px] lg:text-[64px] font-semibold text-white leading-[110%] tracking-[-1.6px] whitespace-pre-line">
            {slice.primary.title || "Working with\nFreeda"}
          </h2>

          {/* Description */}
          <p className="wwf-description font-sans text-[16px] sm:text-[20px] lg:text-[24px] font-normal text-white/65 leading-[145%] tracking-[-0.12px]">
            {slice.primary.description ||
              "Freeda is designed for teams dealing with complex projects, multiple stakeholders and regulatory constraints. We don't just deliver analyses. We help structure how risk is managed at the design stage."}
          </p>

          {/* Button */}
          {slice.primary.button_text && (
            <PrismicNextLink
              field={slice.primary.button_link}
              className="wwf-button inline-flex items-center justify-center px-6 py-3 bg-[#F02C2C] rounded-[9px] font-mono text-[18px] font-bold text-white w-fit hover:bg-[#d02525] transition-colors"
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
