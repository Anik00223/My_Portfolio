import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, AlertCircle, ExternalLink } from "lucide-react";

function RepoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}
import { PRIORITY_FLAGSHIPS } from "@/data/portfolio";

export function generateStaticParams() {
  return PRIORITY_FLAGSHIPS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PRIORITY_FLAGSHIPS.find((p) => p.slug === slug);
  if (!project) return { title: "Project — Anik Das" };
  return {
    title: `${project.title} — Case Study | Anik Das`,
    description: project.summary,
  };
}

export default async function FlagshipCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PRIORITY_FLAGSHIPS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <main className="min-h-screen bg-[#121619] text-[#F4F3EE]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] opacity-35 blur-3xl"
        style={{
          background: `radial-gradient(ellipse at 30% 0%, ${project.accent}, transparent 68%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1160px] px-6 py-12 md:px-10 md:py-16">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D8DCE2] transition hover:border-white/40"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <header className="mt-10 border-b border-white/10 pb-10">
          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            <span
              className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em]"
              style={{ color: project.accentSoft }}
            >
              FLAGSHIP {project.number} · {project.year}
            </span>
            <span
              className="rounded-full border px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em]"
              style={{
                borderColor: `${project.accent}66`,
                backgroundColor: `${project.accent}1A`,
                color: project.accentSoft,
              }}
            >
              {project.status}
            </span>
          </div>

          <h1 className="text-[clamp(2.5rem,5.4vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            {project.title}
          </h1>
          <p className="mt-3 max-w-3xl text-lg text-[#C9CFD8] md:text-xl">
            {project.tagline}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveHref && (
              <a
                href={project.liveHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[#111518]"
                style={{ backgroundColor: project.accentSoft }}
              >
                <span>Open Live Demo</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            {project.repoHref && (
              <a
                href={project.repoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-[#F4F3EE] hover:border-white/45"
              >
                <RepoIcon className="h-4 w-4" />
                <span>GitHub Repository</span>
              </a>
            )}
            {project.extraLink && (
              <a
                href={project.extraLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-[#CFD5DE] hover:border-white/40"
              >
                <span>{project.extraLink.label}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </header>

        {/* Verified Highlights */}
        <section className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {project.highlights.map((h) => (
            <div
              key={h.label}
              className="rounded-2xl border border-white/10 bg-[#171C20] p-5"
            >
              <p className="tnum text-2xl font-semibold text-[#F4F3EE] md:text-3xl">
                {h.value}
              </p>
              <p className="mt-1 text-xs font-medium text-[#DCE2EE]">{h.label}</p>
              <p className="mt-0.5 text-[11px] text-[#929AA6]">{h.note}</p>
            </div>
          ))}
        </section>

        {/* Problem + Verified Screenshot */}
        <section className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className={`space-y-4 ${project.screenshot ? "lg:col-span-6" : "lg:col-span-12"}`}>
            <h2 className="text-2xl font-semibold tracking-[-0.03em]">
              Problem &amp; Engineering Approach
            </h2>
            <p className="text-sm leading-relaxed text-[#BAC2CD] md:text-[15px]">
              {project.problem}
            </p>
            <div className="pt-2">
              <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#949CA8]">
                Verified Technology Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {project.verifiedStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[10.5px] text-[#E6E8EC]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {project.screenshot && (
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0D1114] p-2">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                  <Image
                    src={project.screenshot.src}
                    alt={project.screenshot.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-cover object-top"
                  />
                </div>
                <p className="px-2 pt-2.5 pb-1 font-mono text-[10px] text-[#9AA2AE]">
                  {project.screenshot.caption}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Architecture Breakdown */}
        <section className="mt-12">
          <h2 className="mb-5 text-2xl font-semibold tracking-[-0.03em]">
            Verified Architecture Pipeline
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {project.architectureSteps.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-white/10 bg-[#171C20] p-5"
              >
                <span
                  className="font-mono text-[10px] font-semibold tracking-[0.16em]"
                  style={{ color: project.accentSoft }}
                >
                  STEP {s.step}
                </span>
                <h3 className="mt-1.5 text-base font-medium text-[#F4F3EE]">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A3ABB6]">
                  {s.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Honest Limitations */}
        <section className="mt-12 rounded-2xl border border-white/12 bg-[#161B1E] p-6">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F0B35C]">
            <AlertCircle className="h-4 w-4" />
            <span>Honest Limitations &amp; Notes</span>
          </div>
          <ul className="mt-3.5 space-y-2 text-xs leading-relaxed text-[#C2C9D3] md:text-[13.5px]">
            {project.limitations.map((lim) => (
              <li key={lim}>• {lim}</li>
            ))}
          </ul>
          {project.honestNote && (
            <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[10px] text-[#8E96A0]">
              {project.honestNote}
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
