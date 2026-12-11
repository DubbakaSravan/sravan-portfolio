import { Compass, Languages, Layers, Rocket, Sparkles } from "lucide-react";
import { profile } from "../data/profile";
import { Reveal, SectionHeader } from "./ui";

const PILLARS = [
  { icon: Layers, title: "Enterprise FinTech", text: "Lending workflows, credit-bureau and payment-gateway integrations, and secure handling of regulated financial data." },
  { icon: Compass, title: "Requirements to design", text: "I start from the business problem — clarifying rules and edge cases — then apply SOLID and Clean Architecture." },
  { icon: Rocket, title: "Product mindset", text: "Outside work I build complete products — healthcare, hostel, salon and studio platforms — from data model to deployment." },
  { icon: Sparkles, title: "Moving toward AI", text: "I'm building practical AI features — LLM integrations, RAG and agents — into real software." },
];

export function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeader index="01" eyebrow="About" title={<>An engineer who thinks in <span className="text-gradient">systems and outcomes.</span></>} />
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="space-y-5 text-[15.5px] leading-[1.8] text-fog-400">
            <p>
              I'm a .NET Full Stack Developer and Software Engineer from {profile.hometown}, now working in Hyderabad at{" "}
              <span className="text-fog-100">Kapil IT Solutions</span>, where since May 2023 I've worked on{" "}
              <span className="text-fog-100">FiNSTA</span>, an enterprise loan management platform for Non-Banking Financial Companies. I work across the stack —{" "}
              <span className="text-fog-100">.NET Core Web API microservices</span>, <span className="text-fog-100">Angular v18</span> front ends, <span className="text-fog-100">PostgreSQL</span> and{" "}
              <span className="text-fog-100">Azure</span> — on lending workflows from digital onboarding and loan origination to disbursement and collections.
            </p>
            <p>
              Financial software taught me to put correctness and security first — transactions, validation, JWT authentication and secrets in Azure Key Vault — and then performance: refactoring stored
              procedures and indexes cut our SQL response times by 40%. I apply SOLID and Clean Architecture so the next developer can extend what I build, and I automate delivery with GitHub Actions.
            </p>
            <p>
              I'm also the founder of{" "}
              <a href="https://globaltechbeat.com" target="_blank" rel="noreferrer" className="text-fog-100 underline decoration-accent/50 underline-offset-4 hover:decoration-accent">Global Tech Beat</a>, an AI and
              enterprise software engineering company that builds AI-powered applications, custom software and web platforms for businesses — where I lead direction and architecture and stay hands-on in the build.
            </p>
            <p>
              Beyond my role I build full products end to end: a hospital management system, a dental clinic app, a live PG-management platform with payments and WhatsApp automations, and booking platforms for
              salons and studios. Owning the whole thing — schema, API, UI and deployment — is how I learn to think like a product owner, not just a ticket-closer.
            </p>
            <p>
              Today I'm investing in the next shift in software: <span className="text-fog-100">AI-powered applications</span> — LLM integrations, retrieval-augmented generation, local models with Ollama and
              agent workflows — while being clear about where that is still learning rather than production experience.
            </p>
            <blockquote className="mt-8 border-l-2 border-accent/60 pl-5 font-display text-xl leading-snug text-fog-100">“{profile.philosophy}”</blockquote>
          </Reveal>
          <div className="grid content-start gap-4 sm:grid-cols-2">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="card card-hover h-full p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white/[0.03] text-accent-soft"><p.icon className="h-5 w-5" /></span>
                  <h3 className="mt-5 text-base font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fog-400">{p.text}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.25} className="sm:col-span-2">
              <div className="card flex items-start gap-4 p-5">
                <Languages className="mt-0.5 h-5 w-5 shrink-0 text-fog-400" />
                <div>
                  <p className="text-sm text-fog-100">Languages</p>
                  <p className="mt-1 text-sm text-fog-400">{profile.languages.join(" · ")}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
