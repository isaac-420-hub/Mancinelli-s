import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingDock from "@/components/layout/FloatingDock";
import AutoRepairSchema from "@/components/AutoRepairSchema";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mancinelli's Auto Repair Center | Denver, CO Since 1950",
  description:
    "Third-generation family auto repair shop in downtown Denver. ASE-Certified Master technicians specializing in European, Asian, domestic, hybrid and electric vehicles.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${oswald.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#F7F3EA] font-[family-name:var(--font-inter)] text-[#1E2328] antialiased dark:bg-[#1E2328] dark:text-[#F7F3EA]">
        <ThemeProvider>
          <Navbar />
          <FloatingDock/>
          {children}
          <Footer />
          <AutoRepairSchema/>
        </ThemeProvider>
      </body>
    </html>
  );
}