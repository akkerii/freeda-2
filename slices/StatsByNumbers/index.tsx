"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";

export type StatsByNumbersProps = SliceComponentProps<Content.StatsByNumbersSlice>;

const parseStatValue = (value: string) => {
  const match = value.match(/^([^\d]*)([\d,.]+)(.*)$/);
  if (match) {
    const prefix = match[1] || "";
    const number = parseFloat(match[2].replace(/,/g, ""));
    const suffix = match[3] || "";
    return { prefix, number, suffix };
  }
  return { prefix: "", number: 0, suffix: value };
};

const formatNumber = (num: number) => {
  return Math.round(num).toLocaleString();
};

const AnimatedNumber = ({ value, delay = 0 }: { value: string; delay?: number }) => {
  const [displayValue, setDisplayValue] = useState("");
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setTimeout(() => {
              setHasAnimated(true);
              const { prefix, number, suffix } = parseStatValue(value);
              const duration = 2000;
              const steps = 60;
              const stepDuration = duration / steps;
              let currentStep = 0;

              const timer = setInterval(() => {
                currentStep++;
                const progress = currentStep / steps;
                const easedProgress = 1 - Math.pow(1 - progress, 4);
                const currentValue = number * easedProgress;
                setDisplayValue(prefix + formatNumber(currentValue) + suffix);

                if (currentStep >= steps) {
                  clearInterval(timer);
                  setDisplayValue(prefix + formatNumber(number) + suffix);
                }
              }, stepDuration);
            }, delay);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [value, hasAnimated, delay]);

  return <span ref={ref}>{displayValue || "0"}</span>;
};

const StatsByNumbers = ({ slice }: StatsByNumbersProps) => {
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

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-[#c9d2e7] py-32 md:py-44 overflow-hidden"
    >
      {/* Subtle gradient orbs */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-40 pointer-events-none blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.6) 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full opacity-30 pointer-events-none blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(232, 90, 79, 0.15) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-16 lg:px-20">
        {/* Header */}
        {slice.primary.title && (
          <div
            className={`text-center mb-20 md:mb-28 transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
            }`}
          >
            <div className="inline-flex items-center gap-3 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#e85a4f]" />
              <span className="text-[11px] tracking-[0.3em] uppercase text-[#181520]/30">
                Impact
              </span>
            </div>
            <h2 className="font-trap text-[clamp(2rem,5vw,4rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#181520]">
              {slice.primary.title}
            </h2>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-16 md:gap-8">
          {slice.items.map((item, index) => (
            <div
              key={index}
              className={`relative text-center md:text-left transition-all duration-1000 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
              }`}
              style={{ transitionDelay: `${200 + index * 150}ms` }}
            >
              {/* Divider line */}
              {index > 0 && (
                <div className="hidden md:block absolute left-0 top-0 bottom-0 w-px bg-[#181520]/10" />
              )}

              <div className="md:pl-10">
                {/* Large number */}
                {item.stat_value && (
                  <div className="mb-6">
                    <span className="font-trap text-[clamp(3.5rem,10vw,7rem)] font-medium leading-none tracking-[-0.04em] text-[#181520]">
                      <AnimatedNumber value={item.stat_value} delay={index * 200} />
                    </span>
                  </div>
                )}

                {/* Label */}
                {item.stat_label && (
                  <h3 className="text-[14px] tracking-[0.15em] uppercase text-[#e85a4f] mb-4">
                    {item.stat_label}
                  </h3>
                )}

                {/* Description */}
                {item.stat_description && (
                  <p className="text-[15px] leading-[1.8] text-[#181520]/50 max-w-[280px] mx-auto md:mx-0">
                    {item.stat_description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsByNumbers;
