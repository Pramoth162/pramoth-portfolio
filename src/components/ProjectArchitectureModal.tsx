"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Database,
  ExternalLink,
  Layers,
  ServerCog,
  X,
} from "lucide-react";
import { Project } from "@/data/portfolio";

interface ProjectArchitectureModalProps {
  project: Project | null;
  onClose: () => void;
}

const methodColors: Record<string, string> = {
  GET: "border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]",
  POST: "border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#60A5FA]",
  PUT: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  WS: "border-[#6366F1]/30 bg-[#6366F1]/10 text-[#A5B4FC]",
};

export function ProjectArchitectureModal({
  project,
  onClose,
}: ProjectArchitectureModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="architecture-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            key="architecture-modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#111827] shadow-2xl shadow-black/70"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] bg-[#0B0F19]/80 px-6 py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#60A5FA]">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    Architecture Blueprint
                  </span>
                </div>
                <h3
                  id="modal-project-title"
                  className="mt-2 text-xl font-bold text-white sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close architecture modal"
                className="rounded-lg border border-white/10 bg-[#111827] p-2 text-slate-400 transition-colors hover:border-white/20 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-6 py-6 space-y-7">
              {/* Overview */}
              <div>
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <Layers className="h-4 w-4 text-[#3B82F6]" />
                  System Architecture Overview
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {project.architecture.overview}
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {project.architecture.systemComponents.map((comp) => (
                    <div
                      key={comp.layer}
                      className="rounded-xl border border-white/[0.08] bg-[#0B0F19]/85 p-3.5"
                    >
                      <p className="text-xs font-semibold text-white">
                        {comp.layer}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[#3B82F6]">
                        {comp.technology}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-400">
                        {comp.responsibility}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* API Design */}
              <div>
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <ServerCog className="h-4 w-4 text-[#6366F1]" />
                  API Design
                </h4>
                <div className="mt-3 space-y-2.5">
                  {project.architecture.apiEndpoints.map((endpoint) => (
                    <div
                      key={endpoint.path}
                      className="flex flex-col gap-2 rounded-xl border border-white/[0.08] bg-[#0B0F19]/85 p-3.5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`rounded border px-2 py-0.5 font-mono text-[11px] font-semibold ${
                            methodColors[endpoint.method] || methodColors.GET
                          }`}
                        >
                          {endpoint.method}
                        </span>
                        <code className="font-mono text-xs text-slate-100">
                          {endpoint.path}
                        </code>
                      </div>
                      <p className="text-xs text-slate-400 sm:max-w-sm sm:text-right">
                        {endpoint.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Database Schema Choices */}
              <div>
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <Database className="h-4 w-4 text-[#10B981]" />
                  Database Schema Choices
                </h4>
                <div className="mt-3 space-y-2.5">
                  {project.architecture.databaseSchema.map((schema) => (
                    <div
                      key={schema.table}
                      className="rounded-xl border border-white/[0.08] bg-[#0B0F19]/85 p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-white">
                          {schema.table}
                        </span>
                        <span className="font-mono text-[11px] text-slate-400">
                          {schema.columns}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-slate-400">
                        {schema.purpose}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Engineering Outcomes */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Key Engineering Outcomes
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.architecture.engineeringOutcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#0B0F19]/80 px-6 py-4">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#111827] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-[#3B82F6]/40 hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[#3B82F6]" />
                GitHub Repository
              </a>

              <button
                type="button"
                onClick={onClose}
                className="rounded-lg bg-gradient-to-r from-[#3B82F6] to-[#6366F1] px-4 py-2 text-xs font-semibold text-white transition-all hover:brightness-110"
              >
                Done
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
