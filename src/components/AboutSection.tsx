"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { ENGINEERING_HIGHLIGHTS, EngineeringHighlight } from "@/data/portfolio";
import {
  SpotlightCard,
  sectionHeaderReveal,
  staggerContainer,
} from "./MotionPrimitives";

const highlightIcons: Record<
  EngineeringHighlight["iconName"],
  React.ComponentType<{ className?: string }>
> = {
  layers: Layers,
  cpu: Cpu,
  sparkles: Sparkles,
  shield: ShieldCheck,
};

export function AboutSection() {
  return (
    <section id="about" className="border-b border-[#D4B596]/15 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Engineering Philosophy */}
          <motion.div
            variants={sectionHeaderReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5"
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D4B596]">
              01 / About &amp; Philosophy
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#E8D1B5] sm:text-4xl">
              Engineering reliable systems from data layer to UI.
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#F5F0EB]/90 sm:text-base">
              <p>
                My engineering foundation prioritizes{" "}
                <span className="font-semibold text-[#E8D1B5]">
                  C++ Data Structures &amp; Algorithms
                </span>{" "}
                as the core problem-solving engine, followed by{" "}
                <span className="font-semibold text-[#D4B596]">Java OOP</span> and
                end-to-end product development across{" "}
                <span className="font-medium text-[#E8D1B5]">FastAPI</span>,{" "}
                <span className="font-medium text-[#E8D1B5]">Flask</span>,{" "}
                <span className="font-medium text-[#E8D1B5]">Node.js</span>, and{" "}
                <span className="font-medium text-[#E8D1B5]">React</span>.
              </p>
              <p className="text-[#C2AE99]">
                I have hands-on experience modeling relational and NoSQL databases,
                building real-time IoT telemetry pipelines over MQTT, integrating local
                LLM inference via{" "}
                <span className="font-medium text-[#F5F0EB]">Ollama</span>, and
                applying security-aware authentication best practices.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Engineering Highlights 2x2 Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-4 sm:grid-cols-2 lg:col-span-7"
          >
            {ENGINEERING_HIGHLIGHTS.map((item, idx) => {
              const Icon = highlightIcons[item.iconName];
              const isPrimaryDsa = idx === 0;
              return (
                <SpotlightCard
                  key={item.id}
                  spotlightColor={
                    isPrimaryDsa
                      ? "rgba(197, 160, 89, 0.2)"
                      : "rgba(212, 181, 150, 0.14)"
                  }
                  className={`rounded-2xl p-6 ${
                    isPrimaryDsa ? "border-[#C5A059]/50" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                        isPrimaryDsa
                          ? "border-[#C5A059]/50 bg-[#081B38] text-[#E8D1B5]"
                          : "border-[#D4B596]/25 bg-[#081B38] text-[#D4B596]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className={`rounded-md border px-2.5 py-1 font-mono text-[11px] ${
                        isPrimaryDsa
                          ? "border-[#C5A059]/45 bg-[#040F21] text-[#E8D1B5]"
                          : "border-[#D4B596]/20 bg-[#040F21] text-[#C2AE99]"
                      }`}
                    >
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-[#E8D1B5]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C2AE99]">
                    {item.description}
                  </p>
                </SpotlightCard>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
