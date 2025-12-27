import type { LogoCloudSlice } from "@/prismicio-types";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

export type LogoCloudProps = SliceComponentProps<LogoCloudSlice>;

const LogoCloud = ({ slice }: LogoCloudProps) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="bg-white py-10 md:py-16 overflow-hidden"
    >
      {slice.primary.title && (
        <p className="font-inter text-center text-base md:text-xl text-black/55 tracking-[-0.1px] leading-[1.45] mb-8 md:mb-10 px-5">
          {slice.primary.title}
        </p>
      )}

      {/* Marquee - Infinite horizontal scroll */}
      <div className="relative w-full overflow-hidden">
        <div className="flex animate-marquee hover:pause">
          {/* First set of logos */}
          <div className="flex items-center gap-10 md:gap-[72px] shrink-0 pr-10 md:pr-[72px]">
            {slice.items.map((item, index) => (
              <div key={`first-${index}`} className="shrink-0 flex items-center justify-center h-[60px] md:h-[100px]">
                {item.logo?.url && (
                  <PrismicNextImage
                    field={item.logo}
                    className="h-10 md:h-[60px] w-auto object-contain grayscale opacity-80"
                    fallbackAlt=""
                  />
                )}
              </div>
            ))}
          </div>
          {/* Duplicate set for seamless loop */}
          <div className="flex items-center gap-10 md:gap-[72px] shrink-0 pr-10 md:pr-[72px]">
            {slice.items.map((item, index) => (
              <div key={`second-${index}`} className="shrink-0 flex items-center justify-center h-[60px] md:h-[100px]">
                {item.logo?.url && (
                  <PrismicNextImage
                    field={item.logo}
                    className="h-10 md:h-[60px] w-auto object-contain grayscale opacity-80"
                    fallbackAlt=""
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoCloud;
