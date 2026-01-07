import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { SliceComponentProps, PrismicRichText } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

/**
 * Props for `CaseStudyDetails`.
 */
export type CaseStudyDetailsProps =
  SliceComponentProps<Content.CaseStudyDetailsSlice>;

/**
 * Component for "CaseStudyDetails" Slices.
 * Alternating image/text sections for case study details
 */
const CaseStudyDetails: FC<CaseStudyDetailsProps> = ({ slice }) => {
  const primary = slice.primary as any;
  const sections = primary.sections || [];

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="w-full bg-white py-16 md:py-20"
    >
      <div className="content-stretch flex flex-col gap-[72px] items-center relative w-full px-5">
        {/* Title Section */}
        <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full max-w-[1087px]">
          {/* Section Title */}
          {isFilled.richText(primary.section_title) && (
            <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
              <div className="flex flex-col font-trap font-semibold justify-center leading-[1.1] not-italic relative shrink-0 text-[50px] text-black text-center tracking-[-1.25px] max-w-[1064px]">
                <PrismicRichText
                  field={primary.section_title}
                  components={{
                    heading1: ({ children }) => (
                      <h1 className="block mb-0">{children}</h1>
                    ),
                  }}
                />
              </div>
            </div>
          )}

          {/* Section Description */}
          {isFilled.richText(primary.section_description) && (
            <div className="flex flex-col font-inter font-normal justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-[rgba(0,0,0,0.65)] text-center tracking-[-0.09px] max-w-[705px]">
              <PrismicRichText
                field={primary.section_description}
                components={{
                  paragraph: ({ children }) => (
                    <p className="leading-[1.45] m-0">{children}</p>
                  ),
                }}
              />
            </div>
          )}
        </div>

        {/* Content Sections - Alternating layout */}
        {sections.map((section: any, index: number) => {
          const isImageLeft = section.image_position === "left";

          return (
            <div
              key={index}
              className="content-stretch flex flex-col lg:flex-row h-auto lg:h-[560px] items-center justify-between gap-10 lg:gap-0 relative shrink-0 w-full max-w-[1200px]"
            >
              {/* Image Container */}
              <div
                className={`h-[400px] lg:h-[560px] overflow-clip relative rounded-[10px] shrink-0 w-full lg:w-[523px] ${
                  isImageLeft ? "order-1" : "order-1 lg:order-2"
                }`}
              >
                {isFilled.image(section.image) ? (
                  <PrismicNextImage
                    field={section.image}
                    fill
                    className="object-cover rounded-[10px]"
                    fallbackAlt=""
                  />
                ) : (
                  <div
                    aria-label="Product detail"
                    className="absolute bg-[#ededed] inset-0 rounded-[10px]"
                  />
                )}
              </div>

              {/* Text Container */}
              <div
                className={`content-stretch flex flex-col items-start relative shrink-0 w-full lg:w-[614px] ${
                  isImageLeft ? "order-2" : "order-2 lg:order-1"
                }`}
              >
                <div className="content-stretch flex flex-col gap-[24px] items-start leading-[0] not-italic relative shrink-0 w-full">
                  {/* Section Heading */}
                  {isFilled.richText(section.heading) && (
                    <div className="flex flex-col font-trap font-semibold justify-center leading-[1.2] relative shrink-0 text-[36px] text-black w-full">
                      <PrismicRichText
                        field={section.heading}
                        components={{
                          heading2: ({ children }) => (
                            <h2 className="block mb-0">{children}</h2>
                          ),
                        }}
                      />
                    </div>
                  )}

                  {/* Body Text */}
                  {isFilled.richText(section.body_text) && (
                    <div className="flex flex-col font-inter font-normal justify-center leading-[normal] relative shrink-0 text-[24px] text-[rgba(0,0,0,0.55)] tracking-[-0.12px] w-full">
                      <PrismicRichText
                        field={section.body_text}
                        components={{
                          paragraph: ({ children }) => (
                            <p className="mb-0 not-italic">{children}</p>
                          ),
                          strong: ({ children }) => (
                            <span className="font-inter font-bold">
                              {children}
                            </span>
                          ),
                          em: ({ children }) => (
                            <span className="font-inter italic">{children}</span>
                          ),
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default CaseStudyDetails;
