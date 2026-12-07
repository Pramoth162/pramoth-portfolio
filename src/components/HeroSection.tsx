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
  AntiGravityFloat,
  EASE_EXECUTIVE,
  MagneticWrapper,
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
      className="relative overflow-hidden border-b border-[#FB7185]/15 py-16 sm:py-24 lg:py-28"
    >
      {/* Animated Crimson Velvet radial aura */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.45, 0.78, 0.45], scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 left-1/2 h-[440px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#DC2646]/20 via-[#9F1239]/14 to-transparent blur-3xl"
      />

      {/* Anti-gravity decorative floating orb with mouse repulsion */}
      <AntiGravityFloat
        floatDistance={10}
        floatDuration={7.5}
        repelRadius={160}
        repelStrength={18}
        className="pointer-events-none absolute right-[8%] top-14 hidden lg:block"
      >
        <div className="h-16 w-16 rounded-full border border-[#FB7185]/25 bg-gradient-to-br from-[#DC2646]/25 to-transparent blur-[1px] shadow-[0_0_32px_rgba(220,38,70,0.28)]" />
      </AntiGravityFloat>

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
              className="inline-flex items-center gap-2.5 rounded-full border border-[#FB7185]/30 bg-[#141019]/90 px-3.5 py-1.5 text-xs font-medium text-[#F8F5F7] shadow-sm backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FB7185] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#DC2646]" />
              </span>
              <span>{PROFILE.availability}</span>
            </motion.div>

            <motion.h1
              variants={staggerItem}
              className="mt-6 text-4xl font-bold tracking-tight text-[#F8F5F7] sm:text-5xl lg:text-6xl"
            >
              {PROFILE.headline}
            </motion.h1>

            <motion.p
              variants={staggerItem}
              className="mt-3 bg-gradient-to-r from-[#FB7185] via-[#F43F5E] to-[#DC2646] bg-clip-text text-lg font-semibold text-transparent sm:text-xl"
            >
              {PROFILE.subheadline}
            </motion.p>

            <motion.p
              variants={staggerItem}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[#E5E0E4]/90 sm:text-[17px]"
            >
              {PROFILE.bio}
            </motion.p>

            {/* Primary CTAs with Magnetic Pull & Velvet Glow */}
            <motion.div
              variants={staggerItem}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticWrapper>
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#FB7185]/50 bg-gradient-to-r from-[#DC2646] to-[#9F1239] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#9F1239]/40 transition-all duration-300 hover:border-[#FB7185] hover:shadow-[0_0_28px_rgba(220,38,70,0.55)]"
                >
                  Explore Projects
                  <ArrowRight className="h-4 w-4" />
                </motion.a>
              </MagneticWrapper>

              <MagneticWrapper>
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={PROFILE.resumePath}
                  download
                  className="inline-flex items-center gap-2 rounded-xl border border-[#FB7185]/30 bg-[#141019]/85 px-5 py-3 text-sm font-semibold text-[#F8F5F7] backdrop-blur-md transition-all duration-300 hover:border-[#FB7185] hover:bg-[#DC2646] hover:text-white hover:shadow-[0_0_24px_rgba(220,38,70,0.4)]"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </motion.a>
              </MagneticWrapper>
            </motion.div>

            {/* Social & Coding Links */}
            <motion.div
              variants={staggerItem}
              className="mt-8 flex flex-wrap items-center gap-2.5"
            >
              <MagneticWrapper strength={0.22}>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#FB7185]/20 bg-[#141019]/85 px-3 py-2 text-xs font-medium text-[#E5E0E4] backdrop-blur-md transition-all duration-300 hover:border-[#FB7185]/70 hover:bg-[#DC2646] hover:text-white hover:shadow-[0_0_18px_rgba(220,38,70,0.35)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  GitHub
                </a>
              </MagneticWrapper>

              <MagneticWrapper strength={0.22}>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#FB7185]/20 bg-[#141019]/85 px-3 py-2 text-xs font-medium text-[#E5E0E4] backdrop-blur-md transition-all duration-300 hover:border-[#FB7185]/70 hover:bg-[#DC2646] hover:text-white hover:shadow-[0_0_18px_rgba(220,38,70,0.35)]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn
                </a>
              </MagneticWrapper>

              <MagneticWrapper strength={0.22}>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#FB7185]/20 bg-[#141019]/85 px-3 py-2 font-mono text-xs text-[#E5E0E4] backdrop-blur-md transition-all duration-300 hover:border-[#FB7185]/70 hover:bg-[#DC2646] hover:text-white hover:shadow-[0_0_18px_rgba(220,38,70,0.35)]"
                  title="Copy email address"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{PROFILE.email}</span>
                  <Copy className="h-3 w-3 opacity-75" />
                </button>
              </MagneticWrapper>

              {/* // TODO: Add LeetCode/AtCoder profile URL */}
              <MagneticWrapper strength={0.22}>
                <a
                  href={PROFILE.competitiveCodingUrl}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#FB7185]/20 bg-[#141019]/85 px-3 py-2 text-xs font-medium text-[#E5E0E4] backdrop-blur-md transition-all duration-300 hover:border-[#FB7185]/70 hover:bg-[#DC2646] hover:text-white hover:shadow-[0_0_18px_rgba(220,38,70,0.35)]"
                >
                  <Code2 className="h-4 w-4" />
                  LeetCode / AtCoder
                </a>
              </MagneticWrapper>
            </motion.div>
          </motion.div>

          {/* Right Architectural Spec Card with Anti-Gravity Float, Repulsion & 3D Tilt */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15, ease: EASE_EXECUTIVE }}
            className="lg:col-span-5"
          >
            <AntiGravityFloat
              floatDistance={7}
              floatDuration={6.2}
              rotateRange={0.65}
              repelRadius={220}
              repelStrength={10}
            >
              <SpotlightCard glass className="rounded-2xl p-6 shadow-2xl shadow-black/70">
                <div className="flex items-center justify-between border-b border-[#FB7185]/20 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#FB7185]/30 bg-[#0B090E] text-[#FB7185]">
                      <Server className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#A89EA8]">
                        Engineering Profile
                      </p>
                      <p className="font-mono text-xs text-[#F8F5F7]">
                        c++-dsa · java · full-stack · ai
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FB7185]/40 bg-[#DC2646]/15 px-2.5 py-1 font-mono text-[11px] font-medium text-[#FB7185]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FB7185]" />
                    Active
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="rounded-xl border border-[#FB7185]/18 bg-[#09080D]/90 p-3.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#A89EA8]">
                      Engineering Priority Stack
                    </p>
                    <p className="mt-1.5 font-mono text-xs leading-relaxed text-[#E5E0E4]">
                      <span className="font-semibold text-[#FB7185]">
                        1. C++ (DSA)
                      </span>{" "}
                      → <span className="text-[#F8F5F7]">2. Java (OOP)</span> → Python ·
                      FastAPI · React · Next.js
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#FB7185]/18 bg-[#09080D]/90 p-3.5">
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#A89EA8]">
                        Core Focus Areas
                      </p>
                      <Sparkles className="h-3.5 w-3.5 text-[#FB7185]" />
                    </div>
                    <ul className="mt-2 space-y-2 text-xs text-[#E5E0E4]">
                      <li className="flex items-center justify-between">
                        <span>1st Pref · Algorithmic Rigor</span>
                        <span className="rounded border border-[#FB7185]/45 bg-[#DC2646]/15 px-1.5 py-0.5 font-mono text-[#FB7185]">
                          C++ DSA
                        </span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span>2nd Pref · OOP &amp; Core Systems</span>
                        <span className="rounded border border-white/15 bg-[#141019] px-1.5 py-0.5 font-mono text-[#F8F5F7]">
                          Java
                        </span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span>RESTful APIs &amp; Local AI</span>
                        <span className="font-mono text-[#A89EA8]">
                          FastAPI / Ollama
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="flex items-center justify-between pt-1 font-mono text-xs text-[#A89EA8]">
                    <span>Location: Coimbatore, IN</span>
                    <span>Class of 2028</span>
                  </div>
                </div>
              </SpotlightCard>
            </AntiGravityFloat>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
