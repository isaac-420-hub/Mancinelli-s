"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Calendar, ArrowRight } from "lucide-react";

// --- Slides (add these WebP files to /public/images/) ---
const SLIDES = [
  {
    src: "/images/Home/image 1.webp",
    alt: "ASE-certified technician inspecting a vehicle engine in a clean professional garage bay",
  },
  {
    src: "/images/Home/image 2.webp",
    alt: "Classic American muscle car parked in front of a vintage-style service station",
  },
  {
    src: "/images/Home/image 3.webp",
    alt: "Modern electric vehicle being serviced by a technician with diagnostic equipment",
  },
  {
    src: "/images/Home/image 4.webp",
    alt: "The Mancinelli family auto repair team standing together in the downtown Denver shop",
  },
];

const PHONE_HREF = "tel:+13037789761";

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Entrance animation trigger
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  // Auto-rotate every 5 seconds
  const nextSlide = useCallback(() => {
    setActive((prev) => (prev + 1) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(nextSlide, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused, nextSlide]);

  return (
    <section
      className="relative overflow-hidden bg-[#F7F3EA] dark:bg-[#1E2328]"
      aria-label="Welcome to Mancinelli's Auto Repair Center"
    >
      {/* Giant "1950" watermark — vintage editorial detail */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-4 select-none text-[180px] font-black uppercase leading-none tracking-tighter text-[#1E2328] opacity-[0.04] md:text-[280px] dark:text-[#F7F3EA] dark:opacity-[0.05]"
      >
        1950
      </span>

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.15fr] lg:gap-12 lg:px-8 lg:py-24">
        {/* ================= LEFT — TEXT ================= */}
        <div className="relative z-10">
          {/* Eyebrow with decorative rule */}
          <div
            className={`mb-6 flex items-center gap-4 transition-all duration-700 ease-out ${
              visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#6B7280] dark:text-[#9CA3AF]">
              Est. January 9, 1950 · Denver, Colorado
            </span>
          </div>

          {/* H1 — editorial serif italic accent */}
          <h1
            className={`text-4xl font-black uppercase leading-[1.05] tracking-tight text-[#1E2328] sm:text-5xl lg:text-6xl xl:text-[68px] dark:text-[#F7F3EA] transition-all duration-700 ease-out delay-100 ${
              visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Keeping Denver
            <br />
            Moving{" "}
            <span className="font-serif italic font-normal normal-case tracking-normal text-[#B3261E]">
              Since 1950.
            </span>
          </h1>

          {/* Supporting text */}
          <p
            className={`mt-6 max-w-md text-base leading-relaxed text-[#6B7280] dark:text-[#9CA3AF] transition-all duration-700 ease-out delay-200 ${
              visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Three generations of family dedication, professional automotive care,
            and trusted service for the vehicles that keep you moving.
          </p>

          {/* Family Owned badge */}
          <div
            className={`mt-8 inline-flex items-center gap-3 rounded-full border border-[#1E2328]/15 bg-white/60 px-4 py-2 backdrop-blur-sm dark:border-[#F7F3EA]/15 dark:bg-[#2A2F35]/60 transition-all duration-700 ease-out delay-300 ${
              visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#B3261E]">
              <svg
                className="h-3.5 w-3.5 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-[#1E2328] dark:text-[#F7F3EA]">
              Family Owned Since 1950
            </span>
          </div>

          {/* CTAs */}
          <div
            className={`mt-9 flex flex-col gap-3 sm:flex-row sm:items-center transition-all duration-700 ease-out delay-[400ms] ${
              visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-md bg-[#B3261E] px-7 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition-all duration-200 hover:bg-[#9a1f19] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 dark:focus:ring-offset-[#1E2328]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Request an Appointment
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-[#1E2328] px-7 py-4 text-sm font-bold uppercase tracking-wide text-[#1E2328] transition-all duration-200 hover:bg-[#1E2328] hover:text-[#F7F3EA] focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 dark:border-[#F7F3EA] dark:text-[#F7F3EA] dark:hover:bg-[#F7F3EA] dark:hover:text-[#1E2328]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Our Shop
            </a>
          </div>

          {/* Phone line */}
          <p
            className={`mt-5 text-sm text-[#6B7280] dark:text-[#9CA3AF] transition-all duration-700 ease-out delay-500 ${
              visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Or call us directly at{" "}
            <a
              href={PHONE_HREF}
              className="font-bold text-[#1E2328] underline decoration-[#B3261E] decoration-2 underline-offset-4 transition-colors hover:text-[#B3261E] dark:text-[#F7F3EA]"
            >
              (303) 778-9761
            </a>
          </p>
        </div>

        {/* ================= RIGHT — AUTO-ROTATING IMAGE ================= */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          {/* Red offset frame — bigger offset for a bolder look */}
          <div
            aria-hidden="true"
            className="absolute -right-4 -top-4 h-full w-full rounded-lg border-2 border-[#B3261E]/70"
          />

          {/* Image stage — fixed height so it feels large & cinematic */}
          <div className="relative h-[300px] w-full overflow-hidden rounded-lg bg-[#1E2328] shadow-2xl sm:h-[400px] lg:h-[480px] xl:h-[540px]">
            {SLIDES.map((slide, i) => (
              <div
                key={slide.src}
                className={`absolute inset-0 transition-opacity duration-900 ease-out ${
                  i === active ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  width={1400}
                  height={900}
                  loading={i === 0 ? "eager" : "lazy"}
                  className={`h-full w-full object-cover ${
                    i === active ? "animate-kenburns" : ""
                  }`}
                />
              </div>
            ))}

            {/* Cinematic bottom overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#1E2328]/70 to-transparent"
            />

            {/* Slide counter */}
            <div className="absolute bottom-6 left-6 flex items-center gap-3">
              <span className="text-base font-black text-[#F7F3EA]">
                {String(active + 1).padStart(2, "0")}
              </span>
              <span className="h-px w-10 bg-[#F7F3EA]/50" aria-hidden="true" />
              <span className="text-base text-[#F7F3EA]/70">
                {String(SLIDES.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* Dots */}
          <div
            className="mt-6 flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Choose a hero image"
          >
            {SLIDES.map((slide, i) => (
              <button
                key={slide.src}
                role="tab"
                aria-selected={i === active}
                aria-label={`Show image ${i + 1} of ${SLIDES.length}`}
                onClick={() => setActive(i)}
                className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 dark:focus:ring-offset-[#1E2328] ${
                  i === active
                    ? "w-8 bg-[#B3261E]"
                    : "w-2.5 bg-[#6B7280]/40 hover:bg-[#6B7280]/70 dark:bg-[#9CA3AF]/30 dark:hover:bg-[#9CA3AF]/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}