"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { ENGINEERING_HIGHLIGHTS, EngineeringHighlight } from "@/data/portfolio";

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
    <section id="about" className="border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="grid gap-12 lg:grid-cols-12 lg:items-start"
        >
          {/* Left Column: Engineering Philosophy */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#3B82F6]">
              01 / About & Philosophy
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Engineering reliable systems from data layer to UI.
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              <p>
                My software engineering training centers on end-to-end product
                execution—starting from normalized relational and NoSQL database modeling,
                through clean{" "}
                <span className="font-medium text-white">FastAPI</span>,{" "}
                <span className="font-medium text-white">Flask</span>, and{" "}
                <span className="font-medium text-white">Node.js</span> backend services,
                all the way to responsive <span className="font-medium text-white">React</span>{" "}
                interfaces.
              </p>
              <p>
                I have hands-on experience building real-time IoT telemetry pipelines over
                MQTT, integrating local LLM inference via{" "}
                <span className="font-medium text-white">Ollama</span>, and backing every
                system with strong{" "}
                <span className="font-medium text-white">C++ Data Structures & Algorithms</span>{" "}
                fundamentals and security-aware authentication practices.
              </p>
            </div>
          </div>

          {/* Right Column: Engineering Highlights 2x2 Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {ENGINEERING_HIGHLIGHTS.map((item, idx) => {
              const Icon = highlightIcons[item.iconName];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="surface-card group rounded-2xl p-6 transition-all duration-200 hover:border-[#3B82F6]/35 hover:bg-[#141D2F]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-[#3B82F6]/15 to-[#6366F1]/15 text-[#3B82F6]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-md border border-white/[0.08] bg-[#0B0F19] px-2.5 py-1 font-mono text-[11px] text-slate-400">
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
