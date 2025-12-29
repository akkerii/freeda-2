// @ts-nocheck
import type { FooterSlice } from "@/prismicio-types";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

export type FooterProps = SliceComponentProps<FooterSlice>;

// Social Icons
const InstagramIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
      fill="currentColor"
    />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
      fill="currentColor"
    />
  </svg>
);

const XIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
      fill="currentColor"
    />
  </svg>
);

// Partner Logo Placeholder Component - Figma: 282x92 each
const PartnerLogo = ({ name }: { name: string }) => (
  <div className="w-[180px] sm:w-[220px] lg:w-[282px] h-[60px] sm:h-[75px] lg:h-[92px] bg-white flex items-center justify-center">
    <span className="font-inter text-xs sm:text-sm text-black/30 text-center">{name}</span>
  </div>
);

const Footer = ({ slice }: FooterProps) => {
  // Navigation columns data
  const columns = [
    {
      header: "Solutions",
      links: [
        { text: "Plan Verification", url: "/solutions/plan-verification" },
        { text: "Cross Document Analysis", url: "/solutions/cross-document-analysis" },
        { text: "Plan Analysis & Extraction", url: "/solutions/plan-analysis" },
      ],
    },
    {
      header: "For Who",
      links: [
        { text: "Owners & Developers", url: "/for-who/owners-developers" },
        { text: "Technical Teams", url: "/for-who/technical-teams" },
      ],
    },
    {
      header: "Resources",
      links: [
        { text: "Technical Content", url: "/resources/technical-content" },
        { text: "Case Studies", url: "/resources/case-studies" },
        { text: "Video Series", url: "/resources/video-series" },
      ],
    },
    {
      header: "Company",
      links: [
        { text: "About Us", url: "/about" },
        { text: "Careers", url: "/careers" },
        { text: "Legal", url: "/legal" },
      ],
    },
  ];

  const socialLinks = [
    { href: "https://instagram.com", icon: <InstagramIcon />, label: "Instagram" },
    { href: "https://linkedin.com", icon: <LinkedInIcon />, label: "LinkedIn" },
    { href: "https://x.com", icon: <XIcon />, label: "X" },
  ];

  // Partner logos names (placeholders)
  const partnerNames = [
    "Partner 1",
    "Partner 2",
    "Partner 3",
    "Partner 4",
    "Partner 5",
  ];

  return (
    <footer
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative w-full bg-white"
    >
      {/* Partners Section - Figma: PP Mori 20px, 55% opacity, logos with infinite scroll */}
      <div className="w-full flex flex-col items-center gap-[31px] py-6 md:py-8 overflow-hidden">
        <p className="font-inter text-center text-base md:text-lg lg:text-xl text-black/55 tracking-[-0.1px] leading-[145%] m-0 px-5">
          Technical Partners & Investors
        </p>

        {/* Logo Row - Infinite horizontal scroll marquee */}
        <div className="w-full overflow-hidden relative">
          <div className="flex animate-marquee hover:pause w-max">
            {/* First set of logos */}
            <div className="flex items-center gap-10 shrink-0 pr-10">
              {slice.primary.partners_logos?.url ? (
                <PrismicNextImage
                  field={slice.primary.partners_logos}
                  className="h-[60px] sm:h-[75px] lg:h-[92px] w-auto object-contain"
                  fallbackAlt=""
                />
              ) : (
                partnerNames.map((name, i) => (
                  <PartnerLogo key={`first-${i}`} name={name} />
                ))
              )}
            </div>
            {/* Duplicate set for seamless loop */}
            <div className="flex items-center gap-10 shrink-0 pr-10">
              {slice.primary.partners_logos?.url ? (
                <PrismicNextImage
                  field={slice.primary.partners_logos}
                  className="h-[60px] sm:h-[75px] lg:h-[92px] w-auto object-contain"
                  fallbackAlt=""
                />
              ) : (
                partnerNames.map((name, i) => (
                  <PartnerLogo key={`second-${i}`} name={name} />
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer with Background - Figma: image 72% opacity, positioned behind white box */}
      <div className="relative w-full">
        {/* Background Image - Figma: 72% opacity, covers full width */}
        {slice.primary.background_image?.url && (
          <div className="absolute inset-0 z-0 overflow-hidden">
            <PrismicNextImage
              field={slice.primary.background_image}
              className="w-full h-full object-cover object-top"
              style={{ opacity: 0.72 }}
              fallbackAlt=""
            />
          </div>
        )}

        {/* Content Container - White box positioned to overlap background */}
        <div className="relative z-10 w-full max-w-[1512px] mx-auto pt-[200px] sm:pt-[250px] md:pt-[300px] lg:pt-[328px] px-4 sm:px-6 md:px-8 lg:px-[116px]">
          {/* White Footer Box - Figma: 1280px, rounded-t-10px, border-t 10% opacity */}
          <div className="w-full max-w-[1280px] mx-auto bg-white rounded-t-[10px] border-t border-black/10">
            {/* Inner Container - Figma: px-64, pt-80, pb-120, gap-96 between content sections */}
            <div className="flex flex-col lg:flex-row items-start justify-center gap-10 lg:gap-[96px] px-5 sm:px-8 md:px-12 lg:px-16 pt-10 sm:pt-14 md:pt-16 lg:pt-20 pb-16 sm:pb-20 md:pb-24 lg:pb-[120px]">

              {/* Left Side - Company Info - Figma: 392px width, gap 56px between text and social */}
              <div className="flex flex-col gap-10 md:gap-14 w-full lg:w-[392px] lg:flex-shrink-0">
                {/* Text Block - Figma: gap 8px */}
                <div className="flex flex-col gap-2">
                  <span className="font-frama text-xl md:text-2xl tracking-[-0.48px] text-black">
                    {slice.primary.company_name || "Freeda"}
                  </span>
                  <p className="font-inter text-sm md:text-base font-medium text-black/55 m-0 leading-[145%]">
                    {slice.primary.description || "Descriptive line about what your company does."}
                  </p>
                </div>

                {/* Social Links - Figma: gap 24px */}
                <div className="flex items-center gap-6">
                  {socialLinks.map((social, i) => (
                    <a
                      key={i}
                      href={social.href}
                      aria-label={social.label}
                      className="text-black hover:text-[#F02C2C] transition-colors"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* Right Side - Nav Columns - Figma: 4 columns, 130px each, gap 40px */}
              <div className="flex flex-wrap lg:flex-nowrap gap-6 sm:gap-8 lg:gap-10">
                {columns.map((col, i) => (
                  <div
                    key={i}
                    className="flex flex-col gap-2 w-[calc(50%-12px)] sm:w-auto lg:w-[130px]"
                  >
                    {/* Column Header */}
                    <span className="font-inter text-sm md:text-base text-black pb-2 md:pb-4">
                      {col.header}
                    </span>
                    {/* Links - Figma: gap 8px */}
                    {col.links.map((link, j) => (
                      <a
                        key={j}
                        href={link.url}
                        className="font-inter text-xs sm:text-sm md:text-base font-medium text-black/55 no-underline hover:text-black transition-colors leading-[145%]"
                      >
                        {link.text}
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
