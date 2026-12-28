"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { DoorRoomId } from "@/data/portfolio";
import { PullCordNav } from "./PullCordNav";
import { HeroReference } from "./HeroReference";
import { AbilityCardModal } from "./AbilityCardModal";
import { DoorsHallway } from "./DoorsHallway";
import { FlagshipPrioritySection } from "./FlagshipPrioritySection";
import { ProjectRoomOverlay } from "./ProjectRoomOverlay";
import { ResearchCompactBand } from "./ResearchCompactBand";
import { ExperienceSection } from "./ExperienceSection";
import { TimelineStory } from "./TimelineStory";
import { TechConstellation } from "./TechConstellation";
import { ContactFooterRef } from "./ContactFooterRef";
import { LiquidGlassFilterDefs, LiquidGlassWave } from "./LiquidGlass";

export function PortfolioApp() {
  const [heroTheme, setHeroTheme] = useState<"day" | "night">("day");
  const [abilityOpen, setAbilityOpen] = useState(false);
  const [enteringDoorId, setEnteringDoorId] = useState<DoorRoomId | null>(null);
  const [activeRoom, setActiveRoom] = useState<DoorRoomId | "all" | null>(null);
  const [roomResetKey, setRoomResetKey] = useState(0);
  const enterTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (enterTimerRef.current) window.clearTimeout(enterTimerRef.current);
    };
  }, []);

  const handleEnterRoom = useCallback((roomId: DoorRoomId | "all") => {
    if (enterTimerRef.current) window.clearTimeout(enterTimerRef.current);
    if (roomId === "all") {
      setActiveRoom("all");
      return;
    }
    const doorsSection = document.querySelector("#doors");
    if (doorsSection) {
      doorsSection.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    setEnteringDoorId(roomId);
    enterTimerRef.current = window.setTimeout(() => {
      setActiveRoom(roomId);
      setEnteringDoorId(null);
    }, 620);
  }, []);

  const handleCloseRoom = useCallback(() => {
    setActiveRoom(null);
    setEnteringDoorId(null);
    setRoomResetKey((k) => k + 1);
  }, []);

  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-[#111518]">
      <LiquidGlassFilterDefs />

      <PullCordNav
        heroTheme={heroTheme}
        onToggleTheme={() =>
          setHeroTheme((prev) => (prev === "day" ? "night" : "day"))
        }
        activeRoomOpen={activeRoom !== null}
        onCloseRoom={handleCloseRoom}
      />

      {/* 1. HOME */}
      <div id="home">
        <HeroReference
          theme={heroTheme}
          onOpenAbilityCard={() => setAbilityOpen(true)}
        />
      </div>

      <LiquidGlassWave
        lightTop={heroTheme === "day"}
        fromTint={heroTheme === "day" ? "rgba(239,237,231,0.22)" : "rgba(21,25,29,0.25)"}
        toTint="rgba(38,35,24,0.28)"
        accent="rgba(107, 224, 151, 0.42)"
        dispersion="rgba(212, 177, 106, 0.34)"
      />

      {/* 2. ABOUT */}
      <div id="about">
        <TimelineStory />
      </div>

      <LiquidGlassWave
        fromTint="rgba(29,28,23,0.26)"
        toTint="rgba(21,25,28,0.26)"
        accent="rgba(59, 109, 255, 0.42)"
        dispersion="rgba(107, 224, 151, 0.28)"
      />

      {/* 3. PROJECTS — 3 Priority Flagships + 3D Doorway Hallway */}
      <FlagshipPrioritySection />
      <DoorsHallway
        key={roomResetKey}
        onEnterRoom={handleEnterRoom}
        enteringDoorId={enteringDoorId}
        resetSignal={roomResetKey}
      />

      <LiquidGlassWave
        fromTint="rgba(22,25,27,0.26)"
        toTint="rgba(22,26,29,0.26)"
        accent="rgba(212, 177, 106, 0.42)"
        dispersion="rgba(124, 108, 240, 0.28)"
      />

      {/* 4. RESEARCH */}
      <ResearchCompactBand />

      <LiquidGlassWave
        fromTint="rgba(22,26,29,0.24)"
        toTint="rgba(26,29,25,0.26)"
        accent="rgba(107, 224, 151, 0.4)"
        dispersion="rgba(212, 177, 106, 0.24)"
      />

      {/* 5. EXPERIENCE (Company-only, confidentiality-safe) */}
      <ExperienceSection />

      <LiquidGlassWave
        fromTint="rgba(26,29,25,0.26)"
        toTint="rgba(7,9,15,0.28)"
        accent="rgba(124, 108, 240, 0.42)"
        dispersion="rgba(59, 109, 255, 0.34)"
      />

      {/* 6. TECH STACK */}
      <TechConstellation />

      <LiquidGlassWave
        fromTint="rgba(7,9,15,0.28)"
        toTint="rgba(18,22,25,0.28)"
        accent="rgba(212, 113, 38, 0.42)"
        dispersion="rgba(107, 147, 255, 0.28)"
      />

      {/* 7. CONTACT */}
      <ContactFooterRef onOpenRoom={handleEnterRoom} />

      <ProjectRoomOverlay
        roomId={activeRoom}
        onClose={handleCloseRoom}
        onSwitchRoom={(next) => setActiveRoom(next)}
      />

      <AbilityCardModal
        open={abilityOpen}
        onClose={() => setAbilityOpen(false)}
      />
    </main>
  );
}
