"use client";

import type { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";

export type FooterProps = SliceComponentProps<Content.FooterSlice>;

const svgPaths = {
  p1ab31680: "M4.899 2.54395C3.52364 2.54395 2.625 3.44816 2.625 4.6333C2.625 5.79355 3.49631 6.72271 4.8458 6.72271H4.87177C6.27347 6.72271 7.14595 5.79355 7.14595 4.6333C7.11994 3.44816 6.27356 2.54395 4.899 2.54395Z",
  p1fcf5070: "M24 3C24 1.34423 22.6558 0 21 0H3C1.34423 0 0 1.34423 0 3V21C0 22.6558 1.34423 24 3 24H21C22.6558 24 24 22.6558 24 21V3Z",
  p28c6df0: "M16.7475 8.08984C14.6151 8.08984 13.66 9.26252 13.1252 10.0862V8.37419H9.1062C9.1595 9.50842 9.1062 20.4661 9.1062 20.4661H13.1251V13.7131C13.1251 13.3517 13.1511 12.9903 13.2576 12.732C13.5477 12.0101 14.2094 11.2623 15.3198 11.2623C16.7735 11.2623 17.3559 12.3716 17.3559 13.9964V20.4661H21.375V13.5319C21.375 9.81766 19.3919 8.08984 16.7475 8.08984Z",
  p3c382d72: "M12 2.163C15.204 2.163 15.584 2.175 16.85 2.233C20.102 2.381 21.621 3.924 21.769 7.152C21.827 8.417 21.838 8.797 21.838 12.001C21.838 15.206 21.826 15.585 21.769 16.85C21.62 20.075 20.105 21.621 16.85 21.769C15.584 21.827 15.206 21.839 12 21.839C8.796 21.839 8.416 21.827 7.151 21.769C3.891 21.62 2.38 20.07 2.232 16.849C2.174 15.584 2.162 15.205 2.162 12C2.162 8.796 2.175 8.417 2.232 7.151C2.381 3.924 3.896 2.38 7.151 2.232C8.417 2.175 8.796 2.163 12 2.163ZM12 0C8.741 0 8.333 0.014 7.053 0.072C2.695 0.272 0.273 2.69 0.073 7.052C0.014 8.333 0 8.741 0 12C0 15.259 0.014 15.668 0.072 16.948C0.272 21.306 2.69 23.728 7.052 23.928C8.333 23.986 8.741 24 12 24C15.259 24 15.668 23.986 16.948 23.928C21.302 23.728 23.73 21.31 23.927 16.948C23.986 15.668 24 15.259 24 12C24 8.741 23.986 8.333 23.928 7.053C23.732 2.699 21.311 0.273 16.949 0.073C15.668 0.014 15.259 0 12 0ZM12 5.838C8.597 5.838 5.838 8.597 5.838 12C5.838 15.403 8.597 18.163 12 18.163C15.403 18.163 18.162 15.404 18.162 12C18.162 8.597 15.403 5.838 12 5.838ZM12 16C9.791 16 8 14.21 8 12C8 9.791 9.791 8 12 8C14.209 8 16 9.791 16 12C16 14.21 14.209 16 12 16ZM18.406 4.155C17.61 4.155 16.965 4.8 16.965 5.595C16.965 6.39 17.61 7.035 18.406 7.035C19.201 7.035 19.845 6.39 19.845 5.595C19.845 4.8 19.201 4.155 18.406 4.155Z",
  pdaf0200: "M18.9 1.15283H22.582L14.54 10.3418L24 22.8478H16.595L10.791 15.2648L4.157 22.8478H0.469L9.069 13.0168L0 1.15283H7.593L12.834 8.08383L18.9 1.15283ZM17.607 20.6468H19.646L6.482 3.23883H4.292L17.607 20.6468Z",
  pe7ea00: "M6.88157 8.37402H2.86157V20.466H6.88157V8.37402Z",
};

function SocialLink({ children }: React.PropsWithChildren<{}>) {
  return (
    <button className="block relative shrink-0 size-[34px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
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
    <div className="content-stretch flex items-start pb-[22px] pt-0 px-0 relative shrink-0 w-full">
      <div className="capitalize flex flex-col font-['Trap:Semi_Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[34px] text-black text-nowrap">
        <p className="leading-[1.2]">{text}</p>
      </div>
    </div>
  );
}

const Footer = ({ slice }: FooterProps) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
    >
      <div className="content-stretch flex flex-col gap-[101px] items-center relative size-full" data-name="Footer">
        <div className="h-[921px] relative shrink-0 w-[1800px] max-w-full">
          {/* Combined X + Freeda logo */}
          <div className="absolute left-0 top-0 w-full h-[471px] pointer-events-none">
            <img src="/images/freeda-logo-combined.svg" alt="" className="block w-full h-full" />
          </div>
          <footer className="absolute bg-[rgba(242,242,242,0.4)] content-stretch flex items-center justify-center left-0 right-0 overflow-clip pb-[169px] pt-0 px-[90px] rounded-[14px] top-[235px]" data-name="Footer 1">
            <div className="basis-0 content-stretch flex gap-[169px] grow items-start min-h-px min-w-px px-0 py-[112px] relative shrink-0" data-name="Container">
              <div className="basis-0 content-stretch flex flex-col gap-[79px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Content">
                <div className="content-stretch flex flex-col gap-[11px] items-start relative shrink-0 w-full" data-name="Text">
                  <div className="h-[49px] shrink-0 w-[141px]" data-name="Company" />
                  <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[22px] text-[rgba(0,0,0,0.55)] tracking-[-0.11px] w-[min-content]">
                    <p className="leading-[1.45]">Descriptive line about what your company does.</p>
                  </div>
                </div>
                <nav className="content-stretch cursor-pointer flex gap-[34px] items-center p-0 relative shrink-0" data-name="Social links">
                  <SocialLink>
                    <g clipPath="url(#clip0_1_219)" id="Social link 1">
                      <path d={svgPaths.p3c382d72} fill="var(--fill-0, black)" fillOpacity="0.45" id="Vector" />
                    </g>
                    <defs>
                      <clipPath id="clip0_1_219">
                        <rect fill="white" height="24" width="24" />
                      </clipPath>
                    </defs>
                  </SocialLink>
                  <SocialLink>
                    <g clipPath="url(#clip0_1_216)" id="Social link 2">
                      <g id="Vector">
                        <path clipRule="evenodd" d={svgPaths.p1fcf5070} fill="black" fillOpacity="0.45" fillRule="evenodd" />
                        <path d={svgPaths.pe7ea00} fill="var(--fill-0, white)" />
                        <path d={svgPaths.p1ab31680} fill="var(--fill-0, white)" />
                        <path d={svgPaths.p28c6df0} fill="var(--fill-0, white)" />
                      </g>
                    </g>
                    <defs>
                      <clipPath id="clip0_1_216">
                        <rect fill="white" height="24" width="24" />
                      </clipPath>
                    </defs>
                  </SocialLink>
                  <SocialLink>
                    <g id="Social link 3">
                      <path d={svgPaths.pdaf0200} fill="var(--fill-0, black)" fillOpacity="0.45" id="Vector" />
                    </g>
                  </SocialLink>
                </nav>
              </div>
              <div className="content-stretch flex gap-[56px] items-start relative shrink-0" data-name="Nav">
                <nav className="content-stretch flex flex-col gap-[11px] items-start justify-center p-0 relative shrink-0 w-[182px]" data-name="Column 1">
                  <HeaderText text="Solutions" />
                  <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[22px] text-[rgba(0,0,0,0.55)] tracking-[-0.11px] w-full">
                    <p className="leading-[1.45]">Plan Verification</p>
                  </div>
                  <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[22px] text-[rgba(0,0,0,0.55)] tracking-[-0.11px] w-full">
                    <p className="leading-[1.45]">Cross Document Analysis</p>
                  </div>
                  <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[22px] text-[rgba(0,0,0,0.55)] tracking-[-0.11px] w-full">
                    <p className="leading-[1.45]">{`Plan Analysis & Extraction`}</p>
                  </div>
                </nav>
                <nav className="content-stretch flex flex-col gap-[11px] items-start justify-center p-0 relative shrink-0 w-[182px]" data-name="Column 2">
                  <HeaderText text="For Who" />
                  <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[22px] text-[rgba(0,0,0,0.55)] tracking-[-0.11px] w-full">
                    <p className="leading-[1.45]">{`Owners & Developers`}</p>
                  </div>
                  <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[22px] text-[rgba(0,0,0,0.55)] tracking-[-0.11px] w-full">
                    <p className="leading-[1.45]">{`Technical Teams, Certifiers & Inspectors`}</p>
                  </div>
                </nav>
                <nav className="content-stretch flex flex-col gap-[11px] items-start justify-center p-0 relative shrink-0 w-[182px]" data-name="Column 3">
                  <HeaderText text="Resources" />
                  <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[22px] text-[rgba(0,0,0,0.55)] tracking-[-0.11px] w-full">
                    <p className="leading-[1.45]">Technical Content</p>
                  </div>
                  <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[22px] text-[rgba(0,0,0,0.55)] tracking-[-0.11px] w-full">
                    <p className="leading-[1.45]">Case Studies</p>
                  </div>
                  <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[22px] text-[rgba(0,0,0,0.55)] tracking-[-0.11px] w-full">
                    <p className="leading-[1.45]">Video Series</p>
                  </div>
                  <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[22px] text-[rgba(0,0,0,0.55)] tracking-[-0.11px] w-full">
                    <p className="leading-[1.45]">{`Partners & Integrations`}</p>
                  </div>
                </nav>
                <nav className="content-stretch flex flex-col gap-[11px] items-start justify-center p-0 relative shrink-0 w-[182px]" data-name="Column 4">
                  <HeaderText text="Company" />
                  <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[22px] text-[rgba(0,0,0,0.55)] tracking-[-0.11px] w-full">
                    <p className="leading-[1.45]">About Us</p>
                  </div>
                  <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[22px] text-[rgba(0,0,0,0.55)] tracking-[-0.11px] w-full">
                    <p className="leading-[1.45]">Careers</p>
                  </div>
                  <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[22px] text-[rgba(0,0,0,0.55)] tracking-[-0.11px] w-full">
                    <p className="leading-[1.45]">Press</p>
                  </div>
                  <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[22px] text-[rgba(0,0,0,0.55)] tracking-[-0.11px] w-full">
                    <p className="leading-[1.45]">Legal</p>
                  </div>
                </nav>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </section>
  );
};

export default Footer;
