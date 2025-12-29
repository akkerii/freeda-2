// @ts-nocheck
import { PrismicNextImage } from "@prismicio/next";

interface UseCaseCard {
  image?: { url: string; alt?: string };
  title: string;
  application_label: string;
  application_text: string;
  documents_label: string;
  documents_text: string;
  is_featured?: boolean;
}

interface UseCaseCardsProps {
  slice: {
    slice_type: string;
    variation: string;
    primary: {
      section_title?: string;
      button_text?: string;
      button_link?: { url: string };
    };
    items: UseCaseCard[];
  };
}

// Card Component - Figma specs: featured 524x698, regular 343x456, gap 32px between image/text, 16px between title/desc
const UseCaseCardComponent = ({ card, isFeatured }: { card: UseCaseCard; isFeatured?: boolean }) => (
  <div className={`flex flex-col gap-6 md:gap-8 w-full shrink-0 ${isFeatured ? 'lg:col-span-1' : ''}`}>
    {/* Image Container */}
    <div
      className={`w-full ${isFeatured ? 'h-[350px] sm:h-[500px] md:h-[698px]' : 'h-[280px] sm:h-[350px] md:h-[456px]'} rounded-[10px] overflow-hidden bg-[#202020] relative`}
    >
      {card.image?.url ? (
        <PrismicNextImage
          field={card.image as any}
          className="w-full h-full object-cover"
          fallbackAlt=""
        />
      ) : (
        <div className="w-full h-full bg-[#202020]" />
      )}

      {/* Featured card corner overlay - Figma: 161x150px, #F2F2F2, rounded-tr */}
      {isFeatured && (
        <div className="absolute left-0 bottom-0 w-[100px] md:w-[161px] h-[100px] md:h-[150px] bg-[#F2F2F2] rounded-tr-[10px]" />
      )}
    </div>

    {/* Text Content - gap 16px between title and description */}
    <div className="flex flex-col gap-3 md:gap-4">
      {/* Title - Trap SemiBold 24px, line-height 120% */}
      <h3 className="font-trap text-lg sm:text-xl md:text-2xl font-semibold leading-[1.2] text-black m-0">
        {card.title}
      </h3>

      {/* Description - Inter 18px, opacity 55%, bold labels */}
      <div className="font-inter text-sm sm:text-base md:text-lg font-normal leading-[1.21] text-black/55">
        <p className="m-0">
          <strong className="font-bold text-black/55">{card.application_label}</strong>{" "}
          {card.application_text}
        </p>
        {card.documents_label && card.documents_text && (
          <p className="m-0 mt-4">
            <strong className="font-bold text-black/55">{card.documents_label}</strong>{" "}
            {card.documents_text}
          </p>
        )}
      </div>
    </div>
  </div>
);

const UseCaseCards = ({ slice }: UseCaseCardsProps) => {
  // Split items into rows (3 per row for first row, remaining for second)
  // Figma: Row 1 has featured card on left, Row 2 has featured card on right
  const firstRow = slice.items.slice(0, 3);
  const secondRow = slice.items.slice(3, 6);

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="w-full bg-white py-16 md:py-24 lg:py-[120px]"
    >
      {/* Container - Figma: 1250px max-width, vertical gap 40px between rows */}
      <div className="w-full max-w-[1250px] mx-auto px-5 md:px-10 flex flex-col gap-8 md:gap-10">
        {/* Section Title - Figma: Trap SemiBold 64px, mixed case styling */}
        <h2 className="font-trap text-3xl sm:text-4xl md:text-5xl lg:text-[64px] font-semibold leading-[1.1] text-black m-0">
          <span className="uppercase">A</span>
          <span className="lowercase">pplications</span>
          {" / "}
          <span className="uppercase">U</span>
          <span className="lowercase">se cases</span>
        </h2>

        {/* First Row of Cards - Figma: horizontal gap 20px */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-start">
          {firstRow.map((card, index) => (
            <UseCaseCardComponent
              key={index}
              card={card}
              isFeatured={card.is_featured || index === 0}
            />
          ))}
        </div>

        {/* Second Row of Cards - Figma: horizontal gap 20px, featured on right (last item) */}
        {secondRow.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-start">
            {secondRow.map((card, index) => (
              <UseCaseCardComponent
                key={index}
                card={card}
                isFeatured={card.is_featured || index === secondRow.length - 1}
              />
            ))}
          </div>
        )}

        {/* More Use Cases Button - Figma: centered, border 2px black/15, rounded 9px */}
        {slice.primary.button_text && (
          <div className="flex justify-center mt-6 md:mt-10">
            <a
              href={slice.primary.button_link?.url || "#"}
              className="flex items-center justify-center px-4 py-3 border-2 border-black/15 rounded-[9px] font-mono text-base md:text-lg font-normal text-black no-underline bg-transparent hover:bg-black/5 transition-colors"
            >
              {slice.primary.button_text}
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default UseCaseCards;
