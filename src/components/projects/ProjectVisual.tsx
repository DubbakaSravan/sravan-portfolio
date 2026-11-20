import { Building2, Camera, Database, Hospital, Landmark, Scissors, Smile } from "lucide-react";
import type { Project } from "../../types";

const ICONS = { landmark: Landmark, hospital: Hospital, smile: Smile, scissors: Scissors, camera: Camera, database: Database, building: Building2 };

/**
 * Generated, product-neutral artwork for each project: an abstract app window (sidebar, stat
 * tiles, chart, rows) tinted per project. Not a screenshot — it never misrepresents a real UI.
 */
export function ProjectVisual({ project, large }: { project: Project; large?: boolean }) {
  const Icon = ICONS[project.visual.icon];
  const h = project.visual.hue;
  const accent = `hsl(${h} 85% 72%)`;
  const soft = `hsl(${h} 70% 60% / 0.14)`;
  const bars = [38, 62, 48, 80, 56, 72, 90, 64];
  return (
    <div className={`relative overflow-hidden ${large ? "aspect-[16/8]" : "aspect-[16/10]"}`} style={{ background: `radial-gradient(120% 90% at 85% 0%, hsl(${h} 70% 45% / 0.28), transparent 60%), #0b0d10` }} aria-hidden="true">
      <div className="grid-bg absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="absolute inset-x-[7%] bottom-0 top-[14%] overflow-hidden rounded-t-xl border border-white/10 bg-ink-900/90 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
        <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-3 py-2">
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" /><span className="h-1.5 w-1.5 rounded-full bg-white/20" /><span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="ml-2 h-1.5 w-24 rounded-full bg-white/[0.06]" />
        </div>
        <div className="flex h-full">
          <div className="hidden w-[22%] flex-col gap-2 border-r border-white/[0.06] p-3 sm:flex">
            <span className="mb-1 flex h-6 w-6 items-center justify-center rounded-md" style={{ background: soft, color: accent }}><Icon className="h-3.5 w-3.5" /></span>
            {[70, 55, 80, 45, 60].map((w, i) => <span key={i} className="h-1.5 rounded-full" style={{ width: `${w}%`, background: i === 0 ? accent : "rgba(255,255,255,0.07)" }} />)}
          </div>
          <div className="flex-1 space-y-3 p-3">
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-md border border-white/[0.06] bg-white/[0.02] p-2">
                  <span className="block h-1 w-1/2 rounded-full bg-white/10" />
                  <span className="mt-1.5 block h-2 w-3/4 rounded-full" style={{ background: i === 0 ? accent : "rgba(255,255,255,0.14)" }} />
                </div>
              ))}
            </div>
            <div className="flex h-[38%] items-end gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.02] p-2">
              {bars.map((b, i) => <span key={i} className="flex-1 rounded-sm" style={{ height: `${b}%`, background: i === 6 ? accent : soft }} />)}
            </div>
            {[0, 1].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-white/10" />
                <span className="h-1.5 flex-1 rounded-full bg-white/[0.07]" />
                <span className="h-1.5 w-8 rounded-full" style={{ background: soft }} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-ink-950/70 backdrop-blur" style={{ color: accent }}><Icon className="h-[18px] w-[18px]" /></span>
    </div>
  );
}
