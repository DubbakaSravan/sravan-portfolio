import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, ExternalLink, Github, Target, Wrench, X } from "lucide-react";
import { projectFilters, projects } from "../../data/projects";
import type { Project } from "../../types";
import { Reveal, SectionHeader, StatusBadge } from "../ui";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { ProjectVisual } from "./ProjectVisual";

const HASH_PREFIX = "#project/";

export function Projects() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>("All");
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  // Deep links: /#project/finsta opens that project's details.
  useEffect(() => {
    const sync = () => setOpenSlug(location.hash.startsWith(HASH_PREFIX) ? location.hash.slice(HASH_PREFIX.length) : null);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const open = (slug: string) => {
    history.pushState(null, "", `${HASH_PREFIX}${slug}`);
    setOpenSlug(slug);
  };
  const close = useCallback(() => {
    history.pushState(null, "", "#projects");
    setOpenSlug(null);
  }, []);

  const shown = projects.filter((p) => filter === "All" || p.category === filter);
  const current = projects.find((p) => p.slug === openSlug) ?? null;

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeader
          index="04"
          eyebrow="Featured projects"
          title={<>Products I've <span className="text-gradient">engineered.</span></>}
          intro="Professional work, personal products and concepts — each clearly labelled. Open any project for the problem, solution, architecture and my role."
        />
        <div className="no-scrollbar -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="tablist" aria-label="Filter projects">
          {projectFilters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`shrink-0 rounded-full border px-4 py-2 text-[13px] transition ${filter === f ? "border-white/20 bg-white/[0.08] text-fog-100" : "border-line text-fog-400 hover:text-fog-100"}`}
            >
              {f}
              <span className="ml-1.5 font-mono text-[11px] text-fog-500">{f === "All" ? projects.length : projects.filter((p) => p.category === f).length}</span>
            </button>
          ))}
        </div>

        <motion.ul layout className="grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <motion.li layout key={p.slug} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.4, delay: i * 0.04 }}>
                <button onClick={() => open(p.slug)} className="card group block h-full w-full overflow-hidden text-left transition duration-300 hover:border-white/15" aria-label={`Open details for ${p.name}`}>
                  <ProjectVisual project={p} />
                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <StatusBadge status={p.status} />
                      <span className="font-mono text-[11px] text-fog-500">{p.category}</span>
                    </div>
                    <h3 className="mt-4 flex items-center gap-2 text-xl font-semibold">
                      {p.name}
                      <ArrowUpRight className="h-4 w-4 text-fog-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fog-100" />
                    </h3>
                    <p className="mt-1 text-sm text-fog-400">{p.tagline}</p>
                    <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-fog-400">{p.overview}</p>
                    <div className="mt-5 flex flex-wrap gap-1.5">{p.stack.slice(0, 5).map((s) => <span key={s} className="chip">{s}</span>)}</div>
                  </div>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        <Reveal className="mt-8 text-center font-mono text-xs text-fog-500">Professional project details are described at a high level to respect employer confidentiality.</Reveal>
      </div>
      <ProjectModal project={current} onClose={close} />
    </section>
  );
}

function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.article
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl border border-line bg-ink-900 sm:rounded-3xl"
          >
            <button onClick={onClose} autoFocus className="absolute right-4 top-4 z-10 rounded-full border border-line bg-ink-950/80 p-2 text-fog-300 backdrop-blur hover:text-fog-100" aria-label="Close project details">
              <X className="h-4 w-4" />
            </button>
            <ProjectVisual project={project} large />
            <div className="space-y-10 p-6 sm:p-10">
              <header>
                <div className="flex flex-wrap items-center gap-3"><StatusBadge status={project.status} /><span className="font-mono text-xs text-fog-500">{project.category}</span></div>
                <h3 id="project-title" className="mt-4 text-3xl font-semibold">{project.name}</h3>
                <p className="mt-1 text-fog-400">{project.tagline}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-fog-300">{project.overview}</p>
                <p className="mt-3 text-sm italic text-fog-500">{project.statusNote}</p>
              </header>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-line bg-ink-850 p-6">
                  <p className="flex items-center gap-2 text-sm font-semibold text-fog-100"><Target className="h-4 w-4 text-rose-300" /> Business problem</p>
                  <p className="mt-3 text-sm leading-relaxed text-fog-400">{project.problem}</p>
                </div>
                <div className="rounded-2xl border border-line bg-ink-850 p-6">
                  <p className="flex items-center gap-2 text-sm font-semibold text-fog-100"><Wrench className="h-4 w-4 text-emerald-300" /> Technical solution</p>
                  <p className="mt-3 text-sm leading-relaxed text-fog-400">{project.solution}</p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-fog-500">Architecture</h4>
                <div className="mt-4"><ArchitectureDiagram layers={project.architecture} hue={project.visual.hue} /></div>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-fog-500">Key features</h4>
                  <ul className="mt-4 space-y-2.5">{project.features.map((f) => <li key={f} className="flex gap-2.5 text-sm text-fog-300"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-soft" />{f}</li>)}</ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-fog-500">My contribution</h4>
                  <ul className="mt-4 space-y-2.5">{project.contribution.map((c) => <li key={c} className="flex gap-2.5 text-sm text-fog-300"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-fog-400" />{c}</li>)}</ul>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-fog-500">Technology stack</h4>
                <div className="mt-4 flex flex-wrap gap-2">{project.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
              </div>

              {(project.links?.live || project.links?.code) && (
                <div className="flex flex-wrap gap-3 border-t border-line pt-6">
                  {project.links.live && <a href={project.links.live} target="_blank" rel="noreferrer" className="btn-primary">View project <ExternalLink className="h-4 w-4" /></a>}
                  {project.links.code && <a href={project.links.code} target="_blank" rel="noreferrer" className="btn-secondary"><Github className="h-4 w-4" /> Source code</a>}
                </div>
              )}
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
