import { Building2, CheckCircle2, MapPin } from "lucide-react";
import { achievements, experience } from "../data/experience";
import { experienceYears } from "../data/profile";
import { Reveal, SectionHeader } from "./ui";

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeader index="02" eyebrow="Experience" title="Where I've been building." intro="Professional experience — production FinTech software used by lending institutions." />
        <ol className="relative ml-3 border-l border-line sm:ml-4">
          {experience.map((role) => (
            <li key={role.company + role.title} className="relative pb-2 pl-8 sm:pl-12">
              <span className="absolute -left-[9px] top-1.5 flex h-[18px] w-[18px] items-center justify-center rounded-full border border-accent/50 bg-ink-950">
                <span className="h-2 w-2 rounded-full bg-accent" />
              </span>
              <Reveal>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold">{role.title}</h3>
                    <p className="mt-1 flex items-center gap-1.5 text-fog-300"><Building2 className="h-4 w-4 text-fog-500" />{role.company}</p>
                  </div>
                  <p className="flex flex-wrap items-center gap-x-4 font-mono text-xs text-fog-500">
                    <span>{role.start} — {role.end ?? "Present"}{!role.end && ` · ${experienceYears()} yrs`}</span>
                    {role.location && <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{role.location}</span>}
                  </p>
                </div>
                <div className="card mt-6 p-6 sm:p-8">
                  <p className="eyebrow">Product</p>
                  <p className="mt-2 font-display text-lg font-semibold text-fog-100">{role.project}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-fog-400">{role.summary}</p>
                  <ul className="mt-6 grid gap-x-8 gap-y-3.5 md:grid-cols-2">
                    {role.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-sm leading-relaxed text-fog-300"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-soft/80" />{h}</li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">{role.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="mt-16">
          <p className="eyebrow mb-5">Key achievements</p>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {achievements.map((a) => (
              <div key={a.label} className="bg-ink-900 p-6">
                <p className="font-display text-2xl font-semibold text-fog-100">{a.metric}</p>
                <p className="mt-1 text-sm font-medium text-fog-300">{a.label}</p>
                <p className="mt-3 text-[13px] leading-relaxed text-fog-500">{a.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
