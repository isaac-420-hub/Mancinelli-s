"use client";

import { useState, useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Calendar, Phone, ArrowRight, BookOpen, Clock, Tag,
  Snowflake, Battery, Gauge, Droplets, Eye, Thermometer,
  AlertTriangle, Wrench, Car, CheckCircle2,
} from "lucide-react";

// ============================================================================
// STOCK IMAGES
// ============================================================================


const IMG = {
  winter: "/images/image 1.webp",
  snowCar: "/images/image 2.webp",
  workshop: "/images/image 3.webp",
  redCar: "/images/image 4.webp",
  road: "/images/image 5.webp",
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
// SECTION 1 — BLOG HERO
// ============================================================================
function BlogHeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#F7F3EA] py-20 lg:py-28 dark:bg-[#1E2328]">
      <div className="absolute left-0 top-0 h-full w-2 bg-[#B3261E]" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <FadeIn>
            <div className="mb-4 flex items-center gap-3">
              <BookOpen className="h-5 w-5 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
              <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B3261E] dark:bg-[#F87171]/10 dark:text-[#F87171]">
                Car Care Tips
              </span>
            </div>
            <h1 className="text-4xl font-black uppercase leading-[1.05] tracking-tight text-[#1E2328] sm:text-5xl lg:text-6xl dark:text-[#F7F3EA]">
              Practical Advice
              <br />
              <span className="text-[#B3261E] dark:text-[#F87171]">for Every Mile.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
              Helpful automotive maintenance information to help you better
              understand and care for your vehicle. General guidance from our
              team of ASE-certified technicians.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#featured"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#B3261E] px-7 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-[#9a1f19] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 dark:focus:ring-offset-[#1E2328]"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Read Featured Article
              </a>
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
                  src={IMG.winter}
                  alt="Vehicle driving through snowy Denver winter conditions"
                  width={800}
                  height={600}
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="h-72 w-full object-cover sm:h-80 lg:h-96"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent dark:from-[#1E2328]/80 dark:via-transparent" aria-hidden="true" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#F87171]">
                    Featured
                  </p>
                  <p className="mt-1 text-lg font-black uppercase text-white drop-shadow-lg">
                    Denver Winter Prep.
                  </p>
                </div>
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
// SECTION 2 — FEATURED ARTICLE CARD
// ============================================================================
function FeaturedArticleSection() {
  return (
    <section id="featured" className="relative overflow-hidden bg-[#1E2328] py-20 lg:py-28 dark:bg-[#16191D]">
      <Image
        src={IMG.snowCar}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.06] dark:opacity-[0.08]"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
            <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#F87171]">
              Featured Article
            </span>
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
          </div>
          <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-[#F7F3EA] sm:text-4xl lg:text-5xl">
            This Week&apos;s Read.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#9CA3AF]">
            Seasonal guidance to help you prepare your vehicle for Denver&apos;s
            demanding winter conditions.
          </p>
        </FadeIn>

        <FadeIn delay={100}>
          <article className="group mt-14 overflow-hidden rounded-lg border border-[#F7F3EA]/10 bg-[#2A2F35] shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#B3261E]/40 hover:shadow-2xl">
            {/* Large image */}
            <div className="relative h-64 overflow-hidden sm:h-80 lg:h-96">
              <Image
                src={IMG.snowCar}
                alt="Car parked in snowy winter conditions with snow-covered windshield"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E2328] via-[#1E2328]/30 to-transparent" aria-hidden="true" />

              {/* Category badge */}
              <div className="absolute top-5 left-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#B3261E] px-4 py-2 text-xs font-bold uppercase tracking-widest text-white shadow-lg">
                  <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
                  Winter Prep
                </span>
              </div>

              {/* Reading time */}
              <div className="absolute top-5 right-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-md">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  4 min read
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 lg:p-10">
              <h3 className="text-2xl font-black uppercase leading-tight tracking-tight text-[#F7F3EA] sm:text-3xl lg:text-4xl">
                Getting Your Car Ready for a Denver Winter.
              </h3>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#9CA3AF]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Seasonal Guide
                </span>
                <span className="h-1 w-1 rounded-full bg-[#9CA3AF]" aria-hidden="true" />
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  General Automotive Advice
                </span>
              </div>

              <p className="mt-6 text-base leading-relaxed text-[#D1D5DB]">
                Denver winters bring cold temperatures, snow, ice, and rapidly
                changing road conditions. Preparing your vehicle before the first
                freeze can mean the difference between a smooth winter commute
                and an unexpected breakdown.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#full-article"
                  className="group/btn inline-flex items-center justify-center gap-2 rounded-lg bg-[#B3261E] px-7 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-[#9a1f19] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 focus:ring-offset-[#2A2F35]"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  Read Full Article
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#F7F3EA]/20 bg-[#F7F3EA]/5 px-7 py-4 text-sm font-bold uppercase tracking-wide text-[#F7F3EA] transition-all duration-200 hover:-translate-y-1 hover:border-[#B3261E] hover:bg-[#B3261E] focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 focus:ring-offset-[#2A2F35]"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Schedule a Winter Check
                </Link>
              </div>
            </div>
          </article>
        </FadeIn>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 3 — ADDITIONAL ARTICLES (Coming Soon placeholders)
// ============================================================================
function AdditionalArticlesSection() {
  const placeholders = [
    {
      icon: Wrench,
      title: "[Future Car Care Article]",
      status: "Coming Soon",
      description: "A new seasonal maintenance guide is being prepared by our team. Check back soon for practical tips from our ASE-certified technicians.",
    },
    {
      icon: Car,
      title: "[Future Car Care Article]",
      status: "Coming Soon",
      description: "Another helpful article is in development. We are working on clear, useful guidance for everyday vehicle owners.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#F7F3EA] py-20 lg:py-28 dark:bg-[#1E2328]">
      <Image
        src={IMG.road}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.05] dark:opacity-[0.07]"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
            <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B3261E] dark:text-[#F87171]">
              More Articles
            </span>
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
          </div>
          <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-[#1E2328] sm:text-4xl lg:text-5xl dark:text-[#F7F3EA]">
            Coming Soon.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
            We are preparing more helpful articles for Denver drivers. Check back
            regularly for new content.
          </p>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {placeholders.map((article, i) => {
            const Icon = article.icon;
            return (
              <FadeIn key={i} delay={i * 100}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border-2 border-dashed border-[#6B7280]/30 bg-white/70 p-8 backdrop-blur-sm transition-all duration-300 hover:border-[#B3261E]/40 hover:shadow-lg dark:bg-[#2A2F35]/70">
                  {/* Status badge */}
                  <div className="absolute top-5 right-5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6B7280]/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#6B7280] dark:bg-[#F7F3EA]/10 dark:text-[#9CA3AF]">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {article.status}
                    </span>
                  </div>

                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-[#6B7280]/10 transition-all duration-300 group-hover:bg-[#B3261E]/10 dark:bg-[#F7F3EA]/10">
                    <Icon className="h-7 w-7 text-[#6B7280] transition-colors duration-300 group-hover:text-[#B3261E] dark:text-[#9CA3AF] dark:group-hover:text-[#F87171]" aria-hidden="true" />
                  </div>

                  <h3 className="text-xl font-black uppercase tracking-wide text-[#1E2328] dark:text-[#F7F3EA]">
                    {article.title}
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
                    {article.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#6B7280] dark:text-[#9CA3AF]">
                    <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                    Placeholder — content in development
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
// SECTION 4 — FULL WINTER ARTICLE (SUMMARIZED - ~620 words)
// ============================================================================
function WinterArticleSection() {
  return (
    <section id="full-article" className="relative overflow-hidden bg-[#1E2328] py-20 lg:py-28 dark:bg-[#16191D]">
      <div className="absolute left-0 top-0 h-full w-2 bg-[#B3261E]" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Article header */}
        <FadeIn className="mx-auto max-w-3xl">
          <div className="mb-4 flex items-center gap-3">
            <Snowflake className="h-5 w-5 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
            <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#F87171]">
              Full Article
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F3EA]/10 px-3 py-1 text-xs font-bold text-[#F7F3EA]">
              <Clock className="h-3 w-3" aria-hidden="true" />
              4 min read
            </span>
          </div>

          <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-[#F7F3EA] sm:text-4xl lg:text-5xl">
            Getting Your Car Ready for a Denver Winter.
          </h2>

          <p className="mt-6 text-base leading-relaxed text-[#9CA3AF]">
            A practical guide to preparing your vehicle for Denver&apos;s cold, snow,
            and changing conditions. Always refer to your owner&apos;s manual for
            vehicle-specific guidance.
          </p>

          <div className="my-8 h-px bg-[#F7F3EA]/10" aria-hidden="true" />
        </FadeIn>

        {/* Article body */}
        <article className="mx-auto max-w-3xl">
          {/* Intro */}
          <FadeIn>
            <div className="prose-article space-y-6 text-base leading-relaxed text-[#D1D5DB]">
              <p>
                Denver winters are unpredictable — one day brings sunshine, the
                next delivers a sudden snowstorm with icy roads. For your vehicle,
                this weather strains nearly every system. Taking time to prepare
                before the first hard freeze can save you from a frustrating
                breakdown on a cold morning.
              </p>
              <p>
                The following is general guidance based on common automotive
                knowledge. Every vehicle is different, so always refer to your
                owner&apos;s manual for the maintenance schedule and specifications
                that apply to your specific make and model.
              </p>
            </div>
          </FadeIn>

          {/* Battery */}
          <FadeIn delay={50}>
            <div className="mt-10">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#B3261E]/15">
                  <Battery className="h-5 w-5 text-[#F87171]" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-wide text-[#F7F3EA]">
                  Check Your Battery
                </h3>
              </div>
              <p className="mt-4 text-base leading-relaxed text-[#D1D5DB]">
                Cold weather is hard on car batteries. As temperatures drop, a
                battery&apos;s ability to deliver power decreases while the engine
                requires more energy to start. Have your battery tested before
                winter arrives — most shops can check voltage and cranking strength
                in just a few minutes. If your battery is more than three to four
                years old, consider having it evaluated for replacement.
              </p>
            </div>
          </FadeIn>

          {/* Tires */}
          <FadeIn delay={50}>
            <div className="mt-10">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#B3261E]/15">
                  <Gauge className="h-5 w-5 text-[#F87171]" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-wide text-[#F7F3EA]">
                  Inspect Your Tires
                </h3>
              </div>
              <p className="mt-4 text-base leading-relaxed text-[#D1D5DB]">
                Tires are your only contact with the road, and winter conditions
                demand good tread and proper inflation. Check your tread depth —
                worn tires lose traction quickly on snow and ice. Cold air also
                causes tire pressure to drop, so check regularly and inflate to
                the level recommended on the sticker inside your driver&apos;s door.
                If you drive frequently in snow, discuss winter or all-weather
                tires with a qualified technician.
              </p>
            </div>
          </FadeIn>

          {/* Antifreeze */}
          <FadeIn delay={50}>
            <div className="mt-10">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#B3261E]/15">
                  <Thermometer className="h-5 w-5 text-[#F87171]" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-wide text-[#F7F3EA]">
                  Check Antifreeze and Coolant
                </h3>
              </div>
              <p className="mt-4 text-base leading-relaxed text-[#D1D5DB]">
                Your engine&apos;s cooling system does more than prevent overheating
                in summer — it also prevents coolant from freezing in winter. A
                proper mixture of antifreeze and water protects the engine block,
                radiator, and hoses from freeze damage. Have a technician check
                the coolant&apos;s concentration and condition, especially if it has
                not been serviced in the last couple of years.
              </p>
            </div>
          </FadeIn>

          {/* Wipers */}
          <FadeIn delay={50}>
            <div className="mt-10">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#B3261E]/15">
                  <Eye className="h-5 w-5 text-[#F87171]" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-wide text-[#F7F3EA]">
                  Inspect Windshield Wipers
                </h3>
              </div>
              <p className="mt-4 text-base leading-relaxed text-[#D1D5DB]">
                Clear visibility is essential in snow and slush. Wiper blades
                that worked fine in warm weather can streak, skip, or chatter
                once temperatures drop. Inspect your blades for cracks, stiffness,
                or uneven wear, and replace them if they are more than six to
                twelve months old. Consider winter-specific blades if you deal
                with heavy snow and ice buildup.
              </p>
            </div>
          </FadeIn>

          {/* Washer fluid */}
          <FadeIn delay={50}>
            <div className="mt-10">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#B3261E]/15">
                  <Droplets className="h-5 w-5 text-[#F87171]" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-wide text-[#F7F3EA]">
                  Maintain Washer Fluid
                </h3>
              </div>
              <p className="mt-4 text-base leading-relaxed text-[#D1D5DB]">
                Road salt, slush, and spray from other vehicles can coat your
                windshield quickly. Keep your washer fluid reservoir full with a
                winter-rated formula that resists freezing. Standard summer
                fluid can freeze solid in Denver&apos;s coldest temperatures, leaving
                you without a way to clear the glass.
              </p>
            </div>
          </FadeIn>

          {/* Heating */}
          <FadeIn delay={50}>
            <div className="mt-10">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#B3261E]/15">
                  <Thermometer className="h-5 w-5 text-[#F87171]" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-wide text-[#F7F3EA]">
                  Check Heating and Defrosting Systems
                </h3>
              </div>
              <p className="mt-4 text-base leading-relaxed text-[#D1D5DB]">
                Your heater and defroster are safety systems, not just comfort
                features. A working defroster clears frost and fog from the
                windshield, while a functioning heater keeps you alert and
                comfortable. Test both before winter sets in. If the heater
                blows cold air or the defroster is slow to clear the glass, have
                the system inspected — the cause could be as simple as a low
                coolant level or as involved as a heater core issue.
              </p>
            </div>
          </FadeIn>

          {/* Brakes */}
          <FadeIn delay={50}>
            <div className="mt-10">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#B3261E]/15">
                  <AlertTriangle className="h-5 w-5 text-[#F87171]" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-wide text-[#F7F3EA]">
                  Inspect Your Brakes
                </h3>
              </div>
              <p className="mt-4 text-base leading-relaxed text-[#D1D5DB]">
                Stopping distances increase on snow and ice, so your brakes need
                to be in good condition before winter begins. Listen for
                squealing or grinding noises, feel for pulsation in the pedal,
                and watch for longer stopping distances. A brake inspection can
                identify worn pads, thin rotors, or low fluid before they become
                a safety issue on a slippery road.
              </p>
            </div>
          </FadeIn>

          {/* Emergency kit */}
          <FadeIn delay={50}>
            <div className="mt-10">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#B3261E]/15">
                  <AlertTriangle className="h-5 w-5 text-[#F87171]" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-wide text-[#F7F3EA]">
                  Keep an Emergency Winter Kit
                </h3>
              </div>
              <p className="mt-4 text-base leading-relaxed text-[#D1D5DB]">
                Even with a well-prepared vehicle, winter travel can bring
                surprises. Keep a basic emergency kit in your trunk: a blanket,
                gloves, a flashlight, jumper cables, a small shovel, ice scraper,
                and a bottle of water. If you frequently drive through mountain
                passes or rural areas, consider adding sand or kitty litter for
                traction, and a portable phone charger. These items take up
                little space and can make a significant difference if you ever
                get stuck.
              </p>
            </div>
          </FadeIn>

          {/* Owner's manual */}
          <FadeIn delay={50}>
            <div className="mt-10">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#B3261E]/15">
                  <BookOpen className="h-5 w-5 text-[#F87171]" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-wide text-[#F7F3EA]">
                  Follow Your Owner&apos;s Manual
                </h3>
              </div>
              <p className="mt-4 text-base leading-relaxed text-[#D1D5DB]">
                Every vehicle has its own maintenance schedule, fluid
                specifications, and service intervals. The guidance above is
                general — your owner&apos;s manual is the authoritative source for
                what your specific vehicle needs. If you are unsure about any
                item, a qualified technician can walk you through a seasonal
                inspection and recommend only what your vehicle actually needs.
              </p>
            </div>
          </FadeIn>

          {/* Conclusion */}
          <FadeIn delay={50}>
            <div className="mt-10 rounded-lg border-l-4 border-[#B3261E] bg-[#B3261E]/5 p-6 dark:border-[#F87171] dark:bg-[#F87171]/5">
              <p className="text-base leading-relaxed text-[#D1D5DB]">
                A little preparation goes a long way in a Denver winter. By
                checking your battery, tires, fluids, wipers, heating system,
                and brakes before the cold sets in, you give yourself the best
                chance of a safe, reliable season on the road. And when in
                doubt, bring your vehicle in for a professional inspection —
                it is always easier to prevent a problem than to deal with one
                on a freezing morning.
              </p>
            </div>
          </FadeIn>

          {/* Disclaimer */}
          <FadeIn delay={100}>
            <div className="mt-10 flex items-start gap-3 rounded-lg border border-[#F7F3EA]/10 bg-[#F7F3EA]/5 p-5">
              <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#F87171]" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-[#9CA3AF]">
                <strong className="font-bold text-[#F7F3EA]">General information only.</strong>{" "}
                This article is for educational purposes and does not replace the
                maintenance schedule or specifications in your vehicle&apos;s owner&apos;s
                manual. For vehicle-specific guidance, consult a qualified
                technician.
              </p>
            </div>
          </FadeIn>
        </article>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 5 — ARTICLE CTA
// ============================================================================
function BlogCTASection() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-24" aria-label="Request winter service">
      <div className="absolute inset-0">
        <Image
          src={IMG.redCar}
          alt=""
          fill
          sizes="100vw"
          aria-hidden="true"
          className="object-cover animate-kenburns"
        />
      </div>
      <div className="absolute inset-0 bg-[#B3261E]/85 mix-blend-multiply" aria-hidden="true" />
      <div className="absolute inset-0 bg-[#1E2328]/40" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <Snowflake className="h-5 w-5 text-white" aria-hidden="true" />
            <span className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-white backdrop-blur-sm">
              Winter Ready
            </span>
          </div>
          <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Preparing for Winter?
            <br />
            <span className="font-serif italic font-normal normal-case tracking-normal">
              Start With Your Vehicle.
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base text-white/90">
            Bring your car in for a seasonal inspection before the first freeze.
            Our ASE-certified technicians will check the systems that matter
            most for Denver winters.
          </p>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-7 py-4 text-sm font-bold uppercase tracking-wide text-[#B3261E] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#F7F3EA] hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#B3261E]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Request an Appointment
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="tel:+13037789761"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/15 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/25 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#B3261E]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Our Shop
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
export default function CarCareTipsPage() {
  return (
    <main>
      <BlogHeroSection />
      <FeaturedArticleSection />
      <AdditionalArticlesSection />
      <WinterArticleSection />
      <BlogCTASection />
    </main>
  );
}