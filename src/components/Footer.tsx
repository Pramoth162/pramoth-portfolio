"use client";

import React from "react";
import { ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#0B0F19] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-xs text-slate-400">
          © 2026 Pramoth B. Built with Next.js &amp; Tailwind CSS.
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#111827] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-[#3B82F6]/40 hover:text-white"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5 text-[#3B82F6]" />
        </button>
      </div>
    </footer>
  );
}
