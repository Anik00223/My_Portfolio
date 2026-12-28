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

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ad_hero_theme");
      if (saved === "day" || saved === "night") {
        const id = requestAnimationFrame(() => setHeroTheme(saved));
        return () => cancelAnimationFrame(id);
      }
    } catch {
      // Storage unavailable
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme =
      heroTheme === "day" ? "light" : "dark";
  }, [heroTheme]);

  const handleToggleTheme = useCallback(() => {
    setHeroTheme((prev) => {
      const next = prev === "day" ? "night" : "day";
      try {
        localStorage.setItem("ad_hero_theme", next);
      } catch {
        // Storage unavailable
      }
      return next;
    });
  }, []);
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
        onToggleTheme={handleToggleTheme}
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
        fromTint={heroTheme === "day" ? "rgba(241,238,229,0.52)" : "rgba(21,25,29,0.25)"}
        toTint={heroTheme === "day" ? "rgba(232,230,220,0.48)" : "rgba(38,35,24,0.28)"}
        accent={heroTheme === "day" ? "rgba(83,107,88,0.3)" : "rgba(107, 224, 151, 0.42)"}
        dispersion={heroTheme === "day" ? "rgba(182,155,116,0.32)" : "rgba(212, 177, 106, 0.34)"}
      />

      {/* 2. ABOUT */}
      <div id="about">
        <TimelineStory />
      </div>

      <LiquidGlassWave
        lightTop={heroTheme === "day"}
        fromTint={heroTheme === "day" ? "rgba(232,230,220,0.5)" : "rgba(29,28,23,0.26)"}
        toTint={heroTheme === "day" ? "rgba(241,238,229,0.48)" : "rgba(21,25,28,0.26)"}
        accent={heroTheme === "day" ? "rgba(137,151,129,0.3)" : "rgba(59, 109, 255, 0.42)"}
        dispersion={heroTheme === "day" ? "rgba(182,155,116,0.28)" : "rgba(107, 224, 151, 0.28)"}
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
        lightTop={heroTheme === "day"}
        fromTint={heroTheme === "day" ? "rgba(221,217,204,0.52)" : "rgba(22,25,27,0.26)"}
        toTint={heroTheme === "day" ? "rgba(241,238,229,0.5)" : "rgba(22,26,29,0.26)"}
        accent={heroTheme === "day" ? "rgba(182,155,116,0.34)" : "rgba(212, 177, 106, 0.42)"}
        dispersion={heroTheme === "day" ? "rgba(83,107,88,0.26)" : "rgba(124, 108, 240, 0.28)"}
      />

      {/* 4. RESEARCH */}
      <ResearchCompactBand />

      <LiquidGlassWave
        lightTop={heroTheme === "day"}
        fromTint={heroTheme === "day" ? "rgba(241,238,229,0.5)" : "rgba(22,26,29,0.24)"}
        toTint={heroTheme === "day" ? "rgba(232,230,220,0.48)" : "rgba(26,29,25,0.26)"}
        accent={heroTheme === "day" ? "rgba(83,107,88,0.28)" : "rgba(107, 224, 151, 0.4)"}
        dispersion={heroTheme === "day" ? "rgba(182,155,116,0.28)" : "rgba(212, 177, 106, 0.24)"}
      />

      {/* 5. EXPERIENCE (Company-only, confidentiality-safe) */}
      <ExperienceSection />

      <LiquidGlassWave
        lightTop={heroTheme === "day"}
        fromTint={heroTheme === "day" ? "rgba(232,230,220,0.5)" : "rgba(26,29,25,0.26)"}
        toTint={heroTheme === "day" ? "rgba(241,238,229,0.5)" : "rgba(7,9,15,0.28)"}
        accent={heroTheme === "day" ? "rgba(137,151,129,0.32)" : "rgba(124, 108, 240, 0.42)"}
        dispersion={heroTheme === "day" ? "rgba(83,107,88,0.24)" : "rgba(59, 109, 255, 0.34)"}
      />

      {/* 6. TECH STACK */}
      <TechConstellation />

      <LiquidGlassWave
        lightTop={heroTheme === "day"}
        fromTint={heroTheme === "day" ? "rgba(241,238,229,0.5)" : "rgba(7,9,15,0.28)"}
        toTint={heroTheme === "day" ? "rgba(228,224,212,0.52)" : "rgba(18,22,25,0.28)"}
        accent={heroTheme === "day" ? "rgba(182,155,116,0.34)" : "rgba(212, 113, 38, 0.42)"}
        dispersion={heroTheme === "day" ? "rgba(83,107,88,0.26)" : "rgba(107, 147, 255, 0.28)"}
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
