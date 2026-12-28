"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TECH_GROUPS } from "@/data/portfolio";

export function TechConstellation() {
  const [activeGroupId, setActiveGroupId] = useState<string>("ai-ml");
  const [selectedTool, setSelectedTool] = useState<{
    name: string;
    context: string;
    group: string;
  }>({
    name: "TensorFlow",
    context: "WasteLens AI model training & TensorFlow.js deployment",
    group: "AI / ML",
  });

  const activeGroup =
    TECH_GROUPS.find((g) => g.id === activeGroupId) || TECH_GROUPS[0];

  return (
    <section
      id="stack"
      className="relative overflow-hidden bg-[#07090F] grid-obsidian py-28 text-[#F3F1EC] md:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-1/2 h-[540px] w-[540px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,109,255,0.14),transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.24em] text-[#6B93FF]">
              05 · Technical Ecosystem
            </p>
            <h2 className="text-[clamp(2.3rem,4.8vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.04em]">
              Tools behind the{" "}
              <span className="editorial-italic font-normal text-[#DCE5FF]">
                systems.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#949CB0]">
            Select any orbital domain or technology node to inspect how it maps
            to real projects and coursework—no arbitrary proficiency percentages.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Interactive Orbital Constellation Map (Desktop & Tablet) */}
          <div className="relative mx-auto aspect-square w-full max-w-[440px] lg:col-span-5">
            <svg
              viewBox="0 0 400 400"
              className="h-full w-full"
              aria-label="Interactive technology domain constellation"
            >
              {/* Concentric orbital rings */}
              <circle
                cx="200"
                cy="200"
                r="76"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeDasharray="3 5"
              />
              <circle
                cx="200"
                cy="200"
                r="142"
                fill="none"
                stroke="rgba(59,109,255,0.22)"
              />
              <circle
                cx="200"
                cy="200"
                r="182"
                fill="none"
                stroke="rgba(255,255,255,0.06)"
              />

              {/* Radial connectors */}
              {TECH_GROUPS.map((group) => {
                const rad = (group.angleDeg * Math.PI) / 180;
                const x = 200 + Math.cos(rad) * 142;
                const y = 200 + Math.sin(rad) * 142;
                const isActive = group.id === activeGroupId;
                return (
                  <line
                    key={`line-${group.id}`}
                    x1="200"
                    y1="200"
                    x2={x}
                    y2={y}
                    stroke={isActive ? group.accent : "rgba(255,255,255,0.12)"}
                    strokeWidth={isActive ? 2 : 1}
                    className="transition-all duration-300"
                  />
                );
              })}
            </svg>

            {/* Center AD Core */}
            <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#3B6DFF]/45 bg-[#0E1528] text-center shadow-[0_0_50px_-10px_rgba(59,109,255,0.55)]">
              <span className="text-xl font-semibold tracking-[-0.04em] text-[#F3F1EC]">
                AD
              </span>
              <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#8FB0FF]">
                Stack Core
              </span>
            </div>

            {/* Domain orbital buttons */}
            {TECH_GROUPS.map((group) => {
              const rad = (group.angleDeg * Math.PI) / 180;
              const leftPct = 50 + Math.cos(rad) * 35.5;
              const topPct = 50 + Math.sin(rad) * 35.5;
              const isActive = group.id === activeGroupId;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => {
                    setActiveGroupId(group.id);
                    const first = group.items[0];
                    if (first) {
                      setSelectedTool({
                        ...first,
                        group: group.label,
                      });
                    }
                  }}
                  style={{
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] transition-all duration-300 ${
                    isActive
                      ? "z-20 scale-110 border-[#3B6DFF] bg-[#3B6DFF] text-white shadow-[0_10px_28px_-8px_rgba(59,109,255,0.9)]"
                      : "z-10 border-white/15 bg-[#0C101A]/95 text-[#C8CDD9] hover:border-white/40 hover:text-white"
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>

          {/* Right: Structured Discipline Matrix + Context Inspector */}
          <div className="space-y-6 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeGroup.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.26 }}
                className="rounded-[24px] border border-white/12 bg-[#0C101A] p-6 md:p-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-4">
                  <h3 className="text-2xl font-medium tracking-[-0.03em]">
                    {activeGroup.label}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8FB0FF]">
                    {activeGroup.items.length} Technologies
                  </span>
                </div>
                <p className="mt-3 text-sm text-[#9DA6BC]">
                  {activeGroup.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {activeGroup.items.map((tool) => {
                    const isSelected = selectedTool.name === tool.name;
                    return (
                      <button
                        key={tool.name}
                        type="button"
                        onClick={() =>
                          setSelectedTool({
                            ...tool,
                            group: activeGroup.label,
                          })
                        }
                        className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                          isSelected
                            ? "border-[#3B6DFF] bg-[#3B6DFF]/18 text-[#F3F1EC]"
                            : "border-white/12 bg-white/[0.03] text-[#C8CDD9] hover:border-white/30 hover:text-white"
                        }`}
                      >
                        {tool.name}
                      </button>
                    );
                  })}
                </div>

                {/* Usage context readout */}
                <div className="mt-6 rounded-xl border border-white/8 bg-[#080B12] p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B93FF]">
                    {selectedTool.group} · {selectedTool.name}
                  </p>
                  <p className="mt-1.5 text-sm text-[#DCE2F0]">
                    {selectedTool.context}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Full compact reference ledger across all 6 categories */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {TECH_GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => {
                    setActiveGroupId(g.id);
                    if (g.items[0]) {
                      setSelectedTool({ ...g.items[0], group: g.label });
                    }
                  }}
                  className={`rounded-xl border p-3.5 text-left transition ${
                    g.id === activeGroupId
                      ? "border-[#3B6DFF]/55 bg-[#10182D]"
                      : "border-white/10 bg-[#0A0E17] hover:border-white/25"
                  }`}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8FB0FF]">
                    {g.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9DA6BC]">
                    {g.items.map((i) => i.name).join(" · ")}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
