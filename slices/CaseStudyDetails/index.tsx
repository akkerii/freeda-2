import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

/**
 * Props for `CaseStudyDetails`.
 */
export type CaseStudyDetailsProps =
  SliceComponentProps<Content.CaseStudyDetailsSlice>;

// Fallback steps data
const fallbackSteps = [
  {
    step_number: "01",
    step_title: "Upload documents",
    step_description: "Upload architectural plans, technical notices, and regulations for analysis.",
    step_tags: "Plans PDF, Technical notices, Regulations",
  },
  {
    step_number: "02",
    step_title: "AI-powered analysis",
    step_description: "Freeda analyzes documents and cross-references them with accessibility standards.",
    step_tags: "PMR standards, Cross-referencing, Automated checks",
  },
  {
    step_number: "03",
    step_title: "Expert validation",
    step_description: "Human experts review and validate the AI findings for accuracy.",
    step_tags: "Expert review, Quality assurance, Validation",
  },
  {
    step_number: "04",
    step_title: "Actionable report",
    step_description: "Receive a structured report with clear recommendations and next steps.",
    step_tags: "Structured report, Recommendations, Action items",
  },
];

/**
 * Component for "CaseStudyDetails" Slices.
 */
const CaseStudyDetails: FC<CaseStudyDetailsProps> = ({ slice }) => {
  const steps = (slice.primary.steps && slice.primary.steps.length > 0)
    ? slice.primary.steps
    : fallbackSteps;

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="w-full bg-[#F2F2F2] py-16 md:py-24"
    >
      <div className="max-w-[1512px] mx-auto px-5 md:px-10 lg:px-14">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-trap text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.1] tracking-[-1.6px] text-black mb-4">
            {slice.primary.case_study_title || "Accessibility (PMR)"}
          </h2>
          <p className="font-inter text-base md:text-lg lg:text-xl text-black/65 max-w-[800px] mx-auto">
            {slice.primary.case_study_subtitle || "Detecting accessibility non-compliances before permits or construction"}
          </p>
        </div>

        {/* Hero Image */}
        <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px] rounded-[10px] overflow-hidden mb-12 md:mb-16">
          {slice.primary.hero_image?.url ? (
            <PrismicNextImage
              field={slice.primary.hero_image}
              className="w-full h-full object-cover grayscale"
              fallbackAlt=""
            />
          ) : (
            <img
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&h=600&fit=crop"
              alt="Case Study"
              className="w-full h-full object-cover grayscale"
            />
          )}
        </div>

        {/* Process Steps */}
        <div className="space-y-8 md:space-y-12">
          {steps.map((step: any, index: number) => {
            const tags = Array.isArray(step.step_tags)
              ? step.step_tags
              : typeof step.step_tags === 'string'
                ? step.step_tags.split(',').map((tag: string) => tag.trim())
                : [];

            return (
              <div
                key={index}
                className="flex flex-col md:flex-row gap-6 md:gap-12 p-6 md:p-8 bg-white rounded-[10px] shadow-sm"
              >
                {/* Step Number */}
                <div className="flex-shrink-0">
                  <div className="w-[60px] h-[60px] md:w-[80px] md:h-[80px] bg-[#202020] rounded-[10px] flex items-center justify-center">
                    <span className="font-mono text-xl md:text-2xl font-bold text-white">
                      {step.step_number || `0${index + 1}`}
                    </span>
                  </div>
                </div>

                {/* Step Content */}
                <div className="flex-1">
                  <h3 className="font-trap text-xl md:text-2xl lg:text-[28px] font-semibold text-black leading-[1.2] tracking-[-0.5px] mb-3">
                    {step.step_title || `Step ${index + 1}`}
                  </h3>
                  <p className="font-inter text-sm md:text-base text-black/65 leading-[145%] mb-4">
                    {step.step_description || "Step description"}
                  </p>

                  {/* Tags */}
                  {tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {tags.map((tag: string, tagIndex: number) => (
                        <span
                          key={tagIndex}
                          className="inline-flex items-center px-3 py-1.5 bg-[#F02C2C]/10 text-[#F02C2C] rounded-full font-mono text-xs md:text-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-12 md:mt-16 text-center">
          <a
            href="#demo"
            className="inline-flex items-center justify-center h-[50px] px-6 bg-[#F02C2C] rounded-[9px] font-mono text-base md:text-lg xl:text-[18px] leading-[145%] text-white no-underline hover:bg-[#d92626] transition-colors"
          >
            Discuss a similar project
          </a>
        </div>
      </div>
    </section>
  );
};

export default CaseStudyDetails;
