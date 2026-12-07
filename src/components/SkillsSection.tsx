"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Database,
  Globe,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { SKILL_CATEGORIES, SkillCategory } from "@/data/portfolio";
import {
  SpotlightCard,
  sectionHeaderReveal,
  staggerContainer,
} from "./MotionPrimitives";

const categoryIcons: Record<
  SkillCategory["iconName"],
  React.ComponentType<{ className?: string }>
> = {
  code: Code2,
  globe: Globe,
  database: Database,
  brain: BrainCircuit,
  terminal: Terminal,
  shield: ShieldCheck,
};

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-[#D4B596]/15 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={sectionHeaderReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D4B596]">
            02 / Technical Skills Matrix
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#E8D1B5] sm:text-4xl">
            Full-stack &amp; systems engineering toolkit.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#C2AE99] sm:text-base">
            Ordered by core software engineering priority—starting with C++ DSA and
            Java OOP, followed by full-stack APIs, databases, AI integration, and
            security best practices.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {SKILL_CATEGORIES.map((category) => {
            const Icon = categoryIcons[category.iconName];
            const isSupporting = category.id === "app-security";
            const isCorePriority = category.id === "languages-cs";

            return (
              <SpotlightCard
                key={category.id}
                spotlightColor={
                  isCorePriority
                    ? "rgba(197, 160, 89, 0.2)"
                    : "rgba(212, 181, 150, 0.14)"
                }
                className={`flex flex-col justify-between rounded-2xl p-6 ${
                  isCorePriority
                    ? "border-[#C5A059]/50"
                    : isSupporting
                      ? "bg-[#0D254C]/80"
                      : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                        isCorePriority
                          ? "border-[#C5A059]/50 bg-[#081B38] text-[#E8D1B5]"
                          : "border-[#D4B596]/25 bg-[#081B38] text-[#D4B596]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className={`font-mono text-[11px] font-medium tracking-wider ${
                        isCorePriority ? "text-[#E8D1B5]" : "text-[#C2AE99]"
                      }`}
                    >
                      {category.priorityLabel}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-semibold text-[#E8D1B5]">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#C2AE99]">
                    {category.subtitle}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill, sIdx) => (
                      <motion.span
                        key={skill}
                        whileHover={{ y: -2, scale: 1.03 }}
                        transition={{ type: "spring", stiffness: 400, damping: 22 }}
                        className={`rounded-lg border px-2.5 py-1 font-mono text-xs transition-colors duration-300 ${
                          isCorePriority && sIdx === 0
                            ? "border-[#C5A059]/60 bg-[#081B38] text-[#E8D1B5] hover:bg-[#C5A059] hover:text-[#040F21]"
                            : "border-[#D4B596]/20 bg-[#081B38]/90 text-[#F5F0EB] hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#040F21]"
                        }`}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
