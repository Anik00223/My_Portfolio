"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { ProjectCategory } from "@/data/portfolio";
import { ClariMedShowcase } from "./ClariMedShowcase";
import { JeevanAIShowcase } from "./JeevanAIShowcase";
import { WasteLensShowcase } from "./WasteLensShowcase";
import { FitForgeShowcase } from "./FitForgeShowcase";
import { SecondaryProjects } from "./SecondaryProjects";

const FILTERS: { id: ProjectCategory; label: string; count: number }[] = [
  { id: "All", label: "All Work", count: 8 },
  { id: "AI & NLP", label: "AI & NLP", count: 6 },
  { id: "Research", label: "Research", count: 1 },
  { id: "Computer Vision", label: "Computer Vision", count: 3 },
  { id: "Product", label: "Product", count: 4 },
];

interface ProjectsShowcaseProps {
  activeFilter: ProjectCategory;
  onFilterChange: (category: ProjectCategory) => void;
}

export function ProjectsShowcase({
  activeFilter,
  onFilterChange,
}: ProjectsShowcaseProps) {
  const showClariMed =
    activeFilter === "All" ||
    activeFilter === "AI & NLP" ||
    activeFilter === "Research";
  const showJeevan =
    activeFilter === "All" ||
    activeFilter === "AI & NLP" ||
    activeFilter === "Product";
  const showWasteLens =
    activeFilter === "All" ||
    activeFilter === "Computer Vision" ||
    activeFilter === "Product" ||
    activeFilter === "AI & NLP";
  const showFitForge =
    activeFilter === "All" ||
    activeFilter === "Product" ||
    activeFilter === "AI & NLP";

  return (
    <section
      id="work"
      className="relative bg-[#F4F1EA] grid-paper py-28 text-[#111318] md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Section header */}
        <div className="mb-12 flex flex-col justify-between gap-8 border-b border-[#111318]/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.24em] text-[#2D5AE5]">
              02 · Selected &amp; Ongoing Work
            </p>
            <h2 className="text-[clamp(2.4rem,5.1vw,4.7rem)] font-medium leading-[1.01] tracking-[-0.04em]">
              Systems built,{" "}
              <span className="editorial-italic font-normal text-[#2D5AE5]">
                researched
              </span>
              <br />
              and in motion.
            </h2>
          </div>

          <div className="max-w-md space-y-4">
            <p className="text-sm leading-relaxed text-[#4B5160] md:text-[15px]">
              Each project carries an honest lifecycle status—distinguishing
              presented research, deployed builds, completed prototypes,
              concepts, NDA-safe internship work, and upcoming flagships.
            </p>
            {/* Compact honest status legend */}
            <div className="flex flex-wrap gap-3 font-mono text-[9px] uppercase tracking-[0.14em] text-[#565C6B]">
              <span className="inline-flex items-center gap-1.5">
                <i className="h-2 w-2 rounded-full bg-[#1F9D76]" /> Presented / Prototype
              </span>
              <span className="inline-flex items-center gap-1.5">
                <i className="h-2 w-2 rounded-full bg-[#3B6DFF]" /> Deployed
              </span>
              <span className="inline-flex items-center gap-1.5">
                <i className="h-2 w-2 rounded-full bg-[#D48C2D]" /> Ongoing / NDA
              </span>
              <span className="inline-flex items-center gap-1.5">
                <i className="h-2 w-2 rounded-full bg-[#7C6CF0]" /> Concept / Planned
              </span>
            </div>
          </div>
        </div>

        {/* Filter bar */}
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="mb-12 flex flex-wrap items-center gap-2"
        >
          {FILTERS.map((f) => {
            const active = activeFilter === f.id;
            return (
              <button
                key={f.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => onFilterChange(f.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition ${
                  active
                    ? "border-[#111318] bg-[#111318] text-[#F4F1EA]"
                    : "border-[#111318]/18 bg-white/50 text-[#3B404E] hover:border-[#111318]/45"
                }`}
              >
                <span>{f.label}</span>
                <span className={active ? "text-[#7EA2FF]" : "text-[#7B8293]"}>
                  {String(f.count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        {/* Distinct Showcase Compositions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8 md:space-y-10"
          >
            {showClariMed && <ClariMedShowcase />}
            {showJeevan && <JeevanAIShowcase />}
            {showWasteLens && <WasteLensShowcase />}
            {showFitForge && <FitForgeShowcase />}
            <SecondaryProjects activeFilter={activeFilter} />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
