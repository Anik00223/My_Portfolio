"use client";

import { Coffee, PencilLine, Shield, Waypoints } from "lucide-react";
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

      {/* PROJECT 06 — Sentinel AI (In Development — Editable Blueprint) */}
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

          <div className="mb-6 rounded-xl border border-[#111318]/12 bg-[#ECE8DD]/70 p-5">
            <div className="grid grid-cols-3 gap-2.5">
              {["Module Slot 01", "Module Slot 02", "Module Slot 03"].map(
                (slot) => (
                  <div
                    key={slot}
                    className="rounded-lg border border-dashed border-[#111318]/20 bg-white/60 px-3 py-4 text-center font-mono text-[9px] uppercase tracking-[0.14em] text-[#666D7D]"
                  >
                    {slot}
                    <span className="mt-1 block text-[8px] text-[#8F96A6]">
                      Editable
                    </span>
                  </div>
                )
              )}
            </div>
          </div>

          <h3 className="text-2xl font-medium tracking-[-0.03em]">
            Sentinel <span className="editorial-italic text-[#2B55CC]">AI</span>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5160]">
            A planned flagship AI project currently in development. Technical
            architecture, datasets, and capabilities are intentionally left
            unspecified until verified implementation milestones are reached.
          </p>
          <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] text-[#6A7080]">
            <PencilLine className="h-3.5 w-3.5" />
            <span>Edit details in src/data/portfolio.ts</span>
          </p>
        </article>
      )}

      {/* PROJECT 07 — Rehab AI (In Development — Editable Kinematics) */}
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

          <div className="mb-6 flex h-[118px] items-center justify-center rounded-xl border border-[#111318]/12 bg-[#ECE8DD]/70 px-4">
            <svg
              viewBox="0 0 360 90"
              className="h-20 w-full"
              aria-label="Abstract kinematic vector placeholder"
            >
              <path
                d="M 40 70 L 115 35 L 180 56 L 250 22 L 320 48"
                fill="none"
                stroke="#5C49CC"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              {[
                [40, 70],
                [115, 35],
                [180, 56],
                [250, 22],
                [320, 48],
              ].map(([cx, cy], i) => (
                <g key={i}>
                  <circle cx={cx} cy={cy} r="5.5" fill="#FAF8F3" stroke="#5C49CC" strokeWidth="1.5" />
                  <circle cx={cx} cy={cy} r="2" fill="#5C49CC" />
                </g>
              ))}
              <text x="12" y="84" fill="#6A7080" fontFamily="monospace" fontSize="8">
                TECHNICAL PLACEHOLDER · NO CLINICAL CLAIMS
              </text>
            </svg>
          </div>

          <h3 className="text-2xl font-medium tracking-[-0.03em]">
            Rehab <span className="editorial-italic text-[#5C49CC]">AI</span>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5160]">
            An AI-focused rehabilitation project under development. No clinical
            functionality, validation metrics, or unverified features are
            claimed—scope remains ready for future updates as work progresses.
          </p>
          <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] text-[#6A7080]">
            <PencilLine className="h-3.5 w-3.5" />
            <span>Edit details in src/data/portfolio.ts</span>
          </p>
        </article>
      )}

      {/* PROJECT 08 — HealthMate (Java software project — Editable) */}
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
              Java · Editable
            </span>
          </div>

          <div className="mb-6 rounded-xl border border-[#111318]/12 bg-[#141821] p-4 font-mono text-[11px] leading-relaxed text-[#CBD3E3]">
            <p className="text-[#6B93FF]">{"// HealthMate.java — Editable Entry"}</p>
            <p className="mt-1">
              <span className="text-[#B3A8FF]">language</span>: &quot;Java&quot;;
            </p>
            <p>
              <span className="text-[#B3A8FF]">category</span>: &quot;Software Development&quot;;
            </p>
            <p className="text-[#8E97AD]">
              {"// Add verified modules, screenshots & repository URL"}
            </p>
          </div>

          <h3 className="text-2xl font-medium tracking-[-0.03em]">
            HealthMate
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5160]">
            An additional Java-based software development project. Description
            is intentionally kept editable rather than inventing unverified
            modules or functionality.
          </p>
          <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] text-[#6A7080]">
            <PencilLine className="h-3.5 w-3.5" />
            <span>Edit details in src/data/portfolio.ts</span>
          </p>
        </article>
      )}
    </div>
  );
}
