"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Box, Download, Sparkles } from "lucide-react";
import { SITE_PROFILE } from "@/data/portfolio";
import { HeroScene3D } from "./HeroScene3D";
import { smoothScrollTo } from "./Providers";

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [visualMode, setVisualMode] = useState<"neural" | "monogram">("neural");
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % SITE_PROFILE.heroRoles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 7, ry: x * 9 });
  };

  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#07090F] grid-obsidian pt-24 pb-20 md:pt-28 lg:pb-24"
    >
      {/* Subtle architectural ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[680px] w-[680px] rounded-full bg-[radial-gradient(circle,rgba(59,109,255,0.16)_0%,rgba(124,108,240,0.08)_38%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-18%] left-[-8%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(124,108,240,0.12)_0%,transparent_70%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12 lg:gap-8">
        {/* LEFT COLUMN — Editorial typography & CTAs */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.03] px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#3B6DFF] animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C8CDD9]">
              Cachar, Assam · B.Tech AI &amp; ML · AMRIT 2026
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.24em] text-[#949CB0]">
              Hi, I&apos;m {SITE_PROFILE.name}.
            </p>
            <h1 className="text-[clamp(2.85rem,6.3vw,5.9rem)] font-medium leading-[0.98] tracking-[-0.045em] text-[#F3F1EC]">
              I build{" "}
              <span className="editorial-italic font-normal text-[#DCE5FF]">
                intelligent
              </span>
              <br />
              systems &amp; digital
              <br />
              experiences<span className="text-[#3B6DFF]">.</span>
            </h1>
          </motion.div>

          {/* Animated Role Cycle */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16 }}
            className="mt-7 flex items-center gap-4 border-l border-[#3B6DFF]/60 pl-4"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#949CB0]">
              Role
            </span>
            <div className="relative h-8 min-w-[240px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={SITE_PROFILE.heroRoles[roleIndex]}
                  initial={{ y: 22, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -22, opacity: 0 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 flex items-center text-lg font-medium tracking-[-0.02em] text-[#6B93FF] md:text-xl"
                >
                  {SITE_PROFILE.heroRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#A5ADBF] md:text-[17px]"
          >
            {SITE_PROFILE.heroLead}
          </motion.p>

          {/* 3 Sculpted CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34 }}
            className="mt-10 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => smoothScrollTo("#portals")}
              data-cursor="Enter"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#3B6DFF] px-6 py-3.5 text-sm font-medium text-white shadow-[0_14px_38px_-14px_rgba(59,109,255,0.85)] transition hover:bg-[#4D7BFF]"
            >
              <span>Explore My Work</span>
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </button>

            <a
              href={SITE_PROFILE.resumePath}
              download="Anik-Das-Resume.pdf"
              data-cursor="PDF"
              className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.03] px-5 py-3.5 text-sm font-medium text-[#F3F1EC] backdrop-blur-sm transition hover:border-white/40 hover:bg-white/[0.07]"
            >
              <Download className="h-4 w-4 text-[#6B93FF]" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={() => smoothScrollTo("#contact")}
              className="group inline-flex items-center gap-1.5 rounded-full px-4 py-3.5 text-sm font-medium text-[#C8CDD9] transition hover:text-white"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </motion.div>

          {/* Compact factual metadata strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-6"
          >
            <div>
              <p className="tnum text-xl font-semibold text-[#F3F1EC] md:text-2xl">
                AMRIT &apos;26
              </p>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#949CB0]">
                Oral Presenter
              </p>
            </div>
            <div>
              <p className="tnum text-xl font-semibold text-[#F3F1EC] md:text-2xl">
                0.7%
              </p>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#949CB0]">
                ClariMed FAR
              </p>
            </div>
            <div>
              <p className="tnum text-xl font-semibold text-[#F3F1EC] md:text-2xl">
                12
              </p>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#949CB0]">
                Gemini Sessions
              </p>
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN — Interactive 3D Portrait + Neural / Monogram Composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          className="relative flex flex-col items-center lg:col-span-5"
        >
          <div
            onMouseMove={handleStageMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            className="relative aspect-[4/4.6] w-full max-w-[460px] flex items-center justify-center"
            style={{ perspective: "1400px" }}
          >
            {/* Three.js Neural Lattice & 3D AD Monogram canvas */}
            <HeroScene3D
              mode={visualMode}
              className="pointer-events-none absolute inset-[-18%] z-0 h-[136%] w-[136%]"
            />

            {/* Floating real portrait card (smoothly retracts when viewing 3D AD Monogram) */}
            <div
              className={`relative z-10 w-[78%] max-w-[332px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                visualMode === "monogram"
                  ? "pointer-events-none scale-75 opacity-0 blur-sm"
                  : "scale-100 opacity-100"
              }`}
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              <div className="frame-glow relative overflow-hidden rounded-[26px] bg-[#0D111A] p-2.5 shadow-[0_38px_90px_-30px_rgba(0,0,0,0.92)]">
                <div className="relative aspect-[4/4.8] w-full overflow-hidden rounded-[18px]">
                  <Image
                    src={SITE_PROFILE.portraitPath}
                    alt="Portrait of Anik Das, AI/ML developer and researcher"
                    fill
                    priority
                    sizes="(max-width: 768px) 80vw, 340px"
                    className="object-cover object-top grayscale-[14%] contrast-[1.05] transition-transform duration-700 hover:scale-[1.03]"
                  />
                  {/* Subtle editorial midnight vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090F]/75 via-transparent to-[#3B6DFF]/10"
                  />

                  {/* Bottom telemetry caption */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#9EB8FF]">
                        AD · Profile 01
                      </p>
                      <p className="text-sm font-medium text-[#F3F1EC]">
                        Anik Das
                      </p>
                    </div>
                    <span className="rounded-full border border-white/20 bg-[#07090F]/70 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#F3F1EC] backdrop-blur-md">
                      ADTU &apos;28
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating subtle depth plaque */}
              <div
                className="pointer-events-none absolute -left-8 top-12 hidden rounded-xl border border-white/14 bg-[#0C1018]/90 px-3.5 py-2.5 backdrop-blur-md sm:block"
                style={{ transform: "translateZ(36px)" }}
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#949CB0]">
                  Focus
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#F3F1EC]">
                  NLP · CV · Agents
                </p>
              </div>
              <div
                className="pointer-events-none absolute -right-7 bottom-16 hidden rounded-xl border border-[#3B6DFF]/35 bg-[#0C1018]/90 px-3.5 py-2.5 backdrop-blur-md sm:block"
                style={{ transform: "translateZ(46px)" }}
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#6B93FF]">
                  Research
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#F3F1EC]">
                  ClariMed AI
                </p>
              </div>
            </div>

            {/* Subtle caption when viewing pure 3D AD monogram */}
            {visualMode === "monogram" && (
              <div className="pointer-events-none absolute bottom-10 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#3B6DFF]/30 bg-[#0C1018]/80 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9EB8FF] backdrop-blur-md">
                Interactive 3D Monogram · Move Cursor
              </div>
            )}
          </div>

          {/* Minimalist mode toggle */}
          <div className="relative z-20 mt-4 inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.03] p-1 backdrop-blur-sm">
            <button
              type="button"
              onClick={() => setVisualMode("neural")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition ${
                visualMode === "neural"
                  ? "bg-[#F3F1EC] text-[#07090F]"
                  : "text-[#949CB0] hover:text-white"
              }`}
            >
              <Sparkles className="h-3 w-3" />
              <span>Portrait + 3D</span>
            </button>
            <button
              type="button"
              onClick={() => setVisualMode("monogram")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition ${
                visualMode === "monogram"
                  ? "bg-[#F3F1EC] text-[#07090F]"
                  : "text-[#949CB0] hover:text-white"
              }`}
            >
              <Box className="h-3 w-3" />
              <span>3D Monogram</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom scroll indicator */}
      <button
        type="button"
        onClick={() => smoothScrollTo("#manifesto")}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#949CB0] transition hover:text-[#F3F1EC] lg:flex"
        aria-label="Scroll to manifesto"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.26em]">
          Scroll
        </span>
        <span className="relative h-9 w-[1px] overflow-hidden bg-white/15">
          <span className="absolute left-0 top-0 h-4 w-full animate-bounce bg-[#3B6DFF]" />
        </span>
      </button>
    </section>
  );
}
