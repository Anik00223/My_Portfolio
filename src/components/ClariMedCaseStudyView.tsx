"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Mic2, ShieldCheck } from "lucide-react";
import { CLARIMED_DATA, SITE_PROFILE } from "@/data/portfolio";
import { ClariMedShowcase } from "./ClariMedShowcase";

export function ClariMedCaseStudyView() {
  return (
    <main className="min-h-screen bg-[#07090F] grid-obsidian text-[#F3F1EC]">
      <div className="mx-auto max-w-[1320px] px-6 pt-12 pb-24 md:px-12 md:pt-16">
        <Link
          href="/#research"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8CDD9] transition hover:border-[#3B6DFF] hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        {/* Hero Title */}
        <header className="mb-14 border-b border-white/10 pb-12">
          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7C6CF0]/45 bg-[#7C6CF0]/12 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#C2B8FF]">
              <Mic2 className="h-3.5 w-3.5" />
              {CLARIMED_DATA.presentationType} · {CLARIMED_DATA.venueShort}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#949CB0]">
              {CLARIMED_DATA.venueMeta}
            </span>
          </div>

          <h1 className="max-w-5xl text-[clamp(2.2rem,5vw,4.6rem)] font-medium leading-[1.04] tracking-[-0.04em]">
            ClariMed{" "}
            <span className="editorial-italic font-normal text-[#DCE5FF]">
              AI
            </span>
            : Case Study
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#CFD6E6] md:text-xl">
            {CLARIMED_DATA.fullTitle}
          </p>
        </header>

        {/* Problem Framing & 6-Slot Schema */}
        <section className="mb-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-white/10 bg-[#0C101A] p-7 lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#6B93FF]">
              Research Context
            </p>
            <h2 className="mt-3 text-2xl font-medium tracking-[-0.025em]">
              Why slot-grounded teach-back?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1AABF]">
              Delivering medication instructions is only half of safe
              communication—patients also need a reliable way to confirm how
              they understood them. ClariMed AI evaluates multilingual
              teach-back responses in Assamese and Bengali by anchoring checks
              on six explicit prescription fields rather than relying solely on
              unstructured similarity matching.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#A1AABF]">
              Under realistic phrasing drift, approximately{" "}
              <strong className="text-[#F3F1EC]">67%</strong> of evaluated
              patient replies used wording unseen during development—making
              contradiction detection and conservative fallback verification
              essential for safety-sensitive decisions.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0C101A] p-7 lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#6B93FF]">
              Six Medication Instruction Fields
            </p>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CLARIMED_DATA.slots.map((slot, idx) => (
                <div
                  key={slot.name}
                  className="rounded-2xl border border-white/8 bg-[#080B12] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[#F3F1EC]">
                      {slot.name}
                    </span>
                    <span className="font-mono text-[10px] text-[#6B93FF]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#949CB0]">
                    {slot.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reuse Full Interactive ClariCheck Showcase */}
        <section className="mb-14">
          <ClariMedShowcase isCaseStudyPage />
        </section>

        {/* Safety Trade-off Explanation & AMRIT 2026 Podium Photo */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-white/10 bg-[#0C101A] p-7 lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#4CE0B0]">
              <ShieldCheck className="h-4 w-4" />
              <span>Interpreting the Evaluation Metrics</span>
            </div>
            <h2 className="mt-3 text-2xl font-medium tracking-[-0.025em]">
              Safety vs. escalation trade-offs
            </h2>
            <ul className="mt-5 space-y-4 text-sm leading-relaxed text-[#AEB6CA]">
              <li className="flex gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4CE0B0]" />
                <span>
                  <strong className="text-[#F3F1EC]">
                    0.7% False Acceptance Rate (P4 + Slot-Based Verification):
                  </strong>{" "}
                  Indicates how rarely an incorrect or contradicted patient
                  understanding passed unflagged.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F0B35C]" />
                <span>
                  <strong className="text-[#F3F1EC]">
                    14.8% False Escalation Rate:
                  </strong>{" "}
                  Reflects conservative routing—valid replies routed to referral
                  rather than risking an unsafe pass.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7EA2FF]" />
                <span>
                  <strong className="text-[#F3F1EC]">
                    6.75% False Block Rate:
                  </strong>{" "}
                  Correct patient responses held back on the initial decision
                  boundary, separate from escalation rate.
                </span>
              </li>
            </ul>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0C101A] p-4 lg:col-span-5">
            <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-2xl">
              <Image
                src={SITE_PROFILE.amritPhotoPath}
                alt="Anik Das presenting ClariMed AI at AMRIT 2026"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
            <p className="mt-3 px-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9DA6BC]">
              AMRIT 2026 · Oral Presentation · Assam University, Silchar
            </p>
          </div>
        </section>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-[#C8CDD9] transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Return to all projects
          </Link>
          <Link
            href="/#contact"
            className="rounded-full bg-[#3B6DFF] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#4D7BFF]"
          >
            Discuss this research
          </Link>
        </div>
      </div>
    </main>
  );
}
