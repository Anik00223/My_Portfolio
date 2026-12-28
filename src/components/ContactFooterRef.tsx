"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  Check,
  Copy,
  Send,
  X,
} from "lucide-react";
import { SITE_PROFILE, type DoorRoomId } from "@/data/portfolio";
import { smoothScrollTo } from "./Providers";

interface ContactFooterRefProps {
  onOpenRoom: (roomId: DoorRoomId | "all") => void;
}

export function ContactFooterRef({ onOpenRoom }: ContactFooterRefProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    const update = () => {
      try {
        setIstTime(
          new Intl.DateTimeFormat("en-US", {
            timeZone: SITE_PROFILE.timezone,
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          })
            .format(new Date())
            .toLowerCase()
            .replace(" ", "")
        );
      } catch {
        setIstTime("IST");
      }
    };
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE_PROFILE.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErr("Please fill in your name, email, and message.");
      return;
    }
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    setSent(true);
    window.open(
      `mailto:${SITE_PROFILE.email}?subject=${subject}&body=${body}`,
      "_self"
    );
  };

  return (
    <footer
      id="contact"
      className="relative z-10 overflow-hidden rounded-t-[36px] border-t border-white/10 bg-[#121619] pt-24 pb-10 text-[#F4F3EE] md:pt-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Main Call-to-Action Block (exact video footer!) */}
        <div className="max-w-3xl pb-20">
          <div className="mb-5 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4CE0B0]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A2AAB4]">
              Available for research &amp; engineering opportunities
            </span>
          </div>

          <h2 className="text-[clamp(2.55rem,5.8vw,5.15rem)] font-semibold leading-[1.01] tracking-[-0.045em] text-[#F4F3EE]">
            Got a project?
            <br />
            Let&apos;s build it together.
          </h2>

          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-[#9DA5B0]">
            I&apos;m always interested in meaningful research, exciting
            engineering challenges and opportunities to build something
            impactful.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => setFormOpen(true)}
              data-cursor="Write"
              className="group inline-flex items-center gap-3 rounded-full bg-[#F4F3EE] py-2 pl-6 pr-2 text-sm font-medium text-[#121619] transition hover:bg-[#D47126] hover:text-white"
            >
              <span>Start a conversation</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#121619] text-[#F4F3EE] transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => smoothScrollTo("#projects")}
              className="rounded-full border border-white/18 px-5 py-3 text-sm font-medium text-[#E4E6EB] transition hover:border-white/45"
            >
              See my work
            </button>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-3 font-mono text-[11px] text-[#C8CDD6] transition hover:border-[#D4B16A]/60"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#4CE0B0]" />
                  <span>Copied {SITE_PROFILE.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#D4B16A]" />
                  <span>{SITE_PROFILE.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Exact 3-Column Footer Directory */}
        <div className="grid grid-cols-2 gap-10 border-t border-white/10 pt-12 text-sm md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7E8794]">
              Work
            </p>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-6 text-[#D8DCE2]">
              <button type="button" onClick={() => onOpenRoom("flagship")} className="text-left hover:text-white">
                Priority Flagships
              </button>
              <button type="button" onClick={() => onOpenRoom("research")} className="text-left hover:text-white">
                Research
              </button>
              <button type="button" onClick={() => onOpenRoom("ai-systems")} className="text-left hover:text-white">
                AI &amp; Concepts
              </button>
              <button type="button" onClick={() => onOpenRoom("product")} className="text-left hover:text-white">
                Product Dev
              </button>
              <button type="button" onClick={() => onOpenRoom("all")} className="text-left text-[#6BE097] hover:underline">
                All 8 Projects →
              </button>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7E8794]">
              Navigate
            </p>
            <div className="flex flex-col gap-2.5 text-[#D8DCE2]">
              <button type="button" onClick={() => smoothScrollTo("#home")} className="text-left hover:text-white">
                Home
              </button>
              <button type="button" onClick={() => smoothScrollTo("#about")} className="text-left hover:text-white">
                About
              </button>
              <button type="button" onClick={() => smoothScrollTo("#projects")} className="text-left hover:text-white">
                Projects
              </button>
              <button type="button" onClick={() => smoothScrollTo("#experience")} className="text-left hover:text-white">
                Experience
              </button>
              <a
                href={SITE_PROFILE.resumePath}
                download="Anik-Das-Resume.pdf"
                className="hover:text-white"
              >
                Download Resume
              </a>
            </div>
          </div>

          <div className="col-span-2 md:col-span-5">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7E8794]">
              Status &amp; Direct
            </p>
            <div className="grid grid-cols-1 gap-2 text-[#B8C0CA] sm:grid-cols-2">
              <div className="space-y-1.5 text-xs">
                <p>Open to collaborate</p>
                <p>{SITE_PROFILE.location}</p>
                <p className="tnum">Local time {istTime || "IST"}</p>
              </div>
              <div className="flex flex-col gap-1.5 text-xs">
                <a
                  href={SITE_PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E4E6EB] hover:text-[#D4B16A]"
                >
                  GitHub · Anik00223
                </a>
                <a
                  href={SITE_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E4E6EB] hover:text-[#D4B16A]"
                >
                  LinkedIn · Anik Das
                </a>
                <a
                  href={SITE_PROFILE.phoneHref}
                  className="tnum text-[#E4E6EB] hover:text-[#D4B16A]"
                >
                  {SITE_PROFILE.phone}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-[#8E96A0]">
          <p>© 2026 Anik Das. Designed and developed by Anik Das.</p>
          <button
            type="button"
            onClick={() => smoothScrollTo("#home")}
            className="inline-flex items-center gap-1.5 text-[#D8DCE2] transition hover:text-[#D4B16A]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Contact Form Modal Drawer */}
      <AnimatePresence>
        {formOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFormOpen(false)}
            className="fixed inset-0 z-[115] flex items-center justify-center bg-black/78 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Send a message to Anik Das"
          >
            <motion.form
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleSubmit}
              noValidate
              className="relative w-full max-w-lg rounded-[26px] border border-white/14 bg-[#171C20] p-6 text-[#F4F3EE] shadow-2xl md:p-8"
            >
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                aria-label="Close contact form"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4B16A]">
                Start a conversation
              </p>
              <h3 className="mt-1.5 text-2xl font-medium tracking-[-0.03em]">
                Message Anik Das
              </h3>
              <p className="mt-1 text-xs text-[#9EA6B0]">
                Prepares a draft in your email app addressed to{" "}
                {SITE_PROFILE.email}.
              </p>

              <div className="mt-5 space-y-3.5">
                <input
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
                  className="w-full rounded-xl border border-white/12 bg-[#111518] px-4 py-3 text-sm text-white placeholder:text-[#6D7582] focus:border-[#D4B16A] focus:outline-none"
                />
                <input
                  type="email"
                  placeholder="Your email"
                  value={form.email}
                  onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
                  className="w-full rounded-xl border border-white/12 bg-[#111518] px-4 py-3 text-sm text-white placeholder:text-[#6D7582] focus:border-[#D4B16A] focus:outline-none"
                />
                <textarea
                  rows={4}
                  placeholder="Tell me about your research, role, or project..."
                  value={form.message}
                  onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))}
                  className="w-full resize-none rounded-xl border border-white/12 bg-[#111518] px-4 py-3 text-sm text-white placeholder:text-[#6D7582] focus:border-[#D4B16A] focus:outline-none"
                />
              </div>

              {err && (
                <p className="mt-3 text-xs text-[#F48A99]" role="alert">
                  {err}
                </p>
              )}
              {sent && (
                <p className="mt-3 rounded-lg border border-[#4CE0B0]/35 bg-[#4CE0B0]/10 px-3 py-2 text-xs text-[#6CE6BD]">
                  Email draft ready in your mail app!
                </p>
              )}

              <button
                type="submit"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F4F3EE] py-3.5 text-sm font-medium text-[#121619] transition hover:bg-[#D47126] hover:text-white"
              >
                <Send className="h-4 w-4" />
                <span>Compose Email</span>
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
