"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SITE_PROFILE } from "@/data/portfolio";
import { smoothScrollTo } from "./Providers";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Tech Stack" },
  { id: "contact", label: "Contact" },
] as const;

interface PullCordNavProps {
  heroTheme: "day" | "night";
  onToggleTheme: () => void;
  activeRoomOpen: boolean;
  onCloseRoom: () => void;
}

export function PullCordNav({
  heroTheme,
  onToggleTheme,
  activeRoomOpen,
  onCloseRoom,
}: PullCordNavProps) {
  const [activeId, setActiveId] = useState<string>("home");
  const [cordPulling, setCordPulling] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const anchor = window.scrollY + window.innerHeight * 0.34;
      let nextId = "home";
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= anchor) {
          nextId = NAV_ITEMS[i].id;
          break;
        }
      }
      setActiveId((prev) => (prev === nextId ? prev : nextId));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    measure();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const isDark = activeRoomOpen || heroTheme === "night";

  const go = (id: string) => {
    setMenuOpen(false);
    setActiveId(id);
    if (activeRoomOpen) {
      onCloseRoom();
      window.setTimeout(() => smoothScrollTo(`#${id}`), 240);
    } else {
      smoothScrollTo(`#${id}`);
    }
  };

  const handlePull = () => {
    setCordPulling(true);
    onToggleTheme();
    window.setTimeout(() => setCordPulling(false), 520);
  };

  return (
    <>
      {/* Floating Apple-Inspired Liquid Glass Navigation Bar */}
      <header className="pointer-events-none fixed left-0 right-0 top-3 z-[80] px-4 md:px-8">
        <div
          className={`pointer-events-auto mx-auto flex h-12 max-w-[1400px] items-center justify-between rounded-full px-4 transition-colors duration-500 md:h-[52px] md:px-5 ${
            isDark ? "liquid-glass-dark text-[#F4F3EE]" : "liquid-glass-light text-[#17191C]"
          }`}
          style={{
            boxShadow: isDark
              ? "inset 0 1px 0 rgba(255,255,255,0.22), 0 12px 34px -16px rgba(0,0,0,0.75)"
              : "inset 0 1px 0 rgba(255,255,255,0.8), 0 10px 28px -18px rgba(17,19,24,0.28)",
          }}
        >
          <button
            type="button"
            onClick={() => go("home")}
            className="whitespace-nowrap text-sm font-semibold tracking-[-0.04em]"
          >
            AD<span className="text-[#1F9D76]">.</span>
            <span className="ml-2 hidden text-[12px] font-medium tracking-[-0.01em] opacity-80 sm:inline">
              Anik Das
            </span>
          </button>

          {/* Desktop 7-item nav with morphing Liquid Glass active pill */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  className={`relative whitespace-nowrap rounded-full px-3 py-1.5 text-[11.5px] font-medium transition-colors lg:px-3.5 lg:text-[12px] ${
                    active
                      ? isDark
                        ? "text-[#F4F3EE]"
                        : "text-[#0F1714]"
                      : isDark
                      ? "text-[#B5BDC8] hover:text-white"
                      : "text-[#545963] hover:text-[#17191C]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="liquid-nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className={`absolute inset-0 -z-10 rounded-full border ${
                        isDark
                          ? "border-white/20 bg-white/14"
                          : "border-[#1F9D76]/30 bg-white/75"
                      }`}
                    />
                  )}
                  <span className={active ? (isDark ? "text-[#F4F3EE]" : "text-[#28332D]") : ""}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full border md:hidden ${
              isDark ? "border-white/15 bg-white/10" : "border-black/12 bg-black/5"
            }`}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Hanging brass pull-cord Day/Night switch (desktop + compact safe-area mobile) */}
      <div
        className={`pointer-events-none fixed right-[max(10px,env(safe-area-inset-right))] top-[calc(52px+env(safe-area-inset-top))] z-[72] transition-opacity duration-300 md:right-5 md:top-14 lg:right-9 ${
          activeRoomOpen || menuOpen ? "opacity-0" : "opacity-100"
        }`}
      >
        <motion.button
          type="button"
          onClick={handlePull}
          animate={{ y: cordPulling ? [0, 22, -5, 0] : 0 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className={`animate-cord-sway group flex min-h-[44px] min-w-[44px] flex-col items-center px-3 pb-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F9D76] ${
            activeRoomOpen || menuOpen ? "pointer-events-none" : "pointer-events-auto"
          }`}
          aria-label={`Pull cord to switch theme to ${
            heroTheme === "day" ? "dark" : "light"
          } mode`}
          aria-pressed={heroTheme === "night"}
          title={heroTheme === "day" ? "Pull cord: Night Mode" : "Pull cord: Day Mode"}
          data-cursor="Pull"
        >
          <span
            className={`block h-[56px] w-[1.5px] transition-[height] duration-300 group-active:h-[70px] md:h-[132px] md:group-hover:h-[144px] lg:h-[156px] lg:group-hover:h-[168px] ${
              isDark
                ? "bg-gradient-to-b from-white/30 via-[#D4B16A] to-[#F3DC9F]"
                : "bg-gradient-to-b from-black/30 via-[#9C7A33] to-[#C8A24F]"
            }`}
          />
          <span className="brass-handle relative -mt-0.5 block h-7 w-3.5 rounded-full transition-transform duration-300 group-hover:scale-110 md:h-8">
            <span className="absolute left-1/2 top-1 h-1.5 w-1 -translate-x-1/2 rounded-full bg-white/55" />
          </span>
          <span
            className={`mt-2 hidden rounded-full px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] opacity-0 transition-opacity group-hover:opacity-100 md:block ${
              isDark ? "bg-white/10 text-[#F4F3EE]" : "bg-black/80 text-white"
            }`}
          >
            {heroTheme === "day" ? "Dark" : "Light"}
          </span>
        </motion.button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className={`fixed inset-0 z-[75] flex flex-col justify-between px-6 pb-10 pt-24 backdrop-blur-xl md:hidden ${
              isDark
                ? "bg-[#14181B]/96 text-[#F4F3EE]"
                : "bg-[#F1EEE5]/97 text-[#28332D]"
            }`}
          >
            <nav
              className={`flex flex-col divide-y ${
                isDark ? "divide-white/10" : "divide-[#28332D]/12"
              }`}
            >
              {NAV_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  className="flex items-baseline justify-between py-4 text-left text-2xl font-medium tracking-[-0.02em]"
                >
                  <span>{item.label}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      isDark ? "text-[#6BE097]" : "text-[#536B58]"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </button>
              ))}
            </nav>

            <div className="space-y-3">
              <a
                href={`mailto:${SITE_PROFILE.email}`}
                className={`block text-center font-mono text-[11px] ${
                  isDark ? "text-[#6BE097]" : "text-[#536B58]"
                }`}
              >
                {SITE_PROFILE.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
