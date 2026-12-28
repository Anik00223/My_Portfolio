"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Calendar,
  Flame,
  Maximize2,
  Mic2,
  Users,
  X,
} from "lucide-react";
import {
  CLARIMED_DATA,
  RESEARCH_HIGHLIGHTS,
  SITE_PROFILE,
} from "@/data/portfolio";

export function ResearchCompactBand() {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <section
      id="research"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#161A1D] py-24 text-[#F4F3EE] md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#D4B16A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4B16A]" />
              Research, Leadership &amp; Milestones
            </p>
            <h2 className="text-[clamp(2rem,4.4vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.04em]">
              Beyond Building. Exploring. Researching. Creating.
            </h2>
          </div>

          <Link
            href="/projects/clarimed-ai"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/18 bg-white/[0.04] px-5 py-2.5 text-xs font-medium text-[#F4F3EE] transition hover:border-[#D4B16A] hover:bg-[#D4B16A] hover:text-[#14171A] lg:self-end"
          >
            <span>Open ClariMed AI Case Study</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Main Card: AMRIT 2026 Podium Photo + Key Research Highlights */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-6 rounded-[26px] border border-white/10 bg-[#1B2024] p-5 md:grid-cols-12 md:p-6 lg:col-span-8">
            <div className="md:col-span-5">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                data-cursor="Zoom"
                className="group relative block aspect-[4/4.6] w-full overflow-hidden rounded-2xl border border-white/10"
                aria-label="Enlarge AMRIT 2026 podium presentation photograph"
              >
                <Image
                  src={SITE_PROFILE.amritPhotoPath}
                  alt="Anik Das presenting ClariMed AI at AMRIT 2026, Assam University, Silchar"
                  fill
                  sizes="(max-width: 768px) 100vw, 320px"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                />
                <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/55 backdrop-blur-md">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
                <p className="absolute bottom-3 left-3 right-3 text-left font-mono text-[9px] uppercase tracking-[0.16em] text-[#E6E4DD]">
                  AMRIT 2026 · Oral Presentation
                </p>
              </button>
            </div>

            <div className="flex flex-col justify-between gap-5 md:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4B16A]/45 bg-[#D4B16A]/12 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#F1D592]">
                    <Mic2 className="h-3 w-3" /> Accepted Oral Presentation
                  </span>
                  <span className="font-mono text-[10px] text-[#969FA8]">
                    23–24 Dec 2026 · Silchar
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-medium leading-snug tracking-[-0.02em] md:text-2xl">
                  {CLARIMED_DATA.fullTitle}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#A3ABB6] md:text-[13.5px]">
                  Evaluates Assamese and Bengali medication teach-back across 6
                  slots (Drug, Dose, Frequency, Duration, Route, Food) using the
                  6-stage ClariCheck verification pipeline.
                </p>
              </div>

              {/* Compact Exact Metrics Row */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[
                  { v: "300", l: "Scenarios" },
                  { v: "9,108", l: "Replies" },
                  { v: "0.7%", l: "False Accept" },
                  { v: "14.8%", l: "False Escal." },
                ].map((m) => (
                  <div
                    key={m.l}
                    className="rounded-xl border border-white/10 bg-[#14181B] px-3 py-2.5"
                  >
                    <p className="tnum text-lg font-semibold text-[#F4F3EE]">
                      {m.v}
                    </p>
                    <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#8E96A0]">
                      {m.l}
                    </p>
                  </div>
                ))}
              </div>
              <p className="font-mono text-[9.5px] text-[#858D98]">
                33 tracks across 4 routes · Nearly 8,000 renderings · ~67% unseen wording · 6.75% false block rate
              </p>
            </div>
          </div>

          {/* Right Column: Leadership + Awards + Streak */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className="rounded-[24px] border border-white/10 bg-[#1B2024] p-5">
              <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#D4B16A]">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5" /> Leadership
                </span>
                <span className="inline-flex items-center gap-1 text-[#9DA5AE]">
                  <Calendar className="h-3 w-3" /> Jul–Oct 2026
                </span>
              </div>
              <h3 className="mt-2.5 text-base font-medium leading-snug">
                {RESEARCH_HIGHLIGHTS.leadership.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A3ABB6]">
                Organized 3 sessions/month across Jul–Oct 2026 (12 total) on
                practical uses of Gemini and generative AI.
              </p>
              <div className="mt-3.5 grid grid-cols-4 gap-1.5">
                {RESEARCH_HIGHLIGHTS.leadership.months.map((m) => (
                  <div
                    key={m.month}
                    className="rounded-lg bg-[#14181B] px-2 py-1.5 text-center"
                  >
                    <p className="font-mono text-[8.5px] text-[#8E96A0]">
                      {m.month.slice(0, 3)}
                    </p>
                    <p className="tnum text-xs font-semibold text-[#D4B16A]">3</p>
                  </div>
                ))}
              </div>
            </div>

            {RESEARCH_HIGHLIGHTS.recognition.map((r, idx) => (
              <div
                key={r.title}
                className="flex items-start gap-3 rounded-[20px] border border-white/10 bg-[#1B2024] p-4"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#14181B]">
                  {idx === 2 ? (
                    <Flame className="h-4 w-4 text-[#D47126]" />
                  ) : (
                    <Award className="h-4 w-4 text-[#D4B16A]" />
                  )}
                </div>
                <div>
                  <p className="text-xs font-medium text-[#F4F3EE]">{r.title}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#969FA8]">
                    {r.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[115] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="AMRIT 2026 podium presentation enlarged"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#15191D]"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close photograph"
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative aspect-[4/4.5] max-h-[82vh] w-full">
                <Image
                  src={SITE_PROFILE.amritPhotoPath}
                  alt="Anik Das presenting at AMRIT 2026"
                  fill
                  className="object-contain"
                />
              </div>
              <p className="border-t border-white/10 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9EA6B0]">
                AMRIT 2026 · Bipin Pal Auditorium, Assam University, Silchar · 23–24 Dec 2026
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
