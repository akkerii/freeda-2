import type { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";
import Image from "next/image";

export type WorkingWithFreedaProps =
  SliceComponentProps<Content.WorkingWithFreedaSlice>;

const WorkingWithFreeda = ({ slice }: WorkingWithFreedaProps) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative w-full h-[700px] sm:h-[800px] md:h-[900px] xl:h-[982px] overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        {slice.primary.background_image?.url ? (
          <PrismicNextImage
            field={slice.primary.background_image}
            fill
            className="object-cover"
            priority
            fallbackAlt=""
          />
        ) : (
          <Image
            src="/images/working-with-freeda-bg.png"
            alt=""
            fill
            className="object-cover"
            priority
          />
        )}
      </div>

      {/* Header - Navigation */}
      <div className="relative z-20 flex items-center justify-between px-5 md:px-10 lg:px-14 py-6 md:py-8">
        {/* Left: Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="/use-cases" className="font-mono text-[16px] text-white no-underline hover:opacity-70 transition-opacity">
            Use Cases
          </a>
          <a href="/working-with-freeda" className="font-mono text-[16px] text-white no-underline hover:opacity-70 transition-opacity">
            Working with Freeda
          </a>
          <a href="/resources" className="font-mono text-[16px] text-white no-underline hover:opacity-70 transition-opacity">
            Resources
          </a>
        </nav>

        {/* Center: Logo */}
        <a
          href="/"
          className="flex items-center gap-3 md:gap-4 no-underline hover:opacity-80 transition-opacity absolute left-1/2 -translate-x-1/2"
        >
          <svg
            width="42"
            height="42"
            viewBox="0 0 42 42"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8 md:w-[42px] md:h-[42px] shrink-0"
          >
            <path
              d="M34.2811 6.17671L42 6.17671L42 0L33.3012 0L21 12.3052L8.69879 0L0 0L0 6.17671L7.71887 6.17671C11.6426 6.17671 14.8233 9.35743 14.8233 13.2811L14.8233 28.7189C14.8233 32.6426 11.6426 35.8233 7.71887 35.8233L0 35.8233L0 42L8.69879 42L21 29.6988L33.3012 42L42 42L42 35.8233L34.2811 35.8233C30.3574 35.8233 27.1767 32.6426 27.1767 28.7189L27.1767 13.2811C27.1767 9.35743 30.3574 6.17671 34.2811 6.17671Z"
              fill="#F02C2C"
            />
          </svg>
          <span className="font-frama text-2xl md:text-3xl lg:text-[40px] font-normal tracking-[-2px] text-white whitespace-nowrap">
            Freeda.
          </span>
        </a>

        {/* Right: Contact Button */}
        <a
          href="#contact"
          className="hidden sm:flex items-center justify-center px-4 py-3 bg-[#F2F2F2] border-2 border-black/15 rounded-[9px] font-mono text-sm lg:text-[18px] text-black no-underline hover:bg-black/5 transition-colors"
        >
          Discuss a project
        </a>
      </div>

      {/* Dark Content Card - on the right, vertically centered */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-full sm:w-[400px] lg:w-[564px] h-[400px] sm:h-[450px] lg:h-[537px] bg-[#202020] z-10 flex items-center"
        style={{ borderRadius: "10px 0 10px 0" }}
      >
        <div className="flex flex-col gap-8 px-6 sm:px-10 lg:px-[66px] py-10 lg:py-0 w-full lg:max-w-[432px]">
          {/* Title - Trap SemiBold 64px, white, letter-spacing -1.6px */}
          <h2 className="font-heading text-[36px] sm:text-[48px] lg:text-[64px] font-semibold text-white leading-[110%] tracking-[-1.6px]">
            {slice.primary.title || "Working \nwith Freeda"}
          </h2>

          {/* Description - Inter Regular 24px, 65% white, line-height 145% */}
          <p className="font-sans text-[16px] sm:text-[20px] lg:text-[24px] font-normal text-white/65 leading-[145%] tracking-[-0.12px]">
            {slice.primary.description ||
              "Freeda is designed for teams dealing with complex projects, multiple stakeholders and regulatory constraints. We don't just deliver analyses. We help structure how risk is managed at the design stage."}
          </p>
        </div>
      </div>
    </section>
  );
};

export default WorkingWithFreeda;
