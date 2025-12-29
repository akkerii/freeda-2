// @ts-nocheck
import { PrismicNextImage } from "@prismicio/next";

interface UseCaseHeroProps {
  slice: {
    slice_type: string;
    variation: string;
    primary: {
      logo_icon?: { url: string; alt?: string };
      logo_text?: string;
      nav_links?: { text: string; url: string }[];
      heading?: string;
      description?: string;
      primary_button_text?: string;
      primary_button_link?: { url: string };
      secondary_button_text?: string;
      secondary_button_link?: { url: string };
      hero_image_1?: { url: string; alt?: string; dimensions?: { width: number; height: number } };
      hero_image_2?: { url: string; alt?: string; dimensions?: { width: number; height: number } };
    };
  };
}

const UseCaseHero = ({ slice }: UseCaseHeroProps) => {
  const navLinks = [
    { text: "Use Cases", url: "/use-cases" },
    { text: "Working with Freeda", url: "/working-with-freeda" },
    { text: "Resources", url: "/resources" },
  ];

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative w-full min-h-screen bg-[#EDEDED] overflow-hidden"
    >
      {/* Decorative Lines - Desktop only - positioned above images */}
      {/* First line: gradient from top (red) to bottom (transparent) */}
      <div className="hidden xl:block absolute left-[34.8%] top-0 bottom-0 w-[1.26px] bg-gradient-to-b from-[#EC0606] to-white/10 z-10 pointer-events-none" />
      {/* Second line: gradient from bottom (red) to top (transparent) - inverse direction */}
      <div className="hidden xl:block absolute left-[41.7%] top-0 bottom-0 w-[1.26px] bg-gradient-to-t from-[#EC0606] to-white/10 z-10 pointer-events-none" />

      {/* Header - Full width */}
      <div className="relative z-10 flex items-center justify-between px-5 md:px-10 py-8 md:py-12">
        {/* Left: Nav Links */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-8">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              className="font-mono text-sm lg:text-base text-black no-underline hover:opacity-70 transition-opacity"
            >
              {link.text}
            </a>
          ))}
        </nav>

        {/* Center: Logo - absolutely positioned */}
        <a href="/" className="absolute left-1/2 -translate-x-1/2 flex items-center gap-3 md:gap-4 no-underline hover:opacity-80 transition-opacity">
          <svg
            width="32"
            height="32"
            viewBox="0 0 42 42"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8 md:w-10 md:h-10 shrink-0"
          >
            <path
              d="M34.2811 6.17671L42 6.17671L42 0L33.3012 0L21 12.3052L8.69879 0L0 0L0 6.17671L7.71887 6.17671C11.6426 6.17671 14.8233 9.35743 14.8233 13.2811L14.8233 28.7189C14.8233 32.6426 11.6426 35.8233 7.71887 35.8233L0 35.8233L0 42L8.69879 42L21 29.6988L33.3012 42L42 42L42 35.8233L34.2811 35.8233C30.3574 35.8233 27.1767 32.6426 27.1767 28.7189L27.1767 13.2811C27.1767 9.35743 30.3574 6.17671 34.2811 6.17671Z"
              fill="#F02C2C"
            />
          </svg>
          <span className="text-2xl md:text-3xl lg:text-[40px] font-normal tracking-[-2px] text-[#0F0F0F] whitespace-nowrap">
            {slice.primary.logo_text || "Freeda."}
          </span>
        </a>

        {/* Right: Button */}
        {slice.primary.secondary_button_text && (
          <a
            href={slice.primary.secondary_button_link?.url || "#"}
            className="hidden sm:flex items-center justify-center px-4 py-3 border-2 border-black/15 rounded-[9px] font-mono text-sm lg:text-base text-black no-underline hover:bg-black/5 transition-colors ml-auto"
          >
            {slice.primary.secondary_button_text}
          </a>
        )}
      </div>

      {/* Content Container */}
      <div className="relative w-full max-w-[1512px] mx-auto px-5 md:px-10 h-full">

        {/* Main Content - Figma calculations based on 1512px frame:
            - Background image: x=-492px, w=1139px, h=674px (grayscale, 8px border)
            - Foreground image: x=377px, w=407px, h=553px
            - Text: x=855px, w=523px
        */}

        {/* Mobile Layout */}
        <div className="flex flex-col gap-8 xl:hidden">
          {/* Images Stack */}
          <div className="relative w-full h-[350px] sm:h-[450px] md:h-[550px]">
            {slice.primary.hero_image_1?.url && (
              <div className="absolute left-0 top-0 w-full h-full rounded-[10px] overflow-hidden border-4 md:border-8 border-black/[0.02]">
                <PrismicNextImage
                  field={slice.primary.hero_image_1 as any}
                  className="w-full h-full object-cover grayscale"
                  fallbackAlt=""
                />
              </div>
            )}
            {slice.primary.hero_image_2?.url && (
              <div className="hidden sm:block absolute right-0 top-[15%] w-[50%] h-[70%] rounded-[10px] overflow-hidden">
                <PrismicNextImage
                  field={slice.primary.hero_image_2 as any}
                  className="w-full h-full object-cover"
                  fallbackAlt=""
                />
              </div>
            )}
          </div>
          {/* Text Content */}
          <div className="flex flex-col gap-6 md:gap-10">
            <h1 className="font-trap text-3xl sm:text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-1px] text-black m-0">
              {slice.primary.heading || "Use cases & Applications"}
            </h1>
            <p className="font-inter text-base sm:text-lg md:text-xl font-normal leading-[1.45] tracking-[-0.12px] text-black/65 m-0">
              {slice.primary.description ||
                "Freeda is not used in theory. It is applied on real projects, under real regulatory and operational constraints."}
            </p>
          </div>
        </div>

        {/* Desktop Layout - Figma exact positioning */}
        <div className="hidden xl:block relative w-full h-[690px]">
          {/* Background Image (grayscale) - Figma: -492px from left, 1139x674 */}
          {slice.primary.hero_image_1?.url && (
            <div
              className="absolute rounded-[10px] overflow-hidden border-8 border-black/[0.02]"
              style={{
                left: '-452px', // -492px + 40px padding
                top: '16px',
                width: '1139px',
                height: '674px',
              }}
            >
              <PrismicNextImage
                field={slice.primary.hero_image_1 as any}
                className="w-full h-full object-cover grayscale"
                fallbackAlt=""
              />
            </div>
          )}

          {/* Foreground Image - Figma: 377px from left, 407x553 */}
          {slice.primary.hero_image_2?.url && (
            <div
              className="absolute rounded-[10px] overflow-hidden"
              style={{
                left: '337px', // 377px - 40px padding
                top: '76px', // 16px + 60px offset
                width: '407px',
                height: '553px',
              }}
            >
              <PrismicNextImage
                field={slice.primary.hero_image_2 as any}
                className="w-full h-full object-cover"
                fallbackAlt=""
              />
            </div>
          )}

          {/* Text Content - Figma: 855px from left, 523px wide */}
          <div
            className="absolute flex flex-col gap-[70px]"
            style={{
              left: '815px', // 855px - 40px padding
              top: '60px',
              width: '523px',
            }}
          >
            <h1 className="font-trap text-[64px] font-semibold leading-[1.1] tracking-[-1.6px] text-black m-0">
              {slice.primary.heading || "Use cases & Applications"}
            </h1>
            <p className="font-inter text-2xl font-normal leading-[1.45] tracking-[-0.12px] text-black/65 m-0">
              {slice.primary.description ||
                "Freeda is not used in theory. It is applied on real projects, under real regulatory and operational constraints."}
            </p>
          </div>
        </div>

      </div>

      {/* Decorative Dots and Labels - Desktop only - positioned on the lines */}
      <div className="hidden xl:flex absolute left-[34.8%] top-[40%] items-center gap-4 z-10 pointer-events-none -translate-x-[2.5px]">
        <div className="w-[5px] h-[5px] rounded-full bg-[#EC0606]" />
        <span className="font-mono text-xl text-[#EC0606] tracking-[-1px] uppercase">
          123OO
        </span>
      </div>

      <div className="hidden xl:flex absolute left-[41.7%] top-[72%] items-center gap-4 z-10 pointer-events-none -translate-x-[2.5px]">
        <div className="w-[5px] h-[5px] rounded-full bg-[#EC0606]" />
        <span className="font-mono text-xl text-[#EC0606] tracking-[-1px] uppercase">
          123OO
        </span>
      </div>
    </section>
  );
};

export default UseCaseHero;
