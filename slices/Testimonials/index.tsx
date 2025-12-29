// @ts-nocheck
import type { TestimonialsSlice } from "@/prismicio-types";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

export type TestimonialsProps = SliceComponentProps<TestimonialsSlice>;

const Testimonials = ({ slice }: TestimonialsProps) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="bg-white py-10 md:py-14"
    >
      <div className="max-w-[1432px] mx-auto px-5 md:px-10">
        {/* Title */}
        {slice.primary.title && (
          <h2 className="text-2xl sm:text-3xl md:text-[38px] font-semibold leading-[1.15] capitalize text-black text-center mb-10 md:mb-16 lg:mb-20">
            {slice.primary.title}
          </h2>
        )}

        {/* Testimonials Grid */}
        <div className="flex flex-col lg:flex-row gap-5">
          {/* Quote Card */}
          <div className="w-full lg:w-[343px] lg:shrink-0 min-h-[300px] lg:min-h-[427px] bg-[#F2F2F2] rounded-[10px] p-6 sm:p-8 lg:p-[33px_33px_49px] flex flex-col justify-center items-center gap-6 lg:gap-8">
            {slice.items[0]?.company_logo?.url && (
              <div className="h-[31px]">
                <PrismicNextImage
                  field={slice.items[0].company_logo}
                  className="h-full w-auto max-w-[153px] object-contain"
                  fallbackAlt=""
                />
              </div>
            )}
            {slice.items[0]?.quote && (
              <div className="text-sm sm:text-base text-black leading-normal [&_p]:m-0">
                <PrismicRichText field={slice.items[0].quote} />
              </div>
            )}
          </div>

          {/* Video Card */}
          <div className="w-full lg:w-[706px] lg:shrink-0 h-[300px] sm:h-[350px] lg:h-[426px] bg-[#F2F2F2] rounded-[10px] relative overflow-hidden">
            {/* Play Button */}
            <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 border-t-[18.5px] border-t-transparent border-b-[18.5px] border-b-transparent border-l-[32px] border-l-[#F02C2C] cursor-pointer hover:scale-110 transition-transform" />

            {/* Author */}
            {slice.items[1]?.author_name && (
              <p className="absolute bottom-5 sm:bottom-[30px] left-5 sm:left-[30px] text-sm sm:text-lg uppercase text-black m-0">
                {slice.items[1].author_name}
              </p>
            )}

            {/* Company Logo */}
            {slice.items[1]?.company_logo?.url && (
              <div className="absolute bottom-5 sm:bottom-[30px] right-5 sm:right-[30px]">
                <PrismicNextImage
                  field={slice.items[1].company_logo}
                  className="h-6 sm:h-[31px] w-auto max-w-[120px] sm:max-w-[153px] object-contain"
                  fallbackAlt=""
                />
              </div>
            )}
          </div>

          {/* Coming Soon Cards */}
          <div className="flex flex-row lg:flex-col gap-5 flex-wrap justify-center lg:justify-start">
            {[2, 3].map((index) => (
              <div
                key={index}
                className="w-full sm:w-[calc(50%-10px)] lg:w-[343px] h-[101px] bg-[#EDEDED] rounded-[10px] relative p-6 sm:p-8 flex items-center shrink-0"
              >
                {slice.items[index]?.company_logo?.url && (
                  <PrismicNextImage
                    field={slice.items[index].company_logo}
                    className="h-9 sm:h-12 w-auto max-w-[110px] object-contain"
                    fallbackAlt=""
                  />
                )}
                <div className="absolute top-[15px] right-[17px] w-[17px] h-[17px] rounded-full bg-[#F02C2C]" />
                <span className="absolute bottom-[18px] right-5 sm:right-[29px] text-xs sm:text-[13px] text-black/30">
                  coming soon
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
