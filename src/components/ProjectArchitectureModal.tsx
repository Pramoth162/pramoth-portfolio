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
  GET: "border-[#C5A059]/45 bg-[#081B38] text-[#E8D1B5]",
  POST: "border-[#D4B596]/45 bg-[#081B38] text-[#D4B596]",
  PUT: "border-[#C5A059]/45 bg-[#081B38] text-[#C5A059]",
  WS: "border-[#E8D1B5]/45 bg-[#081B38] text-[#E8D1B5]",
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040F21]/80 p-4 backdrop-blur-md sm:p-6"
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
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#D4B596]/30 bg-[#0D254C] shadow-2xl shadow-[#040F21]/90"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#D4B596]/20 bg-[#040F21]/90 px-6 py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-[#C5A059]/45 bg-[#081B38] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#E8D1B5]">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-[#C2AE99]">
                    Architecture Blueprint
                  </span>
                </div>
                <h3
                  id="modal-project-title"
                  className="mt-2 text-xl font-bold text-[#E8D1B5] sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close architecture modal"
                className="rounded-lg border border-[#D4B596]/25 bg-[#0D254C] p-2 text-[#E8D1B5] transition-colors duration-300 hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#040F21]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="space-y-7 overflow-y-auto px-6 py-6">
              {/* Overview */}
              <div>
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4B596]">
                  <Layers className="h-4 w-4 text-[#C5A059]" />
                  System Architecture Overview
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F5F0EB]/90">
                  {project.architecture.overview}
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {project.architecture.systemComponents.map((comp) => (
                    <div
                      key={comp.layer}
                      className="rounded-xl border border-[#D4B596]/20 bg-[#081B38]/90 p-3.5"
                    >
                      <p className="text-xs font-semibold text-[#E8D1B5]">
                        {comp.layer}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[#D4B596]">
                        {comp.technology}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#C2AE99]">
                        {comp.responsibility}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* API Design */}
              <div>
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4B596]">
                  <ServerCog className="h-4 w-4 text-[#C5A059]" />
                  API Design
                </h4>
                <div className="mt-3 space-y-2.5">
                  {project.architecture.apiEndpoints.map((endpoint) => (
                    <div
                      key={endpoint.path}
                      className="flex flex-col gap-2 rounded-xl border border-[#D4B596]/20 bg-[#081B38]/90 p-3.5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`rounded border px-2 py-0.5 font-mono text-[11px] font-semibold ${
                            methodColors[endpoint.method] || methodColors.GET
                          }`}
                        >
                          {endpoint.method}
                        </span>
                        <code className="font-mono text-xs text-[#F5F0EB]">
                          {endpoint.path}
                        </code>
                      </div>
                      <p className="text-xs text-[#C2AE99] sm:max-w-sm sm:text-right">
                        {endpoint.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Database Schema Choices */}
              <div>
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4B596]">
                  <Database className="h-4 w-4 text-[#C5A059]" />
                  Database Schema Choices
                </h4>
                <div className="mt-3 space-y-2.5">
                  {project.architecture.databaseSchema.map((schema) => (
                    <div
                      key={schema.table}
                      className="rounded-xl border border-[#D4B596]/20 bg-[#081B38]/90 p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-[#E8D1B5]">
                          {schema.table}
                        </span>
                        <span className="font-mono text-[11px] text-[#D4B596]">
                          {schema.columns}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-[#C2AE99]">
                        {schema.purpose}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Engineering Outcomes */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#D4B596]">
                  Key Engineering Outcomes
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.architecture.engineeringOutcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-sm text-[#F5F0EB]/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-[#D4B596]/20 bg-[#040F21]/90 px-6 py-4">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D4B596]/35 bg-[#0D254C] px-3.5 py-2 text-xs font-semibold text-[#F5F0EB] transition-colors duration-300 hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#040F21]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                GitHub Repository
              </a>

              <button
                type="button"
                onClick={onClose}
                className="rounded-lg bg-[#C5A059] px-4 py-2 text-xs font-semibold text-[#040F21] transition-colors duration-300 hover:bg-[#E8D1B5] hover:text-[#040F21]"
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
