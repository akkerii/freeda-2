"use client";

import { useState, useRef, useEffect } from "react";
import type { HeroSlice } from "@/prismicio-types";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";
import Link from "next/link";

export type HeroProps = SliceComponentProps<HeroSlice>;

const Hero = ({ slice }: HeroProps) => {
  const [scrollY, setScrollY] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 300);

    const handleScroll = () => {
      setScrollY(window.scrollY);

    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Calculate opacity based on scroll - fade out faster
  const heroOpacity = Math.max(0, 1 - (scrollY / 400));

  return (
    <section
      ref={heroRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-[#c9d2e7] min-h-screen overflow-hidden"
    >
      {/* Gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.4) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(200,210,230,0.6) 0%, transparent 50%)',
        }}
      />

      {/* Animated gradient orbs */}
      <div
        className="absolute w-[800px] h-[800px] rounded-full opacity-30 blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(180,190,220,0.8) 0%, transparent 70%)',
          top: '10%',
          left: '20%',
          transform: `translate(${scrollY * 0.05}px, ${scrollY * 0.02}px)`,
        }}
      />
      <div
        className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(220,180,180,0.6) 0%, transparent 70%)',
          bottom: '20%',
          right: '10%',
          transform: `translate(${-scrollY * 0.03}px, ${-scrollY * 0.04}px)`,
        }}
      />

      {/* Header */}
      <header
        className="absolute top-0 left-0 right-0 z-50"
        style={{
          opacity: heroOpacity,
        }}
      >
        <div className="flex items-center justify-between px-10 md:px-16 lg:px-20 py-8 md:py-10">
          {/* Logo */}
          <Link href="/" className="group">
            <span className="text-[15px] md:text-[17px] font-medium tracking-[0.15em] uppercase text-[#181520]">
              Freeda
            </span>
          </Link>

          {/* Nav */}
          <nav className="hidden lg:flex items-center gap-12">
            {["Work", "About", "Resources"].map((item) => (
              <a
                key={item}
                href={item === "About" ? "/working-with-freeda" : item === "Resources" ? "/resources" : "#"}
                className="group relative text-[13px] tracking-[0.05em] text-[#181520]/60 hover:text-[#181520] transition-colors duration-300"
              >
                {item}
                <span className="absolute left-0 -bottom-1 w-full h-[1px] bg-[#181520] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </a>
            ))}
          </nav>

          {/* CTA */}
          <PrismicNextLink
            field={slice.primary.header_button_link}
            className="text-[13px] tracking-[0.05em] text-[#181520]/60 hover:text-[#181520] transition-colors duration-300"
          >
            Contact
          </PrismicNextLink>
        </div>
      </header>

      {/* Main Hero Content */}
      <div
        className="relative min-h-screen flex items-center justify-center px-10 md:px-16 lg:px-20"
        style={{
          opacity: heroOpacity,
          transform: `translateY(${scrollY * 0.3}px)`,
        }}
      >
        <div className="text-center max-w-[1400px]">
          {/* Eyebrow */}
          <div
            className={`mb-8 md:mb-12 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{ transitionDelay: '200ms' }}
          >
            <span className="text-[11px] md:text-[12px] tracking-[0.3em] uppercase text-[#181520]/40">
              Construction Risk Intelligence
            </span>
          </div>

          {/* Main headline */}
          <div className="overflow-hidden mb-6">
            <h1
              className={`font-trap text-[clamp(3.5rem,15vw,12rem)] font-medium leading-[0.9] tracking-[-0.04em] text-[#181520] transition-all duration-1000 ${isLoaded ? 'translate-y-0' : 'translate-y-full'}`}
              style={{ transitionDelay: '400ms' }}
            >
              You build.
            </h1>
          </div>
          <div className="overflow-hidden mb-10 md:mb-16">
            <h1
              className={`font-trap text-[clamp(3.5rem,15vw,12rem)] font-medium leading-[0.9] tracking-[-0.04em] text-[#181520] transition-all duration-1000 ${isLoaded ? 'translate-y-0' : 'translate-y-full'}`}
              style={{ transitionDelay: '600ms' }}
            >
              We <span className="text-[#e85a4f]">de-risk</span>.
            </h1>
          </div>

          {/* Subtitle */}
          <div
            className={`max-w-[600px] mx-auto mb-12 md:mb-16 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '800ms' }}
          >
            <p className="text-[16px] md:text-[18px] leading-[1.7] text-[#181520]/50">
              AI-powered analysis of construction documents to identify risks before they become costly problems.
            </p>
          </div>

          {/* CTA */}
          <div
            className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '1000ms' }}
          >
            <PrismicNextLink
              field={slice.primary.primary_button_link}
              className="group inline-flex items-center gap-4"
            >
              <span className="relative px-8 py-4 bg-[#181520] text-white text-[13px] tracking-[0.1em] uppercase rounded-full overflow-hidden">
                <span className="relative z-10">{slice.primary.primary_button_text || "Start a project"}</span>
                <span className="absolute inset-0 bg-[#e85a4f] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </span>
            </PrismicNextLink>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 transition-all duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        style={{
          opacity: heroOpacity * 0.6,
          transitionDelay: '1200ms',
        }}
      >
        <div className="flex flex-col items-center gap-3">
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#181520]/30">Scroll</span>
          <div className="w-[1px] h-12 bg-[#181520]/10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-6 bg-[#181520]/40 animate-scroll-indicator" />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll-indicator {
          0%, 100% {
            transform: translateY(-100%);
          }
          50% {
            transform: translateY(200%);
          }
        }
        .animate-scroll-indicator {
          animation: scroll-indicator 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
