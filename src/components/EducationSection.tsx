"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/data/portfolio";

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#3B82F6]">
            06 / Education Timeline
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Academic foundation.
          </h2>
        </div>

        <div className="relative mt-12 space-y-6 before:absolute before:left-[19px] before:top-3 before:bottom-3 before:w-px before:bg-white/10">
          {EDUCATION.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="relative pl-14"
            >
              <span className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#111827] text-[#3B82F6] shadow-md shadow-black/40">
                <GraduationCap className="h-5 w-5" />
              </span>

              <div className="surface-card rounded-2xl p-6 transition-colors hover:border-white/20">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#60A5FA]">
                    {item.period}
                  </span>
                  <span className="rounded-md border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-1 font-mono text-xs font-semibold text-[#10B981]">
                    {item.score}
                  </span>
                </div>

                <h3 className="mt-2.5 text-lg font-bold text-white sm:text-xl">
                  {item.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-300">
                  {item.institution}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {item.details}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
