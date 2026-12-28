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

export function ResearchSection() {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <section
      id="research"
      className="relative overflow-hidden bg-[#07090F] grid-obsidian py-28 text-[#F3F1EC] md:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(124,108,240,0.16),transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Heading */}
        <div className="mb-16 max-w-4xl">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.24em] text-[#9E93FF]">
            03 · Research, Leadership &amp; Milestones
          </p>
          <h2 className="text-[clamp(2.3rem,5vw,4.6rem)] font-medium leading-[1.03] tracking-[-0.04em]">
            Beyond Building.{" "}
            <span className="editorial-italic font-normal text-[#DCE5FF]">
              Exploring.
            </span>{" "}
            Researching. Creating.
          </h2>
        </div>

        {/* AMRIT 2026 Conference Feature */}
        <div className="frame-glow grid grid-cols-1 gap-8 rounded-[28px] bg-[#0C101A] p-6 md:p-10 lg:grid-cols-12 lg:items-center">
          {/* Conference Podium Photo (real asset!) */}
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              data-cursor="Zoom"
              className="group relative block aspect-[4/4.8] w-full overflow-hidden rounded-2xl border border-white/12 text-left"
              aria-label="Enlarge AMRIT 2026 podium presentation photograph"
            >
              <Image
                src={SITE_PROFILE.amritPhotoPath}
                alt="Anik Das presenting ClariMed AI at the podium during AMRIT 2026 at Assam University, Silchar"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#07090F]/85 via-transparent to-transparent"
              />
              <div className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#07090F]/65 text-white backdrop-blur-md transition group-hover:border-[#3B6DFF] group-hover:bg-[#3B6DFF]">
                <Maximize2 className="h-4 w-4" />
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#9EB8FF]">
                  AMRIT 2026 · Podium Presentation
                </p>
                <p className="mt-1 text-sm font-medium text-[#F3F1EC]">
                  Bipin Pal Auditorium, Assam University, Silchar
                </p>
              </div>
            </button>
          </div>

          {/* Paper Preview Card */}
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7C6CF0]/45 bg-[#7C6CF0]/14 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#C2B8FF]">
                <Mic2 className="h-3.5 w-3.5" />
                {CLARIMED_DATA.presentationType}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#949CB0]">
                23–24 Dec 2026
              </span>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B93FF]">
                {CLARIMED_DATA.venueFull}
              </p>
              <h3 className="mt-3 text-2xl font-medium leading-snug tracking-[-0.025em] text-[#F3F1EC] md:text-3xl">
                {CLARIMED_DATA.fullTitle}
              </h3>
            </div>

            {/* Archival mini paper sheet preview */}
            <div className="rounded-2xl border border-white/10 bg-[#F4F1EA] p-6 text-[#111318] shadow-xl">
              <div className="flex items-center justify-between border-b border-[#111318]/12 pb-3 font-mono text-[9px] uppercase tracking-[0.18em] text-[#565C6B]">
                <span>Paper Abstract Snapshot · Preview</span>
                <span>AMRIT 2026 Proceedings Track</span>
              </div>
              <p className="mt-3.5 text-sm leading-relaxed text-[#2C313D]">
                Explores slot-grounded teach-back verification for Assamese and
                Bengali medication understanding across six instruction fields
                (Drug, Dose, Frequency, Duration, Route, Food). Evaluated over
                300 prescribed scenarios, 33 tracks across four routes, and
                9,108 patient replies—reaching a <strong>0.7%</strong> false
                acceptance rate under P4 + slot-based verification (with 14.8%
                false escalation and 6.75% false block rates).
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#111318]/12 pt-3">
                <span className="font-mono text-[10px] text-[#565C6B]">
                  Author / Presenter: Anik Das
                </span>
                <Link
                  href="/projects/clarimed-ai"
                  className="inline-flex items-center gap-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#2B55CC] transition hover:text-[#111318]"
                >
                  Open Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Google Gemini Student Sessions + Recognition */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Leadership Card */}
          <div className="rounded-[24px] border border-white/12 bg-[#0C101A] p-6 md:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B93FF]">
                <Users className="h-4 w-4" />
                <span>Leadership &amp; Community</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-0.5 font-mono text-[10px] text-[#C8CDD9]">
                <Calendar className="h-3 w-3" />
                {RESEARCH_HIGHLIGHTS.leadership.period}
              </span>
            </div>

            <h3 className="mt-4 text-2xl font-medium tracking-[-0.03em] md:text-[26px]">
              {RESEARCH_HIGHLIGHTS.leadership.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#9DA6BC]">
              {RESEARCH_HIGHLIGHTS.leadership.summary}
            </p>

            {/* 4-month 12-session cadence visual */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {RESEARCH_HIGHLIGHTS.leadership.months.map((m) => (
                <div
                  key={m.month}
                  className="rounded-xl border border-white/10 bg-[#080B12] p-3.5"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#949CB0]">
                    {m.month}
                  </p>
                  <div className="mt-3 flex gap-1.5">
                    {Array.from({ length: m.sessions }).map((_, idx) => (
                      <span
                        key={idx}
                        className="h-2.5 flex-1 rounded-sm bg-gradient-to-r from-[#3B6DFF] to-[#7C6CF0]"
                        title={`Session ${idx + 1}`}
                      />
                    ))}
                  </div>
                  <p className="mt-2.5 tnum text-xs font-medium text-[#F3F1EC]">
                    {m.sessions} sessions
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8FAEFF]">
              Total: 12 Student Learning Sessions on Practical Gemini &amp; Generative AI
            </p>
          </div>

          {/* Achievements & Coding Milestone */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {RESEARCH_HIGHLIGHTS.recognition.map((item, idx) => (
              <div
                key={item.title}
                className="flex flex-1 items-start gap-4 rounded-[20px] border border-white/12 bg-[#0C101A] p-5 transition hover:border-white/25"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#3B6DFF]/35 bg-[#3B6DFF]/12 text-[#8FB0FF]">
                  {idx === 2 ? (
                    <Flame className="h-5 w-5 text-[#F0B35C]" />
                  ) : (
                    <Award className="h-5 w-5" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-medium text-[#F3F1EC] md:text-[15px]">
                      {item.title}
                    </h4>
                    <span className="rounded-full border border-white/12 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#B8C4DF]">
                      {item.badge}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#949CB0]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Strip (strictly from resume) */}
        <div className="mt-8 rounded-[24px] border border-white/10 bg-[#0A0E17] p-6 md:p-8">
          <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#949CB0]">
            Certifications &amp; Professional Training
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RESEARCH_HIGHLIGHTS.certifications.map((cert) => (
              <div
                key={cert.title}
                className="border-l border-[#3B6DFF]/45 pl-4"
              >
                <p className="text-sm font-medium text-[#F3F1EC]">
                  {cert.title}
                </p>
                <p className="mt-1 text-xs text-[#9DA6BC]">{cert.issuer}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B93FF]">
                  {cert.period}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Photo Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="AMRIT 2026 podium presentation photograph enlarged"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#0C101A]"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close image preview"
                className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white hover:bg-[#3B6DFF]"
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
              <p className="border-t border-white/10 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9DA6BC]">
                AMRIT 2026 · 4th International Conference · Assam University, Silchar · 23–24 Dec 2026
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
