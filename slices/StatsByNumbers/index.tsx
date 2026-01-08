import type { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";

export type StatsByNumbersProps = SliceComponentProps<Content.StatsByNumbersSlice>;

const StatsByNumbers = ({ slice }: StatsByNumbersProps) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="bg-[#F2F2F2] w-full py-16 md:py-20 lg:py-24"
    >
      <div className="max-w-[1250px] mx-auto px-5 md:px-10">
        {/* Title */}
        {slice.primary.title && (
          <h2 className="font-trap text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-semibold leading-[110%] text-black text-center mb-12 md:mb-16">
            {slice.primary.title}
          </h2>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-10">
          {slice.items.map((item, index) => (
            <article
              key={index}
              className="flex flex-col items-center text-center gap-4"
            >
              {/* Stat Value - Large Red Number */}
              {item.stat_value && (
                <span className="font-trap text-5xl sm:text-6xl md:text-7xl lg:text-[80px] font-semibold leading-[1] text-[#F02C2C] tracking-[-2px]">
                  {item.stat_value}
                </span>
              )}

              {/* Stat Label */}
              {item.stat_label && (
                <h3 className="font-trap text-xl md:text-2xl font-semibold leading-[120%] text-black">
                  {item.stat_label}
                </h3>
              )}

              {/* Stat Description */}
              {item.stat_description && (
                <p className="font-inter text-base md:text-lg text-black/55 leading-[145%] max-w-[300px]">
                  {item.stat_description}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsByNumbers;
