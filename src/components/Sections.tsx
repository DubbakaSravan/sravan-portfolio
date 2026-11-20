import { Bot, BrainCircuit, Cloud, Database, FileSearch, FlaskConical, GraduationCap, Layers3, LayoutTemplate, MessagesSquare, Rocket, ShieldCheck, Search, Workflow } from "lucide-react";
import { education } from "../data/profile";
import { Reveal, SectionHeader } from "./ui";

const STAGES = [
  { icon: Search, title: "Understand the business", text: "Clarify the real problem, the rules, the edge cases and what success looks like — before writing code." },
  { icon: Layers3, title: "Design the architecture", text: "Choose boundaries, data models and API contracts that can grow without a rewrite." },
  { icon: ShieldCheck, title: "Build secure services", text: "Validation, authentication, authorisation and transactional integrity built in from the start." },
  { icon: LayoutTemplate, title: "Craft the interface", text: "Clear, responsive screens that make complex workflows feel simple for the people using them." },
  { icon: Database, title: "Optimise data & performance", text: "Profile, index and rework queries so the system stays fast as the data grows." },
  { icon: Rocket, title: "Test, ship, improve", text: "Test the critical paths, deploy, observe how it's used, and iterate." },
];

export function Approach() {
  return (
    <section id="approach" className="section">
      <div className="container-x">
        <SectionHeader index="06" eyebrow="Engineering approach" title="How I engineer software." intro="Six stages I follow on every feature — from a vague requirement to something running reliably in production." />
        <ol className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {STAGES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.08}>
              <li className="card card-hover relative h-full overflow-hidden p-6">
                <span className="pointer-events-none absolute -right-2 -top-6 font-display text-[88px] font-bold leading-none text-white/[0.03]">{i + 1}</span>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white/[0.03] text-accent-soft"><s.icon className="h-5 w-5" /></span>
                  <span className="font-mono text-xs text-fog-500">Step {String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fog-400">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

const AI_AREAS = [
  { icon: Bot, title: "AI agents", text: "Tool-using assistants that complete multi-step tasks inside business software." },
  { icon: FileSearch, title: "RAG applications", text: "Answering questions over company documents with retrieval-augmented generation." },
  { icon: MessagesSquare, title: "LLM integrations", text: "Adding summarisation, extraction and drafting to existing .NET applications via APIs." },
  { icon: Workflow, title: "Workflow automation", text: "Replacing repetitive manual steps with reliable, auditable automated flows." },
  { icon: BrainCircuit, title: "AI-powered SaaS", text: "Products where AI is a core capability, not a bolted-on chatbot." },
  { icon: Cloud, title: "Cloud-native apps", text: "Containerised, observable services designed to scale on the cloud." },
];

const EXPERIMENTS = [
  "Calling LLMs (Gemini API) from .NET and web apps for generation and summarisation",
  "Running local models with Ollama for private, offline experiments",
  "Designing AI-assisted schema mapping for the Data Migration Platform concept",
  "Building an AI video-content pipeline (scripts, scenes, captions) as a personal product prototype",
];

export function Innovation() {
  return (
    <section id="innovation" className="section">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-[400px] max-w-4xl rounded-full bg-accent-deep/10 blur-[140px]" aria-hidden />
      <div className="container-x relative">
        <SectionHeader
          index="07"
          eyebrow="AI & innovation"
          title={<>Where software engineering is <span className="text-gradient">heading next.</span></>}
          intro="The areas I'm actively learning and prototyping in. This is exploration alongside my professional .NET work — not a claim of production AI experience."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AI_AREAS.map((a, i) => (
            <Reveal key={a.title} delay={(i % 3) * 0.06}>
              <div className="card card-hover h-full p-6">
                <a.icon className="h-5 w-5 text-accent-soft" />
                <h3 className="mt-4 text-base font-semibold">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fog-400">{a.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-6">
          <div className="card grid gap-6 p-6 sm:p-8 md:grid-cols-[auto_1fr]">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-400/10 text-violet-300"><FlaskConical className="h-5 w-5" /></span>
            <div>
              <p className="eyebrow !text-violet-300">Experimental work · personal</p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {EXPERIMENTS.map((e) => <li key={e} className="flex gap-2.5 text-sm text-fog-300"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-300" />{e}</li>)}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="section !pt-0">
      <div className="container-x">
        <SectionHeader index="08" eyebrow="Education" title="Foundations." />
        <Reveal>
          <ul className="card divide-y divide-line">
            {education.map((e, i) => (
              <li key={e.degree} className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:p-7">
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-line bg-white/[0.03] ${i === 0 ? "text-accent-soft" : "text-fog-500"}`}><GraduationCap className="h-5 w-5" /></span>
                <div className="flex-1">
                  <h3 className={i === 0 ? "text-lg font-semibold" : "text-base font-medium"}>{e.degree}</h3>
                  <p className="mt-0.5 text-sm text-fog-400">{e.institution}{e.note && <span className="text-fog-500"> · {e.note}</span>}</p>
                </div>
                <span className="chip self-start !text-xs sm:self-center">{e.period}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
