import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { STATUS_META } from "../data/projects";
import type { ProjectStatus } from "../types";

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({ index, eyebrow, title, intro }: { index: string; eyebrow: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <Reveal className="mb-14 max-w-2xl">
      <p className="eyebrow">
        <span className="text-fog-500">{index}</span>
        <span className="h-px w-6 bg-accent/50" />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-[2.6rem]">{title}</h2>
      {intro && <p className="mt-5 text-[15px] leading-relaxed text-fog-400">{intro}</p>}
    </Reveal>
  );
}

const TONES: Record<string, string> = {
  emerald: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
  sky: "border-sky-400/25 bg-sky-400/10 text-sky-300",
  amber: "border-amber-400/25 bg-amber-400/10 text-amber-300",
  violet: "border-violet-400/25 bg-violet-400/10 text-violet-300",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const meta = STATUS_META[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${TONES[meta.tone]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {meta.label}
    </span>
  );
}
