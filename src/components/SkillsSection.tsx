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
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#3B82F6]">
            02 / Technical Skills Matrix
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Full-stack & systems engineering toolkit.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Ordered by core software engineering priority—from algorithms and API
            architecture to databases, AI integration, and security best practices.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = categoryIcons[category.iconName];
            const isSupporting = category.id === "app-security";

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className={`surface-card flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-white/20 ${
                  isSupporting ? "border-white/[0.07] bg-[#111827]/75" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 ${
                        isSupporting
                          ? "bg-slate-800/70 text-slate-300"
                          : "bg-[#3B82F6]/12 text-[#3B82F6]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[11px] font-medium tracking-wider text-slate-400">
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
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/[0.08] bg-[#0B0F19]/90 px-2.5 py-1 font-mono text-xs text-slate-200 transition-colors hover:border-[#3B82F6]/40"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
