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
    <section id="skills" className="border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={sectionHeaderReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#3B82F6]">
            02 / Technical Skills Matrix
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Full-stack &amp; systems engineering toolkit.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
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
                    ? "rgba(16, 185, 129, 0.16)"
                    : "rgba(59, 130, 246, 0.14)"
                }
                className={`flex flex-col justify-between rounded-2xl p-6 ${
                  isCorePriority
                    ? "border-[#10B981]/30"
                    : isSupporting
                      ? "bg-[#111827]/75"
                      : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                        isCorePriority
                          ? "border-[#10B981]/30 bg-[#10B981]/15 text-[#10B981]"
                          : isSupporting
                            ? "border-white/10 bg-slate-800/70 text-slate-300"
                            : "border-white/10 bg-[#3B82F6]/12 text-[#3B82F6]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className={`font-mono text-[11px] font-medium tracking-wider ${
                        isCorePriority ? "text-[#10B981]" : "text-slate-400"
                      }`}
                    >
                      {category.priorityLabel}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-semibold text-white">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {category.subtitle}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill, sIdx) => (
                      <motion.span
                        key={skill}
                        whileHover={{ y: -2, scale: 1.03 }}
                        transition={{ type: "spring", stiffness: 400, damping: 22 }}
                        className={`rounded-lg border px-2.5 py-1 font-mono text-xs transition-colors ${
                          isCorePriority && sIdx === 0
                            ? "border-[#10B981]/40 bg-[#10B981]/10 text-[#10B981]"
                            : "border-white/[0.08] bg-[#0B0F19]/90 text-slate-200 hover:border-[#3B82F6]/40"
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
