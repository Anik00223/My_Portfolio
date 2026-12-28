"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_PROFILE, TIMELINE_ITEMS } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const INTERESTS = [
  "Artificial Intelligence",
  "Machine Learning",
  "Computer Vision",
  "Natural Language Processing",
  "Software Engineering",
  "Product Development",
];

export function AboutSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tlEl = timelineRef.current;
    const spineEl = spineRef.current;
    if (!tlEl || !spineEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spineEl,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: tlEl,
            start: "top 72%",
            end: "bottom 72%",
            scrub: 0.7,
          },
        }
      );

      gsap.fromTo(
        tlEl.querySelectorAll(".timeline-entry"),
        { y: 24, opacity: 0.3 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.6,
          scrollTrigger: {
            trigger: tlEl,
            start: "top 78%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );
    }, tlEl);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      className="relative bg-[#F4F1EA] grid-paper py-28 text-[#111318] md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="mb-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Story + Portrait */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.24em] text-[#2D5AE5]">
              04 · About Me
            </p>
            <h2 className="text-[clamp(2.25rem,4.6vw,4rem)] font-medium leading-[1.04] tracking-[-0.04em]">
              Curiosity got me started.{" "}
              <span className="editorial-italic font-normal text-[#2D5AE5]">
                Building
              </span>{" "}
              keeps me going.
            </h2>

            <p className="mt-6 text-sm leading-[1.75] text-[#434957] md:text-[15px]">
              I&apos;m Anik Das, a B.Tech student specializing in Artificial
              Intelligence and Machine Learning at Assam Down Town University
              (2024 – 2028). My work sits where research discipline meets
              practical software execution—moving from problem framing and
              evaluation design to deployable web and vision applications.
            </p>

            <p className="mt-4 text-sm leading-[1.75] text-[#434957] md:text-[15px]">
              Whether verifying multilingual medication understanding in
              Assamese and Bengali, building browser-side out-of-distribution
              rejection gates, or organizing campus sessions around generative
              AI, I care about systems that remain honest about what they know,
              accessible to real users, and thoughtfully engineered.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {INTERESTS.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-[#111318]/15 bg-white/65 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#2A2F3A]"
                >
                  {interest}
                </span>
              ))}
            </div>

            {/* Editorial portrait stamp */}
            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-[#111318]/12 bg-[#ECE8DD] p-3.5">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                <Image
                  src={SITE_PROFILE.portraitPath}
                  alt="Anik Das"
                  fill
                  sizes="64px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#111318]">
                  {SITE_PROFILE.name}
                </p>
                <p className="text-xs text-[#565C6B]">
                  {SITE_PROFILE.university} · {SITE_PROFILE.duration}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#2D5AE5]">
                  {SITE_PROFILE.location}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Scroll-drawn Vertical Journey Timeline */}
          <div ref={timelineRef} className="relative pl-8 lg:col-span-7 md:pl-12">
            {/* Static track */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-2.5 top-2 w-[1px] bg-[#111318]/15 md:left-3.5"
            />
            {/* Scroll-drawn cobalt spine */}
            <div
              ref={spineRef}
              aria-hidden="true"
              className="absolute bottom-2 left-2.5 top-2 w-[2px] origin-top bg-gradient-to-b from-[#3B6DFF] via-[#7C6CF0] to-[#111318] md:left-3.5"
            />

            <div className="space-y-8">
              {TIMELINE_ITEMS.map((item) => (
                <div
                  key={`${item.year}-${item.title}`}
                  className="timeline-entry relative rounded-2xl border border-[#111318]/10 bg-[#FAF8F3] p-6 shadow-[0_12px_32px_-24px_rgba(17,19,24,0.28)]"
                >
                  {/* Node marker */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[27px] top-7 h-3 w-3 rounded-full border-2 border-[#3B6DFF] bg-[#F4F1EA] md:-left-[39px]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="tnum font-mono text-xs font-semibold text-[#2D5AE5]">
                      {item.year}
                    </span>
                    <span className="rounded-full border border-[#111318]/12 bg-[#ECE8DD] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#4E5463]">
                      {item.phase}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-medium tracking-[-0.02em] text-[#111318] md:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#666D7D]">
                    {item.org}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#474D5B]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
