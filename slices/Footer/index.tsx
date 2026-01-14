"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";

export type FooterProps = SliceComponentProps<Content.FooterSlice>;

const Footer = ({ slice }: FooterProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const navigation = {
    solutions: [
      { name: 'Plan Verification', href: '#' },
      { name: 'Cross Document Analysis', href: '#' },
      { name: 'Plan Analysis & Extraction', href: '#' },
    ],
    forWho: [
      { name: 'Owners & Developers', href: '#' },
      { name: 'Technical Teams', href: '#' },
      { name: 'Certifiers & Inspectors', href: '#' },
    ],
    resources: [
      { name: 'Technical Content', href: '/resources' },
      { name: 'Case Studies', href: '/case-study' },
      { name: 'Video Series', href: '#' },
    ],
    company: [
      { name: 'About Us', href: '/working-with-freeda' },
      { name: 'Careers', href: '#' },
      { name: 'Contact', href: '#' },
    ],
  };

  return (
    <footer
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-[#181520] pt-24 pb-10 overflow-visible section-entrance"
      style={{ '--section-bg': '#181520' } as React.CSSProperties}
    >
      {/* Curved top edge that overlaps previous section */}
      <div
        className="absolute -top-20 left-0 right-0 h-24 bg-[#181520] pointer-events-none"
        style={{
          borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
        }}
      />

      {/* Subtle gradient accent */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-[0.06] blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(201, 210, 231, 0.8) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-16 lg:px-20">
        {/* Top section - CTA */}
        <div
          className={`flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-16 mb-12 border-b border-white/[0.06] transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
          }`}
        >
          <div>
            <h3 className="font-trap text-2xl md:text-3xl font-medium tracking-[-0.02em] text-white mb-2">
              Ready to transform your workflow?
            </h3>
            <p className="text-[14px] text-white/40">Start analyzing construction documents with AI today.</p>
          </div>
          <Link
            href="#"
            className="group inline-flex items-center gap-3"
          >
            <span className="relative px-6 py-3 bg-[#e85a4f] text-white text-[12px] tracking-[0.15em] uppercase rounded-full overflow-hidden transition-all duration-500">
              <span className="relative z-10 transition-colors duration-500 group-hover:text-[#181520]">
                Get Started
              </span>
              <span className="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out origin-left" />
            </span>
            <span className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center transition-all duration-500 group-hover:border-[#e85a4f] group-hover:bg-[#e85a4f]">
              <svg
                className="w-3.5 h-3.5 text-white/50 transition-all duration-500 group-hover:text-white group-hover:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </Link>
        </div>

        {/* Main footer content */}
        <div
          className={`grid md:grid-cols-2 lg:grid-cols-6 gap-12 lg:gap-8 mb-16 transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
          }`}
          style={{ transitionDelay: '200ms' }}
        >
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#e85a4f] to-[#c9d2e7] flex items-center justify-center">
                <span className="font-trap text-sm font-bold text-white">F</span>
              </div>
              <span className="font-trap text-xl font-medium tracking-[-0.02em] text-white">
                Freeda
              </span>
            </Link>
            <p className="text-[14px] leading-[1.8] text-white/40 mb-6 max-w-[280px]">
              AI-powered construction risk intelligence for complex projects.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              {['linkedin', 'twitter', 'instagram'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center transition-all duration-300 hover:bg-[#e85a4f] hover:border-[#e85a4f] group"
                >
                  <svg
                    className="w-4 h-4 text-white/40 group-hover:text-white transition-colors duration-300"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {social === 'linkedin' && (
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    )}
                    {social === 'twitter' && (
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    )}
                    {social === 'instagram' && (
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    )}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Navigation columns */}
          {Object.entries(navigation).map(([key, items], colIndex) => (
            <div
              key={key}
              className={`transition-all duration-700 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${300 + colIndex * 100}ms` }}
            >
              <h4 className="text-[11px] tracking-[0.2em] uppercase text-white/25 mb-5">
                {key === 'forWho' ? 'For Who' : key.charAt(0).toUpperCase() + key.slice(1)}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-[14px] text-white/50 hover:text-[#e85a4f] transition-colors duration-300"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className={`pt-8 border-t border-white/[0.06] flex flex-col md:flex-row justify-between items-center gap-4 transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '600ms' }}
        >
          <p className="text-[12px] text-white/30">
            © {new Date().getFullYear()} Freeda. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-[12px] text-white/30 hover:text-white/60 transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link href="#" className="text-[12px] text-white/30 hover:text-white/60 transition-colors duration-300">
              Terms of Service
            </Link>
            <Link href="#" className="text-[12px] text-white/30 hover:text-white/60 transition-colors duration-300">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
