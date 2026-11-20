import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cloud, Compass, Database, LayoutTemplate, Server, Smartphone, Sparkles } from "lucide-react";
import { PROFICIENCY, skillGroups } from "../data/skills";
import type { Proficiency } from "../types";
import { Reveal, SectionHeader } from "./ui";

const ICONS = { server: Server, layout: LayoutTemplate, database: Database, cloud: Cloud, sparkles: Sparkles, smartphone: Smartphone, compass: Compass };

function Dots({ level }: { level: Proficiency }) {
  const n = PROFICIENCY[level].dots;
  return (
    <span className="flex gap-1" aria-label={PROFICIENCY[level].label}>
      {[1, 2, 3].map((i) => <span key={i} className={`h-1.5 w-4 rounded-full ${i <= n ? (level === "exploring" ? "bg-violet-300/80" : level === "working" ? "bg-sky-300/80" : "bg-emerald-300/80") : "bg-white/10"}`} />)}
    </span>
  );
}

export function Skills() {
  const [active, setActive] = useState(skillGroups[0]!.id);
  const group = skillGroups.find((g) => g.id === active)!;
  const counts = (Object.keys(PROFICIENCY) as Proficiency[]).map((l) => [l, group.skills.filter((s) => s.level === l).length] as const);

  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeader
          index="05"
          eyebrow="Technical expertise"
          title="The toolkit, honestly rated."
          intro="Proficiency reflects real usage — not self-scored percentages. Professional means I use it in production work every day."
        />
        <Reveal className="mb-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-fog-400">
          {(Object.keys(PROFICIENCY) as Proficiency[]).map((l) => (
            <span key={l} className="flex items-center gap-2"><Dots level={l} /><span className="text-fog-300">{PROFICIENCY[l].label}</span> — {PROFICIENCY[l].description}</span>
          ))}
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0" role="tablist" aria-label="Skill categories" aria-orientation="vertical">
            {skillGroups.map((g) => {
              const Icon = ICONS[g.icon];
              const selected = g.id === active;
              return (
                <button
                  key={g.id}
                  role="tab"
                  id={`tab-${g.id}`}
                  aria-selected={selected}
                  aria-controls="skills-panel"
                  onClick={() => setActive(g.id)}
                  className={`flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${selected ? "border-white/15 bg-white/[0.06] text-fog-100" : "border-line text-fog-400 hover:border-white/10 hover:text-fog-100"}`}
                >
                  <Icon className={`h-4 w-4 ${selected ? "text-accent-soft" : ""}`} />
                  <span className="whitespace-nowrap">{g.title}</span>
                  <span className="ml-auto hidden font-mono text-[11px] text-fog-500 lg:block">{g.skills.length}</span>
                </button>
              );
            })}
          </div>

          <div id="skills-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="card min-h-[380px] p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold">{group.title}</h3>
                    <p className="mt-1.5 max-w-lg text-sm text-fog-400">{group.summary}</p>
                  </div>
                  <div className="flex gap-2 font-mono text-[11px] text-fog-500">
                    {counts.filter(([, n]) => n > 0).map(([l, n]) => <span key={l} className="chip">{n} {PROFICIENCY[l].label.split(" ")[0].toLowerCase()}</span>)}
                  </div>
                </div>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {group.skills.map((s, i) => (
                    <motion.li key={s.name} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }} className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-white/[0.02] px-4 py-3 transition hover:border-white/15 hover:bg-white/[0.04]">
                      <span>
                        <span className="block text-sm text-fog-100">{s.name}</span>
                        <span className="text-[11px] text-fog-500">{s.note ?? PROFICIENCY[s.level].label}</span>
                      </span>
                      <Dots level={s.level} />
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
