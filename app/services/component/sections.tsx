"use client";

import { useState, useEffect, useRef, type ReactNode, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Wrench, Disc3, Cog, Snowflake, ScanSearch, Zap, Phone, MapPin,
  Clock, Calendar, ArrowRight, ChevronDown, CheckCircle2, AlertCircle,
  Gauge, Car, Battery, Sparkles, ShieldCheck, Medal, Users,
} from "lucide-react";

// ============================================================================
// STOCK IMAGES — replace with local WebP files before launch
// ============================================================================
// ============================================================================
// STOCK IMAGES — Picsum (always working, no 404)
// هر seed یک تصویر ثابت می‌سازد که همیشه همان است
// ============================================================================

const IMG = {
  workshop: "/images/image 1.webp",
  engine: "/images/image 2.webp",
  road: "/images/image 3.webp",
  mechanic: "/images/image 4.webp",
  interior: "/images/image 5.webp",
  dashboard: "/images/image 6.webp",
  redCar: "/images/image 1.webp",
  vintage: "/images/image 2.webp",
  night: "/images/image 3.webp",
  winter: "/images/image 4.webp",
  snowCar: "/images/image 5.webp",
  tesla: "/images/image 1.webp",
  ev: "/images/image 2.webp",
  battery: "/images/image 3.webp",
  diagnostics: "/images/image 4.webp",
  brakes: "/images/image 5.webp",
  transmission: "/images/image 6.webp",
  ac: "/images/image 1.webp",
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
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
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
      className={`transition-all duration-700 ease-out ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ============================================================================
// SECTION 1 — PAGE INTRODUCTION (with large image)
// ============================================================================
function ServicesIntroSection() {
  return (
    <section className="relative overflow-hidden bg-[#F7F3EA] py-20 lg:py-28 dark:bg-[#1E2328]">
      {/* Decorative red stripe */}
      <div className="absolute left-0 top-0 h-full w-2 bg-[#B3261E]" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <FadeIn>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
              <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B3261E] dark:bg-[#F87171]/10 dark:text-[#F87171]">
                Our Services
              </span>
            </div>
            <h1 className="text-4xl font-black uppercase leading-[1.05] tracking-tight text-[#1E2328] sm:text-5xl lg:text-6xl dark:text-[#F7F3EA]">
              Automotive Care,
              <br />
              <span className="text-[#B3261E] dark:text-[#F87171]">Done Right.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
              From routine maintenance to advanced repairs, Mancinelli&apos;s Auto
              Repair Center provides automotive services for domestic, Asian,
              European, hybrid, and electric vehicles.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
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

          {/* Right — image with trust stats overlay */}
          <FadeIn delay={150}>
            <div className="relative">
              {/* Main image */}
              <div className="relative overflow-hidden rounded-lg border-2 border-[#B3261E]/30 shadow-2xl">
                <Image
                  src={IMG.workshop}
                  alt="Mancinelli's professional auto repair workshop with ASE-certified technicians"
                  width={800}
                  height={500}
                  priority
                  className="h-72 w-full object-cover sm:h-80 lg:h-96"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E2328]/80 via-[#1E2328]/20 to-transparent" aria-hidden="true" />
                <p className="absolute bottom-4 left-5 text-xs font-bold uppercase tracking-widest text-[#F7F3EA]/90">
                  Serving Denver Since 1950
                </p>
              </div>

              {/* Floating trust stats — positioned over bottom of image */}
              <div className="relative -mt-16 grid grid-cols-2 gap-3 px-4">
                {[
                  { icon: Calendar, label: "Since", value: "1950" },
                  { icon: Users, label: "Generations", value: "3" },
                  { icon: ShieldCheck, label: "ASE", value: "Blue Seal" },
                  { icon: Medal, label: "ASA", value: "Gold Medal" },
                ].map((s) => {
                  const Icon = s.icon;
                  return (
                    <div
                      key={s.label}
                      className="rounded-lg border border-[#1E2328]/10 bg-white/95 p-4 shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-[#F7F3EA]/10 dark:bg-[#2A2F35]/95"
                    >
                      <Icon className="h-5 w-5 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
                      <p className="mt-2 text-[12px] font-bold uppercase tracking-widest text-[#6B7280] dark:text-[#9CA3AF]">
                        {s.label}
                      </p>
                      <p className="mt-0.5 text-sm font-black uppercase text-[#1E2328] dark:text-[#F7F3EA]">
                        {s.value}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 2 — SERVICE CATEGORIES (with images in cards)
// ============================================================================
function ServiceCategoriesSection() {
  const categories = [
    {
      icon: Wrench,
      img: IMG.engine,
      alt: "Car engine bay open for inspection and oil service",
      slug: "maintenance",
      title: "Maintenance",
      description:
        "Preventive care that keeps your vehicle running smoothly and extends its life. Our technicians follow manufacturer-recommended service intervals for every make and model.",
      services: ["Oil Changes", "Cooling System Service", "Fuel Induction Service"],
    },
    {
      icon: Disc3,
      img: IMG.brakes,
      alt: "Vehicle brake disc and caliper during brake service",
      slug: "brakes",
      title: "Brakes, Alignment & Suspension",
      description:
        "Safe stopping and stable handling are non-negotiable. We inspect, service, and repair braking and suspension systems with precision equipment.",
      services: ["Brake Service", "Wheel Alignment"],
    },
    {
      icon: Cog,
      img: IMG.transmission,
      alt: "Mechanic working on engine and transmission repair",
      slug: "engine",
      title: "Engine, Transmission & Clutch",
      description:
        "From minor tune-ups to major overhauls, our ASE-certified technicians handle the heart and drivetrain of your vehicle with decades of experience.",
      services: [
        "Engine Repair",
        "Timing Belts",
        "Transmission Service",
        "Clutch Service",
        "Fuel Pump Service",
      ],
    },
    {
      icon: Snowflake,
      img: IMG.ac,
      alt: "Car interior air conditioning vents during A/C service",
      slug: "hvac",
      title: "Heating & A/C",
      description:
        "Denver winters are cold and summers are hot. We service both heating and air conditioning systems, including the newer R1234yf refrigerant used in modern vehicles.",
      services: ["Air Conditioning Service", "R1234yf Refrigerant Service"],
    },
    {
      icon: ScanSearch,
      img: IMG.diagnostics,
      alt: "Technician using diagnostic scan tool on a vehicle",
      slug: "diagnostics",
      title: "Diagnostics & Emissions",
      description:
        "Advanced scan tools and decades of diagnostic experience let us pinpoint issues quickly. We also handle Colorado emissions testing and related repairs.",
      services: [
        "Check Engine Diagnosis",
        "Emissions Testing",
        "Exhaust & Muffler Service",
      ],
    },
    {
      icon: Zap,
      img: IMG.ev,
      alt: "Electric vehicle charging, hybrid and EV specialist service",
      slug: "hybrid-ev",
      title: "Hybrid & Electric",
      description:
        "Hybrid and electric vehicles require specialized training. Our team services high-voltage systems, battery-related components, and EV-specific maintenance safely and correctly.",
      services: [
        "Hybrid Vehicle Service",
        "Electric Vehicle Service",
        "Tesla",
        "Chevy Volt",
        "Chevy Bolt",
        "Nissan Leaf",
      ],
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#F7F3EA] py-20 lg:py-28 dark:bg-[#1E2328]">
      {/* Background image — واضح‌تر دیده شود */}
      <Image
        src={IMG.workshop}
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.12] dark:opacity-[0.15]"
      />
      {/* Overlay خیلی ملایم برای خوانایی متن */}
      <div className="absolute inset-0 bg-[#F7F3EA]/60 dark:bg-[#1E2328]/70" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
            <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B3261E] dark:text-[#F87171]">
              What We Offer
            </span>
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
          </div>
          <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-[#1E2328] sm:text-4xl lg:text-5xl dark:text-[#F7F3EA]">
            Six Categories of Expert Care.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
            Every service backed by ASE-certified technicians, modern diagnostic
            equipment, and a family commitment to doing it right the first time.
          </p>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <FadeIn key={cat.slug} delay={i * 80}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-[#1E2328]/10 bg-white/70 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#B3261E]/40 hover:shadow-xl dark:border-[#F7F3EA]/10 dark:bg-[#2A2F35]/70">
                  {/* Top accent bar */}
                  <div className="h-1 w-full bg-[#B3261E]/60 transition-all duration-300 group-hover:bg-[#B3261E]" aria-hidden="true" />

                  {/* Image block with hover zoom */}
                  <div className="relative h-44 overflow-hidden bg-[#1E2328]">
                    <Image
                      src={cat.img}
                      alt={cat.alt}
                      width={800}
                      height={450}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent dark:from-[#1E2328]/70 dark:via-transparent" aria-hidden="true" />
                  </div>

                  {/* Icon badge */}
                  <div className="absolute left-7 top-[calc(11rem+4px)] z-20 flex h-12 w-12 items-center justify-center rounded-lg bg-[#B3261E] shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>

                  {/* Content — flex column برای push کردن دکمه به پایین */}
                  <div className="relative z-10 flex flex-1 flex-col bg-white/50 p-8 pt-12 backdrop-blur-sm dark:bg-[#2A2F35]/50">
                    <h3 className="text-xl font-black uppercase tracking-wide text-[#1E2328] dark:text-[#F7F3EA]">
                      {cat.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
                      {cat.description}
                    </p>

                    {/* flex-1 باعث می‌شود این بخش فضای خالی را پر کند و دکمه به پایین برود */}
                    <ul className="mt-5 flex-1 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {cat.services.map((s) => (
                        <li
                          key={s}
                          className="flex items-start gap-2 text-sm text-[#4B5563] dark:text-[#D1D5DB]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>

                    {/* دکمه — همیشه در پایین کارت */}
                    <Link
                      href={`/contact?service=${cat.slug}`}
                      className="group/btn mt-7 inline-flex items-center justify-center gap-2 rounded-lg border border-[#1E2328]/20 bg-[#1E2328]/5 px-6 py-3 text-sm font-bold uppercase tracking-wide text-[#1E2328] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B3261E] hover:bg-[#B3261E] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 focus:ring-offset-white dark:border-[#F7F3EA]/20 dark:bg-[#F7F3EA]/5 dark:text-[#F7F3EA] dark:focus:ring-offset-[#2A2F35]"
                    >
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                      Request This Service
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 3 — MAINTENANCE CHECKER (with subtle background)
// ============================================================================
type MaintenanceItem = {
  name: string;
  slug: string;
  minMileage: number;
  maxMileage: number;
  vehicleTypes: ("gas" | "hybrid" | "electric")[];
  note: string;
};

const MAINTENANCE_ITEMS: MaintenanceItem[] = [
  {
    name: "Oil Change",
    slug: "maintenance",
    minMileage: 3000,
    maxMileage: 200000,
    vehicleTypes: ["gas", "hybrid"],
    note: "Typically every 3,000–7,500 miles depending on vehicle and oil type.",
  },
  {
    name: "Tire Rotation",
    slug: "maintenance",
    minMileage: 5000,
    maxMileage: 200000,
    vehicleTypes: ["gas", "hybrid", "electric"],
    note: "Recommended every 5,000–7,500 miles for even tire wear.",
  },
  {
    name: "Brake Inspection",
    slug: "brakes",
    minMileage: 10000,
    maxMileage: 200000,
    vehicleTypes: ["gas", "hybrid", "electric"],
    note: "Annual inspection recommended; sooner if you notice noise or reduced stopping.",
  },
  {
    name: "Coolant Inspection",
    slug: "maintenance",
    minMileage: 30000,
    maxMileage: 200000,
    vehicleTypes: ["gas", "hybrid"],
    note: "Check levels and condition; full flush typically every 30,000–50,000 miles.",
  },
  {
    name: "Timing Belt Inspection",
    slug: "engine",
    minMileage: 60000,
    maxMileage: 120000,
    vehicleTypes: ["gas"],
    note: "Critical inspection window; replacement often due between 60,000–100,000 miles.",
  },
  {
    name: "Battery System Check",
    slug: "hybrid-ev",
    minMileage: 50000,
    maxMileage: 200000,
    vehicleTypes: ["hybrid", "electric"],
    note: "High-voltage battery health and cooling system inspection.",
  },
  {
    name: "Regenerative Brake Service",
    slug: "hybrid-ev",
    minMileage: 40000,
    maxMileage: 200000,
    vehicleTypes: ["hybrid", "electric"],
    note: "Hybrid and EV brake systems need specialized inspection due to regen braking.",
  },
];

function MaintenanceCheckerSection() {
  const [mileage, setMileage] = useState(30000);
  const [vehicleType, setVehicleType] = useState<"gas" | "hybrid" | "electric">("gas");

  const recommendations = MAINTENANCE_ITEMS.filter((item) => {
    const inRange = mileage >= item.minMileage && mileage <= item.maxMileage;
    const matchesType = item.vehicleTypes.includes(vehicleType);
    return inRange && matchesType;
  });

  const formatMileage = (n: number) => n.toLocaleString();

  return (
    <section className="relative overflow-hidden bg-[#F7F3EA] py-20 lg:py-28 dark:bg-[#1E2328]">
      {/* Subtle background image */}
      <Image
        src={IMG.road}
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.04]"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
            <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B3261E] dark:bg-[#F87171]/10 dark:text-[#F87171]">
              Interactive Tool
            </span>
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
          </div>
          <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-[#1E2328] sm:text-4xl lg:text-5xl dark:text-[#F7F3EA]">
            Maintenance Checker.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
            Get a general idea of what maintenance items may be worth discussing
            with our technicians based on your vehicle&apos;s mileage and type.
          </p>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-[#1E2328]/10 bg-white/95 p-6 shadow-xl backdrop-blur-sm sm:p-10 dark:border-[#F7F3EA]/10 dark:bg-[#2A2F35]/95">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div>
                <label htmlFor="mileage-slider" className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-bold uppercase tracking-wide text-[#1E2328] dark:text-[#F7F3EA]">
                    Current Mileage
                  </span>
                  <span className="rounded-md bg-[#B3261E]/10 px-3 py-1 text-sm font-black text-[#B3261E] dark:bg-[#F87171]/10 dark:text-[#F87171]">
                    {formatMileage(mileage)} mi
                  </span>
                </label>
                <input
                  id="mileage-slider"
                  type="range"
                  min={0}
                  max={200000}
                  step={1000}
                  value={mileage}
                  onChange={(e) => setMileage(Number(e.target.value))}
                  className="w-full cursor-pointer accent-[#B3261E]"
                  aria-label="Vehicle mileage"
                />
                <div className="mt-2 flex justify-between text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                  <span>0</span>
                  <span>200,000 mi</span>
                </div>
              </div>

              <div>
                <label htmlFor="vehicle-type" className="mb-3 block text-sm font-bold uppercase tracking-wide text-[#1E2328] dark:text-[#F7F3EA]">
                  Vehicle Type
                </label>
                <div className="relative">
                  <select
                    id="vehicle-type"
                    value={vehicleType}
                    onChange={(e) => setVehicleType(e.target.value as "gas" | "hybrid" | "electric")}
                    className="w-full appearance-none rounded-lg border border-[#1E2328]/20 bg-white px-4 py-3 pr-10 text-sm font-semibold text-[#1E2328] transition-colors focus:border-[#B3261E] focus:outline-none focus:ring-2 focus:ring-[#B3261E] dark:border-[#F7F3EA]/20 dark:bg-[#1E2328] dark:text-[#F7F3EA]"
                  >
                    <option value="gas">Gas</option>
                    <option value="hybrid">Hybrid</option>
                    <option value="electric">Electric</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[#6B7280]" aria-hidden="true" />
                </div>
                <div className="mt-3 flex items-center gap-2 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                  {vehicleType === "gas" && <Car className="h-4 w-4" aria-hidden="true" />}
                  {vehicleType === "hybrid" && <Sparkles className="h-4 w-4" aria-hidden="true" />}
                  {vehicleType === "electric" && <Battery className="h-4 w-4" aria-hidden="true" />}
                  <span>
                    {vehicleType === "gas" && "Conventional gasoline vehicle"}
                    {vehicleType === "hybrid" && "Hybrid (gas + electric)"}
                    {vehicleType === "electric" && "Fully electric vehicle"}
                  </span>
                </div>
              </div>
            </div>

            <div className="my-8 h-px bg-[#1E2328]/10 dark:bg-[#F7F3EA]/10" aria-hidden="true" />

            <div>
              <div className="mb-4 flex items-center gap-2">
                <Gauge className="h-5 w-5 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
                <h3 className="text-lg font-black uppercase tracking-wide text-[#1E2328] dark:text-[#F7F3EA]">
                  Items to Ask About
                </h3>
                <span className="ml-auto rounded-full bg-[#B3261E]/10 px-3 py-1 text-xs font-bold text-[#B3261E] dark:bg-[#F87171]/10 dark:text-[#F87171]">
                  {recommendations.length} item{recommendations.length !== 1 ? "s" : ""}
                </span>
              </div>

              {recommendations.length === 0 ? (
                <div className="rounded-lg border border-dashed border-[#6B7280]/30 bg-[#6B7280]/5 p-8 text-center">
                  <AlertCircle className="mx-auto h-10 w-10 text-[#6B7280]" aria-hidden="true" />
                  <p className="mt-3 text-sm text-[#6B7280] dark:text-[#9CA3AF]">
                    No general maintenance items flagged at this mileage for your
                    vehicle type. This is normal for very low mileage — still
                    follow your owner&apos;s manual schedule.
                  </p>
                </div>
              ) : (
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {recommendations.map((item) => (
                    <li
                      key={item.name}
                      className="rounded-lg border border-[#1E2328]/10 bg-[#F7F3EA]/50 p-4 transition-all duration-200 hover:border-[#B3261E]/30 hover:shadow-sm dark:border-[#F7F3EA]/10 dark:bg-[#1E2328]/50"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-bold text-[#1E2328] dark:text-[#F7F3EA]">
                          {item.name}
                        </p>
                        <span className="flex-shrink-0 rounded-md bg-[#B3261E]/10 px-2 py-0.5 text-[12px] font-bold uppercase text-[#B3261E] dark:bg-[#F87171]/10 dark:text-[#F87171]">
                          {formatMileage(item.minMileage)}–{formatMileage(item.maxMileage)}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
                        {item.note}
                      </p>
                      <Link
                        href={`/contact?service=${item.slug}`}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#B3261E] transition-all duration-200 hover:gap-2.5 dark:text-[#F87171]"
                      >
                        Ask Mancinelli&apos;s About This
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-8 rounded-lg border-l-4 border-[#B3261E] bg-[#B3261E]/5 p-4 dark:border-[#F87171] dark:bg-[#F87171]/5">
              <p className="flex items-start gap-2 text-xs leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
                <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
                <span>
                  <strong className="text-[#1E2328] dark:text-[#F7F3EA]">General guide only.</strong>{" "}
                  Your owner&apos;s manual and our technicians will confirm what
                  your vehicle needs.
                </span>
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 4 — FAQ ACCORDION (with side image on desktop)
// ============================================================================
function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "What types of vehicles do you service?",
      a: "We service all makes and models — domestic, Asian, and European. Our shop is equipped to handle everything from classic American cars to modern European imports.",
    },
    {
      q: "Do you work on hybrid and electric vehicles?",
      a: "Yes. We service hybrid and electric vehicles including Tesla, Chevy Volt, Chevy Bolt, Nissan Leaf, and other hybrids. Our technicians are trained in high-voltage safety and EV-specific maintenance.",
    },
    {
      q: "What automotive services do you provide?",
      a: "We offer maintenance (oil changes, cooling system, fuel induction), brakes and alignment, engine and transmission repair, heating and A/C service (including R1234yf refrigerant), diagnostics and emissions, and hybrid/electric vehicle service.",
    },
    {
      q: "Do you offer a local shuttle?",
      a: "Yes. We provide a free local shuttle to take you to work, home, or errands while your vehicle is being serviced. We also offer free pick-up and delivery, and can arrange a rental car when needed.",
    },
    {
      q: "Can I drop off my vehicle after business hours?",
      a: "Yes. We have a night drop available so you can leave your vehicle and keys after our regular hours of Monday–Friday, 7:00 AM–5:00 PM.",
    },
    {
      q: "What warranty applies to repairs?",
      a: "[Confirm with client – warranty terms differ between available sources.]",
    },
  ];

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleKeyDown = (e: KeyboardEvent, index: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle(index);
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#F7F3EA] py-20 lg:py-28 dark:bg-[#16191D]">
      {/* Faint background image */}
      <Image
        src={IMG.night}
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.04] dark:opacity-[0.06]"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          {/* Left — image */}
          <FadeIn>
            <div className="relative">
              <div className="relative overflow-hidden rounded-lg border-2 border-[#B3261E]/40 shadow-2xl">
                <Image
                  src={IMG.vintage}
                  alt="Classic American car representing Mancinelli's heritage since 1950"
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="h-80 w-full object-cover sm:h-96 lg:h-[520px]"
                />
                {/* Gradient overlay — adapts to both themes */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent dark:from-[#1E2328]/80 dark:via-transparent" aria-hidden="true" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#F87171]">
                    Est. 1950
                  </p>
                  <p className="mt-1 text-lg font-black uppercase text-white drop-shadow-lg">
                    Questions? We Have Answers.
                  </p>
                </div>
              </div>
              {/* Decorative red offset frame */}
              <div className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-lg border-2 border-[#B3261E]/60" aria-hidden="true" />
            </div>
          </FadeIn>

          {/* Right — accordion */}
          <FadeIn delay={150}>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
              <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B3261E] dark:text-[#F87171]">
                FAQ
              </span>
            </div>
            <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-[#1E2328] sm:text-4xl lg:text-5xl dark:text-[#F7F3EA]">
              Common Questions.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
              Quick answers to the questions we hear most often from Denver drivers.
            </p>

            <div className="mt-8 divide-y divide-[#1E2328]/10 rounded-2xl border border-[#1E2328]/10 bg-white shadow-sm dark:divide-[#F7F3EA]/10 dark:border-[#F7F3EA]/10 dark:bg-[#2A2F35]">
              {faqs.map((faq, i) => {
                const isOpen = openIndex === i;
                return (
                  <div key={i}>
                    <button
                      onClick={() => toggle(i)}
                      onKeyDown={(e) => handleKeyDown(e, i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-200 hover:bg-[#B3261E]/5 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#B3261E] dark:hover:bg-[#F7F3EA]/5"
                    >
                      <span className="text-sm font-bold text-[#1E2328] sm:text-base dark:text-[#F7F3EA]">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 flex-shrink-0 text-[#B3261E] transition-transform duration-300 dark:text-[#F87171] ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      id={`faq-panel-${i}`}
                      role="region"
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-5 text-sm leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 5 — FINAL CTA (with background image + Ken Burns)
// ============================================================================
function ServicesCTASection() {
  const PHONE_HREF = "tel:+13037789761";
  const MAPS_URL =
    "https://www.google.com/maps/dir/?api=1&destination=375+Logan+Street+Denver+CO+80203";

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
            Need Help With Your Vehicle?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base text-white/90">
            Bring your car to our downtown Denver shop or give us a call. We&apos;re
            here to keep you moving safely.
          </p>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-3">
            <a
              href={PHONE_HREF}
              className="flex items-center gap-4 rounded-lg border border-white/20 bg-white/10 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/20 hover:shadow-xl"
            >
              <Phone className="h-6 w-6 flex-shrink-0 text-white" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-white/70">Call Us</p>
                <p className="mt-1 text-base font-bold text-white">(303) 778-9761</p>
              </div>
            </a>
            <div className="flex cursor-default items-center gap-4 rounded-lg border border-white/20 bg-white/10 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/20 hover:shadow-xl">
              <Clock className="h-6 w-6 flex-shrink-0 text-white" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-white/70">Hours</p>
                <p className="mt-1 text-base font-bold text-white">Mon – Fri · 7AM – 5PM</p>
              </div>
            </div>
            <div className="flex cursor-default items-center gap-4 rounded-lg border border-white/20 bg-white/10 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/20 hover:shadow-xl">
              <MapPin className="h-6 w-6 flex-shrink-0 text-white" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-white/70">Location</p>
                <p className="mt-1 text-base font-bold text-white">375 Logan St, Denver</p>
              </div>
            </div>
          </div>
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
            </Link>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/15 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/25 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#B3261E]"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Get Directions
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ============================================================================
// MAIN PAGE
// ============================================================================
export default function ServicesPage() {
  return (
    <main>
      <ServicesIntroSection />
      <ServiceCategoriesSection />
      <MaintenanceCheckerSection />
      <FAQSection />
      <ServicesCTASection />
    </main>
  );
}