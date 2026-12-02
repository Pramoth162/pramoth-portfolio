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
      className="relative overflow-hidden border-b border-white/[0.06] py-16 sm:py-24 lg:py-28"
    >
      {/* Subtle architectural radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#3B82F6]/15 via-[#6366F1]/10 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#111827]/90 px-3.5 py-1.5 text-xs font-medium text-slate-200 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
              </span>
              <span>{PROFILE.availability}</span>
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {PROFILE.headline}
            </h1>

            <p className="mt-3 bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-[#6366F1] bg-clip-text text-lg font-semibold text-transparent sm:text-xl">
              {PROFILE.subheadline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-[17px]">
              {PROFILE.bio}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#6366F1] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#3B82F6]/25 transition-all hover:brightness-110 active:scale-[0.98]"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.resumePath}
                download
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#111827] px-5 py-3 text-sm font-semibold text-slate-100 transition-all hover:border-[#3B82F6]/40 hover:bg-[#161F33] active:scale-[0.98]"
              >
                <Download className="h-4 w-4 text-[#3B82F6]" />
                Download Resume
              </a>
            </div>

            {/* Social & Coding Links */}
            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#111827]/80 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-[#3B82F6]/40 hover:text-white"
              >
                <GitHubIcon className="h-4 w-4 text-slate-400" />
                GitHub
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#111827]/80 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-[#3B82F6]/40 hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4 text-[#3B82F6]" />
                LinkedIn
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#111827]/80 px-3 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-[#10B981]/40 hover:text-white"
                title="Copy email address"
              >
                <Mail className="h-3.5 w-3.5 text-[#10B981]" />
                <span>{PROFILE.email}</span>
                <Copy className="h-3 w-3 text-slate-500" />
              </button>

              {/* // TODO: Add LeetCode/AtCoder profile URL */}
              <a
                href={PROFILE.competitiveCodingUrl}
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#111827]/80 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-[#6366F1]/40 hover:text-white"
              >
                <Code2 className="h-4 w-4 text-[#6366F1]" />
                LeetCode / AtCoder
              </a>
            </div>
          </motion.div>

          {/* Right Architectural Spec Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="surface-card relative rounded-2xl p-6 shadow-2xl shadow-black/40">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#3B82F6]/15 text-[#3B82F6]">
                    <Server className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Engineering Profile
                    </p>
                    <p className="font-mono text-xs text-slate-200">
                      full-stack · ai-systems · dsa
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#10B981]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                  Active
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div className="rounded-xl border border-white/[0.06] bg-[#0B0F19]/80 p-3.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Primary Stack
                  </p>
                  <p className="mt-1.5 font-mono text-xs leading-relaxed text-slate-200">
                    TypeScript · React · Next.js · Python · FastAPI · Flask · Node.js
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-[#0B0F19]/80 p-3.5">
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Core Focus Areas
                    </p>
                    <Sparkles className="h-3.5 w-3.5 text-[#6366F1]" />
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
                    <li className="flex items-center justify-between">
                      <span>RESTful APIs & Data Modeling</span>
                      <span className="font-mono text-[#3B82F6]">SQL / NoSQL</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>Local LLM & ML Integration</span>
                      <span className="font-mono text-[#6366F1]">Ollama / ML</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>Algorithmic Rigor</span>
                      <span className="font-mono text-[#10B981]">C++ DSA</span>
                    </li>
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-1 font-mono text-xs text-slate-400">
                  <span>Location: Coimbatore, IN</span>
                  <span>Class of 2028</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
