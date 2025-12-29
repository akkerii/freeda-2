// @ts-nocheck
import { PrismicNextImage } from "@prismicio/next";

type ProjectHeroProps = {
  slice: {
    slice_type: string;
    variation: string;
    id: string;
    primary: {
      logo_text?: string;
      project_title?: string;
      button_text?: string;
      button_link?: { url?: string };
      hero_image_1?: { url?: string; alt?: string };
      hero_image_2?: { url?: string; alt?: string };
    };
  };
};

const ProjectHero = ({ slice }: ProjectHeroProps) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="w-full min-h-screen bg-white relative overflow-hidden"
    >
      {/* Navigation */}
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
              className="font-mono text-sm lg:text-base font-normal text-black no-underline hover:opacity-70 transition-opacity"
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
          <span className="text-2xl md:text-3xl lg:text-[40px] font-normal tracking-[-2px] text-[#0E0E0E] whitespace-nowrap">
            {slice.primary.logo_text || "Freeda."}
          </span>
        </a>

        {/* Right: Button */}
        <a
          href={slice.primary.button_link?.url || "#"}
          className="hidden sm:flex items-center justify-center px-4 py-3 bg-transparent border-2 border-black/15 rounded-[9px] font-mono text-sm lg:text-base font-normal text-black no-underline hover:bg-black/5 transition-colors ml-auto"
        >
          {slice.primary.button_text || "Another button"}
        </a>
      </div>

      {/* Project Title */}
      <h1 className="relative z-[5] text-center px-5 mt-8 md:mt-16 font-trap text-3xl sm:text-4xl md:text-5xl lg:text-[64px] font-semibold leading-[1.1] tracking-[-1.6px] text-black m-0">
        {slice.primary.project_title || "Project Title"}
      </h1>

      {/* Hero Images Container */}
      <div className="relative w-full max-w-[977px] mx-auto mt-12 md:mt-20 px-5 md:px-10 aspect-[977/656]">
        {/* Background Image (larger) */}
        {slice.primary.hero_image_1?.url && (
          <div className="absolute right-0 top-0 w-[60%] md:w-[54%] h-full rounded-[10px] overflow-hidden">
            <PrismicNextImage
              field={slice.primary.hero_image_1 as any}
              className="w-full h-full object-cover"
              fallbackAlt=""
            />
          </div>
        )}

        {/* Foreground Image (smaller, overlapping) */}
        {slice.primary.hero_image_2?.url && (
          <div className="hidden sm:block absolute left-[18%] top-[11%] w-[44%] h-[80%] rounded-[10px] overflow-hidden shadow-lg">
            <PrismicNextImage
              field={slice.primary.hero_image_2 as any}
              className="w-full h-full object-cover"
              fallbackAlt=""
            />
          </div>
        )}

        {/* Gray Info Card */}
        <div className="hidden md:block absolute left-0 top-[42%] w-[36%] max-w-[353px] h-[24%] max-h-[161px] bg-[#EDEDED] rounded-[10px]" />
      </div>
    </section>
  );
};

export default ProjectHero;
