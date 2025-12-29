// @ts-nocheck
import { PrismicNextImage } from "@prismicio/next";

type WorkingHeroProps = {
  slice: {
    slice_type: string;
    variation: string;
    id: string;
    primary: {
      logo_text?: string;
      title?: string;
      description?: string;
      button_text?: string;
      button_link?: { url?: string };
      hero_image_1?: { url?: string; alt?: string };
      hero_image_2?: { url?: string; alt?: string };
    };
  };
};

const WorkingHero = ({ slice }: WorkingHeroProps) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="w-full min-h-screen bg-[#202020] relative overflow-hidden"
    >
      {/* Red Gradient Lines - Desktop only */}
      <div className="hidden xl:block absolute left-[34.8%] top-0 w-[1.26px] h-[977px] bg-gradient-to-b from-[#EC0606] to-white/10" />
      <div className="hidden xl:block absolute left-[41.7%] top-[5px] w-[1.26px] h-[977px] bg-gradient-to-b from-[#EC0606] to-white/10" />

      {/* Red Dots with Labels - Desktop only */}
      <div className="hidden xl:flex absolute left-[34.5%] top-[40%] items-center gap-4">
        <div className="w-[5px] h-[5px] rounded-full bg-[#EC0606]" />
        <span className="font-mono text-xl text-[#EC0606] tracking-[-1px] uppercase">
          123OO
        </span>
      </div>
      <div className="hidden xl:flex absolute left-[41.3%] top-[72%] items-center gap-4">
        <div className="w-[5px] h-[5px] rounded-full bg-[#EC0606]" />
        <span className="font-mono text-xl text-[#EC0606] tracking-[-1px] uppercase">
          123OO
        </span>
      </div>

      {/* Header Row */}
      <div className="relative z-10 flex items-center justify-between px-5 md:px-10 py-8 md:py-12">
        {/* Left: Nav Links */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-8">
          {[
            { text: "Use Cases", url: "/use-cases" },
            { text: "Working with Freeda", url: "/working-with-freeda" },
            { text: "Resources", url: "/resources" },
          ].map((link) => (
            <a
              key={link.text}
              href={link.url}
              className="font-mono text-sm lg:text-base font-normal text-white no-underline hover:opacity-70 transition-opacity"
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
          <span className="text-2xl md:text-3xl lg:text-[40px] font-normal tracking-[-2px] text-white whitespace-nowrap">
            {slice.primary.logo_text || "Freeda."}
          </span>
        </a>

        {/* Right: Secondary Button */}
        <a
          href={slice.primary.button_link?.url || "#"}
          className="hidden sm:flex items-center justify-center px-4 py-3 bg-transparent border-2 border-white/15 rounded-[9px] font-mono text-sm lg:text-base font-normal text-white no-underline hover:bg-white/10 transition-colors ml-auto"
        >
          {slice.primary.button_text || "Another button"}
        </a>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col lg:flex-row items-start gap-8 lg:gap-16 px-5 md:px-10 mt-8 md:mt-16 lg:mt-24">
        {/* Left Side - Images */}
        <div className="relative w-full lg:w-[60%] aspect-[930/609]">
          {/* Hero Image 1 (left, smaller) */}
          {slice.primary.hero_image_2?.url && (
            <div className="absolute left-0 md:left-[10%] top-[12%] w-[55%] md:w-[50%] h-[78%] rounded-[10px] overflow-hidden">
              <PrismicNextImage
                field={slice.primary.hero_image_2 as any}
                className="w-full h-full object-cover"
                fallbackAlt=""
              />
            </div>
          )}

          {/* Hero Image 2 (right, taller) */}
          {slice.primary.hero_image_1?.url && (
            <div className="absolute left-[35%] md:left-[43%] top-0 w-[55%] md:w-[43%] h-full rounded-[10px] overflow-hidden shadow-lg">
              <PrismicNextImage
                field={slice.primary.hero_image_1 as any}
                className="w-full h-full object-cover"
                fallbackAlt=""
              />
            </div>
          )}
        </div>

        {/* Right Side - Text Content */}
        <div className="w-full lg:w-[40%] lg:max-w-[524px] flex flex-col gap-8 md:gap-12 lg:mt-8">
          {/* Title */}
          <h1 className="font-trap text-3xl sm:text-4xl md:text-5xl lg:text-[64px] font-semibold leading-[1.1] tracking-[-1.6px] text-white m-0 whitespace-pre-line">
            {slice.primary.title || "Working \nwith Freeda"}
          </h1>

          {/* Description */}
          <p className="font-inter text-base sm:text-lg md:text-xl lg:text-2xl font-normal leading-[1.45] tracking-[-0.12px] text-white/65 m-0">
            {slice.primary.description ||
              "Freeda is designed for teams dealing with complex projects, multiple stakeholders and regulatory constraints. We don't just deliver analyses. We help structure how risk is managed at the design stage."}
          </p>
        </div>
      </div>
    </section>
  );
};

export default WorkingHero;
