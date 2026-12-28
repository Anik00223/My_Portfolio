"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock } from "lucide-react";
import { TIMELINE_ITEMS } from "@/data/portfolio";

const SPARKS = [
  { left: "12%", top: "24%", delay: "0s" },
  { left: "26%", top: "68%", delay: "1.2s" },
  { left: "44%", top: "38%", delay: "0.6s" },
  { left: "62%", top: "76%", delay: "2s" },
  { left: "80%", top: "28%", delay: "1.5s" },
  { left: "18%", top: "82%", delay: "2.6s" },
];

/**
 * Exact reference "Let's go back in time." split-column timeline.
 * Left column stays sticky showing the active giant rolling year, date range,
 * and `01 / 07` progress indicator as you scroll through Anik's real journey.
 */
export function TimelineStory() {
  const [activeIdx, setActiveIdx] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Present newest first (matching video 2026 -> 2025 -> 2024!)
  const ordered = [...TIMELINE_ITEMS].reverse();

  useEffect(() => {
    const pickActive = () => {
      const anchorY = window.innerHeight * 0.42;
      let bestIdx = 0;
      let bestDist = Infinity;

      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height * 0.35;
        const dist = Math.abs(center - anchorY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      const last = itemRefs.current[ordered.length - 1];
      if (last && last.getBoundingClientRect().top < window.innerHeight * 0.72) {
        bestIdx = ordered.length - 1;
      }

      setActiveIdx(bestIdx);
    };

    window.addEventListener("scroll", pickActive, { passive: true });
    pickActive();
    return () => window.removeEventListener("scroll", pickActive);
  }, [ordered.length]);

  const current = ordered[activeIdx] || ordered[0];
  const displayYear = current.year.slice(0, 4);
  const progressPct = ((activeIdx + 1) / ordered.length) * 100;

  return (
    <section
      id="story"
      className="relative bg-gradient-to-b from-[#1A1C17] via-[#262318] to-[#1D1C17] py-28 text-[#F4F3EE] md:py-36"
    >
      {/* Subtle floating warm dust sparks matching reference glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[18%] top-[28%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(212,163,68,0.18),transparent_68%)] blur-3xl" />
        {SPARKS.map((sp, i) => (
          <span
            key={i}
            className="animate-spark absolute h-1 w-1 rounded-full bg-[#F3DC9F]"
            style={{ left: sp.left, top: sp.top, animationDelay: sp.delay }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 gap-16 px-6 md:px-12 lg:grid-cols-12 lg:gap-12">
        {/* LEFT STICKY YEAR ANCHOR (exact video composition!) */}
        <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <div className="mb-4 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4B16A]" />
            <span className="text-xs font-medium text-[#C8C3B2]">My story</span>
          </div>

          <h2 className="text-[clamp(2rem,3.8vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#F4F3EE]">
            Let&apos;s go back in time.
          </h2>

          {/* Giant animated rolling year */}
          <div className="mt-5 h-[clamp(4.4rem,9.5vw,7.8rem)] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={displayYear}
                initial={{ y: 38, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -38, opacity: 0 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="tnum text-[clamp(4.2rem,9vw,7.4rem)] font-semibold leading-none tracking-[-0.05em] text-[#F4F3EE]"
              >
                {displayYear}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#D8D3C2]">
            {current.year} · {current.phase}
          </p>

          {/* Progress counter matching video `01 / 07` */}
          <div className="mt-6 flex items-center gap-3">
            <Clock className="h-3.5 w-3.5 text-[#D4B16A]" />
            <span className="tnum font-mono text-[11px] text-[#E6E2D5]">
              {String(activeIdx + 1).padStart(2, "0")} /{" "}
              {String(ordered.length).padStart(2, "0")}
            </span>
            <div className="h-[1.5px] w-36 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full bg-[#D4B16A] transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <p className="mt-8 max-w-sm text-xs leading-relaxed text-[#B8B3A4]">
            Curiosity got me started. Building keeps me going. — B.Tech CSE
            (AI &amp; ML), Assam Down Town University (2024 – 2028).
          </p>
        </div>

        {/* RIGHT SCROLLING ENTRIES */}
        <div className="border-l border-white/15 pl-6 md:pl-10 lg:col-span-7">
          <div className="divide-y divide-white/[0.1]">
            {ordered.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={`${item.year}-${item.title}`}
                  data-index={idx}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  className={`relative py-10 transition-opacity duration-500 first:pt-2 last:pb-6 ${
                    isActive ? "opacity-100" : "opacity-55 hover:opacity-85"
                  }`}
                >
                  {/* Tiny timeline dot on spine */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[29px] top-12 h-2.5 w-2.5 rounded-full border transition-all duration-300 md:-left-[45px] ${
                      isActive
                        ? "scale-125 border-[#D4B16A] bg-[#D4B16A] shadow-[0_0_16px_rgba(212,177,106,0.85)]"
                        : "border-white/35 bg-[#201E17]"
                    }`}
                  />

                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4B16A]">
                    {item.year}
                  </p>
                  <h3 className="mt-2 text-2xl font-medium tracking-[-0.025em] text-[#F4F3EE] md:text-[28px]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#BDB8A8]">
                    {item.org}
                  </p>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#DCD8CB]">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
