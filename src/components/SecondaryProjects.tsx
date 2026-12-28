"use client";

import { Coffee, Shield, Waypoints } from "lucide-react";
import type { ProjectCategory } from "@/data/portfolio";

interface SecondaryProjectsProps {
  activeFilter: ProjectCategory;
}

export function SecondaryProjects({ activeFilter }: SecondaryProjectsProps) {
  const show = (cats: ProjectCategory[]) =>
    activeFilter === "All" || cats.includes(activeFilter);

  const showSentinel = show(["AI & NLP"]);
  const showRehab = show(["AI & NLP", "Computer Vision"]);
  const showHealth = show(["Product"]);

  if (!showSentinel && !showRehab && !showHealth) return null;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

      {/* PROJECT 06 — Sentinel AI (In Development) */}
      {showSentinel && (
        <article
          id="project-sentinel-ai"
          className="relative overflow-hidden rounded-[24px] border border-dashed border-[#111318]/22 bg-[#FAF8F3] p-6 text-[#111318] md:p-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] tracking-[0.18em] text-[#565C6B]">
              PROJECT 06 · PLANNED FLAGSHIP
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B6DFF]/30 bg-[#3B6DFF]/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#2B55CC]">
              <Shield className="h-3 w-3" />
              In Development
            </span>
          </div>

          <h3 className="text-2xl font-medium tracking-[-0.03em]">
            Sentinel <span className="editorial-italic text-[#2B55CC]">AI</span>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5160]">
            Upcoming flagship AI initiative currently in early framing and
            development. Detailed documentation will be published as milestones
            are completed.
          </p>
        </article>
      )}

      {/* PROJECT 07 — Rehab AI (In Development) */}
      {showRehab && (
        <article
          id="project-rehab-ai"
          className="relative overflow-hidden rounded-[24px] border border-dashed border-[#111318]/22 bg-[#FAF8F3] p-6 text-[#111318] md:p-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] tracking-[0.18em] text-[#565C6B]">
              PROJECT 07 · PLANNED FLAGSHIP
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7C6CF0]/35 bg-[#7C6CF0]/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#5C49CC]">
              <Waypoints className="h-3 w-3" />
              In Development
            </span>
          </div>

          <h3 className="text-2xl font-medium tracking-[-0.03em]">
            Rehab <span className="editorial-italic text-[#5C49CC]">AI</span>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5160]">
            Upcoming AI-focused rehabilitation initiative currently under
            development. Further details will follow as implementation
            progresses.
          </p>
        </article>
      )}

      {/* PROJECT 08 — HealthMate (Java software project) */}
      {showHealth && (
        <article
          id="project-healthmate"
          className="relative overflow-hidden rounded-[24px] border border-[#111318]/12 bg-[#ECE8DD] p-6 text-[#111318] md:p-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] tracking-[0.18em] text-[#565C6B]">
              PROJECT 08 · SOFTWARE
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#111318]/18 bg-white/60 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#2B303C]">
              <Coffee className="h-3 w-3" />
              Java
            </span>
          </div>

          <h3 className="text-2xl font-medium tracking-[-0.03em]">
            HealthMate
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5160]">
            Software engineering project implemented in Java, focused on
            structured object-oriented design and practical application
            development.
          </p>
        </article>
      )}
    </div>
  );
}
