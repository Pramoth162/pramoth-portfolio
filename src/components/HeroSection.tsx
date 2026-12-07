"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Copy,
  Download,
  Mail,
  Server,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import {
  EASE_EXECUTIVE,
  SpotlightCard,
  staggerContainer,
  staggerItem,
} from "./MotionPrimitives";
import { useToast } from "./ToastProvider";

export function HeroSection() {
  const { showToast } = useToast();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast("Email copied to clipboard", PROFILE.email, "success");
    } catch {
      showToast("Copy email", PROFILE.email, "info");
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#D4B596]/15 py-16 sm:py-24 lg:py-28"
    >
      {/* Animated architectural radial glow */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.45, 0.78, 0.45], scale: [1, 1.04, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#C5A059]/18 via-[#D4B596]/10 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Hero Content with Staggered Entrance */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            {/* Availability Pill */}
            <motion.div
              variants={staggerItem}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#D4B596]/30 bg-[#0D254C]/90 px-3.5 py-1.5 text-xs font-medium text-[#E8D1B5] shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C5A059] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C5A059]" />
              </span>
              <span>{PROFILE.availability}</span>
            </motion.div>

            <motion.h1
              variants={staggerItem}
              className="mt-6 text-4xl font-bold tracking-tight text-[#E8D1B5] sm:text-5xl lg:text-6xl"
            >
              {PROFILE.headline}
            </motion.h1>

            <motion.p
              variants={staggerItem}
              className="mt-3 bg-gradient-to-r from-[#D4B596] via-[#E8D1B5] to-[#C5A059] bg-clip-text text-lg font-semibold text-transparent sm:text-xl"
            >
              {PROFILE.subheadline}
            </motion.p>

            <motion.p
              variants={staggerItem}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[#F5F0EB]/90 sm:text-[17px]"
            >
              {PROFILE.bio}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              variants={staggerItem}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <motion.a
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-[#C5A059] bg-[#C5A059] px-5 py-3 text-sm font-semibold text-[#040F21] shadow-lg shadow-[#040F21]/40 transition-colors duration-300 hover:border-[#E8D1B5] hover:bg-[#E8D1B5] hover:text-[#040F21]"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                href={PROFILE.resumePath}
                download
                className="inline-flex items-center gap-2 rounded-xl border border-[#D4B596]/35 bg-[#0D254C] px-5 py-3 text-sm font-semibold text-[#E8D1B5] transition-colors duration-300 hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#040F21]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </motion.a>
            </motion.div>

            {/* Social & Coding Links */}
            <motion.div
              variants={staggerItem}
              className="mt-8 flex flex-wrap items-center gap-2.5"
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D4B596]/25 bg-[#0D254C]/85 px-3 py-2 text-xs font-medium text-[#F5F0EB] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#040F21]"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D4B596]/25 bg-[#0D254C]/85 px-3 py-2 text-xs font-medium text-[#F5F0EB] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#040F21]"
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-[#D4B596]/25 bg-[#0D254C]/85 px-3 py-2 font-mono text-xs text-[#F5F0EB] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#040F21]"
                title="Copy email address"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{PROFILE.email}</span>
                <Copy className="h-3 w-3 opacity-75" />
              </button>

              {/* // TODO: Add LeetCode/AtCoder profile URL */}
              <a
                href={PROFILE.competitiveCodingUrl}
                className="inline-flex items-center gap-2 rounded-lg border border-[#D4B596]/25 bg-[#0D254C]/85 px-3 py-2 text-xs font-medium text-[#F5F0EB] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#040F21]"
              >
                <Code2 className="h-4 w-4" />
                LeetCode / AtCoder
              </a>
            </motion.div>
          </motion.div>

          {/* Right Architectural Spec Card with Floating Animation & Spotlight */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15, ease: EASE_EXECUTIVE }}
            className="lg:col-span-5"
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <SpotlightCard className="rounded-2xl p-6 shadow-2xl shadow-[#040F21]/70">
                <div className="flex items-center justify-between border-b border-[#D4B596]/20 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D4B596]/25 bg-[#081B38] text-[#D4B596]">
                      <Server className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#C2AE99]">
                        Engineering Profile
                      </p>
                      <p className="font-mono text-xs text-[#E8D1B5]">
                        c++-dsa · java · full-stack · ai
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C5A059]/40 bg-[#081B38] px-2.5 py-1 font-mono text-[11px] font-medium text-[#E8D1B5]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C5A059]" />
                    Active
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="rounded-xl border border-[#D4B596]/20 bg-[#081B38]/90 p-3.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#C2AE99]">
                      Engineering Priority Stack
                    </p>
                    <p className="mt-1.5 font-mono text-xs leading-relaxed text-[#F5F0EB]">
                      <span className="font-semibold text-[#E8D1B5]">
                        1. C++ (DSA)
                      </span>{" "}
                      → <span className="text-[#D4B596]">2. Java (OOP)</span> → Python ·
                      FastAPI · React · Next.js
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#D4B596]/20 bg-[#081B38]/90 p-3.5">
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#C2AE99]">
                        Core Focus Areas
                      </p>
                      <Sparkles className="h-3.5 w-3.5 text-[#C5A059]" />
                    </div>
                    <ul className="mt-2 space-y-2 text-xs text-[#F5F0EB]">
                      <li className="flex items-center justify-between">
                        <span>1st Pref · Algorithmic Rigor</span>
                        <span className="rounded border border-[#C5A059]/40 bg-[#040F21] px-1.5 py-0.5 font-mono text-[#E8D1B5]">
                          C++ DSA
                        </span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span>2nd Pref · OOP &amp; Core Systems</span>
                        <span className="rounded border border-[#D4B596]/25 bg-[#040F21] px-1.5 py-0.5 font-mono text-[#D4B596]">
                          Java
                        </span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span>RESTful APIs &amp; Local AI</span>
                        <span className="font-mono text-[#C2AE99]">
                          FastAPI / Ollama
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="flex items-center justify-between pt-1 font-mono text-xs text-[#C2AE99]">
                    <span>Location: Coimbatore, IN</span>
                    <span>Class of 2028</span>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
