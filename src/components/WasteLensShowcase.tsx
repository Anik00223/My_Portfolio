"use client";

import { useState } from "react";
import { CheckCircle2, Leaf, ScanLine, ShieldAlert } from "lucide-react";

const WASTE_CLASSES = ["Class 01", "Class 02", "Class 03", "Class 04"];

export function WasteLensShowcase() {
  const [sampleMode, setSampleMode] = useState<"supported" | "ood">("supported");

  return (
    <article
      id="project-wastelens-ai"
      className="relative overflow-hidden rounded-[28px] border border-[#111318]/12 bg-[#ECE8DD] p-6 text-[#111318] md:p-10"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left: Editorial Copy */}
        <div className="space-y-5 lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[11px] tracking-[0.18em] text-[#1F7A5D]">
              PROJECT 03
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1F7A5D]/35 bg-[#1F9D76]/12 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#14654B]">
              <Leaf className="h-3 w-3" />
              Completed Prototype · 2026
            </span>
          </div>

          <h3 className="text-[clamp(2rem,3.6vw,3rem)] font-medium tracking-[-0.035em]">
            WasteLens{" "}
            <span className="editorial-italic font-normal text-[#1F7A5D]">
              AI
            </span>
          </h3>

          <p className="text-sm leading-relaxed text-[#434957] md:text-[15px]">
            A four-class waste image-classification application and
            sustainability concept built with MobileNetV2 transfer learning in
            TensorFlow. Rather than forcing every unfamiliar image into a
            supported label, it integrates an out-of-distribution (OOD)
            rejection gate and runs browser-based inference via TensorFlow.js.
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {[
              "Python",
              "TensorFlow",
              "TensorFlow.js",
              "MobileNetV2",
              "OOD Rejection",
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#111318]/15 bg-white/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#282D38]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Interactive OOD Rejection Gate Architectural Walkthrough */}
        <div className="rounded-2xl border border-[#111318]/12 bg-[#11161F] p-5 text-[#F3F1EC] shadow-[0_28px_60px_-28px_rgba(17,19,24,0.45)] md:p-6 lg:col-span-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#94D5BF]">
              <ScanLine className="h-3.5 w-3.5" />
              <span>TensorFlow.js Inference Pipeline Walkthrough</span>
            </div>

            <div className="inline-flex rounded-full border border-white/12 bg-white/[0.04] p-1">
              <button
                type="button"
                onClick={() => setSampleMode("supported")}
                className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition ${
                  sampleMode === "supported"
                    ? "bg-[#1F9D76] text-white"
                    : "text-[#A0A8BC] hover:text-white"
                }`}
              >
                Supported Input
              </button>
              <button
                type="button"
                onClick={() => setSampleMode("ood")}
                className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition ${
                  sampleMode === "ood"
                    ? "bg-[#D48C2D] text-[#0B0E14]"
                    : "text-[#A0A8BC] hover:text-white"
                }`}
              >
                Unfamiliar (OOD)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Step 1: Browser Capture */}
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0A0E16] p-4">
              <div className="animate-scanline pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#1F9D76]/0 via-[#1F9D76]/20 to-transparent" />
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#8E96AA]">
                01 · Input Frame
              </p>
              <p className="mt-3 text-sm font-medium text-[#F3F1EC]">
                {sampleMode === "supported"
                  ? "Supported Waste Sample"
                  : "Unfamiliar Object"}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#949CB0]">
                {sampleMode === "supported"
                  ? "Processed client-side inside the browser via TensorFlow.js."
                  : "Outside the 4 supported training categories."}
              </p>
            </div>

            {/* Step 2: MobileNetV2 + OOD Gate */}
            <div className="rounded-xl border border-white/10 bg-[#0A0E16] p-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#8E96AA]">
                02 · Backbone + Gate
              </p>
              <p className="mt-3 text-sm font-medium text-[#F3F1EC]">
                MobileNetV2 Transfer
              </p>
              <div className="mt-3 grid grid-cols-2 gap-1.5">
                {WASTE_CLASSES.map((c) => (
                  <div
                    key={c}
                    className={`rounded border px-2 py-1 text-center font-mono text-[9px] ${
                      sampleMode === "supported"
                        ? "border-[#1F9D76]/35 bg-[#1F9D76]/10 text-[#9BE3CC]"
                        : "border-white/10 bg-white/[0.02] text-[#767F95]"
                    }`}
                  >
                    {c}
                  </div>
                ))}
              </div>
            </div>

            {/* Step 3: Output Verdict */}
            <div
              className={`rounded-xl border p-4 transition-colors ${
                sampleMode === "supported"
                  ? "border-[#1F9D76]/45 bg-[#1F9D76]/12"
                  : "border-[#D48C2D]/50 bg-[#D48C2D]/12"
              }`}
            >
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#DCE2F0]">
                03 · Decision
              </p>
              <div className="mt-3 flex items-center gap-2">
                {sampleMode === "supported" ? (
                  <CheckCircle2 className="h-5 w-5 text-[#4CE0B0]" />
                ) : (
                  <ShieldAlert className="h-5 w-5 text-[#F0B35C]" />
                )}
                <p className="text-sm font-medium text-[#F3F1EC]">
                  {sampleMode === "supported"
                    ? "Class Prediction"
                    : "OOD Flagged"}
                </p>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#CFD6E6]">
                {sampleMode === "supported"
                  ? "Returns one of the four trained waste categories directly in the browser."
                  : "Rejects unfamiliar input rather than forcing an unreliable prediction."}
              </p>
            </div>
          </div>

          <p className="mt-4 font-mono text-[10px] tracking-[0.12em] text-[#838CA3]">
            Note: Architectural walkthrough only — no unverified accuracy or latency metrics displayed.
          </p>
        </div>
      </div>
    </article>
  );
}
