
"use client";

import { useState, useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Calendar, Phone, ArrowRight, Scissors, Tag, Clock,
  CheckCircle2, Printer, X, AlertCircle,
} from "lucide-react";

// ============================================================================
// STOCK IMAGES
// ============================================================================

const IMG = {
  vintage: "/images/image 1.webp",
  workshop: "/images/image 2.webp",
  redCar: "/images/image 3.webp",
};

// ============================================================================
// COUPON DATA — all values are placeholders per brief
// ============================================================================
type CouponData = {
  id: string;
  title: string;
  offer: string;
  discount: string;
  expiration: string;
  code: string;
};

const COUPONS: CouponData[] = [
  {
    id: "coupon-1",
    title: "New Customer Offer",
    offer: "[Confirm with client]",
    discount: "[Confirm with client]",
    expiration: "[Confirm with client]",
    code: "MANC-NEW",
  },
  {
    id: "coupon-2",
    title: "Senior / Veteran Discount",
    offer: "[Confirm with client]",
    discount: "[Confirm with client]",
    expiration: "[Confirm with client]",
    code: "MANC-HONOR",
  },
  {
    id: "coupon-3",
    title: "Seasonal Service Special",
    offer: "[Confirm with client]",
    discount: "[Confirm with client]",
    expiration: "[Confirm with client]",
    code: "MANC-SEASON",
  },
];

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
// SECTION 1 — PAGE HERO
// ============================================================================
function SpecialsHeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#F7F3EA] py-20 lg:py-28 dark:bg-[#1E2328]">
      <div className="absolute left-0 top-0 h-full w-2 bg-[#B3261E]" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <FadeIn>
            <div className="mb-4 flex items-center gap-3">
              <Tag className="h-5 w-5 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
              <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B3261E] dark:bg-[#F87171]/10 dark:text-[#F87171]">
                Special Offers
              </span>
            </div>
            <h1 className="text-4xl font-black uppercase leading-[1.05] tracking-tight text-[#1E2328] sm:text-5xl lg:text-6xl dark:text-[#F7F3EA]">
              Special Offers &amp;
              <br />
              <span className="text-[#B3261E] dark:text-[#F87171]">Service Opportunities.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
              Explore our available service offers and check back for future updates.
              All offers are subject to confirmation — please call the shop to verify
              current availability before your visit.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#coupons"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#B3261E] px-7 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-[#9a1f19] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 dark:focus:ring-offset-[#1E2328]"
              >
                <Tag className="h-4 w-4" aria-hidden="true" />
                View Available Offers
              </a>
              <a
                href="tel:+13037789761"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-[#1E2328] px-7 py-4 text-sm font-bold uppercase tracking-wide text-[#1E2328] transition-all duration-200 hover:-translate-y-1 hover:bg-[#1E2328] hover:text-[#F7F3EA] focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 dark:border-[#F7F3EA] dark:text-[#F7F3EA] dark:hover:bg-[#F7F3EA] dark:hover:text-[#1E2328]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call to Confirm
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={150}>
            <div className="relative">
              <div className="relative overflow-hidden rounded-lg border-2 border-[#B3261E]/40 shadow-2xl">
                <Image
                  src={IMG.vintage}
                  alt="Vintage service station representing Mancinelli's heritage since 1950"
                  width={800}
                  height={600}
                  loading="eager"
                  className="h-72 w-full object-cover sm:h-80 lg:h-96"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent dark:from-[#1E2328]/80 dark:via-transparent" aria-hidden="true" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#F87171]">
                    Est. 1950
                  </p>
                  <p className="mt-1 text-lg font-black uppercase text-white drop-shadow-lg">
                    Denver&apos;s Family Shop.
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
// COUPON CARD — main view (with vintage ticket styling)
// ============================================================================
function CouponCard({
  coupon,
  onPrint,
  index,
}: {
  coupon: CouponData;
  onPrint: (coupon: CouponData) => void;
  index: number;
}) {
  return (
    <FadeIn delay={index * 100}>
      <article
        id={coupon.id}
        className="group relative overflow-hidden rounded-lg border-2 border-dashed border-[#B3261E]/40 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#B3261E] hover:shadow-xl dark:bg-[#2A2F35]"
      >
        {/* Top red banner */}
        <div className="relative bg-[#B3261E] px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Tag className="h-5 w-5 text-white" aria-hidden="true" />
              <span className="text-xs font-black uppercase tracking-[0.2em] text-white">
                Special Offer
              </span>
            </div>
            <span className="rounded bg-white/20 px-2 py-0.5 text-[12px] font-black uppercase tracking-widest text-white">
              {coupon.code}
            </span>
          </div>
          {/* Perforation dots */}
          <div className="absolute -bottom-1 left-0 right-0 flex justify-between px-2" aria-hidden="true">
            {Array.from({ length: 20 }).map((_, i) => (
              <span key={i} className="h-2 w-2 rounded-full bg-[#F7F3EA] dark:bg-[#2A2F35]" />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-7">
          <h3 className="text-xl font-black uppercase tracking-wide text-[#1E2328] dark:text-[#F7F3EA]">
            {coupon.title}
          </h3>

          <div className="mt-5 space-y-3">
            <div className="flex items-start gap-3 rounded-md border border-[#6B7280]/15 bg-[#6B7280]/5 p-3 dark:border-[#F7F3EA]/10 dark:bg-[#F7F3EA]/5">
              <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
              <div className="flex-1">
                <p className="text-[12px] font-bold uppercase tracking-widest text-[#6B7280] dark:text-[#9CA3AF]">
                  Offer
                </p>
                <p className="mt-0.5 text-sm font-bold text-[#1E2328] dark:text-[#F7F3EA]">
                  {coupon.offer}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-md border border-[#6B7280]/15 bg-[#6B7280]/5 p-3 dark:border-[#F7F3EA]/10 dark:bg-[#F7F3EA]/5">
              <Tag className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
              <div className="flex-1">
                <p className="text-[12px] font-bold uppercase tracking-widest text-[#6B7280] dark:text-[#9CA3AF]">
                  Discount
                </p>
                <p className="mt-0.5 text-sm font-bold text-[#1E2328] dark:text-[#F7F3EA]">
                  {coupon.discount}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-md border border-[#6B7280]/15 bg-[#6B7280]/5 p-3 dark:border-[#F7F3EA]/10 dark:bg-[#F7F3EA]/5">
              <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
              <div className="flex-1">
                <p className="text-[12px] font-bold uppercase tracking-widest text-[#6B7280] dark:text-[#9CA3AF]">
                  Expires
                </p>
                <p className="mt-0.5 text-sm font-bold text-[#1E2328] dark:text-[#F7F3EA]">
                  {coupon.expiration}
                </p>
              </div>
            </div>
          </div>

          {/* Cut-here line */}
          <div className="my-6 flex items-center gap-2">
            <span className="h-px flex-1 border-t border-dashed border-[#6B7280]/30" aria-hidden="true" />
            <Scissors className="h-4 w-4 text-[#6B7280]/50" aria-hidden="true" />
            <span className="text-[12px] font-bold uppercase tracking-widest text-[#6B7280]/60">
              Present at service
            </span>
            <Scissors className="h-4 w-4 text-[#6B7280]/50" aria-hidden="true" />
            <span className="h-px flex-1 border-t border-dashed border-[#6B7280]/30" aria-hidden="true" />
          </div>

          {/* Print button */}
          <button
            onClick={() => onPrint(coupon)}
            className="group/btn flex w-full items-center justify-center gap-2 rounded-md border-2 border-[#1E2328] bg-[#1E2328] px-5 py-3 text-sm font-bold uppercase tracking-wide text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#B3261E] hover:border-[#B3261E] focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 dark:border-[#F7F3EA] dark:bg-[#F7F3EA] dark:text-[#1E2328] dark:hover:bg-[#B3261E] dark:hover:border-[#B3261E] dark:hover:text-white dark:focus:ring-offset-[#2A2F35]"
          >
            <Printer className="h-4 w-4 transition-transform duration-200 group-hover/btn:-translate-y-0.5" aria-hidden="true" />
            Print This Coupon
          </button>
        </div>

        {/* Corner stamp */}
        <div className="pointer-events-none absolute -right-8 -top-8 rotate-12 rounded-full border-4 border-[#B3261E]/20 px-4 py-2 text-[12px] font-black uppercase tracking-widest text-[#B3261E]/30 dark:text-[#F87171]/30" aria-hidden="true">
          Since 1950
        </div>
      </article>
    </FadeIn>
  );
}

// ============================================================================
// PRINT-ONLY COUPON VIEW (clean white layout for paper)
// ============================================================================
function CouponPrintView({ coupon }: { coupon: CouponData }) {
  return (
    <div className="mx-auto max-w-2xl border-2 border-dashed border-[#B3261E] p-8">
      {/* Header */}
      <div className="border-b-2 border-[#B3261E] pb-4 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#B3261E]">
          Mancinelli&apos;s Auto Repair Center
        </p>
        <p className="mt-1 text-[12px] uppercase tracking-widest text-gray-600">
          375 Logan Street · Denver, CO 80203 · (303) 778-9761
        </p>
      </div>

      {/* Title */}
      <div className="py-6 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#B3261E]">
          Special Offer
        </p>
        <h2 className="mt-2 text-3xl font-black uppercase tracking-wide text-[#1E2328]">
          {coupon.title}
        </h2>
        <p className="mt-2 text-xs font-mono font-bold text-gray-500">
          Code: {coupon.code}
        </p>
      </div>

      {/* Details */}
      <div className="space-y-4 border-y border-dashed border-gray-400 py-6">
        <div className="flex justify-between border-b border-gray-200 pb-3">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-600">Offer</span>
          <span className="text-sm font-bold text-[#1E2328]">{coupon.offer}</span>
        </div>
        <div className="flex justify-between border-b border-gray-200 pb-3">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-600">Discount</span>
          <span className="text-sm font-bold text-[#1E2328]">{coupon.discount}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-600">Expires</span>
          <span className="text-sm font-bold text-[#1E2328]">{coupon.expiration}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-6 text-center">
        <p className="text-[12px] uppercase tracking-widest text-gray-500">
          Present this coupon at time of service
        </p>
        <p className="mt-2 text-[12px] text-gray-400">
          One offer per customer. Cannot be combined with other promotions.
          [Confirm with client – full terms TBD]
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// PRINT OVERLAY — handles print dialog for a single coupon
// ============================================================================
function PrintOverlay({
  coupon,
  onClose,
}: {
  coupon: CouponData | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (coupon) {
      // Small delay to let React render the overlay before print dialog opens
      const timer = setTimeout(() => {
        window.print();
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [coupon]);

  if (!coupon) return null;

  return (
    <>
      {/* Backdrop — hidden when printing */}
      <div
        className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm print:hidden"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Print panel */}
      <div className="fixed inset-0 z-[9999] overflow-auto bg-white p-4 print:static print:z-auto print:p-0 print:bg-white">
        <div className="mx-auto max-w-3xl py-6 print:py-0">
          {/* Controls — hidden when printing */}
          <div className="mb-6 flex items-center justify-between print:hidden">
            <p className="text-sm font-bold text-gray-600">
              Printing: <span className="text-[#B3261E]">{coupon.title}</span>
            </p>
            <button
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-bold text-gray-700 transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#B3261E]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              Close
            </button>
          </div>

          {/* The coupon — shown in print */}
          <CouponPrintView coupon={coupon} />

          {/* Print hint — hidden when printing */}
          <div className="mt-6 rounded-md border border-gray-200 bg-gray-50 p-4 print:hidden">
            <p className="text-center text-xs text-gray-600">
              If the print dialog did not open automatically, use{" "}
              <kbd className="rounded bg-white px-1.5 py-0.5 font-mono text-xs font-bold text-gray-800 shadow-sm">
                Ctrl + P
              </kbd>{" "}
              (or{" "}
              <kbd className="rounded bg-white px-1.5 py-0.5 font-mono text-xs font-bold text-gray-800 shadow-sm">
                ⌘ + P
              </kbd>{" "}
              on Mac) to print this coupon.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

// ============================================================================
// SECTION 2 — COUPON CARDS
// ============================================================================
function CouponCardsSection() {
  const [printingCoupon, setPrintingCoupon] = useState<CouponData | null>(null);

  const handlePrint = (coupon: CouponData) => {
    setPrintingCoupon(coupon);
  };

  const handleClosePrint = () => {
    setPrintingCoupon(null);
  };

  return (
    <section id="coupons" className="relative overflow-hidden bg-[#1E2328] py-20 lg:py-28 dark:bg-[#16191D]">
      {/* Faint background */}
      <Image
        src={IMG.workshop}
        alt=""
        aria-hidden="true"
        loading="lazy"
        fill
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.05] dark:opacity-[0.07]"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
            <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#F87171]">
              Available Offers
            </span>
            <span className="h-px w-10 bg-[#B3261E]" aria-hidden="true" />
          </div>
          <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-[#F7F3EA] sm:text-4xl lg:text-5xl">
            Current Specials.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#9CA3AF]">
            Print any coupon below and present it at the shop. All offers require
            confirmation — please call ahead to verify availability.
          </p>
        </FadeIn>

        {/* Coupon grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {COUPONS.map((coupon, i) => (
            <CouponCard
              key={coupon.id}
              coupon={coupon}
              onPrint={handlePrint}
              index={i}
            />
          ))}
        </div>

        {/* Disclaimer */}
        <FadeIn delay={200}>
          <div className="mx-auto mt-12 max-w-3xl rounded-lg border-l-4 border-[#B3261E] bg-[#B3261E]/5 p-5 dark:border-[#F87171] dark:bg-[#F87171]/5">
            <p className="flex items-start gap-3 text-sm leading-relaxed text-[#D1D5DB]">
              <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#F87171]" aria-hidden="true" />
              <span>
                <strong className="font-bold text-[#F7F3EA]">All offers pending client confirmation.</strong>{" "}
                Discount amounts, expiration dates, and specific terms shown above
                are placeholders. Please call{" "}
                <a
                  href="tel:+13037789761"
                  className="font-bold text-[#F87171] underline decoration-[#F87171]/40 underline-offset-2 hover:text-white"
                >
                  (303) 778-9761
                </a>{" "}
                to verify current offers before your visit.
              </span>
            </p>
          </div>
        </FadeIn>
      </div>

      {/* Print overlay — rendered once, controls print dialog */}
      <PrintOverlay coupon={printingCoupon} onClose={handleClosePrint} />
    </section>
  );
}

// ============================================================================
// SECTION 3 — APPOINTMENT CTA
// ============================================================================
function SpecialsCTASection() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-24" aria-label="Request service at Mancinelli's">
      <Image
        src={IMG.redCar}
        alt=""
        aria-hidden="true"
        loading="lazy"
        fill
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover animate-kenburns"
      />
      <div className="absolute inset-0 bg-[#B3261E]/85 mix-blend-multiply" aria-hidden="true" />
      <div className="absolute inset-0 bg-[#1E2328]/40" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Need Help With Your Vehicle?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base text-white/90">
            Whether you have a coupon or not, our team is ready to take care of
            your vehicle with the same family dedication since 1950.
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
export default function SpecialsPage() {
  return (
    <main>
      <SpecialsHeroSection />
      <CouponCardsSection />
      <SpecialsCTASection />
    </main>
  );
}
