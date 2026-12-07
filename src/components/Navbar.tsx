"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, Terminal, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";
import { MagneticWrapper } from "./MotionPrimitives";

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("about");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      const scrollPosition = window.scrollY + 140;
      let currentId = NAV_ITEMS[0].id;

      for (const item of NAV_ITEMS) {
        const element = document.getElementById(item.id);
        if (element && element.offsetTop <= scrollPosition) {
          currentId = item.id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 40) {
        currentId = NAV_ITEMS[NAV_ITEMS.length - 1].id;
      }

      setActiveSection(currentId);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#FB7185]/20 bg-[#07070A]/85 backdrop-blur-xl shadow-lg shadow-black/60"
          : "border-b border-transparent bg-[#07070A]/60 backdrop-blur-md"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <MagneticWrapper strength={0.22}>
          <a
            href="#top"
            className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#F8F5F7] transition-colors duration-300 hover:text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#FB7185]/30 bg-[#141019] text-[#FB7185] transition-all duration-300 group-hover:border-[#FB7185] group-hover:bg-[#DC2646] group-hover:text-white group-hover:shadow-[0_0_18px_rgba(220,38,70,0.6)]">
              <Terminal className="h-4 w-4" />
            </span>
            <span className="font-semibold tracking-tight">{PROFILE.name}</span>
          </a>
        </MagneticWrapper>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <MagneticWrapper key={item.id} strength={0.2}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-300 ${
                    isActive
                      ? "text-white"
                      : "text-[#A89EA8] hover:text-[#F8F5F7]"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-lg border border-[#FB7185]/45 bg-[#DC2646]/20 shadow-[0_0_14px_rgba(220,38,70,0.28)]"
                    />
                  ) : null}
                  {item.label}
                </a>
              </MagneticWrapper>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <MagneticWrapper strength={0.25} className="hidden sm:inline-flex">
            <a
              href={PROFILE.resumePath}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-[#FB7185]/50 bg-gradient-to-r from-[#DC2646] to-[#9F1239] px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-[#9F1239]/40 transition-all duration-300 hover:border-[#FB7185] hover:shadow-[0_0_24px_rgba(220,38,70,0.55)] active:scale-[0.98]"
            >
              <Download className="h-3.5 w-3.5" />
              Download Resume
            </a>
          </MagneticWrapper>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#FB7185]/25 bg-[#141019] text-[#F8F5F7] transition-colors duration-300 hover:border-[#FB7185] hover:bg-[#DC2646] hover:text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-[#FB7185]/20 bg-[#07070A]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-300 ${
                      isActive
                        ? "border border-[#FB7185]/40 bg-[#DC2646]/20 text-white"
                        : "text-[#A89EA8] hover:bg-[#141019] hover:text-[#F8F5F7]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FB7185]" />
                    ) : null}
                  </a>
                );
              })}

              <div className="mt-2 border-t border-[#FB7185]/15 pt-2">
                <a
                  href={PROFILE.resumePath}
                  download
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#DC2646] to-[#9F1239] px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:shadow-[0_0_20px_rgba(220,38,70,0.5)]"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
