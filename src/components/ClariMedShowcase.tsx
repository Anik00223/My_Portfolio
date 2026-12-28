"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  GitBranch,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { CLARIMED_DATA } from "@/data/portfolio";

export function ClariMedShowcase({
  isCaseStudyPage = false,
}: {
  isCaseStudyPage?: boolean;
}) {
  const [lang, setLang] = useState<"assamese" | "bengali">("assamese");
  const [activeStage, setActiveStage] = useState<number>(2); // Highlight slot parse initially

  const example =
    CLARIMED_DATA.illustrativeExamples.find((ex) => ex.id === lang) ||
    CLARIMED_DATA.illustrativeExamples[0];

  const toneClasses = {
    emerald: {
      bar: "bg-[#1F9D76]",
      text: "text-[#3AD1A2]",
      bg: "bg-[#1F9D76]/12 border-[#1F9D76]/30",
    },
    amber: {
      bar: "bg-[#D48C2D]",
      text: "text-[#F0B35C]",
      bg: "bg-[#D48C2D]/12 border-[#D48C2D]/30",
    },
    cobalt: {
      bar: "bg-[#3B6DFF]",
      text: "text-[#7EA2FF]",
      bg: "bg-[#3B6DFF]/12 border-[#3B6DFF]/30",
    },
  };

  return (
    <article
      id="project-clarimed-ai"
      className="frame-glow relative overflow-hidden rounded-[28px] bg-[#0B0F1A] p-6 text-[#F3F1EC] shadow-[0_40px_100px_-40px_rgba(7,9,15,0.65)] md:p-10 lg:p-12"
    >
      {/* Subtle cobalt-iris corner illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(59,109,255,0.22),transparent_68%)] blur-2xl"
      />

      {/* Header */}
      <div className="relative z-10 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#6B93FF]">
              PROJECT 01 · FLAGSHIP RESEARCH
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1F9D76]/40 bg-[#1F9D76]/12 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#4CE0B0]">
              <ShieldCheck className="h-3 w-3" />
              Oral Presentation · AMRIT 2026
            </span>
          </div>

          <h3 className="text-[clamp(2.1rem,4.2vw,3.6rem)] font-medium leading-[1.02] tracking-[-0.04em]">
            ClariMed{" "}
            <span className="editorial-italic font-normal text-[#DCE5FF]">
              AI
            </span>
          </h3>
          <p className="mt-3 text-base leading-relaxed text-[#CFD6E6] md:text-lg">
            {CLARIMED_DATA.fullTitle}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#949CB0]">
            A multilingual medication understanding verification system designed
            to evaluate whether patients accurately understand prescribed
            instructions across six grounded clinical slots—Drug, Dose,
            Frequency, Duration, Route, and Food instructions—via structured
            teach-back verification.
          </p>
        </div>

        {!isCaseStudyPage && (
          <Link
            href="/projects/clarimed-ai"
            data-cursor="Study"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#F3F1EC] px-6 py-3.5 text-sm font-medium text-[#07090F] transition hover:bg-[#3B6DFF] hover:text-white lg:self-end"
          >
            <span>Read Full Case Study</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>

      {/* Interactive ClariCheck 6-Stage Architecture Diagram */}
      <div className="relative z-10 mt-10">
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#6B93FF]">
              Interactive Pipeline · ClariCheck Workflow
            </p>
            <p className="mt-1 text-sm text-[#949CB0]">
              Click any stage to inspect its role in the verification pipeline.
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C8CDD9]">
            <GitBranch className="h-3 w-3 text-[#6B93FF]" />
            <span>6 Stages · 6 Grounded Slots</span>
          </div>
        </div>

        {/* Pipeline Nodes + Flowing SVG Conduit */}
        <div className="relative">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[29px] hidden h-6 w-full lg:block"
            viewBox="0 0 1000 24"
            preserveAspectRatio="none"
          >
            <line
              x1="40"
              y1="12"
              x2="960"
              y2="12"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.5"
            />
            <line
              x1="40"
              y1="12"
              x2="960"
              y2="12"
              stroke="#3B6DFF"
              strokeWidth="2"
              className="animate-flow-dash"
            />
          </svg>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {CLARIMED_DATA.workflowStages.map((stage, idx) => {
              const isActive = idx === activeStage;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`group relative rounded-2xl border p-4 text-left transition-all duration-300 ${
                    isActive
                      ? "border-[#3B6DFF]/70 bg-[#141D35] shadow-[0_14px_34px_-16px_rgba(59,109,255,0.65)]"
                      : "border-white/10 bg-[#0F1422]/90 hover:border-white/25 hover:bg-[#13192A]"
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full font-mono text-[10px] font-semibold transition ${
                        isActive
                          ? "bg-[#3B6DFF] text-white"
                          : "border border-white/15 bg-[#0A0E18] text-[#949CB0]"
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? "bg-[#6B93FF]" : "bg-white/20"
                      }`}
                    />
                  </div>
                  <p className="text-xs font-medium tracking-[-0.01em] text-[#F3F1EC] md:text-[13px]">
                    {stage.short}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Explanation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border border-[#3B6DFF]/25 bg-[#0E1528]/80 px-5 py-4 sm:flex-row sm:items-center"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B93FF]">
                Stage {CLARIMED_DATA.workflowStages[activeStage].step} ·{" "}
                {CLARIMED_DATA.workflowStages[activeStage].title}
              </p>
              <p className="mt-1 text-sm text-[#D8DFEE]">
                {CLARIMED_DATA.workflowStages[activeStage].detail}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setActiveStage(
                  (prev) => (prev + 1) % CLARIMED_DATA.workflowStages.length
                )
              }
              className="shrink-0 rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#DCE5FF] transition hover:border-[#3B6DFF]"
            >
              Next Stage →
            </button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Multilingual Assamese & Bengali Illustrative Teach-Back Inspector */}
      <div className="relative z-10 mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-white/10 bg-[#080B14] p-6 lg:col-span-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#949CB0]">
                Multilingual Walkthrough
              </p>
              <p className="mt-0.5 text-[11px] text-[#7D8599]">
                Illustrative schematic example — not a verbatim dataset record
              </p>
            </div>

            <div className="inline-flex rounded-full border border-white/12 bg-white/[0.03] p-1">
              {CLARIMED_DATA.illustrativeExamples.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setLang(ex.id)}
                  className={`rounded-full px-3.5 py-1 text-xs font-medium transition ${
                    lang === ex.id
                      ? "bg-[#3B6DFF] text-white"
                      : "text-[#949CB0] hover:text-white"
                  }`}
                >
                  {ex.languageLabel}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={example.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="space-y-4"
            >
              <div className="rounded-xl border border-white/8 bg-[#0E1320] p-4">
                <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B93FF]">
                  <span>System Instruction · {example.scriptLabel}</span>
                  <span>Target</span>
                </div>
                <p className="indic-text text-base text-[#F3F1EC] md:text-[17px]">
                  {example.instructionText}
                </p>
                <p className="mt-1.5 text-xs text-[#8E96AA]">
                  {example.instructionEnglish}
                </p>
              </div>

              <div className="rounded-xl border border-white/8 bg-[#0E1320] p-4">
                <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#A295FF]">
                  <span>Patient Teach-Back Reply</span>
                  <span>Observed</span>
                </div>
                <p className="indic-text text-base text-[#F3F1EC] md:text-[17px]">
                  {example.patientReplyText}
                </p>
                <p className="mt-1.5 text-xs text-[#8E96AA]">
                  {example.patientReplyEnglish}
                </p>
              </div>

              {/* Outcome verdict */}
              <div
                className={`flex items-start gap-3 rounded-xl border p-4 ${
                  example.outcome === "PASS"
                    ? "border-[#1F9D76]/35 bg-[#1F9D76]/10"
                    : "border-[#D48C2D]/35 bg-[#D48C2D]/10"
                }`}
              >
                {example.outcome === "PASS" ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#4CE0B0]" />
                ) : (
                  <RotateCcw className="mt-0.5 h-5 w-5 shrink-0 text-[#F0B35C]" />
                )}
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F3F1EC]">
                    ClariCheck Decision:{" "}
                    <span
                      className={
                        example.outcome === "PASS"
                          ? "text-[#4CE0B0]"
                          : "text-[#F0B35C]"
                      }
                    >
                      {example.outcome}
                    </span>
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#CBD2E2]">
                    {example.outcomeNote}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 6 Medication Slot Grounding Matrix */}
        <div className="rounded-2xl border border-white/10 bg-[#080B14] p-6 lg:col-span-6">
          <div className="mb-5 flex items-center justify-between">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#949CB0]">
              Six Grounded Medication Slots
            </p>
            <span className="font-mono text-[10px] text-[#6B93FF]">
              {example.languageLabel} Parse
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {example.slots.map((slot) => (
              <div
                key={slot.key}
                className={`rounded-xl border p-3.5 transition ${
                  slot.status === "mismatch"
                    ? "border-[#D14C5F]/45 bg-[#D14C5F]/10"
                    : slot.status === "fallback"
                    ? "border-[#7C6CF0]/45 bg-[#7C6CF0]/10"
                    : "border-white/10 bg-[#0E1320]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F3F1EC]">
                    {slot.key}
                  </span>
                  {slot.status === "mismatch" ? (
                    <span className="inline-flex items-center gap-1 font-mono text-[9px] uppercase text-[#F48A99]">
                      <AlertTriangle className="h-3 w-3" /> Mismatch
                    </span>
                  ) : slot.status === "fallback" ? (
                    <span className="font-mono text-[9px] uppercase text-[#B3A8FF]">
                      Fallback OK
                    </span>
                  ) : (
                    <span className="font-mono text-[9px] uppercase text-[#4CE0B0]">
                      Grounded
                    </span>
                  )}
                </div>
                <p className="mt-2 text-xs text-[#949CB0]">
                  Exp: <span className="text-[#DCE2F0]">{slot.expected}</span>
                </p>
                <p className="indic-text mt-0.5 text-xs text-[#949CB0]">
                  Got:{" "}
                  <span
                    className={
                      slot.status === "mismatch"
                        ? "text-[#F8AEB8]"
                        : "text-[#DCE2F0]"
                    }
                  >
                    {slot.extracted}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Evaluation Results — Clearly Distinguished: Scale vs. Safety/Error Metrics */}
      <div className="relative z-10 mt-10 border-t border-white/10 pt-9">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#6B93FF]">
            Evaluation Scale · AMRIT 2026 Paper
          </p>
          <p className="text-xs text-[#8E96AA]">
            Distinguishing corpus scale metrics from P4 + slot-based error rates
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {CLARIMED_DATA.scaleMetrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-white/10 bg-white/[0.025] p-4"
            >
              <p className="tnum text-2xl font-semibold tracking-[-0.03em] text-[#F3F1EC] md:text-3xl">
                {m.value}
              </p>
              <p className="mt-1 text-xs font-medium text-[#CFD6E6]">
                {m.label}
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-[#858DA3]">
                {m.note}
              </p>
            </div>
          ))}
        </div>

        {/* Distinct Safety & Error Rate Panel */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {CLARIMED_DATA.safetyMetrics.map((metric) => {
            const tone = toneClasses[metric.tone];
            const widthPct = Math.min(100, (metric.value / metric.maxScale) * 100);
            return (
              <div
                key={metric.id}
                className={`rounded-2xl border p-5 ${tone.bg}`}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E6ECF8]">
                    {metric.label}
                  </p>
                  <span className={`tnum text-2xl font-semibold ${tone.text}`}>
                    {metric.display}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#9EA7BD]">
                  {metric.config}
                </p>
                <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full ${tone.bar}`}
                    style={{ width: `${Math.max(4, widthPct)}%` }}
                  />
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#CBD2E2]">
                  {metric.meaning}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
}
