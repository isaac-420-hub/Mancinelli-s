"use client";

import { useState, useEffect, useRef, type ReactNode, type KeyboardEvent } from "react";
import Link from "next/link";
import {
  Zap, Battery, Shield, Wrench, Calendar, Phone, Clock,
  ArrowRight, ChevronDown, CheckCircle2, Car, Sparkles,
  AlertCircle, Gauge, Leaf, MapPin,
} from "lucide-react";

// ============================================================================
// STOCK IMAGES
// ============================================================================

const IMG = {
  evWorkshop: "/images/image 1.webp",
  tesla: "/images/image 2.webp",
  volt: "/images/image 3.webp",
  bolt: "/images/image 4.webp",
  leaf: "/images/image 5.webp",
  hybrid: "/images/image 6.webp",
  battery: "/images/image 1.webp",
  diagnostics: "/images/image 2.webp",
  mechanic: "/images/image 3.webp",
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
// SECTION 1 — HERO
// ============================================================================
function HybridHeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#1E2328] py-24 lg:py-32">
      {/* Background image with Ken Burns */}
      <img
        src={IMG.evWorkshop}
        alt=""
        aria-hidden="true"
        loading="eager"
        className="absolute inset-0 h-full w-full object-cover animate-kenburns"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#1E2328]/85 dark:bg-[#1E2328]/90" aria-hidden="true" />
      <div className="absolute left-0 top-0 h-full w-2 bg-[#B3261E]" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:max-w-3xl">
          <FadeIn>
            <div className="mb-4 flex items-center gap-3">
              <Zap className="h-5 w-5 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
              <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B3261E] dark:bg-[#F87171]/10 dark:text-[#F87171]">
                Hybrid & Electric Specialists
              </span>
            </div>
            <h1 className="text-4xl font-black uppercase leading-[1.05] tracking-tight text-[#F7F3EA] sm:text-5xl lg:text-6xl">
              Expert Care for
              <br />
              <span className="text-[#B3261E] dark:text-[#F87171]">Hybrid & Electric Vehicles.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#D1D5DB]">
              Modern vehicles require modern knowledge. Mancinelli&apos;s Auto Repair Center services hybrid and electric vehicles alongside domestic, Asian, and European vehicles.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact?service=hybrid-electric"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#B3261E] px-7 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-[#9a1f19] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 focus:ring-offset-[#1E2328]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Request Hybrid & EV Service
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <a
                href="tel:+13037789761"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-[#F7F3EA] px-7 py-4 text-sm font-bold uppercase tracking-wide text-[#F7F3EA] transition-all duration-200 hover:-translate-y-1 hover:bg-[#F7F3EA] hover:text-[#1E2328] focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 focus:ring-offset-[#1E2328]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Our Shop
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 2 — VEHICLES WE SERVICE
// ============================================================================
function VehiclesWeServiceSection() {
  const vehicles = [
    {
      name: "Tesla",
      img: IMG.tesla,
      alt: "Tesla electric vehicle",
      description: "Full service for Tesla models including battery diagnostics and software updates.",
    },
    {
      name: "Chevrolet Volt",
      img: IMG.volt,
      alt: "Chevrolet Volt plug-in hybrid",
      description: "Specialized care for the Volt's unique plug-in hybrid powertrain.",
    },
    {
      name: "Chevrolet Bolt",
      img: IMG.bolt,
      alt: "Chevrolet Bolt electric vehicle",
      description: "Complete EV maintenance for the all-electric Bolt.",
    },
    {
      name: "Nissan Leaf",
      img: IMG.leaf,
      alt: "Nissan Leaf electric vehicle",
      description: "Expert service for Nissan's pioneering electric vehicle.",
    },
    {
      name: "Other Hybrid Vehicles",
      img: IMG.hybrid,
      alt: "Various hybrid vehicles",
      description: "We service all major hybrid brands with proper training and equipment.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#F7F3EA] py-20 lg:py-28 dark:bg-[#1E2328]">
      {/* Background image */}
      <img
        src={IMG.mechanic}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.08] dark:opacity-[0.1]"
      />
      <div className="absolute inset-0 bg-[#F7F3EA]/70 dark:bg-[#1E2328]/80" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
            <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B3261E] dark:text-[#F87171]">
              Vehicles We Service
            </span>
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
          </div>
          <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-[#1E2328] sm:text-4xl lg:text-5xl dark:text-[#F7F3EA]">
            Hybrid & Electric Models.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
            From Tesla to Nissan Leaf, we have the knowledge and tools to service today's advanced vehicles.
          </p>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {vehicles.map((v, i) => (
            <FadeIn key={v.name} delay={i * 80}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-[#1E2328]/10 bg-white/70 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#B3261E]/40 hover:shadow-xl dark:border-[#F7F3EA]/10 dark:bg-[#2A2F35]/70">
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-[#1E2328]">
                  <img
                    src={v.img}
                    alt={v.alt}
                    width={800}
                    height={450}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent dark:from-[#1E2328]/70 dark:via-transparent" aria-hidden="true" />
                </div>

                {/* Content */}
                <div className="relative z-10 flex flex-1 flex-col bg-white/50 p-7 backdrop-blur-sm dark:bg-[#2A2F35]/50">
                  <div className="mb-3 flex items-center gap-2">
                    <Zap className="h-5 w-5 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
                    <h3 className="text-xl font-black uppercase tracking-wide text-[#1E2328] dark:text-[#F7F3EA]">
                      {v.name}
                    </h3>
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
                    {v.description}
                  </p>
                  <Link
                    href="/contact?service=hybrid-electric"
                    className="group/btn mt-6 inline-flex items-center justify-center gap-2 rounded-lg border border-[#1E2328]/20 bg-[#1E2328]/5 px-6 py-3 text-sm font-bold uppercase tracking-wide text-[#1E2328] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B3261E] hover:bg-[#B3261E] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 focus:ring-offset-white dark:border-[#F7F3EA]/20 dark:bg-[#F7F3EA]/5 dark:text-[#F7F3EA] dark:focus:ring-offset-[#2A2F35]"
                  >
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    Request Service
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
                  </Link>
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
// SECTION 3 — SPECIALIZED KNOWLEDGE
// ============================================================================
function SpecializedKnowledgeSection() {
  const cards = [
    {
      icon: Zap,
      title: "High-Voltage Systems",
      description:
        "Hybrid and electric vehicles use electrical systems that operate at much higher voltages than conventional vehicles. These systems require appropriate technical knowledge and safety procedures to service correctly.",
    },
    {
      icon: Battery,
      title: "Battery-Related Components",
      description:
        "Battery systems and related components in hybrid and electric vehicles differ significantly from conventional gasoline vehicles. Understanding these differences is essential for proper diagnosis and maintenance.",
    },
    {
      icon: Wrench,
      title: "Vehicle-Specific Maintenance",
      description:
        "Maintenance requirements vary depending on the vehicle's design and manufacturer recommendations. What works for a conventional engine may not apply to an electrified powertrain.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#1E2328] py-20 lg:py-28 dark:bg-[#16191D]">
      <img
        src={IMG.battery}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.06] dark:opacity-[0.08]"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
            <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#F87171]">
              Why It Matters
            </span>
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
          </div>
          <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-[#F7F3EA] sm:text-4xl lg:text-5xl">
            Specialized Knowledge Matters.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#9CA3AF]">
            Hybrid and electric vehicles are fundamentally different from conventional cars. Here's why that matters for your service experience.
          </p>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <FadeIn key={card.title} delay={i * 100}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-[#F7F3EA]/10 bg-[#2A2F35]/70 p-8 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#B3261E]/40 hover:shadow-xl">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-[#B3261E]/15 transition-all duration-300 group-hover:bg-[#B3261E]">
                    <Icon className="h-7 w-7 text-[#F87171] transition-colors duration-300 group-hover:text-white" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-black uppercase tracking-wide text-[#F7F3EA]">
                    {card.title}
                  </h3>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-[#9CA3AF]">
                    {card.description}
                  </p>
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
// SECTION 4 — OUR APPROACH
// ============================================================================
function OurApproachSection() {
  return (
    <section className="relative overflow-hidden bg-[#F7F3EA] py-20 lg:py-28 dark:bg-[#1E2328]">
      <img
        src={IMG.diagnostics}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.08] dark:opacity-[0.1]"
      />
      <div className="absolute inset-0 bg-[#F7F3EA]/70 dark:bg-[#1E2328]/80" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <FadeIn>
            <div className="relative">
              <div className="relative overflow-hidden rounded-lg border-2 border-[#B3261E]/40 shadow-2xl">
                <img
                  src={IMG.mechanic}
                  alt="Technician performing diagnostic work on a vehicle"
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="h-80 w-full object-cover sm:h-96 lg:h-[520px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent dark:from-[#1E2328]/80 dark:via-transparent" aria-hidden="true" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#F87171]">
                    Our Approach
                  </p>
                  <p className="mt-1 text-lg font-black uppercase text-white drop-shadow-lg">
                    Understanding Modern Vehicles.
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-lg border-2 border-[#B3261E]/60" aria-hidden="true" />
            </div>
          </FadeIn>

          <FadeIn delay={150}>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
              <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B3261E] dark:text-[#F87171]">
                How We Work
              </span>
            </div>
            <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-[#1E2328] sm:text-4xl lg:text-5xl dark:text-[#F7F3EA]">
              Proper Diagnosis.
              <br />
              <span className="text-[#B3261E] dark:text-[#F87171]">Manufacturer Standards.</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
              Understanding different vehicle technologies is essential for proper service. Hybrid and electric vehicles require knowledge of their unique systems, from high-voltage components to specialized maintenance schedules.
            </p>

            <ul className="mt-8 space-y-4">
              {[
                "Understanding of hybrid and electric vehicle technologies",
                "Proper diagnosis using appropriate tools and procedures",
                "Manufacturer-specific maintenance requirements",
                "Safety protocols for high-voltage systems",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
                  <span className="text-sm font-semibold text-[#1E2328] dark:text-[#F7F3EA]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href="/contact?service=hybrid-electric"
              className="group mt-9 inline-flex items-center gap-2 rounded-lg bg-[#B3261E] px-7 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-[#9a1f19] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 dark:focus:ring-offset-[#1E2328]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Request Hybrid & EV Service
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 5 — FAQ
// ============================================================================
function HybridFAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Do you service Tesla vehicles?",
      a: "Yes. We service Tesla vehicles and are familiar with their unique systems and maintenance requirements.",
    },
    {
      q: "Do you work on Chevy Volt and Bolt vehicles?",
      a: "Yes. We service both the plug-in hybrid Volt and the all-electric Bolt, understanding the differences between these two Chevrolet EV models.",
    },
    {
      q: "Can you service Nissan Leaf vehicles?",
      a: "Yes. The Nissan Leaf is one of the pioneering electric vehicles, and we have experience servicing this model.",
    },
    {
      q: "Do hybrid vehicles need different maintenance?",
      a: "Yes. Hybrid vehicles have unique maintenance requirements due to their combination of electric and gasoline powertrains. Maintenance schedules and procedures differ from conventional vehicles, and it's important to follow manufacturer recommendations for your specific hybrid model.",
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
    <section className="relative overflow-hidden bg-[#1E2328] py-20 lg:py-28 dark:bg-[#16191D]">
      <img
        src={IMG.hybrid}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.04] dark:opacity-[0.06]"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <FadeIn>
            <div className="relative">
              <div className="relative overflow-hidden rounded-lg border-2 border-[#B3261E]/40 shadow-2xl">
                <img
                  src={IMG.evWorkshop}
                  alt="Electric vehicle charging station representing modern automotive service"
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="h-80 w-full object-cover sm:h-96 lg:h-[520px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent dark:from-[#1E2328]/80 dark:via-transparent" aria-hidden="true" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#F87171]">
                    FAQ
                  </p>
                  <p className="mt-1 text-lg font-black uppercase text-white drop-shadow-lg">
                    Common Questions About EV Service.
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-lg border-2 border-[#B3261E]/60" aria-hidden="true" />
            </div>
          </FadeIn>

          <FadeIn delay={150}>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
              <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#F87171]">
                FAQ
              </span>
            </div>
            <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-[#F7F3EA] sm:text-4xl lg:text-5xl">
              Questions & Answers.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#9CA3AF]">
              Common questions about hybrid and electric vehicle service.
            </p>

            <div className="mt-8 divide-y divide-[#F7F3EA]/10 rounded-2xl border border-[#F7F3EA]/10 bg-[#2A2F35]/70 backdrop-blur-md">
              {faqs.map((faq, i) => {
                const isOpen = openIndex === i;
                return (
                  <div key={i}>
                    <button
                      onClick={() => toggle(i)}
                      onKeyDown={(e) => handleKeyDown(e, i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-200 hover:bg-[#F7F3EA]/5 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#B3261E]"
                    >
                      <span className="text-sm font-bold text-[#F7F3EA] sm:text-base">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 flex-shrink-0 text-[#F87171] transition-transform duration-300 ${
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
                        <p className="px-6 pb-5 text-sm leading-relaxed text-[#9CA3AF]">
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
// SECTION 6 — APPOINTMENT CTA
// ============================================================================
function HybridCTASection() {
  const PHONE_HREF = "tel:+13037789761";
  const MAPS_URL =
    "https://www.google.com/maps/dir/?api=1&destination=375+Logan+Street+Denver+CO+80203";

  return (
    <section className="relative overflow-hidden py-20 lg:py-24" aria-label="Request Hybrid & EV Service">
      {/* Background image with Ken Burns — URL مستقیم، بدون وابستگی به IMG */}
      <img
        src="/images/image 3.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover animate-kenburns"
      />
      {/* Red overlay with multiply blend */}
      <div className="absolute inset-0 bg-[#B3261E]/85 mix-blend-multiply" aria-hidden="true" />
      <div className="absolute inset-0 bg-[#1E2328]/40" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Let&apos;s Take Care of Your Vehicle.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base text-white/90">
            Bring your hybrid or electric vehicle to our downtown Denver shop.
            We have the knowledge and tools to service it properly.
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
              href="/contact?service=hybrid-electric"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/15 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/25 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#B3261E]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Request Hybrid & EV Service
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
export default function HybridEVPage() {
  return (
    <main>
      <HybridHeroSection />
      <VehiclesWeServiceSection />
      <SpecializedKnowledgeSection />
      <OurApproachSection />
      <HybridFAQSection />
      <HybridCTASection />
    </main>
  );
}