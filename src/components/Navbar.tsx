"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SITE_PROFILE } from "@/data/portfolio";
import { smoothScrollTo } from "./Providers";

const NAV_LINKS = [
  { label: "Portals", href: "#portals" },
  { label: "Work", href: "#work" },
  { label: "Research", href: "#research" },
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
];

export function Navbar({ homeMode = true }: { homeMode?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, y / docHeight) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!homeMode) return;
    e.preventDefault();
    setMenuOpen(false);
    smoothScrollTo(href);
  };

  return (
    <>
      {/* Fine top scroll progress line */}
      <div
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-[80] h-[2px] bg-transparent"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#3B6DFF] via-[#6B93FF] to-[#7C6CF0]"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <header
        className={`fixed left-0 right-0 top-0 z-[70] transition-all duration-400 ${
          scrolled
            ? "border-b border-white/10 bg-[#07090F]/88 backdrop-blur-xl py-3.5 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.9)]"
            : "bg-gradient-to-b from-[#07090F]/80 via-[#07090F]/30 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 md:px-12">
          <Link
            href="/"
            onClick={(e) => {
              if (homeMode) {
                e.preventDefault();
                smoothScrollTo("#top");
              }
            }}
            className="group flex items-baseline gap-1 text-xl font-semibold tracking-[-0.05em] text-[#F3F1EC]"
            aria-label="Anik Das home"
          >
            <span>AD</span>
            <span className="editorial-italic text-2xl text-[#3B6DFF] transition-transform duration-300 group-hover:translate-x-0.5">
              .
            </span>
            <span className="ml-2 hidden font-mono text-[10px] font-normal uppercase tracking-[0.22em] text-[#949CB0] sm:inline">
              Anik Das
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={homeMode ? item.href : `/${item.href}`}
                onClick={(e) => handleNav(e, item.href)}
                className="relative font-mono text-[11px] uppercase tracking-[0.18em] text-[#C8CDD9] transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={SITE_PROFILE.resumePath}
              download="Anik-Das-Resume.pdf"
              className="rounded-full border border-white/15 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D7DBE4] transition hover:border-white/40 hover:text-white"
            >
              Resume
            </a>
            <Link
              href={homeMode ? "#contact" : "/#contact"}
              onClick={(e) => handleNav(e, "#contact")}
              data-cursor="Talk"
              className="group inline-flex items-center gap-1.5 rounded-full bg-[#F3F1EC] px-4 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#07090F] transition hover:bg-[#3B6DFF] hover:text-white"
            >
              <span>Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F3F1EC] md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[65] flex flex-col justify-between bg-[#07090F] px-6 pb-10 pt-28 md:hidden"
          >
            <nav className="flex flex-col divide-y divide-white/10">
              {[...NAV_LINKS, { label: "Contact", href: "#contact" }].map(
                (item, idx) => (
                  <Link
                    key={item.href}
                    href={homeMode ? item.href : `/${item.href}`}
                    onClick={(e) => {
                      if (homeMode) handleNav(e, item.href);
                      else setMenuOpen(false);
                    }}
                    className="flex items-baseline justify-between py-5 text-3xl font-medium tracking-[-0.03em] text-[#F3F1EC]"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-[#3B6DFF]">
                      0{idx + 1}
                    </span>
                  </Link>
                )
              )}
            </nav>

            <div className="space-y-4">
              <a
                href={SITE_PROFILE.resumePath}
                download="Anik-Das-Resume.pdf"
                className="flex w-full items-center justify-between rounded-full border border-white/20 px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F3F1EC]"
              >
                <span>Download Resume (PDF)</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#949CB0]">
                {SITE_PROFILE.location} · {SITE_PROFILE.email}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
