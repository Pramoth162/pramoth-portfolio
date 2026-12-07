"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/data/portfolio";
import {
  EASE_EXECUTIVE,
  SpotlightCard,
  sectionHeaderReveal,
} from "./MotionPrimitives";

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-[#D4B596]/15 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={sectionHeaderReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D4B596]">
            06 / Education Timeline
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#E8D1B5] sm:text-4xl">
            Academic foundation.
          </h2>
        </motion.div>

        <div className="relative mt-12 space-y-6">
          {/* Animated timeline stem */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE_EXECUTIVE }}
            className="absolute bottom-3 left-[19px] top-3 w-px origin-top bg-gradient-to-b from-[#C5A059]/70 via-[#D4B596]/30 to-transparent"
          />

          {EDUCATION.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.1,
                ease: EASE_EXECUTIVE,
              }}
              className="relative pl-14"
            >
              <motion.span
                initial={{ scale: 0.7, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.1 + 0.08 }}
                className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-xl border border-[#C5A059]/45 bg-[#0D254C] text-[#E8D1B5] shadow-md shadow-[#040F21]/60"
              >
                <GraduationCap className="h-5 w-5" />
              </motion.span>

              <SpotlightCard className="rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#D4B596]">
                    {item.period}
                  </span>
                  <span className="rounded-md border border-[#C5A059]/45 bg-[#081B38] px-2.5 py-1 font-mono text-xs font-semibold text-[#E8D1B5]">
                    {item.score}
                  </span>
                </div>

                <h3 className="mt-2.5 text-lg font-bold text-[#E8D1B5] sm:text-xl">
                  {item.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#F5F0EB]">
                  {item.institution}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#C2AE99]">
                  {item.details}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
