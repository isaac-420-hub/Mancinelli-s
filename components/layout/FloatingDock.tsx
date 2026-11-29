"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/components/providers/ThemeProvider";
import {
  Phone, Calendar, Sun, Moon, LayoutGrid, ArrowUp,
  Home, Wrench, Zap, Car, BookOpen, Tag, Lightbulb,
} from "lucide-react";

const PAGES = [
  { name: "Home", href: "/", icon: Home },
  { name: "Services", href: "/services", icon: Wrench },
  { name: "Hybrid & EV", href: "/hybrid-ev", icon: Zap },
  { name: "Vehicles We Service", href: "/vehicles", icon: Car },
  { name: "Our Story", href: "/our-story", icon: BookOpen },
  { name: "Specials", href: "/specials", icon: Tag },
  { name: "Car Care Tips", href: "/car-care-tips", icon: Lightbulb },
  { name: "Request an Appointment", href: "/contact", icon: Calendar },
];

// Shared glass style (light + dark)
const GLASS =
  "border border-[#1E2328]/10 bg-white/60 shadow-2xl shadow-[#1E2328]/10 backdrop-blur-xl dark:border-[#F7F3EA]/15 dark:bg-[#1E2328]/60 dark:shadow-black/40";

const BTN =
  "flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl text-[#1E2328] transition-all duration-300 hover:scale-105 hover:bg-[#B3261E]/10 hover:text-[#B3261E] active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#B3261E] dark:text-[#F7F3EA] dark:hover:text-[#F87171]";

export default function FloatingDock() {
  const [pagesOpen, setPagesOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname();
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => setMounted(true), []);

  // Slide in after the intro loader finishes (or fallback timeout)
  useEffect(() => {
    const show = () => setVisible(true);
    window.addEventListener("mancinelli:intro-done", show, { once: true });
    const t = setTimeout(show, 3600);
    return () => {
      window.removeEventListener("mancinelli:intro-done", show);
      clearTimeout(t);
    };
  }, []);

  // Close the pages panel whenever the route changes
  useEffect(() => {
    setPagesOpen(false);
  }, [pathname]);

  // Close on outside click + Escape
  useEffect(() => {
    if (!pagesOpen) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setPagesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPagesOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [pagesOpen]);

  const isDark = resolvedTheme === "dark";
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div
      ref={wrapRef}
      className={`fixed bottom-4 left-1/2 z-50 max-w-[94vw] -translate-x-1/2 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:bottom-6 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0"
      }`}
    >
      {/* ---------- PAGES PANEL (exactly the same width as the dock) ---------- */}
      <div
        role="dialog"
        aria-label="All pages"
        aria-hidden={!pagesOpen}
        className={`absolute bottom-full left-0 right-0 mb-3 origin-bottom rounded-2xl p-2 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${GLASS} ${
          pagesOpen
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-3 scale-95 opacity-0"
        }`}
      >
        <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
          {PAGES.map((page, i) => {
            const Icon = page.icon;
            const isActive = pathname === page.href;
            return (
              <Link
                key={page.href}
                href={page.href}
                onClick={() => setPagesOpen(false)}
                style={{ transitionDelay: pagesOpen ? `${i * 40}ms` : "0ms" }}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-bold transition-all duration-300 ${
                  pagesOpen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                } ${
                  isActive
                    ? "bg-[#B3261E] text-white"
                    : "text-[#1E2328] hover:bg-[#B3261E]/10 hover:text-[#B3261E] dark:text-[#F7F3EA] dark:hover:text-[#F87171]"
                }`}
              >
                <Icon className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                <span className="truncate">{page.name}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* ---------- THE DOCK (shrinks to fit its buttons — no empty space) ---------- */}
      <div className={`flex w-max items-center gap-1 rounded-2xl p-2 ${GLASS}`}>
        {/* Call */}
        <a href="tel:+13037789761" aria-label="Call the shop" className={BTN}>
          <Phone className="h-5 w-5" aria-hidden="true" />
        </a>

        {/* Appointment (with label on larger screens) */}
        <Link
          href="/contact"
          className="flex h-11 flex-shrink-0 items-center gap-2 rounded-xl bg-[#B3261E] px-3 text-sm font-bold uppercase tracking-wide text-white transition-all duration-300 hover:scale-[1.03] hover:bg-[#9a1f19] active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 sm:px-5 dark:focus:ring-offset-[#1E2328]"
        >
          <Calendar className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">Appointment</span>
        </Link>

        {/* Divider */}
        <span className="mx-1 h-6 w-px bg-[#1E2328]/10 dark:bg-[#F7F3EA]/15" aria-hidden="true" />

        {/* Theme toggle */}
        <button
          onClick={() => setTheme(isDark ? "light" : "dark")}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          className={BTN}
        >
          <span className="relative block h-5 w-5">
            <Sun
              className={`absolute inset-0 h-5 w-5 transition-all duration-400 ${
                isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
              }`}
              aria-hidden="true"
            />
            <Moon
              className={`absolute inset-0 h-5 w-5 transition-all duration-400 ${
                isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
              }`}
              aria-hidden="true"
            />
          </span>
        </button>

        {/* Pages toggle */}
        <button
          onClick={() => setPagesOpen((o) => !o)}
          aria-label="Open pages menu"
          aria-expanded={pagesOpen}
          className={`${BTN} ${pagesOpen ? "bg-[#B3261E] text-white hover:bg-[#9a1f19] hover:text-white dark:text-white" : ""}`}
        >
          <LayoutGrid
            className={`h-5 w-5 transition-transform duration-400 ${pagesOpen ? "rotate-90" : ""}`}
            aria-hidden="true"
          />
        </button>

        {/* Scroll to top */}
        <button onClick={scrollToTop} aria-label="Back to top of page" className={BTN}>
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}