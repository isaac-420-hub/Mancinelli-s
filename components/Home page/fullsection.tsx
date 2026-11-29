"use client";

import Image from "next/image";
import { useState, useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import {
  Calendar, Users, ShieldCheck, Medal, Wrench, Disc3, Cog, Snowflake,
  ScanSearch, Zap, Car, Moon, ClipboardCheck, MessageSquare, Truck,
  CreditCard, Quote, MapPin, Phone, Clock, ExternalLink, ArrowRight,
  CheckCircle2, Sparkles,
} from "lucide-react";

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
};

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
    <div ref={ref} className={`transition-all duration-700 ease-out ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

// ============================================================================
// SECTION 1 — TRUST BAR
// ============================================================================
function TrustBarSection() {
  const items = [
    { icon: Calendar, label: "Since 1950", sub: "75+ Years of Service" },
    { icon: Users, label: "Three Generations", sub: "Family Owned & Operated" },
    { icon: ShieldCheck, label: "ASE Blue Seal", sub: "Seal of Excellence Facility" },
    { icon: Medal, label: "ASA Gold Medallion", sub: "Repair Facility Certified" },
  ];
  return (
    <section className="relative overflow-hidden bg-[#1E2328] py-12 dark:bg-[#16191D]" aria-label="Why trust Mancinelli's">
      <Image src={IMG.workshop} alt="" aria-hidden="true" fill sizes="100vw" className="absolute inset-0 h-full w-full object-cover opacity-[0.07]" />
      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-0">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <FadeIn key={item.label} delay={i * 80}>
                <div className="flex items-center gap-4 md:justify-center md:border-r md:border-[#F7F3EA]/10 md:last:border-r-0 md:px-6">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-md border border-[#B3261E]/40 bg-[#B3261E]/10">
                    <Icon className="h-6 w-6 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-wide text-[#F7F3EA]">{item.label}</p>
                    <p className="mt-0.5 text-xs text-[#9CA3AF]">{item.sub}</p>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 2 — SERVICES OVERVIEW (آیکون‌ها درست شدند)
// ============================================================================
function ServicesOverviewSection() {
  const services = [
    { icon: Wrench, img: IMG.engine, alt: "Car engine bay open for inspection and oil service", title: "Maintenance", items: ["Oil changes", "Tire-related maintenance", "Cooling system service"], href: "/services?service=maintenance" },
    { icon: Disc3, img: IMG.road, alt: "Vehicle driving on a mountain road, brakes and alignment in action", title: "Brakes, Alignment & Suspension", items: ["Brake service", "Wheel alignment", "Suspension repair"], href: "/services?service=brakes" },
    { icon: Cog, img: IMG.mechanic, alt: "Mechanic working on an engine repair at the shop", title: "Engine, Transmission & Clutch", items: ["Engine repair", "Transmission service", "Clutch service", "Timing belts"], href: "/services?service=engine" },
    { icon: Snowflake, img: IMG.interior, alt: "Car interior with air conditioning vents during A/C service", title: "Heating & A/C", items: ["Air conditioning service", "R1234yf refrigerant service", "Heating repair"], href: "/services?service=hvac" },
    { icon: ScanSearch, img: IMG.dashboard, alt: "Dashboard with check engine light during diagnostics", title: "Diagnostics & Emissions", items: ["Check engine diagnosis", "Emissions testing", "Fuel system service"], href: "/services?service=diagnostics" },
    { icon: Zap, img: IMG.night, alt: "Electric vehicle charging at night, hybrid and EV specialist care", title: "Hybrid & Electric", items: ["Hybrid vehicle service", "Electric vehicle service", "Battery diagnostics"], href: "/hybrid-ev" },
  ];

  return (
    <section className="bg-[#F7F3EA] py-20 lg:py-28 dark:bg-[#1E2328]">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
            {/* Eyebrow با pill background برای خوانایی در dark mode */}
            <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B3261E] dark:bg-[#F87171]/10 dark:text-[#F87171]">
              What We Do
            </span>
            <span className="h-px w-10 bg-[#B3261E] dark:bg-[#F87171]" aria-hidden="true" />
          </div>
          <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-[#1E2328] sm:text-4xl lg:text-5xl dark:text-[#F7F3EA]">
            Complete Care for Every Mile.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
            From routine maintenance to complex automotive repairs, our team services a wide range of domestic, Asian, European, hybrid, and electric vehicles.
          </p>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <FadeIn key={s.title} delay={i * 80}>
                {/* article خودش relative است، overflow-hidden ندارد */}
                <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-[#1E2328]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B3261E]/40 hover:shadow-xl dark:border-[#F7F3EA]/10 dark:bg-[#2A2F35]">
                  {/* Image block — فقط این overflow-hidden دارد */}
                  <div className="relative h-44 overflow-hidden bg-[#1E2328]">
                    <Image src={s.img} alt={s.alt} width={800} height={450} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1E2328]/60 via-transparent to-transparent" aria-hidden="true" />
                  </div>

                  {/* آیکون: حالا داخل article (نه داخل div تصویر) با top دقیقاً روی مرز */}
                  <div className="absolute left-7 top-36 z-20 flex h-12 w-12 items-center justify-center rounded-md bg-[#B3261E] shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>

                  {/* Content — pt-10 بجای pt-9 تا آیکون جا داشته باشد */}
                  <div className="relative z-10 flex flex-1 flex-col bg-white p-7 pt-10 dark:bg-[#2A2F35]">
                    <h3 className="text-lg font-bold uppercase tracking-wide text-[#1E2328] dark:text-[#F7F3EA]">{s.title}</h3>
                    <ul className="mt-4 flex-1 space-y-2">
                      {s.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-[#6B7280] dark:text-[#9CA3AF]">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href={s.href} className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#B3261E] transition-all duration-200 hover:gap-3 dark:text-[#F87171] dark:hover:text-[#FCA5A5] focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 dark:focus:ring-offset-[#2A2F35]">
                      Learn More
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
// SECTION 3 — HYBRID & EV
// ============================================================================
function HybridEVSection() {
  const vehicles = ["Tesla", "Chevy Volt", "Chevy Bolt", "Nissan Leaf", "Other Hybrids"];

  return (
    <section className="relative overflow-hidden py-24 lg:py-32" aria-label="Hybrid and electric vehicle services">
      <Image src={IMG.night} alt="" aria-hidden="true" fill sizes="100vw" className="absolute inset-0 h-full w-full object-cover animate-kenburns" />
      <div className="absolute inset-0 bg-[#1E2328]/85 dark:bg-[#1E2328]/90" aria-hidden="true" />
      <div className="absolute left-0 top-0 h-full w-2 bg-[#B3261E]" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <div className="mb-4 flex items-center gap-3">
              <Sparkles className="h-5 w-5 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
              <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B3261E] dark:bg-[#F87171]/10 dark:text-[#F87171]">
                Hybrid & Electric Specialists
              </span>
            </div>
            <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-[#F7F3EA] sm:text-4xl lg:text-5xl">
              Modern Technology.
              <br />
              <span className="text-[#B3261E] dark:text-[#F87171]">Experienced Hands.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#D1D5DB]">
              Hybrid and electric vehicles require specialized knowledge of their electrical systems, battery-related components, and vehicle-specific maintenance requirements. Our ASE-certified technicians are trained to service the latest green technology with the same care we&apos;ve provided since 1950.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {vehicles.map((v) => (
                <span key={v} className="rounded-full border border-[#F7F3EA]/20 bg-[#F7F3EA]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-[#F7F3EA] backdrop-blur-sm transition-all duration-200 hover:border-[#B3261E] hover:text-[#F87171]">
                  {v}
                </span>
              ))}
            </div>
            <Link href="/hybrid-ev" className="group mt-9 inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/15 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/25 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#1E2328]">
              Explore Hybrid & EV Services
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </FadeIn>

          <FadeIn delay={150}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "High-Voltage Safety", value: "Certified" },
                { label: "Battery Diagnostics", value: "Advanced" },
                { label: "Regen Brake Service", value: "Specialized" },
                { label: "Software Updates", value: "Dealer-Level" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-lg border border-[#F7F3EA]/10 bg-[#F7F3EA]/5 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#B3261E]/50">
                  <p className="text-sm text-[#9CA3AF]">{stat.label}</p>
                  <p className="mt-2 text-xl font-black uppercase text-[#F7F3EA]">{stat.value}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 4 — AMENITIES
// ============================================================================
function AmenitiesSection() {
  const main = [
    { icon: Car, img: IMG.redCar, alt: "Free local shuttle car waiting outside the repair shop", title: "Free Local Shuttle", desc: "To work, home, or errands" },
    { icon: Moon, img: IMG.road, alt: "Customer dropping off a vehicle at night after hours", title: "Night Drop", desc: "Leave your keys after hours" },
    { icon: ClipboardCheck, img: IMG.mechanic, alt: "Digital inspection photos of a vehicle being reviewed", title: "Digital Inspections", desc: "Photos & reports sent to you" },
    { icon: MessageSquare, img: IMG.dashboard, alt: "Phone showing text update from the auto repair shop", title: "Text Updates", desc: "Real-time service notifications" },
  ];
  const extras = [
    { icon: Truck, text: "Free Pick-up and Delivery" },
    { icon: Car, text: "Rental Car Arrangements When Needed" },
    { icon: CreditCard, text: "Online Payments" },
  ];

  return (
    <section className="bg-[#F7F3EA] py-20 lg:py-24 dark:bg-[#1E2328]">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#B3261E] dark:bg-[#F87171]" aria-hidden="true" />
            <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B3261E] dark:bg-[#F87171]/10 dark:text-[#F87171]">
              Customer Comfort
            </span>
            <span className="h-px w-10 bg-[#B3261E] dark:bg-[#F87171]" aria-hidden="true" />
          </div>
          <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-[#1E2328] sm:text-4xl lg:text-5xl dark:text-[#F7F3EA]">
            Service That Respects Your Time.
          </h2>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {main.map((a, i) => {
            const Icon = a.icon;
            return (
              <FadeIn key={a.title} delay={i * 80}>
                <div className="group overflow-hidden rounded-lg border border-[#1E2328]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-[#F7F3EA]/10 dark:bg-[#2A2F35]">
                  <div className="relative h-36 overflow-hidden bg-[#1E2328]">
                    <Image src={a.img} alt={a.alt} width={600} height={400} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
                    <div className="absolute inset-0 bg-[#1E2328]/40" aria-hidden="true" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 shadow-md transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-6 w-6 text-[#B3261E]" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-base font-bold uppercase tracking-wide text-[#1E2328] dark:text-[#F7F3EA]">{a.title}</h3>
                    <p className="mt-1 text-sm text-[#6B7280] dark:text-[#9CA3AF]">{a.desc}</p>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn delay={200}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-lg border border-[#1E2328]/10 bg-white/60 px-6 py-5 backdrop-blur-sm dark:border-[#F7F3EA]/10 dark:bg-[#2A2F35]/60">
            {extras.map((e) => {
              const Icon = e.icon;
              return (
                <div key={e.text} className="flex items-center gap-2 text-sm font-semibold text-[#1E2328] dark:text-[#F7F3EA]">
                  <Icon className="h-4 w-4 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
                  {e.text}
                </div>
              );
            })}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 5 — OUR STORY PREVIEW
// ============================================================================
function OurStoryPreviewSection() {
  const milestones = [
    { year: "1950", text: "Fred Mancinelli opens full-service gas station at 375 Logan St." },
    { year: "1960", text: "Sons Anthony & Ralph buy the business, open second location." },
    { year: "1985", text: "Steve Mancinelli takes over the second location." },
    { year: "1992", text: "Steve becomes sole owner at the original Logan Street shop." },
    { year: "Today", text: "Third generation continues the family tradition." },
  ];

  return (
    <section className="relative overflow-hidden bg-[#1E2328] py-20 lg:py-24 dark:bg-[#16191D]">
      <div className="absolute right-0 top-0 h-full w-2 bg-[#B3261E]" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <div className="relative mb-10 overflow-hidden rounded-lg border-2 border-[#B3261E]/50 shadow-2xl">
              <Image src="/images/image 3.webp" alt="Classic vintage car interior, evoking the shop's 1950s origins" width={1000} height={600} loading="lazy" className="h-56 w-full object-cover sm:h-64" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E2328]/80 to-transparent" aria-hidden="true" />
              <p className="absolute bottom-4 left-5 text-xs font-bold uppercase tracking-widest text-[#F7F3EA]/80">Where it all began · 1950</p>
            </div>

            <div className="relative border-l-2 border-[#B3261E]/40 pl-8">
              {milestones.map((m) => (
                <div key={m.year} className="relative mb-7 last:mb-0">
                  <span className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#B3261E] bg-[#1E2328]" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-[#B3261E] dark:bg-[#F87171]" />
                  </span>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#B3261E] dark:text-[#F87171]">{m.year}</p>
                  <p className="mt-1 text-sm text-[#F7F3EA]/80">{m.text}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={150}>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[#B3261E] dark:bg-[#F87171]" aria-hidden="true" />
              <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B3261E] dark:bg-[#F87171]/10 dark:text-[#F87171]">
                Our Story
              </span>
            </div>
            <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-[#F7F3EA] sm:text-4xl lg:text-5xl">
              Three Generations.
              <br />
              <span className="text-[#B3261E] dark:text-[#F87171]">One Family Tradition.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#9CA3AF]">
              Founded by Fred Mancinelli on January 9, 1950, at 375 Logan Street as a full-service gas station, our shop has grown through the dedication of Anthony, Ralph, and Steve Mancinelli. Today, we continue to serve Denver with the same family values that started it all.
            </p>
            <Link href="/our-story" className="group mt-9 inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/15 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/25 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#1E2328]">
              Discover Our Story
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 6 — TESTIMONIALS
// ============================================================================
function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden bg-[#F7F3EA] py-20 lg:py-24 dark:bg-[#1E2328]">
      <Image src={IMG.workshop} alt="" aria-hidden="true" fill sizes="100vw" className="absolute inset-0 h-full w-full object-cover opacity-[0.04]" />
      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#B3261E] dark:bg-[#F87171]" aria-hidden="true" />
            <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B3261E] dark:bg-[#F87171]/10 dark:text-[#F87171]">
              Customer Reviews
            </span>
            <span className="h-px w-10 bg-[#B3261E] dark:bg-[#F87171]" aria-hidden="true" />
          </div>
          <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-[#1E2328] sm:text-4xl lg:text-5xl dark:text-[#F7F3EA]">
            Trusted by Denver Drivers.
          </h2>
          <p className="mt-4 text-sm text-[#6B7280] dark:text-[#9CA3AF]">Real reviews from real customers will be added here.</p>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[1, 2, 3].map((n, i) => (
            <FadeIn key={n} delay={i * 100}>
              <article className="relative flex h-full flex-col rounded-lg border-2 border-dashed border-[#6B7280]/30 bg-white/70 p-7 backdrop-blur-sm transition-all duration-300 hover:border-[#B3261E]/40 hover:shadow-lg dark:bg-[#2A2F35]/70">
                <span className="absolute right-4 top-4 rounded-full bg-[#6B7280]/15 px-3 py-1 text-[12px] font-bold uppercase tracking-widest text-[#6B7280]">Placeholder</span>
                <Quote className="mb-4 h-8 w-8 text-[#B3261E]/40 dark:text-[#F87171]/50" aria-hidden="true" />
                <p className="flex-1 text-sm italic leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">[Customer review – to be added]</p>
                <div className="mt-6 flex items-center gap-3 border-t border-[#6B7280]/20 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#6B7280]/15 text-xs font-bold text-[#6B7280]" aria-hidden="true">??</div>
                  <div>
                    <p className="text-sm font-bold text-[#1E2328] dark:text-[#F7F3EA]">[Customer name – to be added]</p>
                    <p className="mt-0.5 text-xs text-[#6B7280]">Denver, CO</p>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 7 — FINAL CTA
// ============================================================================
function FinalCTASection() {
  const PHONE_HREF = "tel:+13037789761";
  const MAPS_URL = "https://www.google.com/maps/dir/?api=1&destination=375+Logan+Street+Denver+CO+80203";

  return (
    <section className="relative overflow-hidden py-20 lg:py-24" aria-label="Contact Mancinelli's">
      <Image src={IMG.redCar} alt="" aria-hidden="true" fill sizes="100vw" className="absolute inset-0 h-full w-full object-cover animate-kenburns" />
      <div className="absolute inset-0 bg-[#B3261E]/85 mix-blend-multiply" aria-hidden="true" />
      <div className="absolute inset-0 bg-[#1E2328]/40" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Your Vehicle Deserves
            <br />
            Experienced Care.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base text-white/90">
            Visit us at our downtown Denver shop or give us a call. We&apos;re here to keep you moving safely.
          </p>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-3">
            <a href={PHONE_HREF} className="flex items-center gap-4 rounded-lg border border-white/20 bg-white/10 p-5 text-left backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/20 hover:shadow-xl">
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
            <a href={PHONE_HREF} className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/15 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/25 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#B3261E]">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Our Shop
            </a>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/15 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/25 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#B3261E]">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Request an Appointment
            </Link>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/15 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/25 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#B3261E]">
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Get Directions
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main>
      <TrustBarSection />
      <ServicesOverviewSection />
      <HybridEVSection />
      <AmenitiesSection />
      <OurStoryPreviewSection />
      <TestimonialsSection />
      <FinalCTASection />
    </main>
  );
}