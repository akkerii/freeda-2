"use client";

import { useState, useRef, useEffect } from "react";

interface NavigationProps {
  theme?: "light" | "dark";
}

export default function Navigation({ theme = "light" }: NavigationProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const textColor = theme === "dark" ? "text-white" : "text-black";
  const logoTextColor = theme === "dark" ? "text-white" : "text-[#0E0E0E]";
  const buttonBg = theme === "dark" ? "bg-white/10 border-white/15 hover:bg-white/20" : "bg-[#F2F2F2] border-black/15 hover:bg-black/5";

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="absolute top-0 left-0 right-0 z-[9999] flex items-center justify-between px-5 md:px-10 lg:px-14 py-6 md:py-8">
      {/* Left: Navigation */}
      <nav className="hidden md:flex items-center gap-8 z-10">
        {/* Applications Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className={`font-mono text-[16px] leading-[145%] ${textColor} no-underline hover:opacity-70 transition-opacity flex items-center gap-1`}
          >
            Applications
            <svg className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg z-[10000]">
              <a href="/case-study" className="block px-4 py-3 font-mono text-[14px] text-black no-underline hover:bg-gray-100 rounded-t-lg transition-colors">
                Case Study
              </a>
              <a href="/use-cases" className="block px-4 py-3 font-mono text-[14px] text-black no-underline hover:bg-gray-100 rounded-b-lg transition-colors">
                Use Cases
              </a>
            </div>
          )}
        </div>
        <a href="/working-with-freeda" className={`font-mono text-[16px] leading-[145%] ${textColor} no-underline hover:opacity-70 transition-opacity`}>
          Working with Freeda
        </a>
        <a href="/resources" className={`font-mono text-[16px] leading-[145%] ${textColor} no-underline hover:opacity-70 transition-opacity`}>
          Resources
        </a>
      </nav>

      {/* Center: Logo */}
      <a href="/" className="flex items-center gap-3 md:gap-4 no-underline hover:opacity-80 transition-opacity absolute left-1/2 -translate-x-1/2 z-0 pointer-events-auto">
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
        <span className={`hidden xl:block font-frama text-2xl md:text-3xl lg:text-[40px] font-normal tracking-[-2px] ${logoTextColor} whitespace-nowrap`}>
          Freeda.
        </span>
      </a>

      {/* Right: Contact Button */}
      <a
        href="/contact"
        className={`hidden sm:flex items-center justify-center px-4 py-3 ${buttonBg} border-2 rounded-[9px] font-mono text-sm lg:text-[18px] leading-[145%] ${textColor} no-underline transition-colors z-10`}
      >
        Discuss a project
      </a>
    </div>
  );
}
