"use client";

import { Activity, Database, Layers, Server, Sparkles } from "lucide-react";

const ARCH_STEPS = [
  {
    icon: Layers,
    label: "Modular Django Apps",
    tech: "Django 4.2 · 4 Apps",
    detail: "accounts, tracker, nutrition, and ai_planner",
  },
  {
    icon: Server,
    label: "API Layer",
    tech: "DRF 3.15.1",
    detail: "Session-authenticated, throttled REST endpoints",
  },
  {
    icon: Sparkles,
    label: "Agent Layer",
    tech: "Agno 1.2.6 · Llama 3.3 70B",
    detail: "Diet, fitness & coordinator agents via NVIDIA with retries",
  },
  {
    icon: Database,
    label: "Data & Runtime",
    tech: "PostgreSQL · Redis · Docker",
    detail: "psycopg2 / SQLite dev, django-redis, WhiteNoise & Gunicorn",
  },
];

export function FitForgeShowcase() {
  return (
    <article
      id="project-fitforge"
      className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0B0F18] p-6 text-[#F3F1EC] md:p-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/3 h-72 w-96 rounded-full bg-[radial-gradient(circle,rgba(59,109,255,0.16),transparent_70%)] blur-2xl"
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left: Layered Fitness-Tech Device & Architecture Mockup */}
        <div className="lg:col-span-7">
          {/* Simulated desktop frame */}
          <div className="rounded-2xl border border-white/12 bg-[#101624] p-4 shadow-[0_32px_70px_-30px_rgba(0,0,0,0.85)] md:p-5">
            <div className="mb-4 flex items-center justify-between border-b border-white/8 pb-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#949CB0]">
                  FitForge · Multi-Agent Stack
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B6DFF]/35 bg-[#3B6DFF]/12 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#8FB0FF]">
                <Activity className="h-3 w-3" />
                Docker · Gunicorn
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {ARCH_STEPS.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.label}
                    className="group rounded-xl border border-white/10 bg-[#0A0F1A] p-4 transition hover:border-[#3B6DFF]/45"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="h-4 w-4 text-[#6B93FF]" />
                      <span className="font-mono text-[10px] text-[#6D768B]">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="mt-3 text-sm font-medium text-[#F3F1EC]">
                      {step.label}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-[#7EA2FF]">
                      {step.tech}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#949CB0]">
                      {step.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/8 bg-[#080C15] px-4 py-2.5 font-mono text-[10px] text-[#9EA7BD]">
              <span>Flow: Requirements → Agno Agents → Workout &amp; Nutrition Plans</span>
              <span className="text-[#4CE0B0]">Verified Local Repo</span>
            </div>
          </div>
        </div>

        {/* Right: Copy */}
        <div className="space-y-5 lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[11px] tracking-[0.18em] text-[#6B93FF]">
              FLAGSHIP 02
            </span>
            <span className="rounded-full border border-[#3B6DFF]/40 bg-[#3B6DFF]/12 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8FB0FF]">
              Full-Stack Build · 2026
            </span>
          </div>

          <h3 className="text-[clamp(2rem,3.6vw,3rem)] font-medium tracking-[-0.035em]">
            Fit<span className="editorial-italic text-[#DCE5FF]">Forge</span>
          </h3>

          <p className="text-sm leading-relaxed text-[#9DA6BC] md:text-[15px]">
            A modular Django 4.2 and DRF 3.15.1 fitness platform generating
            personalized workout and nutrition plans from user requirements,
            using Agno 1.2.6 with Meta Llama 3.3 70B (NVIDIA), Redis, and
            Docker across four application modules.
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {[
              "Python",
              "Django 4.2",
              "DRF 3.15.1",
              "Agno 1.2.6",
              "Llama 3.3 70B",
              "PostgreSQL",
              "Redis",
              "Docker",
              "Gunicorn",
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/12 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-[#C8CDD9]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
