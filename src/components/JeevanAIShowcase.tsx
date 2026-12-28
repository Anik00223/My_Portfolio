"use client";

import { useState } from "react";
import { Globe2, Mic, Info } from "lucide-react";
import { BODY_REGIONS, JeevanBody3D } from "./JeevanBody3D";

const LANGUAGES = [
  {
    code: "en",
    label: "English",
    prompt: "Describe where you feel discomfort — or tap a body region.",
  },
  {
    code: "as",
    label: "অসমীয়া",
    prompt: "ক’ত অসুবিধা অনুভৱ কৰিছে কওক — বা শৰীৰৰ অংশ বাছক।",
  },
  {
    code: "bn",
    label: "বাংলা",
    prompt: "কোথায় অস্বস্তি লাগছে বলুন — অথবা শরীরের অংশ নির্বাচন করুন।",
  },
  {
    code: "hi",
    label: "हिन्दी",
    prompt: "बताएँ कहाँ असुविधा है — या 3D मॉडल पर क्षेत्र चुनें।",
  },
];

export function JeevanAIShowcase() {
  const [regionId, setRegionId] = useState("thorax");
  const [langCode, setLangCode] = useState("en");
  const [listening, setListening] = useState(true);

  const activeRegion =
    BODY_REGIONS.find((r) => r.id === regionId) || BODY_REGIONS[1];
  const activeLang =
    LANGUAGES.find((l) => l.code === langCode) || LANGUAGES[0];

  return (
    <article
      id="project-jeevan-ai"
      className="relative overflow-hidden rounded-[28px] border border-[#111318]/10 bg-[#0A0E17] p-6 text-[#F3F1EC] md:p-10"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left: Interactive 3D Human Body Representation */}
        <div className="relative rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_50%_40%,rgba(59,109,255,0.16),#070A12_70%)] p-4 lg:col-span-6">
          <div className="flex items-center justify-between px-2 pt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#949CB0]">
            <span>3D Anatomy Concept · Drag to Rotate</span>
            <span className="text-[#4CE0B0]">Interactive</span>
          </div>

          <JeevanBody3D
            activeRegionId={regionId}
            onSelectRegion={setRegionId}
          />

          <div className="flex flex-wrap gap-2 px-2 pb-1">
            {BODY_REGIONS.map((region) => (
              <button
                key={region.id}
                type="button"
                onClick={() => setRegionId(region.id)}
                className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition ${
                  region.id === regionId
                    ? "border-[#4CE0B0]/55 bg-[#1F9D76]/15 text-[#4CE0B0]"
                    : "border-white/12 bg-white/[0.03] text-[#A2AAC0] hover:border-white/30"
                }`}
              >
                {region.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Editorial details + Multilingual Voice UI concept */}
        <div className="space-y-6 lg:col-span-6">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[11px] tracking-[0.18em] text-[#6B93FF]">
                PROJECT 02
              </span>
              <span className="rounded-full border border-[#7C6CF0]/40 bg-[#7C6CF0]/12 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#BDB2FF]">
                Concept &amp; Prototype
              </span>
            </div>

            <h3 className="text-[clamp(2rem,3.6vw,3rem)] font-medium tracking-[-0.035em]">
              Jeevan<span className="editorial-italic text-[#DCE5FF]">AI</span>
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#9DA6BC] md:text-[15px]">
              A multilingual, voice-enabled medical assistant concept pairing
              conversational guidance interfaces with an interactive 3D
              human-body representation.
            </p>
          </div>

          {/* Voice Interaction Interface Mockup */}
          <div className="rounded-2xl border border-white/10 bg-[#101522] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#949CB0]">
                <Globe2 className="h-3.5 w-3.5 text-[#6B93FF]" />
                <span>Multilingual Voice Concept</span>
              </div>
              <div className="flex gap-1">
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => setLangCode(l.code)}
                    className={`rounded-full px-2.5 py-1 text-[11px] transition ${
                      langCode === l.code
                        ? "bg-[#3B6DFF] text-white"
                        : "text-[#949CB0] hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Live animated voice bars */}
            <div className="mt-5 flex items-center gap-4">
              <button
                type="button"
                onClick={() => setListening((v) => !v)}
                aria-label={listening ? "Pause voice visualizer" : "Start voice visualizer"}
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition ${
                  listening
                    ? "border-[#3B6DFF] bg-[#3B6DFF]/20 text-[#9EB8FF]"
                    : "border-white/15 bg-white/[0.04] text-[#949CB0]"
                }`}
              >
                <Mic className="h-5 w-5" />
              </button>
              <div className="flex h-10 flex-1 items-center justify-between gap-1">
                {Array.from({ length: 24 }).map((_, i) => (
                  <span
                    key={i}
                    className={`w-1 rounded-full bg-gradient-to-t from-[#3B6DFF] to-[#7C6CF0] transition-opacity ${
                      listening ? "animate-wave-bar opacity-90" : "opacity-25"
                    }`}
                    style={{
                      height: `${18 + ((i * 19) % 24)}px`,
                      animationDelay: `${i * 0.06}s`,
                    }}
                  />
                ))}
              </div>
            </div>

            <p className="indic-text mt-4 text-sm text-[#DCE2F0]">
              “{activeLang.prompt}”
            </p>

            <div className="mt-4 border-t border-white/10 pt-3.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#4CE0B0]">
                Selected Zone: {activeRegion.label}
              </p>
              <p className="mt-1 text-xs text-[#949CB0]">{activeRegion.note}</p>
            </div>
          </div>

          <p className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs leading-relaxed text-[#9DA6BC]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6B93FF]" />
            <span>
              Honest scope note: JeevanAI is a UI and architectural concept —
              no clinical capabilities, diagnostic accuracy, or medical
              validation are claimed.
            </span>
          </p>
        </div>
      </div>
    </article>
  );
}
