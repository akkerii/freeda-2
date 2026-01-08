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
        <p className="font-trap text-center text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-semibold text-black/55 tracking-[-0.02em] leading-[110%] mb-8 md:mb-10 px-5">
          {slice.primary.title}
        </p>
      )}

      {/* Marquee - Infinite horizontal scroll */}
      <div className="relative w-full overflow-hidden">
        <div className="flex animate-marquee hover:pause">
          {/* Repeat logo sets multiple times to ensure full width coverage */}
          {[0, 1, 2, 3].map((setIndex) => (
            <div key={`set-${setIndex}`} className="flex items-center gap-12 md:gap-[72px] shrink-0 pr-12 md:pr-[72px]">
              {slice.items.map((item, index) => (
                <div key={`${setIndex}-${index}`} className="shrink-0 flex items-center justify-center">
                  {item.logo?.url && (
                    <PrismicNextImage
                      field={item.logo}
                      className="h-[60px] md:h-[100px] w-auto object-contain grayscale opacity-80"
                      fallbackAlt=""
                    />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoCloud;
