import { Briefcase, Calendar } from "lucide-react";
import { WORK_EXPERIENCE } from "@/data/portfolio";

/**
 * Dedicated Work Experience section — strictly company, designation, verified dates,
 * and general non-confidential description.
 */
export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative bg-[#1A1D19] py-24 text-[#F4F3EE] md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#6BE097]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6BE097]" />
              Work Experience
            </p>
            <h2 className="text-[clamp(2.1rem,4.5vw,3.8rem)] font-semibold leading-[1.04] tracking-[-0.04em]">
              Professional experience.
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#9DA5B0]">
            Verified industry experience presented with strict respect for
            confidentiality.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {WORK_EXPERIENCE.map((exp) => (
            <article
              key={`${exp.company}-${exp.period}`}
              className="liquid-glass-dark relative overflow-hidden rounded-[26px] p-7 md:p-10"
            >
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#6BE097]/35 bg-[#1F9D76]/15 text-[#6BE097]">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold tracking-[-0.03em] text-[#F4F3EE] md:text-3xl">
                      {exp.company}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#6BE097]">
                      {exp.designation}
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-4 py-2 font-mono text-[11px] text-[#D8DCE2]">
                  <Calendar className="h-3.5 w-3.5 text-[#D4B16A]" />
                  <span>{exp.period}</span>
                  <span className="text-white/40">·</span>
                  <span className="text-[#9DA5B0]">{exp.duration}</span>
                </div>
              </div>

              <p className="mt-6 max-w-2xl border-t border-white/10 pt-5 text-sm leading-relaxed text-[#CFD5DE] md:text-[15.5px]">
                {exp.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
