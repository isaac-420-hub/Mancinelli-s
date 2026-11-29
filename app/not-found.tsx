import Link from "next/link";
import Image from "next/image";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page Not Found | 404 | Mancinelli\'s Auto Repair Denver',
  description:
    'The page you\'re looking for doesn\'t exist. Return to Mancinelli\'s Auto Repair Center homepage to explore our services, specials, or schedule an appointment.',
  keywords: ['404 error', 'page not found', 'Mancinelli\'s auto repair'],
  alternates: {
    canonical: 'https://mancinellisautorepair.com/',
  },
  robots: {
    index: false,
    follow: false,
  },
};

import {
  Car,
  Wrench,
  AlertTriangle,
  ArrowLeft,
  Phone,
  MapPin,
  Route,
  Navigation,
  Gauge,
} from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-[#F7F3EA] py-20 lg:py-28 dark:bg-[#1E2328]">
      {/* Faint workshop background - next/image */}
      <Image
        src="/images/image 4.webp"
        alt=""
        fill
        sizes="100vw"
        priority={false}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.06] dark:opacity-[0.08]"
      />

      {/* Decorative red side stripe */}
      <div className="absolute left-0 top-0 h-full w-2 bg-[#B3261E]" aria-hidden="true" />

      {/* Giant watermark "404" */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none text-[280px] font-black uppercase leading-none tracking-tighter text-[#1E2328] opacity-[0.04] md:text-[420px] dark:text-[#F7F3EA] dark:opacity-[0.05]"
      >
        404
      </span>

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Automotive illustration — vintage road sign cluster */}
          <div className="relative mx-auto mb-8 flex h-40 w-40 items-center justify-center">
            {/* Outer rotating ring */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#B3261E]/40 animate-spin-slow" aria-hidden="true" />
            {/* Middle ring */}
            <div className="absolute inset-3 rounded-full border border-[#1E2328]/15 dark:border-[#F7F3EA]/15" aria-hidden="true" />
            {/* Center badge */}
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[#B3261E] shadow-xl">
              <AlertTriangle className="h-12 w-12 text-white" aria-hidden="true" />
            </div>
            {/* Orbiting icons */}
            <Car className="absolute -top-2 left-1/2 h-6 w-6 -translate-x-1/2 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
            <Wrench className="absolute -bottom-2 left-1/2 h-6 w-6 -translate-x-1/2 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
            <Gauge className="absolute top-1/2 -left-2 h-6 w-6 -translate-y-1/2 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
            <Navigation className="absolute top-1/2 -right-2 h-6 w-6 -translate-y-1/2 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
          </div>

          {/* Eyebrow */}
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
            <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B3261E] dark:bg-[#F87171]/10 dark:text-[#F87171]">
              Page Not Found
            </span>
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
          </div>

          {/* Headline */}
          <h1 className="text-4xl font-black uppercase leading-[1.05] tracking-tight text-[#1E2328] sm:text-5xl lg:text-6xl dark:text-[#F7F3EA]">
            Looks Like You&apos;ve
            <br />
            <span className="text-[#B3261E] dark:text-[#F87171]">Taken a Wrong Turn.</span>
          </h1>

          {/* Supporting text */}
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
            The page you&apos;re looking for couldn&apos;t be found. Let&apos;s get you
            back on the road.
          </p>

          {/* Decorative tire-track divider */}
          <div className="mx-auto my-10 flex max-w-md items-center justify-center gap-2" aria-hidden="true">
            <Route className="h-4 w-4 text-[#B3261E] dark:text-[#F87171]" />
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B3261E]/40 to-transparent" />
            <MapPin className="h-4 w-4 text-[#B3261E] dark:text-[#F87171]" />
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B3261E]/40 to-transparent" />
            <Route className="h-4 w-4 text-[#B3261E] dark:text-[#F87171]" />
          </div>

          {/* Buttons */}
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 rounded-lg bg-[#B3261E] px-7 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-[#9a1f19] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 dark:focus:ring-offset-[#1E2328]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-[#1E2328] px-7 py-4 text-sm font-bold uppercase tracking-wide text-[#1E2328] transition-all duration-200 hover:-translate-y-1 hover:bg-[#1E2328] hover:text-[#F7F3EA] focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 dark:border-[#F7F3EA] dark:text-[#F7F3EA] dark:hover:bg-[#F7F3EA] dark:hover:text-[#1E2328]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Contact Our Shop
            </Link>
          </div>

          {/* Phone line */}
          <p className="mt-8 text-sm text-[#6B7280] dark:text-[#9CA3AF]">
            Or call us directly at{" "}
            <a
              href="tel:+13037789761"
              className="font-bold text-[#1E2328] underline decoration-[#B3261E] decoration-2 underline-offset-4 transition-colors hover:text-[#B3261E] dark:text-[#F7F3EA] dark:hover:text-[#F87171]"
            >
              (303) 778-9761
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}