"use client";

import Image from "next/image";
import { useState, useMemo, useEffect, useRef, type ReactNode, type KeyboardEvent } from "react";
import Link from "next/link";
import {
  Car, Zap, Phone, Calendar, ArrowRight, MapPin, Clock,
  CheckCircle2, Sparkles, Filter, Leaf, Battery,
} from "lucide-react";

// ============================================================================
// STOCK IMAGES
// ============================================================================

const IMG = {
  redCar: "/images/image 1.webp",
  workshop: "/images/image 2.webp",
  ev: "/images/image 3.webp",
  road: "/images/image 4.webp",
};
// ============================================================================
// SHARED HOOKS
// ============================================================================
function useInView() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, isVisible };
}

function FadeIn({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const { ref, isVisible } = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ============================================================================
// SECTION 1 — PAGE INTRODUCTION
// ============================================================================
function VehiclesIntroSection() {
  return (
    <section className="relative overflow-hidden bg-[#F7F3EA] py-20 lg:py-28 dark:bg-[#1E2328]">
      <div className="absolute left-0 top-0 h-full w-2 bg-[#B3261E]" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <FadeIn>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
              <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B3261E] dark:bg-[#F87171]/10 dark:text-[#F87171]">
                Vehicles We Service
              </span>
            </div>
            <h1 className="text-4xl font-black uppercase leading-[1.05] tracking-tight text-[#1E2328] sm:text-5xl lg:text-6xl dark:text-[#F7F3EA]">
              One Shop.
              <br />
              <span className="text-[#B3261E] dark:text-[#F87171]">Many Makes &amp; Models.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
              Mancinelli&apos;s Auto Repair Center services a wide range of domestic,
              European, Asian, hybrid, and electric vehicles.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#B3261E] px-7 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-[#9a1f19] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 dark:focus:ring-offset-[#1E2328]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Request an Appointment
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <a
                href="tel:+13037789761"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-[#1E2328] px-7 py-4 text-sm font-bold uppercase tracking-wide text-[#1E2328] transition-all duration-200 hover:-translate-y-1 hover:bg-[#1E2328] hover:text-[#F7F3EA] focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 dark:border-[#F7F3EA] dark:text-[#F7F3EA] dark:hover:bg-[#F7F3EA] dark:hover:text-[#1E2328]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Our Shop
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={150}>
            <div className="relative">
              <div className="relative overflow-hidden rounded-lg border-2 border-[#B3261E]/40 shadow-2xl">
                <Image
                  src={IMG.workshop}
                  alt="Mancinelli's repair workshop servicing a range of vehicle makes"
                  width={800}
                  height={600}
                  priority
                  className="h-72 w-full object-cover sm:h-80 lg:h-96"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent dark:from-[#1E2328]/80 dark:via-transparent" aria-hidden="true" />
                <p className="absolute bottom-4 left-5 text-xs font-bold uppercase tracking-widest text-white drop-shadow-lg">
                  Domestic · European · Asian · Hybrid · Electric
                </p>
              </div>
              <div className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-lg border-2 border-[#B3261E]/60" aria-hidden="true" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 2 — VEHICLE BRAND FILTER
// ============================================================================
type Category = "domestic" | "european" | "asian" | "hybrid-ev";

type Brand = { name: string; categories: Category[] };

const BRANDS: Brand[] = [
  // Domestic
  { name: "Ford", categories: ["domestic"] },
  { name: "Chevrolet", categories: ["domestic", "hybrid-ev"] },
  { name: "GMC", categories: ["domestic"] },
  { name: "Cadillac", categories: ["domestic"] },
  { name: "Buick", categories: ["domestic"] },
  { name: "Chrysler", categories: ["domestic"] },
  { name: "Dodge", categories: ["domestic"] },
  { name: "Jeep", categories: ["domestic"] },
  { name: "RAM", categories: ["domestic"] },
  { name: "Lincoln", categories: ["domestic"] },
  { name: "Tesla", categories: ["domestic", "hybrid-ev"] },
  // European
  { name: "BMW", categories: ["european"] },
  { name: "Mercedes-Benz", categories: ["european"] },
  { name: "Audi", categories: ["european"] },
  { name: "Volkswagen", categories: ["european"] },
  { name: "Porsche", categories: ["european"] },
  { name: "Volvo", categories: ["european"] },
  { name: "MINI", categories: ["european"] },
  { name: "Jaguar", categories: ["european"] },
  // Asian
  { name: "Toyota", categories: ["asian", "hybrid-ev"] },
  { name: "Honda", categories: ["asian"] },
  { name: "Nissan", categories: ["asian", "hybrid-ev"] },
  { name: "Mazda", categories: ["asian"] },
  { name: "Subaru", categories: ["asian"] },
  { name: "Hyundai", categories: ["asian", "hybrid-ev"] },
  { name: "Kia", categories: ["asian", "hybrid-ev"] },
  { name: "Lexus", categories: ["asian"] },
  { name: "Acura", categories: ["asian"] },
  { name: "Mitsubishi", categories: ["asian"] },
];

const FILTERS: { label: string; value: "all" | Category }[] = [
  { label: "All", value: "all" },
  { label: "Domestic", value: "domestic" },
  { label: "European", value: "european" },
  { label: "Asian", value: "asian" },
  { label: "Hybrid & EV", value: "hybrid-ev" },
];

function VehicleFilterSection() {
  const [active, setActive] = useState<"all" | Category>("all");

  const filtered = useMemo(
    () => (active === "all" ? BRANDS : BRANDS.filter((b) => b.categories.includes(active))),
    [active]
  );

  return (
    <section className="relative overflow-hidden bg-[#1E2328] py-20 lg:py-28 dark:bg-[#16191D]">
      {/* Faint background image */}
      <Image
        src={IMG.road}
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.06] dark:opacity-[0.08]"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
            <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#F87171]">
              Brand Directory
            </span>
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
          </div>
          <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-[#F7F3EA] sm:text-4xl lg:text-5xl">
            Find Your Make.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#9CA3AF]">
            Filter by origin to see the manufacturers we service. A brand may
            appear under more than one category.
          </p>
        </FadeIn>

        {/* Filter buttons */}
        <FadeIn delay={100}>
          <div
            role="group"
            aria-label="Filter vehicle brands by category"
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            {FILTERS.map((f) => {
              const isActive = active === f.value;
              return (
                <button
                  key={f.value}
                  onClick={() => setActive(f.value)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-bold uppercase tracking-wide transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 focus:ring-offset-[#1E2328] dark:focus:ring-offset-[#16191D] ${
                    isActive
                      ? "bg-[#B3261E] text-white shadow-md"
                      : "border border-[#F7F3EA]/20 bg-[#F7F3EA]/5 text-[#F7F3EA] hover:border-[#B3261E]/60 hover:text-[#F87171]"
                  }`}
                >
                  {f.value === "all" && <Filter className="h-4 w-4" aria-hidden="true" />}
                  {f.label}
                </button>
              );
            })}
          </div>
        </FadeIn>

        {/* Result count — announced to screen readers */}
        <p aria-live="polite" className="sr-only">
          Showing {filtered.length} vehicle brands.
        </p>

        {/* Brand grid — re-mounts on filter change so entrance animation replays */}
        <div key={active} className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filtered.map((brand, i) => (
            <div
              key={brand.name}
              className="animate-brand-in flex items-center justify-center rounded-lg border border-[#F7F3EA]/10 bg-[#2A2F35]/70 px-4 py-5 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#B3261E]/50 hover:bg-[#2A2F35] hover:shadow-lg"
              style={{ animationDelay: `${Math.min(i * 30, 600)}ms` }}
            >
              <span className="text-sm font-bold uppercase tracking-wide text-[#F7F3EA]">
                {brand.name}
              </span>
            </div>
          ))}
        </div>

        {/* Disclaimer note */}
        <FadeIn delay={150}>
          <div className="mx-auto mt-10 max-w-3xl rounded-lg border-l-4 border-[#B3261E] bg-[#B3261E]/5 p-4 dark:border-[#F87171] dark:bg-[#F87171]/5">
            <p className="flex items-start gap-2 text-xs leading-relaxed text-[#9CA3AF]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#F87171]" aria-hidden="true" />
              <span>
                Vehicle makes shown are examples. Please confirm your specific
                vehicle and service needs with our team.
              </span>
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 3 — HYBRID & ELECTRIC FEATURE
// ============================================================================
function HybridFeatureSection() {
  const models = ["Tesla", "Chevy Volt", "Chevy Bolt", "Nissan Leaf", "Other Hybrids"];

  return (
    <section className="relative overflow-hidden bg-[#F7F3EA] py-20 lg:py-28 dark:bg-[#1E2328]">
      <Image
        src={IMG.ev}
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.08] dark:opacity-[0.1]"
      />
      <div className="absolute inset-0 bg-[#F7F3EA]/70 dark:bg-[#1E2328]/80" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <FadeIn>
            <div className="relative">
              <div className="relative overflow-hidden rounded-lg border-2 border-[#B3261E]/40 shadow-2xl">
                <Image
                  src={IMG.ev}
                  alt="Electric vehicle being serviced by a technician"
                  width={800}
                  height={600}
                  loading="lazy"
                  className="h-72 w-full object-cover sm:h-80 lg:h-96"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent dark:from-[#1E2328]/80 dark:via-transparent" aria-hidden="true" />
                <div className="absolute bottom-5 left-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#F87171]">Hybrid &amp; EV</p>
                  <p className="mt-1 text-lg font-black uppercase text-white drop-shadow-lg">Electrified Care.</p>
                </div>
              </div>
              <div className="absolute -bottom-3 -left-3 -z-10 h-full w-full rounded-lg border-2 border-[#B3261E]/60" aria-hidden="true" />
            </div>
          </FadeIn>

          <FadeIn delay={150}>
            <div className="mb-4 flex items-center gap-3">
              <Zap className="h-5 w-5 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
              <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B3261E] dark:bg-[#F87171]/10 dark:text-[#F87171]">
                Electrified Vehicles
              </span>
            </div>
            <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-[#1E2328] sm:text-4xl lg:text-5xl dark:text-[#F7F3EA]">
              Driving Something
              <br />
              <span className="text-[#B3261E] dark:text-[#F87171]">Electrified?</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
              Hybrid and electric vehicles need specialized knowledge of their
              electrical systems, battery-related components, and
              vehicle-specific maintenance. We service them alongside every other
              make we work on.
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {models.map((m) => (
                <span
                  key={m}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1E2328]/15 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#1E2328] backdrop-blur-sm transition-colors duration-200 hover:border-[#B3261E] hover:text-[#B3261E] dark:border-[#F7F3EA]/15 dark:bg-[#2A2F35]/70 dark:text-[#F7F3EA] dark:hover:border-[#F87171] dark:hover:text-[#F87171]"
                >
                  <Leaf className="h-3.5 w-3.5 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
                  {m}
                </span>
              ))}
            </div>

            <Link
              href="/hybrid-ev"
              className="group mt-9 inline-flex items-center gap-2 rounded-lg bg-[#B3261E] px-7 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-[#9a1f19] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 dark:focus:ring-offset-[#1E2328]"
            >
              <Battery className="h-4 w-4" aria-hidden="true" />
              Explore Hybrid &amp; EV Services
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 4 — APPOINTMENT CTA (same structure/image/overlay as Hybrid CTA)
// ============================================================================
function VehiclesCTASection() {
  const PHONE_HREF = "tel:+13037789761";

  return (
    <section className="relative overflow-hidden py-20 lg:py-24" aria-label="Contact Mancinelli's">
      {/* Background image with Ken Burns */}
      <Image
        src={IMG.redCar}
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover animate-kenburns"
      />
      {/* Red overlay with multiply blend */}
      <div className="absolute inset-0 bg-[#B3261E]/85 mix-blend-multiply" aria-hidden="true" />
      <div className="absolute inset-0 bg-[#1E2328]/40" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Don&apos;t See Your Vehicle?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base text-white/90">
            Contact our team to discuss your vehicle&apos;s service needs.
          </p>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/15 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/25 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#B3261E]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Our Shop
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/15 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/25 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#B3261E]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Request an Appointment
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ============================================================================
// MAIN PAGE
// ============================================================================
export default function VehiclesPage() {
  return (
    <main>
      <VehiclesIntroSection />
      <VehicleFilterSection />
      <HybridFeatureSection />
      <VehiclesCTASection />
    </main>
  );
}