"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function Preloader() {
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("ad_intro_seen");
    if (reduced || seen) return;

    sessionStorage.setItem("ad_intro_seen", "1");
    let frame = 0;
    const rafStart = requestAnimationFrame(() => setShow(true));
    const started = performance.now();
    const duration = 920;

    const step = (now: number) => {
      const pct = Math.min(100, Math.round(((now - started) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        frame = requestAnimationFrame(step);
      } else {
        setTimeout(() => setShow(false), 180);
      }
    };
    frame = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafStart);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ y: "-100%", transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#07090F] px-6 py-8 md:px-12"
          role="dialog"
          aria-label="Portfolio introduction"
        >
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-[#949CB0]">
            <span>Anik Das · Portfolio</span>
            <button
              type="button"
              onClick={() => setShow(false)}
              className="rounded-full border border-white/15 px-3 py-1 text-[10px] text-[#F3F1EC] transition hover:border-[#3B6DFF] hover:text-[#6B93FF]"
            >
              Skip
            </button>
          </div>

          <div className="flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex items-baseline gap-3"
            >
              <span className="text-6xl font-semibold tracking-[-0.06em] text-[#F3F1EC] md:text-8xl">
                AD
              </span>
              <span className="editorial-italic text-5xl text-[#3B6DFF] md:text-7xl">
                .
              </span>
            </motion.div>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.26em] text-[#949CB0]">
              Research · Intelligence · Engineering
            </p>
          </div>

          <div className="mx-auto w-full max-w-md">
            <div className="mb-2 flex justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#949CB0]">
              <span>Initializing Experience</span>
              <span className="tnum text-[#F3F1EC]">{String(progress).padStart(3, "0")}%</span>
            </div>
            <div className="h-[1px] w-full overflow-hidden bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-[#3B6DFF] to-[#7C6CF0] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
