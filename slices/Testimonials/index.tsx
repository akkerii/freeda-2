"use client";

import { useState } from "react";
import type { Content } from "@prismicio/client";
import { isFilled } from "@prismicio/client";
import { SliceComponentProps, PrismicRichText } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

export type TestimonialsProps = SliceComponentProps<Content.TestimonialsSlice>;

const Testimonials = ({ slice }: TestimonialsProps) => {
  // Track which testimonial is selected (0 = first card by default)
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  // Get the active testimonial data
  const items = (slice.items || []) as any[];
  const primary = slice.primary as any;

  // Get active testimonial - ensure we have items and valid index
  const activeItem = items[selectedIndex];
  const activeTestimonial = activeItem
    ? {
        logo: activeItem.company_logo,
        quote: activeItem.quote,
        authorImage: activeItem.author_image,
        authorName: activeItem.author_name,
        authorTitle: activeItem.author_title,
        videoUrl: activeItem.video_url,
      }
    : {
        logo: primary.featured_logo,
        quote: primary.featured_quote,
        authorImage: primary.author_image,
        authorName: primary.author_name,
        authorTitle: primary.author_title,
        videoUrl: null,
      };

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-white py-12 md:py-16"
    >
      <div className="max-w-[1432px] mx-auto px-5 md:px-6">
        {/* Title */}
        {primary.title && (
          <h2 className="font-trap text-3xl md:text-[38px] font-semibold leading-[1.16] text-black text-center mb-10 md:mb-14">
            {primary.title}
          </h2>
        )}

        {/* Layout Container */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-start justify-center">
          {/* Main Featured Testimonial - Left */}
          <article className="relative w-full lg:w-[343px] h-auto lg:h-[427px] bg-[#F2F2F2] rounded-[10px] p-8 flex flex-col gap-4 shrink-0">
            {/* Company Logo */}
            {isFilled.image(activeTestimonial.logo) && (
              <div className="h-[31px] w-full max-w-[153px]">
                <PrismicNextImage
                  field={activeTestimonial.logo}
                  className="h-full w-auto object-contain object-left"
                  fallbackAlt=""
                />
              </div>
            )}

            {/* Quote */}
            {isFilled.richText(activeTestimonial.quote) && (
              <div className="font-inter text-base text-black leading-[1.45] [&_p]:m-0 [&_p]:before:content-['\\201C'] [&_p]:before:text-[36px] [&_p]:before:leading-none">
                <PrismicRichText field={activeTestimonial.quote} />
              </div>
            )}

            {/* Author Info */}
            <div className="flex flex-col gap-3 mt-auto">
              {/* Author Image */}
              {isFilled.image(activeTestimonial.authorImage) && (
                <div className="w-[49px] h-[49px] rounded-full overflow-hidden">
                  <PrismicNextImage
                    field={activeTestimonial.authorImage}
                    className="w-full h-full object-cover"
                    fallbackAlt=""
                  />
                </div>
              )}

              {/* Author Name and Title */}
              {activeTestimonial.authorName && (
                <p className="font-trap text-base font-semibold uppercase text-black m-0">
                  {activeTestimonial.authorName}
                  {activeTestimonial.authorTitle && ` - ${activeTestimonial.authorTitle}`}
                </p>
              )}
            </div>
          </article>

          {/* Center Card - Video or Image */}
          <article className="relative w-full lg:w-[706px] h-[200px] lg:h-[426px] bg-[#F2F2F2] rounded-[10px] overflow-hidden shrink-0">
            {/* Red Triangle Accent */}
            <svg
              className="absolute right-0 top-0 w-[100px] h-[100px] z-10"
              viewBox="0 0 100 100"
              fill="none"
              preserveAspectRatio="none"
            >
              <path d="M100 0L100 100L0 0L100 0Z" fill="#F02C2C" />
            </svg>

            {/* Video or Placeholder */}
            {isFilled.link(activeTestimonial.videoUrl) ? (
              <div className="absolute inset-0">
                <video
                  src={activeTestimonial.videoUrl.url}
                  className="w-full h-full object-cover"
                  controls
                  preload="metadata"
                />
              </div>
            ) : (
              /* Placeholder with Play Icon */
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-20 h-20 text-[#F02C2C]" viewBox="0 0 100 100" fill="currentColor">
                  <polygon points="30,20 30,80 80,50" />
                </svg>
              </div>
            )}

            {/* Company Logo */}
            {isFilled.image(activeTestimonial.logo) && (
              <div className="absolute right-[5%] bottom-8 h-[31px] w-[153px] z-10">
                <PrismicNextImage
                  field={activeTestimonial.logo}
                  className="h-full w-auto object-contain object-right"
                  fallbackAlt=""
                />
              </div>
            )}
          </article>

          {/* Side Cards - Right Column - Clickable */}
          <div className="flex flex-col gap-6 w-full lg:w-[343px] shrink-0">
            {/* First Card - Featured */}
            <button
              onClick={() => setSelectedIndex(0)}
              className={`relative h-[101px] rounded-[10px] p-8 flex items-center justify-start transition-all cursor-pointer hover:bg-[#E0E0E0] ${
                selectedIndex === 0 ? "bg-[#E0E0E0]" : "bg-[#EDEDED]"
              }`}
            >
              {/* Company Logo */}
              {items[0] && isFilled.image(items[0].company_logo) && (
                <div className="h-[48px] w-[110px]">
                  <PrismicNextImage
                    field={items[0].company_logo}
                    className="h-full w-auto object-contain object-left"
                    fallbackAlt=""
                  />
                </div>
              )}

              {/* Red Dot */}
              <div className="absolute right-[29px] top-[15px] w-[17px] h-[17px]">
                <svg className="block size-full" fill="none" viewBox="0 0 17 17">
                  <circle cx="8.5" cy="8.5" fill="#F02C2C" r="8.5" />
                </svg>
              </div>

              {/* Coming Soon Text */}
              {items[0]?.is_coming_soon && (
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 translate-x-[38px]">
                  <p className="font-inter text-[13px] text-black/30 leading-[1.45] tracking-[-0.065px] text-center m-0">
                    coming soon
                  </p>
                </div>
              )}
            </button>

            {/* Other Testimonial Cards */}
            {items.slice(1).map((item: any, idx: number) => {
              const index = idx + 1;
              return (
              <button
                key={index}
                onClick={() => setSelectedIndex(index)}
                className={`relative h-[101px] rounded-[10px] p-8 flex items-center justify-start transition-all cursor-pointer hover:bg-[#E0E0E0] ${
                  selectedIndex === index ? "bg-[#E0E0E0]" : "bg-[#EDEDED]"
                }`}
              >
                {/* Company Logo */}
                {isFilled.image(item.company_logo) && (
                  <div className="h-[48px] w-[110px]">
                    <PrismicNextImage
                      field={item.company_logo}
                      className="h-full w-auto object-contain object-left"
                      fallbackAlt=""
                    />
                  </div>
                )}

                {/* Red Dot */}
                <div className="absolute right-[29px] top-[15px] w-[17px] h-[17px]">
                  <svg className="block size-full" fill="none" viewBox="0 0 17 17">
                    <circle cx="8.5" cy="8.5" fill="#F02C2C" r="8.5" />
                  </svg>
                </div>

                {/* Coming Soon Text */}
                {item.is_coming_soon && (
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 translate-x-[38px]">
                    <p className="font-inter text-[13px] text-black/30 leading-[1.45] tracking-[-0.065px] text-center m-0">
                      coming soon
                    </p>
                  </div>
                )}
              </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
