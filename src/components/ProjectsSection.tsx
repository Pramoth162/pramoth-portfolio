"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Layers3 } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  Project,
  ProjectCategory,
} from "@/data/portfolio";
import { GitHubIcon } from "./BrandIcons";
import {
  EASE_EXECUTIVE,
  SpotlightCard,
  sectionHeaderReveal,
} from "./MotionPrimitives";
import { ProjectArchitectureModal } from "./ProjectArchitectureModal";

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return PROJECTS;
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="projects"
      className="border-b border-[#D4B596]/15 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={sectionHeaderReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D4B596]">
              03 / Featured Engineering Work
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#E8D1B5] sm:text-4xl">
              Production-focused software systems.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C2AE99] sm:text-base">
              Explore backend architectures, AI integration pipelines, and real-time
              telemetry platforms. Inspect any system&apos;s API and schema blueprint.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-xl border border-[#D4B596]/25 bg-[#0D254C] p-1"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-300 ${
                    isSelected
                      ? "text-[#040F21]"
                      : "text-[#C2AE99] hover:text-[#E8D1B5]"
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#C5A059] shadow-sm shadow-[#040F21]/40"
                    />
                  ) : null}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Project Cards Grid with Subtle Glassmorphism */}
        <motion.div layout className="mt-12 grid gap-6 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.06,
                  ease: EASE_EXECUTIVE,
                }}
                className="flex"
              >
                <SpotlightCard
                  glass
                  className="flex w-full flex-col justify-between rounded-2xl p-6 sm:p-7"
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C5A059]/45 bg-[#081B38]/90 px-3 py-1 font-mono text-[11px] font-medium text-[#E8D1B5]">
                          {project.badge}
                        </span>
                        <span className="rounded-md border border-[#D4B596]/25 bg-[#040F21]/80 px-2.5 py-1 font-mono text-[11px] text-[#C2AE99]">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="mt-4 text-xl font-bold tracking-tight text-[#E8D1B5] sm:text-2xl">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#F5F0EB]/90">
                        {project.summary}
                      </p>

                      {/* Tech Tags */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[#D4B596]/20 bg-[#081B38]/85 px-2.5 py-1 font-mono text-xs text-[#E8D1B5] transition-colors duration-300 hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#040F21]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Key Engineering Bullets */}
                      <ul className="mt-6 space-y-2.5 border-t border-[#D4B596]/20 pt-5">
                        {project.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F5F0EB]/90"
                          >
                            <Check className="mt-1 h-4 w-4 shrink-0 text-[#C5A059]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Card Actions */}
                    <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#D4B596]/20 pt-5">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={() => setActiveProject(project)}
                        aria-label={`View Architecture Details for ${project.title}`}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#C5A059] bg-[#C5A059] px-4 py-2.5 text-xs font-semibold text-[#040F21] shadow-md shadow-[#040F21]/40 transition-colors duration-300 hover:border-[#E8D1B5] hover:bg-[#E8D1B5] hover:text-[#040F21]"
                      >
                        <Layers3 className="h-4 w-4" />
                        View Architecture
                      </motion.button>

                      <motion.a
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-[#D4B596]/35 bg-[#081B38]/90 px-4 py-2.5 text-xs font-semibold text-[#F5F0EB] transition-colors duration-300 hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#040F21]"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        GitHub Code
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </motion.a>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectArchitectureModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
