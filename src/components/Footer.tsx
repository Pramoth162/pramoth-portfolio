"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { MagneticWrapper } from "./MotionPrimitives";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#FB7185]/20 bg-[#07070A] py-8 transition-colors duration-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-xs text-[#A89EA8]">
          © 2026 Pramoth B. Built with Next.js &amp; Tailwind CSS.
        </p>

        <MagneticWrapper strength={0.22}>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#FB7185]/30 bg-[#141019] px-3 py-1.5 text-xs font-medium text-[#F8F5F7] transition-all duration-300 hover:border-[#FB7185] hover:bg-[#DC2646] hover:text-white hover:shadow-[0_0_16px_rgba(220,38,70,0.45)]"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </MagneticWrapper>
      </div>
    </footer>
  );
}
