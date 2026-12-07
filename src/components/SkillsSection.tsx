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
  AntiGravityFloat,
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
    <section id="skills" className="border-b border-[#FB7185]/15 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={sectionHeaderReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FB7185]">
            02 / Technical Skills Matrix
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#F8F5F7] sm:text-4xl">
            Full-stack &amp; systems engineering toolkit.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A89EA8] sm:text-base">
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
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = categoryIcons[category.iconName];
            const isSupporting = category.id === "app-security";
            const isCorePriority = category.id === "languages-cs";

            return (
              <SpotlightCard
                key={category.id}
                spotlightColor={
                  isCorePriority
                    ? "rgba(244, 63, 94, 0.22)"
                    : "rgba(220, 38, 70, 0.14)"
                }
                className={`flex flex-col justify-between rounded-2xl p-6 ${
                  isCorePriority
                    ? "border-[#FB7185]/45"
                    : isSupporting
                      ? "bg-[#110D16]/70"
                      : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <AntiGravityFloat
                      floatDistance={2.5}
                      floatDuration={5.4 + idx * 0.4}
                      rotateRange={1.2}
                      repelRadius={100}
                      repelStrength={6}
                    >
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                          isCorePriority
                            ? "border-[#FB7185]/50 bg-[#DC2646]/20 text-[#FB7185]"
                            : "border-[#FB7185]/25 bg-[#0B090E] text-[#F43F5E]"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                    </AntiGravityFloat>
                    <span
                      className={`font-mono text-[11px] font-medium tracking-wider ${
                        isCorePriority ? "text-[#FB7185]" : "text-[#A89EA8]"
                      }`}
                    >
                      {category.priorityLabel}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-semibold text-[#F8F5F7]">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A89EA8]">
                    {category.subtitle}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill, sIdx) => (
                      <motion.span
                        key={skill}
                        whileHover={{ y: -2, scale: 1.04 }}
                        transition={{ type: "spring", stiffness: 400, damping: 22 }}
                        className={`rounded-lg border px-2.5 py-1 font-mono text-xs transition-all duration-300 ${
                          isCorePriority && sIdx === 0
                            ? "border-[#FB7185]/50 bg-[#DC2646]/15 text-[#FB7185] hover:bg-[#DC2646] hover:text-white hover:shadow-[0_0_16px_rgba(220,38,70,0.45)]"
                            : "border-white/10 bg-[#09080D]/90 text-[#E5E0E4] hover:border-[#FB7185]/60 hover:bg-[#DC2646] hover:text-white hover:shadow-[0_0_14px_rgba(220,38,70,0.35)]"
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
