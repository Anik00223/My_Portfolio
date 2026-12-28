"use client";

import { useEffect, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  Phone,
  Send,
} from "lucide-react";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}
import { SITE_PROFILE } from "@/data/portfolio";
import { smoothScrollTo } from "./Providers";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState<string>("");
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: SITE_PROFILE.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime("IST · UTC+5:30");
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
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${SITE_PROFILE.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (
      !formState.name.trim() ||
      !formState.email.trim() ||
      !formState.message.trim()
    ) {
      setError("Please complete your name, email address, and message.");
      return;
    }

    const subject = encodeURIComponent(
      formState.subject.trim() || `Portfolio Inquiry from ${formState.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`
    );

    setSubmitted(true);
    window.open(
      `mailto:${SITE_PROFILE.email}?subject=${subject}&body=${body}`,
      "_self"
    );
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-[#05070C] pt-28 pb-12 text-[#F3F1EC] md:pt-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[960px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_top,rgba(59,109,255,0.18),transparent_68%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left: Closing statement + direct contact links */}
          <div className="lg:col-span-6">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.24em] text-[#6B93FF]">
              06 · Get In Touch
            </p>
            <h2 className="text-[clamp(2.6rem,5.8vw,5.2rem)] font-medium leading-[0.98] tracking-[-0.045em]">
              Have an idea{" "}
              <span className="editorial-italic font-normal text-[#DCE5FF]">
                worth
              </span>
              <br />
              building<span className="text-[#3B6DFF]">?</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#9DA6BC]">
              I&apos;m always interested in meaningful research, exciting
              engineering challenges and opportunities to build something
              impactful.
            </p>

            {/* Primary Email CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${SITE_PROFILE.email}`}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#3B6DFF] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#4D7BFF]"
              >
                <Mail className="h-4 w-4" />
                <span>{SITE_PROFILE.email}</span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-3.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D7DBE4] transition hover:border-white/40"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#4CE0B0]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Structured Links */}
            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={SITE_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#0B0F18] p-4 transition hover:border-[#3B6DFF]/50"
              >
                <div className="flex items-center gap-3">
                  <GitHubIcon className="h-4 w-4 text-[#9EB8FF]" />
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#8E96AA]">
                      GitHub
                    </p>
                    <p className="text-sm font-medium text-[#F3F1EC]">
                      Anik00223
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#8E96AA] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
              </a>

              <a
                href={SITE_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#0B0F18] p-4 transition hover:border-[#3B6DFF]/50"
              >
                <div className="flex items-center gap-3">
                  <LinkedInIcon className="h-4 w-4 text-[#9EB8FF]" />
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#8E96AA]">
                      LinkedIn
                    </p>
                    <p className="text-sm font-medium text-[#F3F1EC]">
                      Anik Das
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#8E96AA] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
              </a>

              <a
                href={SITE_PROFILE.phoneHref}
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#0B0F18] p-4 transition hover:border-[#3B6DFF]/50"
              >
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#9EB8FF]" />
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#8E96AA]">
                      Phone
                    </p>
                    <p className="tnum text-sm font-medium text-[#F3F1EC]">
                      {SITE_PROFILE.phone}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#8E96AA] transition group-hover:text-white" />
              </a>

              <a
                href={SITE_PROFILE.resumePath}
                download="Anik-Das-Resume.pdf"
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#0B0F18] p-4 transition hover:border-[#3B6DFF]/50"
              >
                <div className="flex items-center gap-3">
                  <Download className="h-4 w-4 text-[#9EB8FF]" />
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#8E96AA]">
                      Resume
                    </p>
                    <p className="text-sm font-medium text-[#F3F1EC]">
                      Download PDF
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#8E96AA] transition group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* Right: Contact Form (mailto handoff, transparent without backend) */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="frame-glow rounded-[26px] bg-[#0B0F18] p-6 md:p-8"
              noValidate
            >
              <div className="mb-6 flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9EB8FF]">
                  Send a Message
                </p>
                <span className="font-mono text-[10px] text-[#7D869C]">
                  Opens your mail client
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block space-y-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#949CB0]">
                    Your Name
                  </span>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, name: e.target.value }))
                    }
                    placeholder="Alex Sharma"
                    className="w-full rounded-xl border border-white/12 bg-[#070A12] px-4 py-3 text-sm text-[#F3F1EC] placeholder:text-[#5B6377] focus:border-[#3B6DFF] focus:outline-none"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#949CB0]">
                    Email Address
                  </span>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, email: e.target.value }))
                    }
                    placeholder="you@domain.com"
                    className="w-full rounded-xl border border-white/12 bg-[#070A12] px-4 py-3 text-sm text-[#F3F1EC] placeholder:text-[#5B6377] focus:border-[#3B6DFF] focus:outline-none"
                  />
                </label>
              </div>

              <label className="mt-4 block space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#949CB0]">
                  Subject
                </span>
                <input
                  type="text"
                  value={formState.subject}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, subject: e.target.value }))
                  }
                  placeholder="Research collaboration, engineering role, or project idea"
                  className="w-full rounded-xl border border-white/12 bg-[#070A12] px-4 py-3 text-sm text-[#F3F1EC] placeholder:text-[#5B6377] focus:border-[#3B6DFF] focus:outline-none"
                />
              </label>

              <label className="mt-4 block space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#949CB0]">
                  Message
                </span>
                <textarea
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, message: e.target.value }))
                  }
                  placeholder="Tell me a little about what you're building or exploring..."
                  className="w-full resize-none rounded-xl border border-white/12 bg-[#070A12] px-4 py-3 text-sm text-[#F3F1EC] placeholder:text-[#5B6377] focus:border-[#3B6DFF] focus:outline-none"
                />
              </label>

              {error && (
                <p className="mt-3 text-xs text-[#F48A99]" role="alert">
                  {error}
                </p>
              )}

              {submitted && (
                <p
                  className="mt-3 rounded-lg border border-[#1F9D76]/35 bg-[#1F9D76]/12 px-3.5 py-2.5 text-xs text-[#6CE6BD]"
                  role="status"
                >
                  Draft prepared in your default email app addressed to{" "}
                  {SITE_PROFILE.email}.
                </p>
              )}

              <button
                type="submit"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F3F1EC] px-6 py-3.5 text-sm font-medium text-[#07090F] transition hover:bg-[#3B6DFF] hover:text-white"
              >
                <Send className="h-4 w-4" />
                <span>Compose Email</span>
              </button>
            </form>
          </div>
        </div>

        {/* Minimal Editorial Footer Bar */}
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-[#C8CDD9]">
            Designed and developed by{" "}
            <span className="font-medium text-[#F3F1EC]">Anik Das</span>.
          </p>

          <div className="flex flex-wrap items-center gap-5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8E96AA]">
            <span>{SITE_PROFILE.location}</span>
            <span className="tnum text-[#B5BED1]">{istTime || "IST"}</span>
            <button
              type="button"
              onClick={() => smoothScrollTo("#top")}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[#D7DBE4] transition hover:border-[#3B6DFF] hover:text-white"
              aria-label="Back to top"
            >
              <span>Top</span>
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
