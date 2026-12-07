"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Trophy } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/portfolio";
import {
  AntiGravityFloat,
  SpotlightCard,
  sectionHeaderReveal,
  staggerContainer,
} from "./MotionPrimitives";

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="border-b border-[#FB7185]/15 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={sectionHeaderReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FB7185]">
            05 / Achievements &amp; Hackathons
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#F8F5F7] sm:text-4xl">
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
              <SpotlightCard key={item.id} glass className="rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <AntiGravityFloat
                    floatDistance={3}
                    floatDuration={5.6 + idx * 0.7}
                    rotateRange={1.6}
                    repelRadius={110}
                    repelStrength={7}
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#FB7185]/35 bg-[#DC2646]/15 text-[#FB7185]">
                      <Icon className="h-6 w-6" />
                    </div>
                  </AntiGravityFloat>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-[#FB7185]/35 bg-[#09080D] px-2.5 py-0.5 font-mono text-[11px] text-[#FB7185]">
                        {item.organization}
                      </span>
                      <span className="font-mono text-[11px] text-[#A89EA8]">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-semibold leading-snug text-[#F8F5F7]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A89EA8]">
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
