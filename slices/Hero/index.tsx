"use client";

import { useState, useRef, useEffect } from "react";
import type { HeroSlice } from "@/prismicio-types";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";
import Link from "next/link";
import { useScroll } from "@/components/ScrollTransitions";

export type HeroProps = SliceComponentProps<HeroSlice>;

const Hero = ({ slice }: HeroProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollY, scrollProgress } = useScroll();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Powerful scroll transforms - agency style
  const scrollFactor = Math.min(scrollY / 800, 1);
  const heroOpacity = Math.max(0, 1 - scrollFactor * 1.5);
  const heroScale = 1 - scrollFactor * 0.1;
  const heroY = scrollY * 0.4;

  return (
    <section
      ref={heroRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-[#c9d2e7] min-h-[180vh] overflow-hidden"
    >
      {/* Sticky container for agency-style scroll */}
      <div className="sticky top-0 h-screen overflow-hidden">

        {/* Background gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.4) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(200,210,230,0.6) 0%, transparent 50%)',
          }}
        />

        {/* Floating gradient orbs with scroll parallax */}
        <div
          className="absolute w-[800px] h-[800px] rounded-full opacity-30 blur-[100px] pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(180,190,220,0.8) 0%, transparent 70%)',
            top: '5%',
            left: '15%',
            transform: `translate(${scrollY * 0.05}px, ${scrollY * 0.03}px)`,
          }}
        />
        <div
          className="absolute w-[600px] h-[600px] rounded-full opacity-25 blur-[80px] pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(232, 90, 79, 0.4) 0%, transparent 70%)',
            bottom: '10%',
            right: '10%',
            transform: `translate(${-scrollY * 0.04}px, ${-scrollY * 0.05}px)`,
          }}
        />

        {/* Header - Transparent */}
        <header
          className="fixed top-0 left-0 right-0 z-[100] transition-all duration-500"
          style={{
            opacity: scrollY > 80 ? 0 : 1,
            transform: scrollY > 80 ? 'translateY(-100%)' : 'translateY(0)',
          }}
        >
          <div className="flex items-center justify-between px-10 md:px-16 lg:px-20 py-8">
            <Link href="/" className="group">
              <span className="text-[15px] font-medium tracking-[0.12em] uppercase text-[#181520] transition-opacity duration-300 group-hover:opacity-70">
                Freeda
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-12">
              {["Work", "About", "Resources"].map((item) => (
                <a
                  key={item}
                  href={item === "About" ? "/working-with-freeda" : item === "Resources" ? "/resources" : "#"}
                  className="relative text-[13px] tracking-[0.02em] text-[#181520]/60 hover:text-[#181520] transition-colors duration-300 group"
                >
                  {item}
                  <span className="absolute left-0 -bottom-1 w-full h-[1px] bg-[#181520] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </a>
              ))}
            </nav>

            <PrismicNextLink
              field={slice.primary.header_button_link}
              className="text-[13px] tracking-[0.02em] text-[#181520]/60 hover:text-[#181520] transition-colors duration-300"
            >
              Contact
            </PrismicNextLink>
          </div>
        </header>

        {/* Floating Header - Dark, appears on scroll */}
        <header
          className="fixed top-0 left-0 right-0 z-[100] transition-all duration-500"
          style={{
            opacity: scrollY > 100 ? 1 : 0,
            transform: scrollY > 100 ? 'translateY(0)' : 'translateY(-100%)',
            pointerEvents: scrollY > 100 ? 'auto' : 'none',
          }}
        >
          <div className="mx-6 mt-4">
            <div
              className="flex items-center justify-between px-8 py-4 rounded-full"
              style={{
                background: 'rgba(24, 21, 32, 0.95)',
                backdropFilter: 'blur(20px)',
              }}
            >
              <Link href="/">
                <span className="text-[14px] font-medium tracking-[0.1em] uppercase text-white">
                  Freeda
                </span>
              </Link>

              <nav className="hidden lg:flex items-center gap-10">
                {["Work", "About", "Resources"].map((item) => (
                  <a
                    key={item}
                    href={item === "About" ? "/working-with-freeda" : item === "Resources" ? "/resources" : "#"}
                    className="text-[12px] text-white/60 hover:text-white transition-colors duration-300"
                  >
                    {item}
                  </a>
                ))}
              </nav>

              <PrismicNextLink
                field={slice.primary.header_button_link}
                className="px-5 py-2 bg-[#e85a4f] text-white text-[11px] tracking-[0.08em] uppercase rounded-full hover:bg-[#d64a3f] transition-colors duration-300"
              >
                Contact
              </PrismicNextLink>
            </div>
          </div>
        </header>

        {/* Main Hero Content - with powerful scroll transforms */}
        <div
          className="absolute inset-0 flex items-center justify-center px-10 md:px-16 lg:px-20"
          style={{
            opacity: heroOpacity,
            transform: `translateY(${heroY}px) scale(${heroScale})`,
            transition: 'transform 0.1s linear',
          }}
        >
          <div className="text-center max-w-[1200px]">

            {/* Eyebrow */}
            <div
              className="mb-10"
              style={{
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'translateY(0)' : 'translateY(15px)',
                transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s',
              }}
            >
              <span className="text-[11px] tracking-[0.3em] uppercase text-[#181520]/40">
                Construction Risk Intelligence
              </span>
            </div>

            {/* Main Headline - Large, impactful typography */}
            <div className="overflow-hidden mb-4">
              <h1
                className="font-trap text-[clamp(4rem,15vw,13rem)] font-medium leading-[0.9] tracking-[-0.04em] text-[#181520]"
                style={{
                  opacity: isLoaded ? 1 : 0,
                  transform: isLoaded ? 'translateY(0)' : 'translateY(100%)',
                  transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
                }}
              >
                You build.
              </h1>
            </div>

            <div className="overflow-hidden mb-12">
              <h1
                className="font-trap text-[clamp(4rem,15vw,13rem)] font-medium leading-[0.9] tracking-[-0.04em] text-[#181520]"
                style={{
                  opacity: isLoaded ? 1 : 0,
                  transform: isLoaded ? 'translateY(0)' : 'translateY(100%)',
                  transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.35s',
                }}
              >
                We <span className="text-[#e85a4f]">de-risk</span>.
              </h1>
            </div>

            {/* Subtitle */}
            <div
              className="max-w-[600px] mx-auto mb-12"
              style={{
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.5s',
              }}
            >
              <p className="text-[17px] leading-[1.7] text-[#181520]/50">
                AI-powered analysis of construction documents to identify risks before they become costly problems.
              </p>
            </div>

            {/* CTA */}
            <div
              style={{
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.65s',
              }}
            >
              <PrismicNextLink
                field={slice.primary.primary_button_link}
                className="group inline-flex items-center gap-4"
              >
                <span className="relative px-8 py-4 bg-[#181520] text-white text-[13px] tracking-[0.08em] uppercase rounded-full overflow-hidden transition-all duration-500">
                  <span className="relative z-10 group-hover:text-[#181520] transition-colors duration-500">
                    {slice.primary.primary_button_text || "Start a project"}
                  </span>
                  <span className="absolute inset-0 bg-[#e85a4f] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                </span>
                <span className="w-14 h-14 rounded-full border-2 border-[#181520]/20 flex items-center justify-center group-hover:border-[#e85a4f] group-hover:bg-[#e85a4f] transition-all duration-500">
                  <svg
                    className="w-5 h-5 text-[#181520]/40 group-hover:text-white group-hover:translate-x-0.5 transition-all duration-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </PrismicNextLink>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          style={{
            opacity: heroOpacity * 0.6,
          }}
        >
          <div className="flex flex-col items-center gap-3">
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#181520]/30">Scroll</span>
            <div className="w-[1px] h-12 bg-[#181520]/10 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-6 bg-[#181520]/40 animate-scroll-line" />
            </div>
          </div>
        </div>

        {/* Scroll progress - left side */}
        <div
          className="fixed left-8 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-center gap-3"
          style={{
            opacity: scrollY > 100 ? 1 : 0,
            transition: 'opacity 0.5s',
          }}
        >
          <span
            className="text-[10px] tracking-[0.1em] text-[#181520]/40 font-medium"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            {Math.round(scrollProgress)}%
          </span>
          <div className="w-[2px] h-20 bg-[#181520]/10 rounded-full overflow-hidden">
            <div
              className="w-full bg-[#e85a4f] rounded-full transition-all duration-100"
              style={{ height: `${scrollProgress}%` }}
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll-line {
          0%, 100% { transform: translateY(-100%); }
          50% { transform: translateY(200%); }
        }
        .animate-scroll-line {
          animation: scroll-line 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
