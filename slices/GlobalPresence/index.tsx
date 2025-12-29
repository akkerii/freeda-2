// @ts-nocheck
import type { GlobalPresenceSlice } from "@/prismicio-types";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";

export type GlobalPresenceProps = SliceComponentProps<GlobalPresenceSlice>;

// World Map Component - SVG dots forming continents
const WorldMap = () => {
  // Generate dots for each continent region
  const generateDots = (
    startX: number,
    startY: number,
    rows: number,
    cols: number,
    spacing: number = 15,
    offsetPattern: boolean = true
  ) => {
    const dots = [];
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const offsetX = offsetPattern && row % 2 === 1 ? spacing / 2 : 0;
        dots.push({
          cx: startX + col * spacing + offsetX,
          cy: startY + row * spacing,
        });
      }
    }
    return dots;
  };

  // Define continent shapes with dot clusters
  const continents = {
    // North America
    northAmerica: [
      ...generateDots(80, 80, 3, 4, 15),   // Alaska
      ...generateDots(120, 60, 5, 12, 15),  // Canada
      ...generateDots(100, 130, 6, 14, 15), // USA
      ...generateDots(140, 220, 3, 6, 15),  // Mexico
    ],
    // South America
    southAmerica: [
      ...generateDots(200, 280, 3, 5, 15),
      ...generateDots(190, 320, 5, 6, 15),
      ...generateDots(200, 400, 4, 4, 15),
      ...generateDots(210, 460, 2, 2, 15),
    ],
    // Europe
    europe: [
      ...generateDots(520, 80, 3, 8, 15),
      ...generateDots(500, 120, 5, 10, 15),
      ...generateDots(510, 200, 3, 8, 15),
    ],
    // Africa
    africa: [
      ...generateDots(500, 240, 3, 8, 15),
      ...generateDots(480, 280, 6, 10, 15),
      ...generateDots(500, 370, 5, 7, 15),
      ...generateDots(520, 440, 2, 4, 15),
    ],
    // Asia
    asia: [
      ...generateDots(620, 60, 3, 18, 15),  // Russia
      ...generateDots(600, 110, 4, 20, 15), // Russia/Central Asia
      ...generateDots(680, 180, 5, 14, 15), // China/India
      ...generateDots(720, 260, 4, 10, 15), // Southeast Asia
    ],
    // Middle East
    middleEast: [
      ...generateDots(580, 200, 4, 6, 15),
      ...generateDots(600, 260, 3, 5, 15),
    ],
    // Australia
    australia: [
      ...generateDots(820, 340, 4, 8, 15),
      ...generateDots(830, 400, 3, 6, 15),
      ...generateDots(900, 420, 3, 2, 15), // New Zealand
    ],
  };

  const allDots = [
    ...continents.northAmerica,
    ...continents.southAmerica,
    ...continents.europe,
    ...continents.africa,
    ...continents.asia,
    ...continents.middleEast,
    ...continents.australia,
  ];

  return (
    <svg
      viewBox="0 0 1000 520"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid meet"
    >
      {allDots.map((dot, i) => (
        <circle
          key={i}
          cx={dot.cx}
          cy={dot.cy}
          r="3"
          fill="#D4D4D4"
        />
      ))}
    </svg>
  );
};

// Location Marker Component
const LocationMarker = ({
  left,
  top,
  hasRing = false
}: {
  left: string;
  top: string;
  hasRing?: boolean;
}) => (
  <div
    className={`absolute rounded-full bg-[#F02C2C] ${
      hasRing
        ? 'w-[17px] h-[17px] border-[3px] border-[#FF9E9E]'
        : 'w-[17px] h-[17px]'
    }`}
    style={{ left, top, transform: 'translate(-50%, -50%)' }}
  />
);

const GlobalPresence = ({ slice }: GlobalPresenceProps) => {
  // Red markers positioned on the map (percentages)
  const solidMarkers = [
    { left: '12%', top: '48%' },   // USA West
    { left: '18%', top: '52%' },   // USA East
    { left: '15%', top: '38%' },   // Canada
    { left: '55%', top: '32%' },   // Europe - UK
    { left: '57%', top: '36%' },   // Europe - France
    { left: '60%', top: '30%' },   // Europe - Germany
    { left: '68%', top: '48%' },   // Middle East
  ];

  const ringMarkers = [
    { left: '10%', top: '35%' },   // Alaska
    { left: '56%', top: '28%' },   // Europe North
    { left: '58%', top: '34%' },   // Europe Central
    { left: '59%', top: '30%' },   // Europe East
  ];

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-white w-full py-10 md:py-14 overflow-hidden"
    >
      {/* Header */}
      <div className="flex flex-col items-center gap-4 text-center mb-8 px-5">
        {slice.primary.title && (
          <h2 className="font-trap text-2xl sm:text-3xl md:text-[38px] font-semibold leading-[1.15] capitalize text-black m-0">
            {slice.primary.title}
          </h2>
        )}
        {slice.primary.subtitle && (
          <p className="font-inter text-base md:text-lg text-black/65 leading-[1.45] max-w-[343px] m-0">
            {slice.primary.subtitle}
          </p>
        )}
      </div>

      {/* Map Section */}
      <div className="relative w-full max-w-[1512px] mx-auto px-4 lg:px-0">
        <div className="relative w-full h-[400px] sm:h-[500px] lg:h-[593px]">
          {/* SVG World Map */}
          <div className="absolute inset-0 opacity-70">
            <WorldMap />
          </div>

          {/* Location Markers - Solid */}
          {solidMarkers.map((pos, i) => (
            <LocationMarker key={`solid-${i}`} left={pos.left} top={pos.top} />
          ))}

          {/* Location Markers - With Rings */}
          {ringMarkers.map((pos, i) => (
            <LocationMarker key={`ring-${i}`} left={pos.left} top={pos.top} hasRing />
          ))}

          {/* Info Card */}
          <div className="absolute left-4 sm:left-8 lg:left-[10%] top-[15%] w-[280px] sm:w-[320px] lg:w-[343px] bg-[#F2F2F2] rounded-[10px] overflow-hidden z-10">
            <div className="p-5 sm:p-6 lg:p-8 flex flex-col gap-3 lg:gap-4 relative">
              {/* Red Dot Badge */}
              <div className="absolute top-3 lg:top-4 right-3 w-[17px] h-[17px] rounded-full bg-[#F02C2C] border-[3px] border-[#FF9E9E]" />

              {slice.primary.card_title && (
                <h3 className="font-trap text-lg sm:text-xl lg:text-2xl font-semibold text-black m-0 pr-8 leading-[1.2]">
                  {slice.primary.card_title}
                </h3>
              )}
              {slice.primary.card_description && (
                <p className="font-inter text-xs sm:text-sm lg:text-base text-black leading-[1.5] m-0">
                  {slice.primary.card_description}
                </p>
              )}
              {slice.primary.card_image?.url && (
                <div className="w-[calc(100%+40px)] sm:w-[calc(100%+48px)] lg:w-[calc(100%+64px)] h-[120px] sm:h-[150px] lg:h-[178px] -mx-5 sm:-mx-6 lg:-mx-8 -mb-5 sm:-mb-6 lg:-mb-8 overflow-hidden">
                  <img
                    src={slice.primary.card_image.url}
                    alt={slice.primary.card_image.alt || ""}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>

          {/* CTA Button */}
          {slice.primary.button_text && (
            <div className="absolute left-1/2 -translate-x-1/2 bottom-[10%] lg:bottom-[15%] z-10">
              <PrismicNextLink
                field={slice.primary.button_link}
                className="inline-flex items-center justify-center h-[44px] lg:h-[50px] px-4 lg:px-6 bg-[#F02C2C] rounded-[9px] font-mono text-sm lg:text-lg text-white no-underline hover:bg-[#d92626] transition-colors whitespace-nowrap"
              >
                {slice.primary.button_text}
              </PrismicNextLink>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default GlobalPresence;
