"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Coffee,
  ExternalLink,
  PencilLine,
  Shield,
  Waypoints,
} from "lucide-react";
import {
  DOOR_ROOMS,
  PRIORITY_FLAGSHIPS,
  type DoorRoomId,
} from "@/data/portfolio";
import { ClariMedShowcase } from "./ClariMedShowcase";
import { JeevanAIShowcase } from "./JeevanAIShowcase";

interface ProjectRoomOverlayProps {
  roomId: DoorRoomId | "all" | null;
  onClose: () => void;
  onSwitchRoom: (next: DoorRoomId | "all") => void;
}

const ALL_IDS = [
  "wastelens-ai",
  "fitforge",
  "dailyearn",
  "clarimed-ai",
  "jeevan-ai",
  "healthmate",
  "sentinel-ai",
  "rehab-ai",
];

function FlagshipRoomCard({ slug }: { slug: "wastelens-ai" | "fitforge" | "dailyearn" }) {
  const p = PRIORITY_FLAGSHIPS.find((f) => f.slug === slug)!;
  return (
    <article className="rounded-[28px] border border-white/12 bg-[#181D21] p-6 text-[#F4F3EE] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.8)] md:p-10">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-semibold tracking-[0.18em]" style={{ color: p.accentSoft }}>
          FLAGSHIP {p.number} · {p.year}
        </span>
        <span
          className="rounded-full border px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em]"
          style={{ borderColor: `${p.accent}66`, backgroundColor: `${p.accent}1A`, color: p.accentSoft }}
        >
          {p.status}
        </span>
      </div>
      <h3 className="text-3xl font-semibold tracking-[-0.03em]">{p.title}</h3>
      <p className="mt-1 text-sm text-[#D2D7E0]">{p.tagline}</p>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A3ABB6]">{p.summary}</p>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {p.highlights.map((h) => (
          <div key={h.label} className="rounded-xl border border-white/10 bg-black/25 p-3">
            <p className="tnum text-lg font-semibold">{h.value}</p>
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#98A0AA]">{h.label}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href={`/projects/${p.slug}`}
          className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-medium text-[#111518]"
          style={{ backgroundColor: p.accentSoft }}
        >
          <span>Full Case Study</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
        {p.liveHref && (
          <a
            href={p.liveHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2.5 text-xs text-[#E6E8EC]"
          >
            <span>Live Demo</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>
    </article>
  );
}

function renderRoomProjectCard(id: string) {
  switch (id) {
    case "wastelens-ai":
    case "fitforge":
    case "dailyearn":
      return <FlagshipRoomCard slug={id} />;
    case "clarimed-ai":
      return <ClariMedShowcase />;
    case "jeevan-ai":
      return <JeevanAIShowcase />;
    case "sentinel-ai":
      return (
        <article className="rounded-[28px] border border-dashed border-white/20 bg-[#181D21] p-6 text-[#F4F3EE] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.8)] md:p-10">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] tracking-[0.18em] text-[#8BB4EA]">
              PLANNED · IN DEVELOPMENT
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2E6DB8]/50 bg-[#2E6DB8]/15 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9CC0EE]">
              <Shield className="h-3 w-3" /> In Development
            </span>
          </div>
          <h3 className="text-3xl font-medium tracking-[-0.03em]">Sentinel AI</h3>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#A3ABB6]">
            A planned flagship AI project currently in development. Architecture,
            datasets, and outcomes remain editable until verified milestones are
            completed.
          </p>
          <p className="mt-5 inline-flex items-center gap-1.5 font-mono text-[10px] text-[#8C94A0]">
            <PencilLine className="h-3.5 w-3.5" /> Edit in src/data/portfolio.ts
          </p>
        </article>
      );
    case "rehab-ai":
      return (
        <article className="rounded-[28px] border border-dashed border-white/20 bg-[#181D21] p-6 text-[#F4F3EE] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.8)] md:p-10">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] tracking-[0.18em] text-[#A9CFA7]">
              PLANNED · IN DEVELOPMENT
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7FA97D]/45 bg-[#7FA97D]/15 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#B7DCBA]">
              <Waypoints className="h-3 w-3" /> In Development
            </span>
          </div>
          <h3 className="text-3xl font-medium tracking-[-0.03em]">Rehab AI</h3>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#A3ABB6]">
            An AI-focused rehabilitation project under development. No clinical
            functionality, results, or unverified features are claimed.
          </p>
          <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] text-[#8C94A0]">
            <PencilLine className="h-3.5 w-3.5" /> Edit in src/data/portfolio.ts
          </p>
        </article>
      );
    case "healthmate":
      return (
        <article className="rounded-[28px] border border-white/10 bg-[#181D21] p-6 text-[#F4F3EE] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.8)] md:p-10">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] tracking-[0.18em] text-[#E6A36D]">
              ADDITIONAL · SOFTWARE
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D37227]/45 bg-[#D37227]/15 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F1B17E]">
              <Coffee className="h-3 w-3" /> Java · Editable
            </span>
          </div>
          <h3 className="text-3xl font-medium tracking-[-0.03em]">HealthMate</h3>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#A3ABB6]">
            A Java-based software development project. Description kept editable
            until verified modules and repository links are added.
          </p>
          <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] text-[#8C94A0]">
            <PencilLine className="h-3.5 w-3.5" /> Edit in src/data/portfolio.ts
          </p>
        </article>
      );
    default:
      return null;
  }
}

export function ProjectRoomOverlay({
  roomId,
  onClose,
  onSwitchRoom,
}: ProjectRoomOverlayProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!roomId) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (window.__lenis) window.__lenis.stop();
    if (scrollerRef.current) scrollerRef.current.scrollTop = 0;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prev;
      if (window.__lenis) window.__lenis.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [roomId, onClose]);

  const currentDoor =
    roomId && roomId !== "all"
      ? DOOR_ROOMS.find((d) => d.id === roomId) || null
      : null;
  const projectIds =
    roomId === "all" ? ALL_IDS : currentDoor ? currentDoor.projectIds : [];
  const accentColor = currentDoor ? currentDoor.color : "#6BE097";

  return (
    <AnimatePresence>
      {roomId && (
        <motion.div
          key="project-room-overlay"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[72] bg-[#1F2428] pt-16 text-[#F4F3EE]"
          role="dialog"
          aria-modal="true"
          aria-label={currentDoor ? `${currentDoor.roomTitle} room` : "All projects room"}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-14 h-[420px]"
            style={{
              background: `radial-gradient(ellipse at 25% 10%, ${accentColor}30 0%, transparent 65%)`,
            }}
          />

          <div
            ref={scrollerRef}
            data-lenis-prevent
            className="relative h-full w-full overflow-y-auto px-5 pb-36 pt-10 md:px-12 lg:px-16"
          >
            <div className="mx-auto max-w-[1160px]">
              <div className="mb-10 flex flex-col justify-between gap-6 md:mb-14 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <div className="mb-3 flex items-center gap-2.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: accentColor }}
                    />
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B7BEC8]">
                      {currentDoor ? currentDoor.kicker : "COMPLETE ARCHIVE · 08 ENTRIES"}
                    </span>
                  </div>
                  <h2 className="text-[clamp(2.4rem,5.4vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
                    {currentDoor ? currentDoor.roomTitle : "All Projects"}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#AEB5BE] md:text-[15.5px]">
                    {currentDoor
                      ? currentDoor.roomSubtitle
                      : "Flagship builds, research, additional concepts, and planned initiatives stacked cleanly by priority."}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {DOOR_ROOMS.map((d) => {
                    const active = roomId === d.id;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => onSwitchRoom(d.id)}
                        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition ${
                          active
                            ? "border-white bg-white text-[#15191D]"
                            : "border-white/15 bg-black/20 text-[#CFD5DE] hover:border-white/40"
                        }`}
                      >
                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: d.color }} />
                        <span>{d.roomTitle}</span>
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => onSwitchRoom("all")}
                    className={`rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition ${
                      roomId === "all"
                        ? "border-white bg-white text-[#15191D]"
                        : "border-white/15 bg-black/20 text-[#CFD5DE] hover:border-white/40"
                    }`}
                  >
                    All (08)
                  </button>
                </div>
              </div>

              <div className="space-y-8 md:space-y-12">
                {projectIds.map((pid, idx) => (
                  <div
                    key={pid}
                    className="md:sticky"
                    style={{
                      top: `${28 + Math.min(idx * 18, 72)}px`,
                      zIndex: idx + 1,
                    }}
                  >
                    {renderRoomProjectCard(pid)}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            data-cursor="Back"
            className="fixed bottom-6 left-6 z-[90] inline-flex items-center gap-2 rounded-full border border-white/22 bg-[#2B3136]/92 px-5 py-2.5 text-xs font-medium text-[#F4F3EE] shadow-[0_14px_34px_rgba(0,0,0,0.65)] backdrop-blur-md transition hover:scale-105 hover:bg-white hover:text-[#15191D]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to the doors</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
