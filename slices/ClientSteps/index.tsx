import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps, PrismicRichText } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

/**
 * Props for `ClientSteps`.
 */
export type ClientStepsProps = SliceComponentProps<Content.ClientStepsSlice>;

/**
 * Component for "ClientSteps" Slices.
 */
const ClientSteps: FC<ClientStepsProps> = ({ slice }) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="bg-white flex flex-col gap-[40px] items-center w-full px-[64px] py-[60px]"
    >
      {/* Header */}
      <div className="flex flex-col gap-[40px] items-center w-full max-w-[1250px]">
        {/* Title */}
        {slice.primary.title && (
          <h2 className="font-heading text-[64px] font-semibold leading-[1.1] tracking-[-1.28px] text-[#202020] text-center w-full m-0">
            {slice.primary.title}
          </h2>
        )}

        {/* Subtitle */}
        {slice.primary.subtitle && (
          <div className="font-sans text-[24px] font-normal leading-[145%] tracking-[-0.12px] text-[#202020] text-center max-w-[886px] [&_strong]:font-semibold [&_p]:m-0">
            <PrismicRichText field={slice.primary.subtitle} />
          </div>
        )}
      </div>

      {/* Steps - Staggered Layout */}
      <div className="relative w-full max-w-[1432px]" style={{ minHeight: "323px" }}>
        {slice.primary.steps.map((item, index) => {
          // Calculate staggered offsets for diagonal pattern
          const offsets = [
            { left: "0px", top: "0px" },      // Step 1: top-left
            { left: "452px", top: "114px" },  // Step 2: middle
            { left: "818px", top: "229px" }   // Step 3: bottom-right
          ];
          const offset = offsets[index] || offsets[0];

          return (
            <div
              key={index}
              className="absolute flex gap-[24px] items-center"
              style={{ left: offset.left, top: offset.top }}
            >
              {/* Icon (already has red circular background) */}
              {item.icon?.url && (
                <PrismicNextImage
                  field={item.icon}
                  className="w-[94px] h-[94px] shrink-0"
                  fallbackAlt=""
                />
              )}

              {/* Grey Card */}
              <div className="bg-black/5 rounded-[10px] p-[32px]">
                <h5 className="font-heading text-[24px] font-semibold leading-[1.2] tracking-[-0.48px] text-black m-0">
                  {item.step_text}
                </h5>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ClientSteps;
