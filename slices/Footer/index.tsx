"use client";

import type { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";

export type FooterProps = SliceComponentProps<Content.FooterSlice>;

// SVG Paths from Figma export
const svgPaths = {
  // Freeda X logo
  logo: "M230.391 41.5113H282.266V0H223.805L141.133 82.6988L58.4614 0H0V41.5113H51.8757C78.2454 41.5113 99.6218 62.8878 99.6218 89.2575V193.009C99.6218 219.379 78.2454 240.755 51.8757 240.755H0V282.266H58.4614L141.133 199.595L223.805 282.266H282.266V240.755H230.391C204.021 240.755 182.644 219.379 182.644 193.009V89.2575C182.644 62.8878 204.021 41.5113 230.391 41.5113Z",
  // Instagram
  instagram: "M12 2.163C15.204 2.163 15.584 2.175 16.85 2.233C20.102 2.381 21.621 3.924 21.769 7.152C21.827 8.417 21.838 8.797 21.838 12.001C21.838 15.206 21.826 15.585 21.769 16.85C21.62 20.075 20.105 21.621 16.85 21.769C15.584 21.827 15.206 21.839 12 21.839C8.796 21.839 8.416 21.827 7.151 21.769C3.891 21.62 2.38 20.07 2.232 16.849C2.174 15.584 2.162 15.205 2.162 12C2.162 8.796 2.175 8.417 2.232 7.151C2.381 3.924 3.896 2.38 7.151 2.232C8.417 2.175 8.796 2.163 12 2.163ZM12 0C8.741 0 8.333 0.014 7.053 0.072C2.695 0.272 0.273 2.69 0.073 7.052C0.014 8.333 0 8.741 0 12C0 15.259 0.014 15.668 0.072 16.948C0.272 21.306 2.69 23.728 7.052 23.928C8.333 23.986 8.741 24 12 24C15.259 24 15.668 23.986 16.948 23.928C21.302 23.728 23.73 21.31 23.927 16.948C23.986 15.668 24 15.259 24 12C24 8.741 23.986 8.333 23.928 7.053C23.732 2.699 21.311 0.273 16.949 0.073C15.668 0.014 15.259 0 12 0ZM12 5.838C8.597 5.838 5.838 8.597 5.838 12C5.838 15.403 8.597 18.163 12 18.163C15.403 18.163 18.162 15.404 18.162 12C18.162 8.597 15.403 5.838 12 5.838ZM12 16C9.791 16 8 14.21 8 12C8 9.791 9.791 8 12 8C14.209 8 16 9.791 16 12C16 14.21 14.209 16 12 16ZM18.406 4.155C17.61 4.155 16.965 4.8 16.965 5.595C16.965 6.39 17.61 7.035 18.406 7.035C19.201 7.035 19.845 6.39 19.845 5.595C19.845 4.8 19.201 4.155 18.406 4.155Z",
  // LinkedIn background
  linkedinBg: "M24 3C24 1.34423 22.6558 0 21 0H3C1.34423 0 0 1.34423 0 3V21C0 22.6558 1.34423 24 3 24H21C22.6558 24 24 22.6558 24 21V3Z",
  linkedinRect: "M6.88157 8.37402H2.86157V20.466H6.88157V8.37402Z",
  linkedinHead: "M4.899 2.54395C3.52364 2.54395 2.625 3.44816 2.625 4.6333C2.625 5.79355 3.49631 6.72271 4.8458 6.72271H4.87177C6.27347 6.72271 7.14595 5.79355 7.14595 4.6333C7.11994 3.44816 6.27356 2.54395 4.899 2.54395Z",
  linkedinBody: "M16.7475 8.08984C14.6151 8.08984 13.66 9.26252 13.1252 10.0862V8.37419H9.1062C9.1595 9.50842 9.1062 20.4661 9.1062 20.4661H13.1251V13.7131C13.1251 13.3517 13.1511 12.9903 13.2576 12.732C13.5477 12.0101 14.2094 11.2623 15.3198 11.2623C16.7735 11.2623 17.3559 12.3716 17.3559 13.9964V20.4661H21.375V13.5319C21.375 9.81766 19.3919 8.08984 16.7475 8.08984Z",
  // X (Twitter)
  x: "M18.9 1.15283H22.582L14.54 10.3418L24 22.8478H16.595L10.791 15.2648L4.157 22.8478H0.469L9.069 13.0168L0 1.15283H7.593L12.834 8.08383L18.9 1.15283ZM17.607 20.6468H19.646L6.482 3.23883H4.292L17.607 20.6468Z",
};

function SocialLink({ children }: React.PropsWithChildren<{}>) {
  return (
    <button className="block relative shrink-0 w-[24px] h-[24px]">
      <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        {children}
      </svg>
    </button>
  );
}

type HeaderTextProps = {
  text: string;
};

function HeaderText({ text }: HeaderTextProps) {
  return (
    <h3 className="font-heading text-sm md:text-base font-semibold text-black leading-[1.45] tracking-[-0.08px] mb-2">
      {text}
    </h3>
  );
}

// Fallback navigation data
const fallbackNavData: Record<string, { text: string; url: string }[]> = {
  Solutions: [
    { text: "Plan Verification", url: "/solutions/plan-verification" },
    { text: "Cross Document Analysis", url: "/solutions/cross-document-analysis" },
    { text: "Plan Analysis & Extraction", url: "/solutions/plan-analysis" },
  ],
  "For Who": [
    { text: "Owners & Developers", url: "/for/owners-developers" },
    { text: "Technical Teams, Certifiers & Inspectors", url: "/for/technical-teams" },
  ],
  Resources: [
    { text: "Technical Content", url: "/resources/technical-content" },
    { text: "Case Studies", url: "/resources/case-studies" },
    { text: "Video Series", url: "/resources/videos" },
    { text: "Partners & Integrations", url: "/resources/partners" },
  ],
  Company: [
    { text: "About Us", url: "/about" },
    { text: "Careers", url: "/careers" },
    { text: "Press", url: "/press" },
    { text: "Legal", url: "/legal" },
  ],
};

const Footer = ({ slice }: FooterProps) => {
  // Group nav links by column
  const navLinks = slice.primary.nav_links || [];
  type NavLinkItem = (typeof navLinks)[number];
  const groupedLinks = navLinks.reduce<Record<string, NavLinkItem[]>>(
    (acc, link) => {
      const column = link.column || "Company";
      if (!acc[column]) {
        acc[column] = [];
      }
      acc[column].push(link);
      return acc;
    },
    {}
  );

  const hasNavData = navLinks.length > 0;
  const columnOrder = ["Solutions", "For Who", "Resources", "Company"];

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="content-stretch flex flex-col items-center relative w-full bg-white px-0 py-12 md:py-16 lg:py-0"
    >
      {/* Footer Section */}
      <div className="relative w-full max-w-[1800px] min-h-[400px] lg:min-h-[750px] lg:mb-[60px]">
        {/* Background Decorative Elements - Desktop Only */}
        <div className="absolute left-0 top-0 w-full h-full pointer-events-none">
          {/* Freeda X Logo - takes 3/14 of grey box width */}
          <div className="absolute h-[282.266px] w-[calc((100%-80px)*3/14)] left-[40px] top-[26.88px] hidden xl:block">
            <svg className="block h-full aspect-square" fill="none" preserveAspectRatio="xMidYMid meet" viewBox="0 0 282.266 282.266">
              <path d={svgPaths.logo} fill="#EDEDED" />
            </svg>
          </div>
        </div>

        {/* Freeda. Text - takes 11/14 of grey box, starts at 3/14 position */}
        <div className="absolute font-frama text-[#ededed] tracking-[-0.05em] hidden xl:block xl:text-[clamp(200px,18vw,320px)] left-[calc((100%-80px)*3/14+40px)] top-[48px] pointer-events-none z-0">
          <p className="leading-none whitespace-nowrap m-0">Freeda.</p>
        </div>

        {/* Footer Content Box */}
        <footer className="relative lg:absolute bg-[rgba(242,242,242,0.4)] w-full lg:left-[40px] lg:right-[40px] lg:w-[calc(100%-80px)] lg:top-[168px] rounded-none lg:rounded-[10px] py-10 md:py-12 lg:pt-[60px] lg:pb-[180px] z-10">
          {/* Inner container to keep content fixed while box expands */}
          <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-16 flex flex-col lg:flex-row gap-10 md:gap-12 lg:gap-[96px] items-start w-full">
            {/* Left Content */}
            <div className="flex flex-col gap-8 md:gap-10 lg:gap-[56px] w-full lg:flex-1">
              {/* Logo placeholder and tagline */}
              <div className="flex flex-col gap-2">
                <div className="h-[35px] w-[100px]" />
                <p className="font-inter text-sm md:text-base font-medium text-black/55 leading-[1.45] tracking-[-0.08px]">
                  {slice.primary.company_tagline || "Descriptive line about what your company does."}
                </p>
              </div>

              {/* Social links */}
              <nav className="flex gap-6 items-center">
                <SocialLink>
                  <g clipPath="url(#clip0_footer_ig)">
                    <path d={svgPaths.instagram} fill="black" fillOpacity="0.45" />
                  </g>
                  <defs>
                    <clipPath id="clip0_footer_ig">
                      <rect fill="white" height="24" width="24" />
                    </clipPath>
                  </defs>
                </SocialLink>
                <SocialLink>
                  <g clipPath="url(#clip0_footer_li)">
                    <path clipRule="evenodd" d={svgPaths.linkedinBg} fill="black" fillOpacity="0.45" fillRule="evenodd" />
                    <path d={svgPaths.linkedinRect} fill="white" />
                    <path d={svgPaths.linkedinHead} fill="white" />
                    <path d={svgPaths.linkedinBody} fill="white" />
                  </g>
                  <defs>
                    <clipPath id="clip0_footer_li">
                      <rect fill="white" height="24" width="24" />
                    </clipPath>
                  </defs>
                </SocialLink>
                <SocialLink>
                  <path d={svgPaths.x} fill="black" fillOpacity="0.45" />
                </SocialLink>
              </nav>
            </div>

            {/* Navigation Columns */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 w-full lg:w-auto">
              {columnOrder.map((columnName) => {
                const prismicLinks = groupedLinks[columnName] || [];
                const fallbackLinks = fallbackNavData[columnName] || [];
                const usesFallback = !hasNavData && fallbackLinks.length > 0;

                if (prismicLinks.length === 0 && !usesFallback) return null;

                return (
                  <nav key={columnName} className="flex flex-col gap-2">
                    <HeaderText text={columnName} />
                    {hasNavData ? (
                      prismicLinks.map((link, j) => (
                        <PrismicNextLink
                          key={j}
                          field={link.link_url}
                          className="font-inter text-sm md:text-base font-medium text-black/55 leading-[1.45] tracking-[-0.08px] hover:text-black transition-colors"
                        >
                          {link.link_text}
                        </PrismicNextLink>
                      ))
                    ) : (
                      fallbackLinks.map((link, j) => (
                        <a
                          key={j}
                          href={link.url}
                          className="font-inter text-sm md:text-base font-medium text-black/55 leading-[1.45] tracking-[-0.08px] hover:text-black transition-colors"
                        >
                          {link.text}
                        </a>
                      ))
                    )}
                  </nav>
                );
              })}
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default Footer;
