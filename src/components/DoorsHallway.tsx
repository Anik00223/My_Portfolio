"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { DOOR_ROOMS, type DoorRoomId } from "@/data/portfolio";

interface DoorsHallwayProps {
  onEnterRoom: (roomId: DoorRoomId | "all") => void;
  /** Controlled by parent when zooming straight through a door */
  enteringDoorId: DoorRoomId | null;
  /** Resets hover peek state when entering or leaving a room */
  resetSignal: number;
}

/**
 * Reference-faithful "Magic happens behind the doors" corridor.
 * - Four tall arched, fluted colored 3D doors with brass plaques & lever handles.
 * - Hovering spotlights that door, fades the others back, shows "Click to enter",
 *   and reveals its editorial bullet summary beside the frame.
 * - Clicking swings the door leaf inward (-78deg) & triggers a smooth zoom-through.
 */
export function DoorsHallway({
  onEnterRoom,
  enteringDoorId,
  resetSignal,
}: DoorsHallwayProps) {
  const [hoveredId, setHoveredId] = useState<DoorRoomId | null>(null);
  const lastResetRef = useState(() => resetSignal)[0];
  void lastResetRef;

  const activeId = enteringDoorId ?? hoveredId;
  const activeDoor = DOOR_ROOMS.find((d) => d.id === activeId) || null;

  return (
    <section
      id="doors"
      className="t-doors relative overflow-hidden bg-[#23282B] wall-grain pt-24 text-[#F4F3EE] md:pt-32"
    >
      {/* Subtle overhead corridor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_50%_18%,rgba(255,255,255,0.08),transparent_68%)]"
      />

      {/* Zoom wrapper for smooth camera walk-through on click */}
      <motion.div
        animate={
          enteringDoorId
            ? {
                scale: 1.55,
                y: 26,
                transition: { duration: 0.72, ease: [0.64, 0, 0.32, 1] },
              }
            : { scale: 1, y: 0, transition: { duration: 0.45 } }
        }
        className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10"
      >
        <div className="mb-12 text-center md:mb-16">
          <h2 className="text-[clamp(2.1rem,4.9vw,4.35rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-[#F4F3EE]">
            Magic happens behind the doors
          </h2>
          <p className="mt-3 text-sm text-[#A5ACB4] md:text-[15px]">
            Hover any door to peek inside. Click to swing it open and enter its
            project room.
          </p>
        </div>

        {/* 4-DOOR HALLWAY STAGE */}
        <div
          className="relative mx-auto flex max-w-[1200px] items-end justify-center gap-4 pb-0 sm:gap-6 md:gap-8 lg:gap-10"
          style={{ perspective: "1800px" }}
          onMouseLeave={() => {
            if (!enteringDoorId) setHoveredId(null);
          }}
        >
          {DOOR_ROOMS.map((door) => {
            const isActive = activeId === door.id;
            const isEntering = enteringDoorId === door.id;
            const isDimmed = activeId !== null && !isActive;

            return (
              <div
                key={door.id}
                className={`relative flex-1 max-w-[240px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isDimmed
                    ? "opacity-[0.16] scale-[0.97] blur-[0.5px]"
                    : "opacity-100 scale-100"
                } ${isActive ? "z-20" : "z-10"}`}
              >
                {/* Floating Discipline Detail Panel beside spotlighted door (desktop/tablet) */}
                <AnimatePresence>
                  {isActive && !enteringDoorId && (
                    <motion.div
                      initial={{
                        opacity: 0,
                        x: door.sideOfDetails === "right" ? -18 : 18,
                      }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{
                        opacity: 0,
                        x: door.sideOfDetails === "right" ? -12 : 12,
                      }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className={`pointer-events-none absolute top-[18%] hidden w-[290px] lg:block xl:w-[330px] ${
                        door.sideOfDetails === "right"
                          ? "left-[calc(100%+36px)] text-left"
                          : "right-[calc(100%+36px)] text-left"
                      }`}
                    >
                      <h3 className="text-3xl font-semibold tracking-[-0.03em] text-[#F4F3EE]">
                        {door.roomTitle}
                      </h3>
                      <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#B8BFC8]">
                        {door.kicker}
                      </p>
                      <ul className="mt-4 space-y-2.5">
                        {door.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2.5 text-[13px] leading-snug text-[#E2E5E9]"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4B16A]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* ARCHED DOOR CASING / TRIM */}
                <button
                  type="button"
                  onMouseEnter={() => {
                    if (!enteringDoorId) setHoveredId(door.id);
                  }}
                  onFocus={() => setHoveredId(door.id)}
                  onClick={() => {
                    setHoveredId(null);
                    onEnterRoom(door.id);
                  }}
                  data-cursor="Enter"
                  aria-label={`Enter ${door.roomTitle} doorway`}
                  className="group relative block w-full focus-visible:outline-none"
                >
                  {/* Outer moulded arch frame */}
                  <div
                    className="relative aspect-[1/1.92] w-full rounded-t-[999px] p-[9px] pb-0 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.65)] sm:p-[12px] sm:pb-0"
                    style={{
                      background: `linear-gradient(180deg, ${door.frameColor} 0%, ${door.colorDark} 100%)`,
                      boxShadow: isActive
                        ? `0 28px 80px -12px rgba(0,0,0,0.85), 0 0 42px -12px ${door.color}70`
                        : undefined,
                    }}
                  >
                    {/* Dark illuminated doorway chamber revealed behind the swinging door */}
                    <div
                      className="relative h-full w-full overflow-visible rounded-t-[999px] bg-[#0B0E11]"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle at 50% 42%, rgba(255,255,255,0.12) 0%, #090C0F 65%)",
                        perspective: "1200px",
                      }}
                    >
                      {/* SWINGING FLUTED 3D DOOR LEAF */}
                      <div
                        className="door-fluting relative h-full w-full rounded-t-[999px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        style={{
                          transformOrigin: "left center",
                          transformStyle: "preserve-3d",
                          transform: isEntering
                            ? "rotateY(-84deg)"
                            : isActive
                            ? "rotateY(-22deg)"
                            : "rotateY(0deg)",
                          backgroundColor: door.color,
                          boxShadow:
                            "inset -10px 0 24px rgba(0,0,0,0.22), inset 2px 0 4px rgba(255,255,255,0.22)",
                        }}
                      >
                        {/* Brushed brass nameplate plaque */}
                        <div className="brass-plaque absolute left-1/2 top-[30%] flex w-[76%] -translate-x-1/2 flex-col items-center justify-center rounded-[3px] px-1.5 py-2 text-center sm:py-2.5">
                          {/* Corner screws */}
                          <span className="absolute left-1 top-1 h-1 w-1 rounded-full bg-[#7A5B1F]/70" />
                          <span className="absolute right-1 top-1 h-1 w-1 rounded-full bg-[#7A5B1F]/70" />
                          <span className="font-sans text-[8px] font-bold leading-tight tracking-[0.06em] text-[#2B200B] sm:text-[10px] md:text-[11px]">
                            {door.plaqueTitle}
                          </span>
                          {door.plaqueSub && (
                            <span className="mt-0.5 font-mono text-[6px] font-semibold tracking-[0.12em] text-[#4C3812] sm:text-[7.5px]">
                              {door.plaqueSub}
                            </span>
                          )}
                        </div>

                        {/* Crisp white "Click to enter" pill on hover (hidden on ultra-narrow mobile doors) */}
                        <div
                          className={`hidden sm:block absolute left-1/2 top-[48%] -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3.5 py-1 text-[10.5px] font-semibold text-[#17191C] shadow-lg transition-all duration-300 ${
                            isActive && !isEntering
                              ? "translate-y-0 opacity-100"
                              : "translate-y-2 opacity-0"
                          }`}
                        >
                          Click to enter
                        </div>

                        {/* Brushed brass lever handle + escutcheon keyhole */}
                        <div className="absolute right-[13%] top-[59%] flex flex-col items-center gap-1.5">
                          <div className="relative flex items-center">
                            <span className="brass-handle block h-4 w-4 rounded-full sm:h-5 sm:w-5" />
                            <span className="brass-handle -ml-3.5 block h-2 w-8 rounded-full sm:-ml-4 sm:h-2.5 sm:w-10" />
                          </div>
                          <span className="brass-handle flex h-4 w-3 items-center justify-center rounded-full sm:h-5 sm:w-3.5">
                            <span className="block h-2 w-1 rounded-full bg-[#241A08]" />
                          </span>
                        </div>

                        {/* Subtle arch bevel shadow */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-t-[999px] bg-gradient-to-b from-white/15 via-transparent to-black/28"
                        />
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Mobile/Tablet Active Door Caption */}
        <div className="mt-6 min-h-[28px] text-center lg:hidden">
          {activeDoor ? (
            <p className="text-xs text-[#D5DAE0]">
              <strong className="text-white">{activeDoor.roomTitle}</strong> —{" "}
              {activeDoor.bullets[0]}
            </p>
          ) : (
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#98A0AA]">
              Tap any door to open its project room
            </p>
          )}
        </div>
      </motion.div>

      {/* REALISTIC FLOOR BASEBOARD + PERSPECTIVE FLOOR */}
      <div className="relative z-10 mt-6 md:mt-0">
        {/* Baseboard moulding lip */}
        <div className="t-doors-base h-3 w-full border-y border-white/10 bg-gradient-to-b from-[#343A3E] to-[#1A1F22]" />
        {/* Floor surface with quiet "View all 8 projects" action */}
        <div className="t-doors-floor flex flex-wrap items-center justify-between gap-4 bg-gradient-to-b from-[#2B3135] via-[#1C2023] to-[#16191B] px-6 py-7 md:px-12">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A2AAB3]">
            4 Disciplines · 8 Projects (Completed, Research, Concept, NDA &amp; Planned)
          </p>
          <button
            type="button"
            onClick={() => onEnterRoom("all")}
            className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-4 py-2 text-xs font-medium text-[#F4F3EE] transition hover:border-white/45 hover:bg-white/[0.12]"
          >
            <span>Open all 8 projects deck</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
