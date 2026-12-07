"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Binary,
  Braces,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  Layers,
  Target,
} from "lucide-react";
import {
  DSA_CORE_STRUCTURES,
  DSA_PARADIGMS,
  PROFILE,
} from "@/data/portfolio";
import {
  AntiGravityFloat,
  EASE_EXECUTIVE,
  MagneticWrapper,
  sectionHeaderReveal,
} from "./MotionPrimitives";

type EngineeringTrack = "cpp-dsa" | "java-oop";

interface ContextBlock {
  label: string;
  description: string;
}

const TRACK_CONTENT: Record<
  EngineeringTrack,
  {
    tabLabel: string;
    priorityBadge: string;
    title: string;
    summary: string;
    contextHeader: string;
    contextBadge: string;
    contextBlocks: ContextBlock[];
    highlights: string[];
  }
> = {
  "cpp-dsa": {
    tabLabel: "1st Preference · C++ DSA",
    priorityBadge: "PRIMARY ENGINEERING FOCUS",
    title: "Software Engineering & Algorithmic Problem Solving (C++)",
    summary:
      "C++17 / STL is my first preference for algorithmic problem solving, competitive programming, and latency-sensitive system logic—prioritizing optimal time/space complexity before moving to application layers.",
    contextHeader: "1st Preference Context · C++ DSA",
    contextBadge: "Priority 01",
    contextBlocks: [
      {
        label: "Why C++ DSA Comes First",
        description:
          "Strong software engineering starts with choosing the right data structure and bounding worst-case runtime and memory before writing application code.",
      },
      {
        label: "Problem-Solving Methodology",
        description:
          "Consistent daily practice translating brute-force logic into optimal O(n) or O(n log n) solutions using C++ STL containers, recursion trees, and DP states.",
      },
      {
        label: "Engineering Impact",
        description:
          "Directly strengthens backend API efficiency, database query design, indexing choices, and clean edge-case handling across full-stack systems.",
      },
    ],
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
    contextHeader: "2nd Preference Context · Java OOP",
    contextBadge: "Priority 02",
    contextBlocks: [
      {
        label: "Role After C++ DSA",
        description:
          "Builds directly on C++ algorithmic rigor to structure large-scale, maintainable software systems using clear interfaces, encapsulation, and polymorphism.",
      },
      {
        label: "Core Design & Tooling Focus",
        description:
          "Hands-on experience modeling object hierarchies, Collections workflows, exception-safe business logic, and DBMS-backed modules in Eclipse.",
      },
      {
        label: "Engineering Impact",
        description:
          "Ensures production services stay modular, strongly typed, and easy to extend across multi-tier web and backend architectures.",
      },
    ],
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
      className="border-b border-[#FB7185]/15 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={sectionHeaderReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="surface-card surface-card-glass relative overflow-hidden rounded-3xl p-7 sm:p-10"
        >
          {/* Animated crimson velvet glows */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.35, 0.7, 0.35], scale: [1, 1.08, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#DC2646]/18 blur-3xl"
          />
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.3, 0.6, 0.3], scale: [1.05, 0.96, 1.05] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#9F1239]/18 blur-3xl"
          />

          <div className="relative">
            {/* Header + Interactive Priority Switcher */}
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FB7185]">
                  04 / Engineering &amp; DSA · C++ First, Java Second
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#F8F5F7] sm:text-4xl">
                  Software Engineering Priority: C++ DSA → Java
                </h2>
              </div>

              {/* Animated Track Switcher */}
              <div
                role="tablist"
                aria-label="Engineering language priority"
                className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-xl border border-[#FB7185]/25 bg-[#09080D]/90 p-1"
              >
                {(["cpp-dsa", "java-oop"] as EngineeringTrack[]).map((trackKey) => {
                  const isActive = activeTrack === trackKey;
                  return (
                    <button
                      key={trackKey}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTrack(trackKey)}
                      className={`relative whitespace-nowrap rounded-lg px-3.5 py-2 font-mono text-xs font-semibold transition-colors duration-300 ${
                        isActive
                          ? "text-white"
                          : "text-[#A89EA8] hover:text-[#F8F5F7]"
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
                          className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#DC2646] to-[#9F1239] shadow-[0_0_16px_rgba(220,38,70,0.45)]"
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
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#FB7185]/40 bg-[#DC2646]/15 px-3 py-1 font-mono text-[11px] font-semibold text-[#FB7185]">
                      <Layers className="h-3.5 w-3.5" />
                      {current.priorityBadge}
                    </div>

                    <h3 className="mt-3 text-xl font-bold text-[#F8F5F7] sm:text-2xl">
                      {current.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#E5E0E4]/90 sm:text-base">
                      {current.summary}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {current.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#E5E0E4]/90"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FB7185]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-7 space-y-5">
                  <div>
                    <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#A89EA8]">
                      <Braces className="h-3.5 w-3.5 text-[#FB7185]" />
                      Core Data Structures (C++ DSA)
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {DSA_CORE_STRUCTURES.map((topic) => (
                        <motion.span
                          key={topic}
                          whileHover={{ y: -2, scale: 1.05 }}
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 20,
                          }}
                          className="rounded-lg border border-white/10 bg-[#09080D]/90 px-3 py-1.5 font-mono text-xs text-[#E5E0E4] transition-all duration-300 hover:border-[#FB7185] hover:bg-[#DC2646] hover:text-white hover:shadow-[0_0_14px_rgba(220,38,70,0.4)]"
                        >
                          {topic}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#A89EA8]">
                      <Binary className="h-3.5 w-3.5 text-[#F43F5E]" />
                      Algorithmic Paradigms
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {DSA_PARADIGMS.map((paradigm) => (
                        <motion.span
                          key={paradigm}
                          whileHover={{ y: -2, scale: 1.05 }}
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 20,
                          }}
                          className="rounded-lg border border-[#FB7185]/35 bg-[#DC2646]/12 px-3 py-1.5 font-mono text-xs text-[#FB7185] transition-all duration-300 hover:border-[#FB7185] hover:bg-[#DC2646] hover:text-white hover:shadow-[0_0_14px_rgba(220,38,70,0.4)]"
                        >
                          {paradigm}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {/* // TODO: Add LeetCode/AtCoder profile URL */}
                  <MagneticWrapper strength={0.25}>
                    <motion.a
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      href={PROFILE.competitiveCodingUrl}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#FB7185]/45 bg-[#141019] px-4 py-2.5 text-xs font-semibold text-[#F8F5F7] transition-all duration-300 hover:border-[#FB7185] hover:bg-[#DC2646] hover:text-white hover:shadow-[0_0_20px_rgba(220,38,70,0.45)]"
                    >
                      <Code2 className="h-4 w-4" />
                      View LeetCode / AtCoder Profile
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </motion.a>
                  </MagneticWrapper>
                  <span className="font-mono text-xs text-[#A89EA8]">
                    1st: C++17 / STL · 2nd: Java OOP
                  </span>
                </div>
              </div>

              {/* Right Column: Anti-Gravity Engineering Context Panel */}
              <div className="lg:col-span-5">
                <AntiGravityFloat
                  floatDistance={5}
                  floatDuration={6.8}
                  rotateRange={0.5}
                  repelRadius={180}
                  repelStrength={9}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTrack}
                      initial={{ opacity: 0, x: 14, scale: 0.98 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -14, scale: 0.98 }}
                      transition={{ duration: 0.28, ease: EASE_EXECUTIVE }}
                      className="rounded-2xl border border-[#FB7185]/25 bg-[#09080D]/95 p-5 shadow-2xl shadow-black/80 backdrop-blur-xl"
                    >
                      <div className="flex items-center justify-between border-b border-[#FB7185]/20 pb-3.5">
                        <div className="flex items-center gap-2">
                          <Compass className="h-4 w-4 text-[#FB7185]" />
                          <span className="font-mono text-xs font-semibold text-[#F8F5F7]">
                            {current.contextHeader}
                          </span>
                        </div>
                        <span className="rounded-md border border-[#FB7185]/35 bg-[#DC2646]/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#FB7185]">
                          {current.contextBadge}
                        </span>
                      </div>

                      <div className="mt-4 space-y-3">
                        {current.contextBlocks.map((block, bIdx) => (
                          <div
                            key={block.label}
                            className="rounded-xl border border-white/[0.07] bg-[#141019]/80 p-3.5 transition-colors duration-300 hover:border-[#FB7185]/35"
                          >
                            <div className="flex items-center gap-2">
                              {bIdx === 0 ? (
                                <Target className="h-3.5 w-3.5 shrink-0 text-[#FB7185]" />
                              ) : (
                                <Cpu className="h-3.5 w-3.5 shrink-0 text-[#F43F5E]" />
                              )}
                              <h4 className="text-xs font-semibold tracking-wide text-[#F8F5F7]">
                                {block.label}
                              </h4>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#A89EA8]">
                              {block.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </AntiGravityFloat>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
