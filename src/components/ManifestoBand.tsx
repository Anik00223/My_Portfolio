"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WORDS = [
  "Research-driven",
  "thinking.",
  "Engineering-focused",
  "execution.",
  "Building",
  "technology",
  "with",
  "purpose.",
];

export function ManifestoBand() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll(".manifesto-word");
      gsap.fromTo(
        words,
        { opacity: 0.16, y: 18 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 78%",
            end: "center 48%",
            scrub: 0.8,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative bg-[#F4F1EA] grid-paper py-24 text-[#111318] md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="mb-10 flex items-center justify-between border-b border-[#111318]/12 pb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#565C6B]">
          <span>00 · Personal Brand Manifesto</span>
          <span>Assam Down Town University · 2024 – 2028</span>
        </div>

        <h2 className="max-w-5xl text-[clamp(2.25rem,5.4vw,4.9rem)] font-medium leading-[1.06] tracking-[-0.04em]">
          {WORDS.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className={`manifesto-word mr-[0.26em] inline-block ${
                word === "purpose." || word === "Research-driven"
                  ? "editorial-italic font-normal text-[#2D5AE5]"
                  : ""
              }`}
            >
              {word}
            </span>
          ))}
        </h2>

        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-[#111318]/12 pt-8 md:grid-cols-4">
          {[
            { k: "Degree", v: "B.Tech CSE (AI & ML)" },
            { k: "Research", v: "AMRIT 2026 Oral Presentation" },
            { k: "Internship", v: "AI/ML Intern · 2026" },
            { k: "Community", v: "Google Gemini Sessions" },
          ].map((item) => (
            <div key={item.k}>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#565C6B]">
                {item.k}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#111318] md:text-[15px]">
                {item.v}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
