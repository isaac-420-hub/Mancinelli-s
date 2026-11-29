"use client";

import { useState, useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import {
  Calendar, Phone, ArrowRight, ShieldCheck, Shield, Medal, Award,
  Heart, Camera, CheckCircle2,
} from "lucide-react";

// ============================================================================
// STOCK IMAGES
// ============================================================================


const IMG = {
  vintage: "/images/image 1.webp",
  workshop: "/images/image 2.webp",
  redCar: "/images/image 3.webp",
  classicCar: "/images/image 4.webp",
  team: "/images/image 5.webp",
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
// SECTION 1 — STORY HERO
// ============================================================================
function StoryHeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#1E2328] py-24 lg:py-32">
      {/* Vintage background image with Ken Burns */}
      <img
        src={IMG.vintage}
        alt=""
        aria-hidden="true"
        loading="eager"
        className="absolute inset-0 h-full w-full object-cover animate-kenburns"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#1E2328]/85" aria-hidden="true" />
      <div className="absolute left-0 top-0 h-full w-2 bg-[#B3261E]" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <FadeIn>
            <div className="mb-6 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
              <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#F87171]">
                Est. January 9, 1950
              </span>
              <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
            </div>
            <h1 className="text-4xl font-black uppercase leading-[1.05] tracking-tight text-[#F7F3EA] sm:text-5xl lg:text-7xl">
              Three Generations.
              <br />
              <span className="font-serif italic font-normal normal-case tracking-normal text-[#B3261E]">
                One Family Tradition.
              </span>
            </h1>
            <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-[#D1D5DB] sm:text-lg">
              Since January 9, 1950, Mancinelli&apos;s has been part of Denver&apos;s
              automotive history — a family shop built on craftsmanship, trust,
              and three generations of dedicated service.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 rounded-lg bg-[#B3261E] px-7 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-[#9a1f19] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 focus:ring-offset-[#1E2328]"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-[#F7F3EA] px-7 py-4 text-sm font-bold uppercase tracking-wide text-[#F7F3EA] transition-all duration-200 hover:-translate-y-1 hover:bg-[#F7F3EA] hover:text-[#1E2328] focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 focus:ring-offset-[#1E2328]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Request an Appointment
              </Link>
            </div>
          </FadeIn>

          {/* Decorative year watermark */}
          <FadeIn delay={300}>
            <div className="mt-16 flex items-center justify-center gap-6 text-[#F7F3EA]/30">
              <span className="h-px w-16 bg-[#F7F3EA]/20" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.3em]">Denver, Colorado</span>
              <span className="h-px w-16 bg-[#F7F3EA]/20" aria-hidden="true" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 2 — FAMILY TIMELINE
// ============================================================================
function FamilyTimelineSection() {
  const milestones = [
    {
      year: "1950",
      title: "The Beginning",
      text: "Fred Mancinelli opened a full-service gas station at 375 Logan Street in Denver on January 9, 1950 — the foundation of what would become a family institution.",
    },
    {
      year: "1960",
      title: "The Next Generation",
      text: "His sons, Anthony and Ralph, purchased the business and opened a second location at Alameda & Downing, expanding the family's reach across Denver.",
    },
    {
      year: "1985",
      title: "Steve Takes Over the Second Location",
      text: "Steve Mancinelli purchased and operated the second location, bringing his own dedication and vision to the growing family business.",
    },
    {
      year: "1989",
      title: "Returning to Logan Street",
      text: "The second property was sold, and Steve partnered with his uncle at the original Logan Street location — reuniting the family's efforts under one roof.",
    },
    {
      year: "1992",
      title: "Steve Becomes Sole Owner",
      text: "Anthony retired, and Steve became the sole owner of the business, carrying forward the values and reputation built over four decades.",
    },
    {
      year: "Today",
      title: "Continuing the Family Legacy",
      text: "Mancinelli's Auto Repair Center continues to serve the Denver community with the same family values, craftsmanship, and commitment to quality that Fred Mancinelli established in 1950. Three generations later, the shop remains a trusted name for automotive care in downtown Denver.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#F7F3EA] py-20 lg:py-28 dark:bg-[#1E2328]">
      {/* Faint background */}
      <img
        src={IMG.classicCar}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.05] dark:opacity-[0.07]"
      />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
            <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B3261E] dark:text-[#F87171]">
              Our History
            </span>
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
          </div>
          <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-[#1E2328] sm:text-4xl lg:text-5xl dark:text-[#F7F3EA]">
            A Family Story,
            <br />
            <span className="text-[#B3261E] dark:text-[#F87171]">Told Through Time.</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
            From a single gas station in 1950 to a third-generation repair center,
            every chapter has been written by the Mancinelli family.
          </p>
        </FadeIn>

        {/* Timeline */}
        <div className="relative mt-16 lg:mt-20">
          {/* Vertical line — mobile: left side, desktop: center */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-[#B3261E]/30 md:left-1/2 md:-translate-x-1/2" aria-hidden="true" />

          <div className="space-y-12 md:space-y-0">
            {milestones.map((m, i) => {
              const isLeft = i % 2 === 0;
              return (
                <FadeIn key={m.year} delay={i * 80}>
                  <div className="relative md:mb-20 md:last:mb-0">
                    {/* Dot on the line */}
                    <div className="absolute left-6 top-0 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#B3261E] bg-[#F7F3EA] shadow-md md:left-1/2 dark:bg-[#1E2328]">
                      <span className="text-[12px] font-black uppercase tracking-wide text-[#B3261E]">
                        {m.year}
                      </span>
                    </div>

                    {/* Content card */}
                    <div
                      className={`ml-20 md:ml-0 md:w-5/12 ${
                        isLeft
                          ? "md:mr-auto md:pr-12 md:text-right"
                          : "md:ml-auto md:pl-12 md:text-left"
                      }`}
                    >
                      <article className="rounded-lg border border-[#1E2328]/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:p-8 dark:border-[#F7F3EA]/10 dark:bg-[#2A2F35]">
                        {/* Mobile year badge */}
                        <span className="mb-2 inline-block rounded-full bg-[#B3261E]/10 px-3 py-1 text-xs font-black uppercase tracking-widest text-[#B3261E] md:hidden dark:bg-[#F87171]/10 dark:text-[#F87171]">
                          {m.year}
                        </span>
                        <h3 className="text-lg font-black uppercase tracking-wide text-[#1E2328] dark:text-[#F7F3EA] sm:text-xl">
                          {m.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
                          {m.text}
                        </p>
                      </article>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 3 — STEVE MANCINELLI
// ============================================================================
function SteveMancinelliSection() {
  return (
    <section className="relative overflow-hidden bg-[#1E2328] py-20 lg:py-28 dark:bg-[#16191D]">
      <div className="absolute right-0 top-0 h-full w-2 bg-[#B3261E]" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          {/* Photo placeholder */}
          <FadeIn>
            <div className="relative">
              <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-lg border-2 border-[#B3261E]/40 bg-[#2A2F35] shadow-2xl">
                {/* Placeholder content */}
                <div className="flex flex-col items-center justify-center p-8 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-dashed border-[#B3261E]/50 bg-[#B3261E]/10">
                    <Camera className="h-10 w-10 text-[#F87171]" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-sm font-bold uppercase tracking-widest text-[#F7F3EA]/60">
                    Photo Placeholder
                  </p>
                  <p className="mt-2 text-xs text-[#9CA3AF]">
                    Steve Mancinelli
                  </p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E2328]/60 via-transparent to-transparent" aria-hidden="true" />
              </div>
              {/* Decorative offset frame */}
              <div className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-lg border-2 border-[#B3261E]/60" aria-hidden="true" />
            </div>
          </FadeIn>

          {/* Text */}
          <FadeIn delay={150}>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
              <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#F87171]">
                The Current Owner
              </span>
            </div>
            <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-[#F7F3EA] sm:text-4xl lg:text-5xl">
              Meet Steve
              <br />
              <span className="text-[#B3261E]">Mancinelli.</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#9CA3AF]">
              Steve Mancinelli is the current owner of Mancinelli&apos;s Auto Repair
              Center and the third generation of his family to lead the business.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#9CA3AF]">
              The current website states that Steve left medical school to join
              the family business — a decision that has shaped the shop&apos;s
              trajectory for decades.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#9CA3AF]">
              Under Steve&apos;s leadership, the shop has grown into one of Denver&apos;s
              most trusted automotive repair centers, serving customers with the
              same family values that Fred Mancinelli established in 1950.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <div className="rounded-lg border border-[#F7F3EA]/10 bg-[#F7F3EA]/5 px-4 py-3">
                <p className="text-[12px] font-bold uppercase tracking-widest text-[#9CA3AF]">Owner Since</p>
                <p className="mt-1 text-lg font-black text-[#F7F3EA]">1992</p>
              </div>
              <div className="rounded-lg border border-[#F7F3EA]/10 bg-[#F7F3EA]/5 px-4 py-3">
                <p className="text-[12px] font-bold uppercase tracking-widest text-[#9CA3AF]">Generation</p>
                <p className="mt-1 text-lg font-black text-[#F7F3EA]">3rd</p>
              </div>
              <div className="rounded-lg border border-[#F7F3EA]/10 bg-[#F7F3EA]/5 px-4 py-3">
                <p className="text-[12px] font-bold uppercase tracking-widest text-[#9CA3AF]">Location</p>
                <p className="mt-1 text-lg font-black text-[#F7F3EA]">Logan St.</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 4 — CERTIFICATIONS & RECOGNITION
// ============================================================================
function CertificationsSection() {
  const certifications = [
    {
      icon: ShieldCheck,
      title: "ASE-Certified Master Technicians",
      description: "Our technicians hold ASE Master certification, demonstrating advanced knowledge across multiple automotive repair areas.",
    },
    {
      icon: Shield,
      title: "ASE Blue Seal of Excellence Facility",
      description: "Awarded to repair facilities that meet ASE's highest standards for technician certification and shop excellence.",
    },
    {
      icon: Medal,
      title: "ASA Gold Medallion Repair Facility",
      description: "Recognition from the Automotive Service Association for outstanding service quality and professional standards.",
    },
    {
      icon: Award,
      title: "Small Business of the Year 2006",
      description: "Honored as Small Business of the Year in 2006, reflecting decades of community trust and service excellence.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#F7F3EA] py-20 lg:py-28 dark:bg-[#1E2328]">
      <img
        src={IMG.workshop}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.05] dark:opacity-[0.07]"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
            <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B3261E] dark:text-[#F87171]">
              Credentials
            </span>
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
          </div>
          <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-[#1E2328] sm:text-4xl lg:text-5xl dark:text-[#F7F3EA]">
            Certifications &amp; Recognition.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
            Industry credentials that reflect our commitment to quality, safety,
            and professional excellence.
          </p>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {certifications.map((cert, i) => {
            const Icon = cert.icon;
            return (
              <FadeIn key={cert.title} delay={i * 80}>
                <div className="group flex h-full flex-col rounded-lg border border-[#1E2328]/10 bg-white p-8 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#B3261E]/40 hover:shadow-xl dark:border-[#F7F3EA]/10 dark:bg-[#2A2F35]">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-[#B3261E]/10 transition-all duration-300 group-hover:bg-[#B3261E]">
                    <Icon className="h-7 w-7 text-[#B3261E] transition-colors duration-300 group-hover:text-white dark:text-[#F87171]" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-black uppercase tracking-wide text-[#1E2328] dark:text-[#F7F3EA]">
                    {cert.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
                    {cert.description}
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
// SECTION 5 — COMMUNITY INVOLVEMENT
// ============================================================================
function CommunitySection() {
  return (
    <section className="relative overflow-hidden bg-[#1E2328] py-20 lg:py-28 dark:bg-[#16191D]">
      <div className="absolute left-0 top-0 h-full w-2 bg-[#B3261E]" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <FadeIn>
            <div className="mb-4 flex items-center gap-3">
              <Heart className="h-5 w-5 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
              <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#F87171]">
                Community
              </span>
            </div>
            <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-[#F7F3EA] sm:text-4xl lg:text-5xl">
              Supporting Our
              <br />
              <span className="text-[#B3261E]">Community.</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#9CA3AF]">
              Mancinelli&apos;s Auto Repair Center is proud to support{" "}
              <strong className="font-bold text-[#F7F3EA]">Hands of the Carpenter</strong>,
              a Denver-based organization that helps provide reliable
              transportation to single mothers at risk of homelessness.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#9CA3AF]">
              Reliable transportation is often the difference between keeping a
              job, getting children to school, and maintaining stability. By
              supporting this mission, our shop contributes to a stronger, more
              resilient Denver community.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#9CA3AF]">
              This commitment reflects the same family values that have guided
              Mancinelli&apos;s since 1950 — taking care of the people who take care
              of our city.
            </p>

            <div className="mt-8 inline-flex items-center gap-3 rounded-lg border border-[#F7F3EA]/10 bg-[#F7F3EA]/5 px-5 py-3">
              <Heart className="h-5 w-5 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
              <span className="text-sm font-bold text-[#F7F3EA]">
                Proud supporter of Hands of the Carpenter
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={150}>
            <div className="relative">
              <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-lg border-2 border-[#B3261E]/40 bg-[#2A2F35] shadow-2xl">
                <div className="flex flex-col items-center justify-center p-8 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-dashed border-[#B3261E]/50 bg-[#B3261E]/10">
                    <Heart className="h-10 w-10 text-[#F87171]" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-sm font-bold uppercase tracking-widest text-[#F7F3EA]/60">
                    Community Photo
                  </p>
                  <p className="mt-2 text-xs text-[#9CA3AF]">
                    Hands of the Carpenter
                  </p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E2328]/60 via-transparent to-transparent" aria-hidden="true" />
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
// SECTION 6 — OUR TEAM
// ============================================================================
function TeamSection() {
  // Placeholder slots — no names or titles invented
  const teamSlots = [1, 2, 3, 4, 5, 6];

  return (
    <section className="relative overflow-hidden bg-[#F7F3EA] py-20 lg:py-28 dark:bg-[#1E2328]">
      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
            <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B3261E] dark:text-[#F87171]">
              Our Team
            </span>
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
          </div>
          <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-[#1E2328] sm:text-4xl lg:text-5xl dark:text-[#F7F3EA]">
            The People Behind the Wrenches.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
            A dedicated team of ASE-certified technicians and service professionals
            committed to doing the job right — the first time.
          </p>
        </FadeIn>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-6">
          {teamSlots.map((slot, i) => (
            <FadeIn key={slot} delay={i * 60}>
              <div className="group flex aspect-[3/4] flex-col items-center justify-center overflow-hidden rounded-lg border border-[#1E2328]/10 bg-white p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#B3261E]/40 hover:shadow-lg dark:border-[#F7F3EA]/10 dark:bg-[#2A2F35]">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-[#B3261E]/40 bg-[#B3261E]/5 transition-all duration-300 group-hover:border-[#B3261E] group-hover:bg-[#B3261E]/10">
                  <Camera className="h-8 w-8 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
                </div>
                <p className="mt-3 text-[12px] font-bold uppercase tracking-widest text-[#6B7280] dark:text-[#9CA3AF]">
                  Team Photo
                </p>
                <p className="mt-0.5 text-[12px] text-[#6B7280]/70 dark:text-[#9CA3AF]/70">
                  Placeholder {slot}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={200}>
          <p className="mt-8 text-center text-xs text-[#6B7280] dark:text-[#9CA3AF]">
            Team photos will be added soon. Every member of our shop is committed
            to the same standard of care.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 7 — CLOSING CTA
// ============================================================================
function StoryCTASection() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-24" aria-label="Request service at Mancinelli's">
      <img
        src={IMG.redCar}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover animate-kenburns"
      />
      <div className="absolute inset-0 bg-[#B3261E]/85 mix-blend-multiply" aria-hidden="true" />
      <div className="absolute inset-0 bg-[#1E2328]/40" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-white/40" aria-hidden="true" />
            <span className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-white backdrop-blur-sm">
              Since 1950
            </span>
            <span className="h-px w-10 bg-white/40" aria-hidden="true" />
          </div>
          <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            A Tradition of Care
            <br />
            <span className="font-serif italic font-normal normal-case tracking-normal">
              Since 1950.
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base text-white/90">
            Bring your vehicle to a shop that has been part of Denver&apos;s
            automotive story for three generations.
          </p>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/15 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/25 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#B3261E]"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-7 py-4 text-sm font-bold uppercase tracking-wide text-[#B3261E] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#F7F3EA] hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#B3261E]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Request an Appointment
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
export default function OurStoryPage() {
  return (
    <main>
      <StoryHeroSection />
      <FamilyTimelineSection />
      <SteveMancinelliSection />
      <CertificationsSection />
      <CommunitySection />
      <TeamSection />
      <StoryCTASection />
    </main>
  );
}