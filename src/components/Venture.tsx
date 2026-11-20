import { ArrowUpRight, BarChart3, BrainCircuit, Cloud, Code2, Mail, RefreshCcw, Smartphone } from "lucide-react";
import { venture } from "../data/profile";
import { Reveal, SectionHeader } from "./ui";

const ICONS = [BrainCircuit, Code2, Smartphone, Cloud, BarChart3, RefreshCcw];

export function Venture() {
  return (
    <section id="venture" className="section">
      <div className="container-x">
        <SectionHeader
          index="03"
          eyebrow="Venture"
          title={<>Founder of <span className="text-gradient">{venture.name}.</span></>}
          intro="Alongside my engineering role, I founded Global Tech Beat to help businesses turn ideas into AI-powered, production-grade software."
        />
        <Reveal>
          <div className="card overflow-hidden">
            <div className="relative grid gap-8 border-b border-line p-6 sm:p-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-400/10 blur-[90px]" aria-hidden />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-ink-850 font-display text-sm font-bold text-emerald-300">GTB</span>
                  <div>
                    <p className="font-display text-lg font-semibold text-fog-100">{venture.name}</p>
                    <p className="text-[13px] text-fog-500">{venture.role} · AI & Enterprise Software Engineering</p>
                  </div>
                </div>
                <p className="mt-6 font-display text-2xl font-semibold leading-snug text-fog-100 sm:text-[1.7rem]">“{venture.tagline}”</p>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-fog-400">{venture.description}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href={venture.url} target="_blank" rel="noreferrer" className="btn-primary">Visit {venture.domain} <ArrowUpRight className="h-4 w-4" /></a>
                  <a href={`mailto:${venture.email}`} className="btn-secondary"><Mail className="h-4 w-4" /> {venture.email}</a>
                </div>
              </div>
              <div className="relative grid content-start gap-6">
                <div>
                  <p className="text-xs uppercase tracking-wider text-fog-500">How we build</p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {venture.principles.map((p) => <span key={p} className="rounded-xl border border-line bg-white/[0.02] px-3 py-2.5 text-sm text-fog-100">{p}</span>)}
                  </div>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-fog-500">Industries</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">{venture.industries.map((i) => <span key={i} className="chip">{i}</span>)}</div>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-fog-500">My role</p>
                  <p className="mt-2 text-sm leading-relaxed text-fog-400">Company direction, solution architecture and hands-on engineering — scoping each build against a business objective, then designing and delivering it.</p>
                </div>
              </div>
            </div>
            <ul className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
              {venture.services.map((s, i) => {
                const Icon = ICONS[i]!;
                return (
                  <li key={s.title} className="bg-ink-900 p-6">
                    <Icon className="h-5 w-5 text-emerald-300/90" />
                    <p className="mt-4 text-sm font-semibold text-fog-100">{s.title}</p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-fog-500">{s.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
