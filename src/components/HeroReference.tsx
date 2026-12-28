"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, Download } from "lucide-react";
import { SITE_PROFILE } from "@/data/portfolio";
import { smoothScrollTo } from "./Providers";

interface HeroReferenceProps {
  theme: "day" | "night";
  onOpenAbilityCard: () => void;
}

const ROLES = [
  { label: "AI/ML Developer", article: "an" },
  { label: "AI Researcher", article: "an" },
  { label: "Software Developer", article: "a" },
  { label: "Creative Technologist", article: "a" },
];

const SPIRAL_RINGS = 13;

export function HeroReference({
  theme,
  onOpenAbilityCard,
}: HeroReferenceProps) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [portraitHover, setPortraitHover] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIdx((i) => (i + 1) % ROLES.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  const isDay = theme === "day";
  const current = ROLES[roleIdx];

  return (
    <section
      id="top"
      className={`relative flex min-h-screen w-full flex-col justify-between pt-14 transition-colors duration-700 ${
        isDay
          ? "bg-[#F1EEE5] text-[#28332D]"
          : "bg-[#15191D] text-[#F4F3EE]"
      }`}
    >
      {/* Subtle architectural daylight / night glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          isDay
            ? "daylight-breathe bg-[radial-gradient(ellipse_at_76%_34%,rgba(182,155,116,0.22)_0%,rgba(137,151,129,0.14)_36%,transparent_66%)]"
            : "bg-[radial-gradient(circle_at_76%_42%,rgba(62,76,94,0.28),transparent_58%)]"
        }`}
      />

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-12 px-6 py-12 md:px-12 lg:grid-cols-12 lg:gap-8 lg:py-8">
        {/* LEFT COLUMN — Greeting + Spiral Flip-Calendar Role Deck + Reference Pills */}
        <div className="flex flex-col items-start lg:col-span-7">
          <div className="mb-5 flex items-center gap-2.5">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isDay ? "bg-[#536B58]" : "bg-[#D4B16A]"
              }`}
            />
            <span
              className={`text-[12px] font-medium tracking-[-0.01em] ${
                isDay ? "text-[#666D63]" : "text-[#A7AEB8]"
              }`}
            >
              AI/ML Developer &amp; Researcher · AMRIT 2026
            </span>
          </div>

          <h1 className="text-[clamp(2.75rem,5.4vw,4.9rem)] font-medium leading-[1.03] tracking-[-0.045em]">
            Hi, I&apos;m Anik.
            <span
              className={`mt-1 block font-normal transition-colors duration-700 ${
                isDay ? "text-[#666D63]" : "text-[#7A818C]"
              }`}
            >
              I am {current.article}
            </span>
          </h1>

          {/* SIGNATURE SPIRAL-BOUND DESK FLIP CALENDAR CARD */}
          <div className="mt-4 w-full max-w-[540px]" style={{ perspective: "1300px" }}>
            <button
              type="button"
              onClick={() => setRoleIdx((i) => (i + 1) % ROLES.length)}
              data-cursor="Flip"
              aria-label="Flip role card"
              className="group relative block w-full pt-4 text-left focus-visible:outline-none"
            >
              {/* Metallic Spiral Binding Rings along top edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none relative z-30 -mb-[13px] flex items-center justify-around px-5 sm:px-7"
              >
                {Array.from({ length: SPIRAL_RINGS }).map((_, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <span
                      className={`block h-6 w-2.5 rounded-full border-2 shadow-sm ${
                        isDay
                          ? "border-[#5D626B] bg-gradient-to-b from-[#D9DCE0] via-[#8D939C] to-transparent"
                          : "border-[#9CA3AF] bg-gradient-to-b from-[#F4F3EE] via-[#8A919C] to-transparent"
                      }`}
                    />
                    <span
                      className={`-mt-2 h-2 w-2 rounded-full ${
                        isDay ? "bg-[#2C2F35]" : "bg-[#111518]"
                      }`}
                    />
                  </div>
                ))}
              </div>

              {/* Stacked background paper sheets */}
              <div
                aria-hidden="true"
                className={`absolute inset-x-1.5 bottom-[-6px] top-6 rounded-2xl border ${
                  isDay
                    ? "border-black/10 bg-[#E6E3DC]"
                    : "border-white/10 bg-[#D8D6CF]"
                }`}
              />
              <div
                aria-hidden="true"
                className={`absolute inset-x-3 bottom-[-11px] top-7 rounded-2xl border ${
                  isDay
                    ? "border-black/10 bg-[#DEDAD2]"
                    : "border-white/10 bg-[#CBC8C0]"
                }`}
              />

              {/* Active flipping card */}
              <div
                className={`relative z-20 min-h-[104px] overflow-hidden rounded-2xl border px-6 py-6 shadow-[0_24px_48px_-24px_rgba(40,51,45,0.28)] transition-colors duration-500 sm:min-h-[124px] sm:px-8 sm:py-7 ${
                  isDay
                    ? "border-[#28332D]/12 bg-[#EAE6DA] text-[#28332D]"
                    : "border-white/15 bg-[#F7F6F2] text-[#17191C]"
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.label}
                    initial={{ rotateX: -68, opacity: 0.4, y: -4 }}
                    animate={{ rotateX: 0, opacity: 1, y: 0 }}
                    exit={{ rotateX: 68, opacity: 0.4, y: 4 }}
                    transition={{
                      duration: 0.36,
                      ease: [0.22, 1, 0.36, 1],
                      opacity: { duration: 0.14 },
                    }}
                    style={{ transformOrigin: "top center" }}
                    className="flex items-center justify-between gap-4"
                  >
                    <span className={`text-[clamp(1.65rem,3.6vw,2.85rem)] font-medium leading-none tracking-[-0.035em] ${isDay ? "text-[#28332D]" : "text-[#17191C]"}`}>
                      {current.label}
                    </span>
                  </motion.div>
                </AnimatePresence>

                <span className="tnum absolute bottom-3 right-4 font-mono text-[10px] tracking-[0.14em] text-[#8E929A]">
                  0{roleIdx + 1} / 0{ROLES.length}
                </span>
              </div>
            </button>
          </div>

          <p
            className={`mt-9 max-w-lg text-[15px] leading-relaxed transition-colors duration-700 ${
              isDay ? "text-[#586056]" : "text-[#A7AEB8]"
            }`}
          >
            {SITE_PROFILE.heroLead}
          </p>

          {/* Reference-Style Pill CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => smoothScrollTo("#projects")}
              data-cursor="Enter"
              className={`group inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-sm font-medium transition-all duration-300 active:scale-[0.97] ${
                isDay
                  ? "bg-[#536B58] text-[#F1EEE5] shadow-[0_14px_30px_-14px_rgba(83,107,88,0.65)] hover:bg-[#3F5343]"
                  : "bg-[#F4F3EE] text-[#15191D] hover:bg-[#D47126] hover:text-white"
              }`}
            >
              <span>Explore my work</span>
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 ${
                  isDay
                    ? "bg-[#F1EEE5] text-[#28332D]"
                    : "bg-[#15191D] text-[#F4F3EE]"
                }`}
              >
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>

            <a
              href={SITE_PROFILE.resumePath}
              download="Anik-Das-Resume.pdf"
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition active:scale-[0.97] ${
                isDay
                  ? "border-[#28332D]/20 bg-[#E8E6DC]/60 text-[#28332D] hover:border-[#536B58] hover:bg-[#E8E6DC]"
                  : "border-white/18 text-[#F4F3EE] hover:border-white/45"
              }`}
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download resume</span>
            </a>

            <button
              type="button"
              onClick={() => smoothScrollTo("#contact")}
              className={`text-sm font-medium underline-offset-4 transition hover:underline ${
                isDay ? "text-[#536B58]" : "text-[#B6BDC8]"
              }`}
            >
              Let&apos;s connect
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN — Editorial Portrait + "My ability card" Pill (matches reference!) */}
        <div className="relative flex items-end justify-center lg:col-span-5 lg:justify-end lg:pr-8">
          <div
            onMouseEnter={() => setPortraitHover(true)}
            onMouseLeave={() => setPortraitHover(false)}
            className="relative w-full max-w-[390px] sm:max-w-[420px]"
          >
            {/* Clean Studio Portrait Frame (Day starts grayscale and reveals warm color on hover or in Night mode — exact video cue!) */}
            <div
              className={`relative aspect-[4/4.65] w-full overflow-hidden rounded-[28px] transition-all duration-700 ${
                isDay
                  ? "shadow-[0_32px_70px_-32px_rgba(23,25,28,0.45)] ring-1 ring-black/[0.08]"
                  : "shadow-[0_36px_80px_-28px_rgba(0,0,0,0.85)] ring-1 ring-white/[0.14]"
              }`}
            >
              <Image
                src={SITE_PROFILE.portraitPath}
                alt="Portrait of Anik Das, AI/ML developer and researcher"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 420px"
                className={`object-cover object-top transition-all duration-700 ${
                  isDay && !portraitHover
                    ? "grayscale-[82%] contrast-[1.06]"
                    : "grayscale-0 contrast-[1.03] scale-[1.015]"
                }`}
              />
              {/* Bottom editorial fade into hero ground */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t ${
                  isDay
                    ? "from-[#15181C]/60 via-[#15181C]/15 to-transparent"
                    : "from-[#15191D]/70 via-[#15191D]/20 to-transparent"
                }`}
              />
            </div>

            {/* EXACT REFERENCE "My ability card" dark floating pill on blazer edge */}
            <button
              type="button"
              onClick={onOpenAbilityCard}
              data-cursor="Open"
              className="group absolute bottom-6 left-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#121619]/88 px-4 py-2 text-[11.5px] font-medium text-[#F4F3EE] shadow-xl backdrop-blur-md transition hover:scale-105 hover:border-[#D4B16A] hover:bg-[#1A2026] sm:-left-5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4B16A]" />
              <span>My ability card</span>
            </button>

            {/* Minimal bottom-right status tag */}
            <div className="pointer-events-none absolute bottom-6 right-4 rounded-full border border-white/20 bg-[#121619]/70 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#E6E4DD] backdrop-blur-md">
              ADTU &apos;28
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3-Column Hairline Status Bar (exact reference bottom strip!) */}
      <div
        className={`relative z-10 border-t transition-colors duration-700 ${
          isDay ? "border-[#28332D]/10 text-[#666D63]" : "border-white/10 text-[#8F96A0]"
        }`}
      >
        <div className="mx-auto flex max-w-[1520px] flex-wrap items-center justify-between gap-3 px-6 py-4 font-mono text-[10px] uppercase tracking-[0.18em] md:px-10">
          <span>Open to Research &amp; Engineering Roles</span>
          <span className="hidden sm:inline">Cachar, Assam · India</span>
          <button
            type="button"
            onClick={() => smoothScrollTo("#about")}
            className="inline-flex items-center gap-1.5 transition hover:text-[#D47126]"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3 w-3" />
          </button>
        </div>
      </div>
    </section>
  );
}
