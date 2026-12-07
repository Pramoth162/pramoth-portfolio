"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, Terminal, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";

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
          ? "border-b border-[#D4B596]/20 bg-[#040F21]/90 backdrop-blur-xl shadow-lg shadow-[#040F21]/60"
          : "border-b border-transparent bg-[#040F21]/70 backdrop-blur-md"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#E8D1B5] transition-colors duration-300 hover:text-[#F5F0EB]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D4B596]/30 bg-[#0D254C] text-[#D4B596] transition-colors duration-300 group-hover:border-[#C5A059] group-hover:bg-[#C5A059] group-hover:text-[#040F21]">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-semibold tracking-tight">{PROFILE.name}</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 lg:flex">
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
                className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-300 ${
                  isActive
                    ? "text-[#E8D1B5]"
                    : "text-[#C2AE99] hover:text-[#F5F0EB]"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-[#C5A059]/45 bg-[#0D254C]"
                  />
                ) : null}
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.resumePath}
            download
            className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-[#C5A059] bg-[#C5A059] px-3.5 py-2 text-xs font-semibold text-[#040F21] shadow-md shadow-[#040F21]/40 transition-all duration-300 hover:border-[#E8D1B5] hover:bg-[#E8D1B5] hover:text-[#040F21] active:scale-[0.98]"
          >
            <Download className="h-3.5 w-3.5" />
            Download Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4B596]/25 bg-[#0D254C] text-[#E8D1B5] transition-colors duration-300 hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#040F21] lg:hidden"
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
            className="overflow-hidden border-t border-[#D4B596]/20 bg-[#040F21]/95 backdrop-blur-xl lg:hidden"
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
                        ? "border border-[#C5A059]/45 bg-[#0D254C] text-[#E8D1B5]"
                        : "text-[#C2AE99] hover:bg-[#081B38] hover:text-[#F5F0EB]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C5A059]" />
                    ) : null}
                  </a>
                );
              })}

              <div className="mt-2 border-t border-[#D4B596]/20 pt-2">
                <a
                  href={PROFILE.resumePath}
                  download
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C5A059] px-4 py-2.5 text-sm font-semibold text-[#040F21] shadow-md transition-colors duration-300 hover:bg-[#E8D1B5] hover:text-[#040F21]"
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
