"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Trophy } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/portfolio";
import {
  SpotlightCard,
  sectionHeaderReveal,
  staggerContainer,
} from "./MotionPrimitives";

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={sectionHeaderReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#3B82F6]">
            05 / Achievements &amp; Hackathons
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Competitive recognition &amp; applied innovation.
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-10 grid gap-5 md:grid-cols-2"
        >
          {ACHIEVEMENTS.map((item, idx) => {
            const isFirst = idx === 1;
            const Icon = isFirst ? Trophy : Award;

            return (
              <SpotlightCard
                key={item.id}
                className="rounded-2xl p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#3B82F6]/25 bg-gradient-to-br from-[#3B82F6]/15 to-[#6366F1]/15 text-[#60A5FA]">
                    <Icon className="h-6 w-6" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-white/[0.08] bg-[#0B0F19] px-2.5 py-0.5 font-mono text-[11px] text-[#10B981]">
                        {item.organization}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-semibold leading-snug text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.highlight}
                    </p>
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
