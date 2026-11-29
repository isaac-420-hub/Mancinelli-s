"use client";

import Link from "next/link";
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";

// --- Data ---
const QUICK_LINKS = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Hybrid & EV", href: "/hybrid-ev" },
  { name: "Vehicles We Service", href: "/vehicles" },
  { name: "Our Story", href: "/our-story" },
  { name: "Specials", href: "/specials" },
  { name: "Car Care Tips", href: "/car-care-tips" },
  { name: "Request an Appointment", href: "/contact" },
];

const SERVICES = [
  { name: "Maintenance", href: "/services?service=maintenance" },
  { name: "Brakes & Alignment", href: "/services?service=brakes" },
  { name: "Engine Repair", href: "/services?service=engine" },
  { name: "Transmission & Clutch", href: "/services?service=transmission" },
  { name: "Heating & A/C", href: "/services?service=hvac" },
  { name: "Diagnostics & Emissions", href: "/services?service=diagnostics" },
  { name: "Hybrid & Electric", href: "/hybrid-ev" },
];

const PHONE_NUMBER = "(303) 778-9761";
const PHONE_HREF = "tel:+13037789761";
const ADDRESS = "375 Logan Street, Denver, CO 80203";
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=375+Logan+Street+Denver+CO+80203";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#1E2328] text-[#F7F3EA] pb-28 md:pb-24">
      {/* Red accent line at top */}
      <div className="h-1 w-full bg-[#B3261E]" aria-hidden="true" />

      {/* Main Footer Content */}
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Column 1 – Brand */}
          <div className="space-y-5">
            <div className="space-y-1">
              <h2 className="text-2xl font-black uppercase leading-none tracking-tighter text-[#F7F3EA] md:text-3xl">
                Mancinelli&apos;s
              </h2>
              <p className="text-[12px] font-semibold uppercase tracking-widest text-[#6B7280]">
                Auto Repair Center · Since 1950 · Denver
              </p>
            </div>
            <p className="text-xm leading-relaxed text-[#9CA3AF]">
              A third-generation family automotive repair business proudly serving
              Denver since 1950. ASE-Certified Master technicians providing honest,
              reliable service for all makes and models.
            </p>
          </div>

          {/* Column 2 – Quick Links */}
          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-widest text-[#B3261E]">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="inline-block text-xm text-[#9CA3AF] transition-colors duration-200 hover:text-[#B3261E] focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 focus:ring-offset-[#1E2328]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 – Services */}
          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-widest text-[#B3261E]">
              Our Services
            </h3>
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="inline-block text-xm text-[#9CA3AF] transition-colors duration-200 hover:text-[#B3261E] focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 focus:ring-offset-[#1E2328]"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 – Contact */}
          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-widest text-[#B3261E]">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#B3261E]" aria-hidden="true" />
                <address className="text-xm not-italic leading-snug text-[#9CA3AF]">
                  {ADDRESS}
                </address>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 flex-shrink-0 text-[#B3261E]" aria-hidden="true" />
                <a
                  href={PHONE_HREF}
                  className="text-xm text-[#9CA3AF] transition-colors duration-200 hover:text-[#B3261E] focus:outline-none focus:ring-2 focus:ring-[#B3261E]"
                >
                  {PHONE_NUMBER}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#B3261E]" aria-hidden="true" />
                <div className="text-sm leading-snug text-[#9CA3AF]">
                  <p>Monday – Friday</p>
                  <p>7:00 AM – 5:00 PM</p>
                  <p className="mt-1 text-xs text-[#6B7280]">Closed Saturday &amp; Sunday</p>
                </div>
              </li>
              <li>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#6B7280]/30 bg-[#2A2F35] px-3 py-2 text-xs font-semibold text-[#F7F3EA] transition-all duration-200 hover:border-[#B3261E] hover:text-[#B3261E] focus:outline-none focus:ring-2 focus:ring-[#B3261E]"
                >
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  Get Directions
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="h-px bg-[#6B7280]/30" aria-hidden="true" />
      </div>

      {/* Bottom Bar */}
      <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-center text-xs text-[#6B7280] md:text-left">
            &copy; {currentYear} Mancinelli&apos;s Auto Repair Center. All rights reserved.
          </p>

          <div className="flex items-center gap-2 rounded-full border border-[#6B7280]/30 bg-[#2A2F35] px-4 py-1.5" aria-label="Established in 1950">
            <span className="text-[12px] font-bold uppercase tracking-widest text-[#B3261E]">Since</span>
            <span className="text-sm font-black text-[#F7F3EA]">1950</span>
          </div>

          <p className="text-center text-xs text-[#6B7280] md:text-right">
            Demo concept prepared by [Our Agency]. Not the official Mancinelli&apos;s Auto Repair Center website.
          </p>
        </div>
      </div>
    </footer>
  );
}