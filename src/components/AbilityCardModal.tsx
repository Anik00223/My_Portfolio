"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Box, Download, Sparkles, X } from "lucide-react";
import { RESEARCH_HIGHLIGHTS, SITE_PROFILE, TECH_GROUPS } from "@/data/portfolio";
import { HeroScene3D } from "./HeroScene3D";

interface AbilityCardModalProps {
  open: boolean;
  onClose: () => void;
}

export function AbilityCardModal({ open, onClose }: AbilityCardModalProps) {
  const [tab, setTab] = useState<"skills" | "monogram" | "certs">("skills");

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/78 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Anik Das ability card"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-[28px] border border-white/14 bg-[#171C20] p-6 text-[#F4F3EE] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.9)] md:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close ability card"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F4F3EE] transition hover:bg-white/15"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header */}
            <div className="flex flex-wrap items-center gap-4 border-b border-white/10 pb-6 pr-12">
              <div className="relative h-16 w-16 overflow-hidden rounded-2xl border border-white/15">
                <Image
                  src={SITE_PROFILE.portraitPath}
                  alt="Anik Das"
                  fill
                  sizes="64px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4B16A]">
                  Ability Card · AD-01
                </p>
                <h2 className="mt-0.5 text-2xl font-medium tracking-[-0.03em]">
                  {SITE_PROFILE.name}
                </h2>
                <p className="text-xs text-[#A3ABB6]">
                  {SITE_PROFILE.degree} · {SITE_PROFILE.university} ({SITE_PROFILE.duration})
                </p>
              </div>
            </div>

            {/* Mode tabs */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {[
                { id: "skills", label: "Tech Stack", icon: Sparkles },
                { id: "certs", label: "Certifications & Awards", icon: Award },
                { id: "monogram", label: "3D Monogram AD", icon: Box },
              ].map((t) => {
                const Icon = t.icon;
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id as "skills" | "monogram" | "certs")}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition ${
                      active
                        ? "border-[#D4B16A] bg-[#D4B16A] text-[#14171A]"
                        : "border-white/15 text-[#BCC2CC] hover:border-white/35"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div className="mt-6">
              {tab === "skills" && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {TECH_GROUPS.map((g) => (
                    <div
                      key={g.id}
                      className="rounded-2xl border border-white/10 bg-[#121619] p-4"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4B16A]">
                        {g.label}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {g.items.map((item) => (
                          <span
                            key={item.name}
                            title={item.context}
                            className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-[#E6E4DD]"
                          >
                            {item.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {tab === "certs" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {RESEARCH_HIGHLIGHTS.certifications.map((cert) => (
                      <div
                        key={cert.title}
                        className="rounded-2xl border border-white/10 bg-[#121619] p-4"
                      >
                        <p className="text-sm font-medium text-[#F4F3EE]">
                          {cert.title}
                        </p>
                        <p className="mt-1 text-xs text-[#9EA6B0]">{cert.issuer}</p>
                        <p className="mt-1 font-mono text-[10px] text-[#D4B16A]">
                          {cert.period}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#121619] p-4">
                    <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4B16A]">
                      Recognition
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#CFD5DE]">
                      {RESEARCH_HIGHLIGHTS.recognition.map((r) => (
                        <li key={r.title}>
                          <strong className="text-[#F4F3EE]">{r.title}:</strong>{" "}
                          {r.detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {tab === "monogram" && (
                <div className="relative h-[300px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0E1115]">
                  <HeroScene3D mode="monogram" className="h-full w-full" />
                  <p className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4B16A]">
                    Interactive 3D Monogram · Move Cursor
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
              <span className="font-mono text-[10px] text-[#8E96A0]">
                No fake proficiency percentages — real usage context only.
              </span>
              <a
                href={SITE_PROFILE.resumePath}
                download="Anik-Das-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-[#F4F3EE] px-4 py-2 text-xs font-medium text-[#15191D] transition hover:bg-[#D47126] hover:text-white"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Resume PDF</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
