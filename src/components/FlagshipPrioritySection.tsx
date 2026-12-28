"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, PencilLine } from "lucide-react";

function RepoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}
import { PRIORITY_FLAGSHIPS, PROJECTS, type FlagshipCaseStudy } from "@/data/portfolio";

function FlagshipTiltCard({ project }: { project: FlagshipCaseStudy }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -y * 5.5, ry: x * 6.5 });
  };

  return (
    <div
      style={{ perspective: "1400px" }}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
    >
      <article
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-white/12 bg-[#161B1F] p-6 text-[#F4F3EE] transition-[border-color,box-shadow] duration-300 md:p-7"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: "preserve-3d",
          transition: "transform 220ms cubic-bezier(0.22,1,0.36,1)",
          boxShadow: `0 28px 64px -32px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.12)`,
        }}
      >
        {/* Unique subtle top-corner identity wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl opacity-35 transition-opacity duration-300 group-hover:opacity-60"
          style={{ background: project.accent }}
        />

        <div className="relative z-10">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span
              data-slug={project.slug}
              className="t-flagship-eyebrow font-mono text-[10px] font-semibold uppercase tracking-[0.18em]"
              style={{ color: project.accentSoft }}
            >
              FLAGSHIP {project.number}
            </span>
            <span
              data-slug={project.slug}
              className="t-flagship-pill rounded-full border px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em]"
              style={{
                borderColor: `${project.accent}66`,
                backgroundColor: `${project.accent}1F`,
                color: project.accentSoft,
              }}
            >
              {project.status}
            </span>
          </div>

          <h3 className="text-2xl font-semibold tracking-[-0.03em] md:text-[28px]">
            {project.title}
          </h3>
          <p className="mt-1.5 text-xs font-medium text-[#C8CDD6]">
            {project.tagline}
          </p>

          {/* Verified visual preview: real screenshot for WasteLens, crisp technical mockups for FitForge & DailyEarn */}
          {project.screenshot ? (
            <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0D1114]">
              <Image
                src={project.screenshot.src}
                alt={project.screenshot.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 380px"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          ) : project.slug === "fitforge" ? (
            <div className="light-keep-dark mt-5 rounded-2xl border border-white/10 bg-[#0E131B] p-4 font-mono text-[10.5px]">
              <div className="mb-3 flex items-center justify-between text-[#8FB0FF]">
                <span>Django 4.2 · DRF · Docker</span>
                <span className="text-white/45">4 apps</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {["DietAgent · 7-day Indian", "FitnessAgent · RPE/Splits", "Rate Limit · 3s + Retry", "Redis + PostgreSQL"].map((cell) => (
                  <div
                    key={cell}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2 text-[9.5px] text-[#DCE2EE]"
                  >
                    {cell}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="light-keep-dark mt-5 rounded-2xl border border-white/10 bg-[#18120D] p-4 font-mono text-[10.5px]">
              <div className="mb-3 flex items-center justify-between text-[#F2AC74]">
                <span>TypeScript · Deterministic Math</span>
                <span className="text-[#6BE097]">LIVE</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {["Gross − Fees − Fuel", "locintel-v1 (5 cities)", "Groq → NVIDIA → Fallback", "98/98 Vitest Passing"].map((cell) => (
                  <div
                    key={cell}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2 text-[9.5px] text-[#F1E2D5]"
                  >
                    {cell}
                  </div>
                ))}
              </div>
            </div>
          )}

          <p className="mt-4 text-xs leading-relaxed text-[#A3ABB6] md:text-[13px]">
            {project.summary}
          </p>

          {/* Verified metrics strip */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            {project.highlights.slice(0, 2).map((h) => (
              <div
                key={h.label}
                className="rounded-xl border border-white/8 bg-black/25 px-3 py-2"
              >
                <p className="tnum text-base font-semibold text-[#F4F3EE]">
                  {h.value}
                </p>
                <p className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-[#949CA8]">
                  {h.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
          <Link
            href={`/projects/${project.slug}`}
            data-cursor="Study"
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-[#111518] transition hover:brightness-110"
            style={{ backgroundColor: project.accentSoft }}
          >
            <span>Case Study</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <div className="flex items-center gap-2">
            {project.repoHref && (
              <a
                href={project.repoHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#D8DCE2] transition hover:border-white/40"
              >
                <RepoIcon className="h-3.5 w-3.5" />
              </a>
            )}
            {project.liveHref && (
              <a
                href={project.liveHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#E6E8EC] transition hover:border-white/40"
              >
                <span>Live</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

export function FlagshipPrioritySection() {
  const secondary = PROJECTS.filter((p) =>
    ["jeevan-ai", "healthmate", "sentinel-ai", "rehab-ai"].includes(p.id)
  );

  return (
    <section
      id="projects"
      className="relative bg-[#15191C] py-24 text-[#F4F3EE] md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#6BE097]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6BE097]" />
              Primary Flagship Projects
            </p>
            <h2 className="text-[clamp(2.2rem,4.8vw,4.1rem)] font-semibold leading-[1.03] tracking-[-0.04em]">
              Three builds.{" "}
              <span className="editorial-italic font-normal text-[#DCE5FF]">
                Verified
              </span>{" "}
              from source.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A3ABB6]">
            Prioritized builds backed by inspected codebases, automated tests,
            and transparent limitations — each with its own dedicated case-study
            page.
          </p>
        </div>

        {/* 3 Primary Flagships (3D Tilt Cards) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRIORITY_FLAGSHIPS.map((project) => (
            <FlagshipTiltCard key={project.slug} project={project} />
          ))}
        </div>

        {/* Compact Additional & Planned Hierarchy Ledger */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {secondary.map((item) => {
            const isPlanned = item.statusTone === "planned";
            return (
              <div
                key={item.id}
                className={`rounded-2xl border p-5 ${
                  isPlanned
                    ? "border-dashed border-white/18 bg-[#121619]/70"
                    : "border-white/10 bg-[#191E22]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#98A0AA]">
                    {isPlanned ? "Planned · In Dev" : "Additional"}
                  </span>
                  {isPlanned ? (
                    <PencilLine className="h-3.5 w-3.5 text-[#8E96A0]" />
                  ) : null}
                </div>
                <h3 className="mt-2 text-lg font-medium tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[11.5px] leading-relaxed text-[#9DA5B0]">
                  {item.summary}
                </p>
                <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-[#D4B16A]">
                  {item.status}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
