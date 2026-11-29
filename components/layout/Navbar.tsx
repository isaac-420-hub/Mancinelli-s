"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "@/components/providers/ThemeProvider";
import { Menu, X, Sun, Moon, Phone, Calendar } from "lucide-react";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Hybrid & EV", href: "/hybrid-ev" },
  { name: "Vehicles We Service", href: "/vehicles" },
  { name: "Our Story", href: "/our-story" },
  { name: "Specials", href: "/specials" },
  { name: "Car Care Tips", href: "/car-care-tips" },
];

const PHONE_NUMBER = "(303) 778-9761";
const PHONE_HREF = "tel:+13037789761";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const isDark = resolvedTheme === "dark";

  return (
    <header className="sticky top-0 z-40 w-full border-b lg:px-14 border-[#6B7280]/20 bg-[#F7F3EA] transition-colors duration-300 dark:border-[#6B7280]/30 dark:bg-[#1E2328]">
      <div className="mx-auto flex h-20 w-full items-center gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left - Logo */}
        <div className="flex flex-1 items-center">
          <Link
            href="/"
            className="group flex flex-col justify-center rounded-md p-1 focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 dark:focus:ring-offset-[#1E2328]"
          >
            <span className="text-2xl font-black uppercase leading-none tracking-tighter text-[#1E2328] transition-colors duration-300 group-hover:text-[#B3261E] md:text-3xl dark:text-[#F7F3EA]">
              Mancinelli&apos;s
            </span>
            <span className="mt-1 text-[12px] font-semibold uppercase tracking-widest text-[#6B7280] dark:text-[#9CA3AF]">
              Auto Repair Center · Since 1950 · Denver
            </span>
          </Link>
        </div>

        {/* Center - Desktop Nav */}
        <div className="hidden flex-1 justify-center 2xl:flex">
          <nav aria-label="Main navigation" className="flex items-center gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative whitespace-nowrap rounded-md px-3 py-2 text-xs font-semibold uppercase tracking-wide text-[#1E2328] transition-all duration-200 hover:text-[#B3261E] after:absolute after:bottom-1 after:left-1/2 after:h-[2px] after:w-0 after:-translate-x-1/2 after:bg-[#B3261E] after:transition-all after:duration-200 hover:after:w-3/4 focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 dark:text-[#F7F3EA] dark:hover:text-[#B3261E] dark:focus:ring-offset-[#1E2328]"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right - Actions */}
        <div className="flex flex-1 items-center justify-end gap-2 md:gap-4">
          {/* Theme Toggle - فقط بعد از mount رندر می‌شود */}
          {mounted ? (
            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-md border border-[#6B7280]/30 bg-white text-[#1E2328] transition-all duration-300 hover:border-[#B3261E] hover:text-[#B3261E] focus:outline-none focus:ring-2 focus:ring-[#B3261E] dark:border-[#6B7280]/50 dark:bg-[#2A2F35] dark:text-[#F7F3EA] dark:hover:border-[#B3261E] dark:hover:text-[#B3261E]"
            >
              <div className="relative h-5 w-5">
                <Sun
                  className={`absolute inset-0 h-5 w-5 transition-all duration-300 ${
                    isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
                  }`}
                />
                <Moon
                  className={`absolute inset-0 h-5 w-5 transition-all duration-300 ${
                    isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
                  }`}
                />
              </div>
            </button>
          ) : (
            <button
              aria-label="Toggle theme"
              disabled
              className="relative flex h-9 w-9 items-center justify-center rounded-md border border-[#6B7280]/30 bg-white text-[#6B7280] dark:border-[#6B7280]/50 dark:bg-[#2A2F35] dark:text-[#9CA3AF]"
            >
              <Sun className="h-5 w-5" />
            </button>
          )}

          {/* Desktop Phone + CTA */}
          <div className="hidden items-center gap-4 md:flex">
            <a
              href={PHONE_HREF}
              className="flex items-center gap-2 whitespace-nowrap rounded-md px-2 py-1 text-sm font-bold text-[#1E2328] transition-colors duration-200 hover:text-[#B3261E] focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 dark:text-[#F7F3EA] dark:hover:text-[#B3261E] dark:focus:ring-offset-[#1E2328]"
            >
              <Phone className="h-4 w-4" />
              {PHONE_NUMBER}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[#B3261E] px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition-all duration-200 hover:bg-[#9a1f19] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 dark:focus:ring-offset-[#1E2328]"
            >
              <Calendar className="h-4 w-4" />
              Request an Appointment
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open mobile menu"
            aria-expanded={isOpen}
            className="rounded-md p-2 text-[#1E2328] transition-colors hover:bg-[#1E2328]/5 focus:outline-none focus:ring-2 focus:ring-[#B3261E] 2xl:hidden dark:text-[#F7F3EA] dark:hover:bg-[#F7F3EA]/10"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 z-50 2xl:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div className="absolute inset-0 bg-[#1E2328]/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} aria-hidden="true" />
          <div className="absolute right-0 top-0 flex h-full w-4/5 max-w-sm flex-col border-l border-[#6B7280]/20 bg-[#F7F3EA] shadow-2xl dark:border-[#6B7280]/30 dark:bg-[#1E2328]">
            <div className="flex items-center justify-between border-b border-[#6B7280]/20 p-4 dark:border-[#6B7280]/30">
              <span className="text-sm font-bold uppercase tracking-widest text-[#6B7280] dark:text-[#9CA3AF]">Menu</span>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close mobile menu"
                className="rounded-md p-2 text-[#1E2328] transition-colors hover:bg-[#1E2328]/5 focus:outline-none focus:ring-2 focus:ring-[#B3261E] dark:text-[#F7F3EA] dark:hover:bg-[#F7F3EA]/10"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto p-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-md px-4 py-3 text-base font-semibold text-[#1E2328] transition-colors hover:bg-[#B3261E]/10 hover:text-[#B3261E] focus:outline-none focus:ring-2 focus:ring-[#B3261E] dark:text-[#F7F3EA] dark:hover:text-[#B3261E]"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="space-y-3 border-t border-[#6B7280]/20 bg-[#1E2328]/5 p-4 dark:border-[#6B7280]/30 dark:bg-[#0B0F12]">
              <a
                href={PHONE_HREF}
                className="flex items-center justify-center gap-2 rounded-md border border-[#6B7280]/30 bg-white px-4 py-3 text-base font-bold text-[#1E2328] transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#B3261E] dark:bg-[#2A2F35] dark:text-[#F7F3EA] dark:hover:bg-[#343A40]"
              >
                <Phone className="h-5 w-5" />
                {PHONE_NUMBER}
              </a>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 rounded-md bg-[#B3261E] px-4 py-3 text-base font-bold text-white transition-colors hover:bg-[#9a1f19] focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 dark:focus:ring-offset-[#1E2328]"
              >
                <Calendar className="h-5 w-5" />
                Request an Appointment
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}