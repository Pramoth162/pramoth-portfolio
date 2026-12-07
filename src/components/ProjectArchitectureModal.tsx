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
  GET: "border-[#FB7185]/45 bg-[#DC2646]/15 text-[#FB7185]",
  POST: "border-[#F43F5E]/45 bg-[#9F1239]/25 text-[#F8F5F7]",
  PUT: "border-amber-400/40 bg-amber-500/10 text-amber-200",
  WS: "border-[#FB7185]/45 bg-[#141019] text-[#FB7185]",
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040406]/80 p-4 backdrop-blur-md sm:p-6"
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
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#FB7185]/30 bg-[#120E16]/95 shadow-2xl shadow-black/90 backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#FB7185]/20 bg-[#07070A]/90 px-6 py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-[#FB7185]/45 bg-[#DC2646]/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#FB7185]">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-[#A89EA8]">
                    Architecture Blueprint
                  </span>
                </div>
                <h3
                  id="modal-project-title"
                  className="mt-2 text-xl font-bold text-[#F8F5F7] sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close architecture modal"
                className="rounded-lg border border-[#FB7185]/25 bg-[#141019] p-2 text-[#F8F5F7] transition-colors duration-300 hover:border-[#FB7185] hover:bg-[#DC2646] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="space-y-7 overflow-y-auto px-6 py-6">
              {/* Overview */}
              <div>
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FB7185]">
                  <Layers className="h-4 w-4 text-[#F43F5E]" />
                  System Architecture Overview
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#E5E0E4]/90">
                  {project.architecture.overview}
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {project.architecture.systemComponents.map((comp) => (
                    <div
                      key={comp.layer}
                      className="rounded-xl border border-[#FB7185]/20 bg-[#09080D]/90 p-3.5"
                    >
                      <p className="text-xs font-semibold text-[#F8F5F7]">
                        {comp.layer}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[#FB7185]">
                        {comp.technology}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#A89EA8]">
                        {comp.responsibility}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* API Design */}
              <div>
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FB7185]">
                  <ServerCog className="h-4 w-4 text-[#F43F5E]" />
                  API Design
                </h4>
                <div className="mt-3 space-y-2.5">
                  {project.architecture.apiEndpoints.map((endpoint) => (
                    <div
                      key={endpoint.path}
                      className="flex flex-col gap-2 rounded-xl border border-[#FB7185]/20 bg-[#09080D]/90 p-3.5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`rounded border px-2 py-0.5 font-mono text-[11px] font-semibold ${
                            methodColors[endpoint.method] || methodColors.GET
                          }`}
                        >
                          {endpoint.method}
                        </span>
                        <code className="font-mono text-xs text-[#F8F5F7]">
                          {endpoint.path}
                        </code>
                      </div>
                      <p className="text-xs text-[#A89EA8] sm:max-w-sm sm:text-right">
                        {endpoint.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Database Schema Choices */}
              <div>
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FB7185]">
                  <Database className="h-4 w-4 text-[#F43F5E]" />
                  Database Schema Choices
                </h4>
                <div className="mt-3 space-y-2.5">
                  {project.architecture.databaseSchema.map((schema) => (
                    <div
                      key={schema.table}
                      className="rounded-xl border border-[#FB7185]/20 bg-[#09080D]/90 p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-[#F8F5F7]">
                          {schema.table}
                        </span>
                        <span className="font-mono text-[11px] text-[#FB7185]">
                          {schema.columns}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-[#A89EA8]">
                        {schema.purpose}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Engineering Outcomes */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#FB7185]">
                  Key Engineering Outcomes
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.architecture.engineeringOutcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-sm text-[#E5E0E4]/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FB7185]" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-[#FB7185]/20 bg-[#07070A]/90 px-6 py-4">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#FB7185]/30 bg-[#141019] px-3.5 py-2 text-xs font-semibold text-[#F8F5F7] transition-all duration-300 hover:border-[#FB7185] hover:bg-[#DC2646] hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                GitHub Repository
              </a>

              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-[#FB7185]/50 bg-gradient-to-r from-[#DC2646] to-[#9F1239] px-4 py-2 text-xs font-semibold text-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(220,38,70,0.5)]"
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
