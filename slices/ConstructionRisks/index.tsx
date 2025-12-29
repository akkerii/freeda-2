// @ts-nocheck
import { PrismicNextImage } from "@prismicio/next";

interface ConstructionRisksProps {
  slice: {
    slice_type: string;
    variation: string;
    primary: {
      title?: string;
      description?: string;
      cards_image?: { url: string; alt?: string; dimensions?: { width: number; height: number } };
    };
  };
}

const ConstructionRisks = ({ slice }: ConstructionRisksProps) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="w-full bg-white pt-12 md:pt-20"
    >
      <div className="max-w-[1250px] mx-auto px-5 md:px-10 flex flex-col items-center gap-5 md:gap-7">
        {/* Title - Figma: Trap SemiBold 56px, centered */}
        <h2 className="font-trap text-2xl sm:text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.1] text-black text-center m-0 whitespace-pre-line">
          {slice.primary.title || "Construction risks \ndon't exist in isolation."}
        </h2>

        {/* Description - Figma: Inter Regular 18px, opacity 65%, max-width 705px */}
        <p className="font-inter text-sm sm:text-base md:text-lg text-black/65 leading-[1.45] tracking-[-0.09px] text-center m-0 max-w-[705px]">
          {slice.primary.description ||
            "They emerge from documents, coordination gaps and regulatory complexity. Freeda helps teams address these challenges by analysing technical documents — individually and across sets."}
        </p>

        {/* Feature Cards Image */}
        {slice.primary.cards_image?.url && (
          <div className="w-full pt-6 md:pt-8 pb-16 md:pb-24 lg:pb-[120px] px-0 sm:px-8 md:px-16">
            <PrismicNextImage
              field={slice.primary.cards_image as any}
              className="w-full h-auto"
              fallbackAlt=""
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default ConstructionRisks;
