"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Binary,
  Braces,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
} from "lucide-react";
import {
  DSA_CORE_STRUCTURES,
  DSA_PARADIGMS,
  PROFILE,
} from "@/data/portfolio";
import { EASE_EXECUTIVE, sectionHeaderReveal } from "./MotionPrimitives";

type EngineeringTrack = "cpp-dsa" | "java-oop";

const TRACK_CONTENT: Record<
  EngineeringTrack,
  {
    tabLabel: string;
    priorityBadge: string;
    title: string;
    summary: string;
    filename: string;
    complexityBadge: string;
    codeSnippet: string;
    highlights: string[];
  }
> = {
  "cpp-dsa": {
    tabLabel: "1st Preference · C++ DSA",
    priorityBadge: "PRIMARY ENGINEERING FOCUS",
    title: "Software Engineering & Algorithmic Problem Solving (C++)",
    summary:
      "C++17 / STL is my first preference for algorithmic problem solving, competitive programming, and latency-sensitive system logic—prioritizing optimal time/space complexity before moving to application layers.",
    filename: "engineering_priority_01.cpp",
    complexityBadge: "O(n log n) · 1st Pref",
    codeSnippet: `// 1st Preference: Software Engineering — C++ DSA
// Optimal STL structures, deterministic memory & complexity bounds
#include <bits/stdc++.h>
using namespace std;

struct SoftwareEngineerFocus {
  string primaryTrack = "C++17 / STL · DSA (1st Preference)";
  string nextTrack    = "Java OOP & Backend (After C++ DSA)";
  vector<string> structures = {
    "Arrays", "Hashing", "Binary Trees", "BSTs", "Stacks & Queues"
  };
  vector<string> paradigms = {
    "Dynamic Programming", "Greedy", "Recursion", "Two-Pointers"
  };
};`,
    highlights: [
      "First-choice language for Data Structures, Algorithms, and interview/contest rigor.",
      "Deep mastery of STL containers, pointer/reference safety, and asymptotic analysis.",
    ],
  },
  "java-oop": {
    tabLabel: "2nd Preference · Java OOP",
    priorityBadge: "SECONDARY AFTER C++ DSA",
    title: "Object-Oriented Design & Enterprise Core (Java)",
    summary:
      "After C++ DSA foundations, Java serves as my second engineering language for clean Object-Oriented Programming (OOP), modular class hierarchies, Collections Framework, and maintainable backend logic.",
    filename: "engineering_priority_02.java",
    complexityBadge: "OOP · After C++",
    codeSnippet: `// 2nd Preference (After C++ DSA): Java OOP & Systems
import java.util.List;

public final class JavaEngineeringTrack {
  private static final int PRIORITY_ORDER = 2; // After C++ DSA
  private final List<String> strengths = List.of(
    "Object-Oriented Design", "Java Collections", "DBMS Integration"
  );

  public String summary() {
    return "Built on C++ DSA rigor -> applied to structured Java OOP.";
  }
}`,
    highlights: [
      "Follows C++ DSA as the secondary core language for OOP architecture and Java tooling (Eclipse).",
      "Applies SOLID principles, interfaces, and Collections patterns cleanly.",
    ],
  },
};

export function DsaSection() {
  const [activeTrack, setActiveTrack] = useState<EngineeringTrack>("cpp-dsa");
  const current = TRACK_CONTENT[activeTrack];

  return (
    <section
      id="engineering-dsa"
      className="border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={sectionHeaderReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="surface-card relative overflow-hidden rounded-3xl p-7 sm:p-10"
        >
          {/* Animated accent glows */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.4, 0.75, 0.4], scale: [1, 1.08, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#10B981]/12 blur-3xl"
          />
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.3, 0.6, 0.3], scale: [1.05, 0.96, 1.05] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#3B82F6]/12 blur-3xl"
          />

          <div className="relative">
            {/* Header + Interactive Priority Switcher */}
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#10B981]">
                  04 / Engineering &amp; DSA · C++ First, Java Second
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Software Engineering Priority: C++ DSA → Java
                </h2>
              </div>

              {/* Animated Track Switcher */}
              <div
                role="tablist"
                aria-label="Engineering language priority"
                className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0B0F19]/90 p-1"
              >
                {(["cpp-dsa", "java-oop"] as EngineeringTrack[]).map((trackKey) => {
                  const isActive = activeTrack === trackKey;
                  const isFirst = trackKey === "cpp-dsa";
                  return (
                    <button
                      key={trackKey}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTrack(trackKey)}
                      className={`relative whitespace-nowrap rounded-lg px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                        isActive
                          ? "text-white"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="engineering-track-pill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className={`absolute inset-0 rounded-lg ${
                            isFirst
                              ? "bg-gradient-to-r from-[#10B981] to-[#3B82F6] shadow-md shadow-[#10B981]/25"
                              : "bg-gradient-to-r from-[#3B82F6] to-[#6366F1] shadow-md shadow-[#3B82F6]/25"
                          }`}
                        />
                      ) : null}
                      <span className="relative z-10">
                        {TRACK_CONTENT[trackKey].tabLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left Column: Track Details + Topic Tags */}
              <div className="lg:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTrack}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: EASE_EXECUTIVE }}
                  >
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0B0F19] px-3 py-1 font-mono text-[11px] font-semibold text-[#10B981]">
                      <Layers className="h-3.5 w-3.5" />
                      {current.priorityBadge}
                    </div>

                    <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                      {current.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {current.summary}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {current.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-7 space-y-5">
                  <div>
                    <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                      <Braces className="h-3.5 w-3.5 text-[#10B981]" />
                      Core Data Structures (C++ DSA)
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {DSA_CORE_STRUCTURES.map((topic) => (
                        <motion.span
                          key={topic}
                          whileHover={{ y: -2, scale: 1.04 }}
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 20,
                          }}
                          className="rounded-lg border border-white/[0.08] bg-[#0B0F19] px-3 py-1.5 font-mono text-xs text-slate-200 hover:border-[#10B981]/40"
                        >
                          {topic}
                        </motion.span>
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
                        <motion.span
                          key={paradigm}
                          whileHover={{ y: -2, scale: 1.04 }}
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 20,
                          }}
                          className="rounded-lg border border-[#6366F1]/25 bg-[#6366F1]/10 px-3 py-1.5 font-mono text-xs text-indigo-200 hover:border-[#6366F1]/50"
                        >
                          {paradigm}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {/* // TODO: Add LeetCode/AtCoder profile URL */}
                  <motion.a
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    href={PROFILE.competitiveCodingUrl}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#3B82F6]/35 bg-[#3B82F6]/12 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#3B82F6]/20"
                  >
                    <Code2 className="h-4 w-4 text-[#3B82F6]" />
                    View LeetCode / AtCoder Profile
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-300" />
                  </motion.a>
                  <span className="font-mono text-xs text-slate-400">
                    1st: C++17 / STL · 2nd: Java OOP
                  </span>
                </div>
              </div>

              {/* Right Column: Animated Live Code Panel */}
              <div className="lg:col-span-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTrack}
                    initial={{ opacity: 0, x: 14, scale: 0.98 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -14, scale: 0.98 }}
                    transition={{ duration: 0.28, ease: EASE_EXECUTIVE }}
                    className="rounded-2xl border border-white/[0.1] bg-[#0B0F19] p-5 shadow-2xl shadow-black/50"
                  >
                    <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
                      <div className="flex items-center gap-2">
                        <Cpu
                          className={`h-4 w-4 ${
                            activeTrack === "cpp-dsa"
                              ? "text-[#10B981]"
                              : "text-[#3B82F6]"
                          }`}
                        />
                        <span className="font-mono text-xs font-semibold text-slate-200">
                          {current.filename}
                        </span>
                      </div>
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-medium ${
                          activeTrack === "cpp-dsa"
                            ? "bg-[#10B981]/10 text-[#10B981]"
                            : "bg-[#3B82F6]/10 text-[#60A5FA]"
                        }`}
                      >
                        {current.complexityBadge}
                      </span>
                    </div>

                    <pre className="mt-4 overflow-x-auto font-mono text-xs leading-6 text-slate-300">
                      <code>{current.codeSnippet}</code>
                    </pre>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
