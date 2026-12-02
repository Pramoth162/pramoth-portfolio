"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Binary, Braces, Code2, Cpu } from "lucide-react";
import {
  DSA_CORE_STRUCTURES,
  DSA_PARADIGMS,
  PROFILE,
} from "@/data/portfolio";

export function DsaSection() {
  return (
    <section
      id="engineering-dsa"
      className="border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="surface-card relative overflow-hidden rounded-3xl p-7 sm:p-10"
        >
          {/* Subtle accent highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#3B82F6]/10 blur-3xl"
          />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#3B82F6]">
                04 / Engineering &amp; DSA
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Algorithmic Problem Solving in C++
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Consistent C++ Data Structures &amp; Algorithms practice focused on
                writing optimal time- and space-complexity solutions, clean edge-case
                handling, and structured problem decomposition.
              </p>

              <div className="mt-7 space-y-5">
                <div>
                  <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <Braces className="h-3.5 w-3.5 text-[#3B82F6]" />
                    Core Data Structures
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {DSA_CORE_STRUCTURES.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-lg border border-white/[0.08] bg-[#0B0F19] px-3 py-1.5 font-mono text-xs text-slate-200"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <Binary className="h-3.5 w-3.5 text-[#6366F1]" />
                    Algorithmic Paradigms
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {DSA_PARADIGMS.map((paradigm) => (
                      <span
                        key={paradigm}
                        className="rounded-lg border border-[#6366F1]/25 bg-[#6366F1]/10 px-3 py-1.5 font-mono text-xs text-indigo-200"
                      >
                        {paradigm}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                {/* // TODO: Add LeetCode/AtCoder profile URL */}
                <a
                  href={PROFILE.competitiveCodingUrl}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#3B82F6]/35 bg-[#3B82F6]/12 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#3B82F6]/20"
                >
                  <Code2 className="h-4 w-4 text-[#3B82F6]" />
                  View LeetCode / AtCoder Profile
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-300" />
                </a>
                <span className="font-mono text-xs text-slate-400">
                  Primary Language: C++17 / STL
                </span>
              </div>
            </div>

            {/* Clean Complexity & Pattern Summary Panel */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/[0.08] bg-[#0B0F19] p-5 shadow-inner">
                <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
                  <div className="flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-[#10B981]" />
                    <span className="font-mono text-xs font-semibold text-slate-200">
                      dsa_practice.cpp
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#10B981]">
                    O(n log n) / O(n)
                  </span>
                </div>

                <pre className="mt-4 overflow-x-auto font-mono text-xs leading-6 text-slate-300">
                  <code>{`// Structured problem-solving workflow
// 1. Clarify constraints & edge cases
// 2. Optimize brute-force -> optimal state
// 3. Verify time & auxiliary space bounds

struct EngineeringFocus {
  string lang = "C++ (STL)";
  vector<string> trees = {"Binary Trees", "BST"};
  vector<string> paradigms = {
    "DP", "Greedy", "Recursion", "Two-Pointers"
  };
};`}</code>
                </pre>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
