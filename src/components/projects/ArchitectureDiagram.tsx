import { ChevronDown, ChevronRight } from "lucide-react";
import type { ArchitectureLayer } from "../../types";

/** Layered architecture diagram: horizontal flow on wide screens, vertical stack on mobile. */
export function ArchitectureDiagram({ layers, hue }: { layers: ArchitectureLayer[]; hue: number }) {
  return (
    <figure aria-label="Architecture diagram">
      <div className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
        {layers.map((layer, i) => (
          <div key={layer.label} className="flex flex-col items-center gap-2 md:flex-1 md:flex-row">
            <div className="w-full rounded-xl border border-line bg-ink-850 p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: `hsl(${hue} 85% 74%)` }}>{layer.label}</p>
              <ul className="mt-2 space-y-1.5">
                {layer.items.map((it) => <li key={it} className="rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-1.5 text-[12.5px] text-fog-300">{it}</li>)}
              </ul>
            </div>
            {i < layers.length - 1 && (
              <span className="text-fog-500" aria-hidden>
                <ChevronDown className="h-4 w-4 md:hidden" />
                <ChevronRight className="hidden h-4 w-4 md:block" />
              </span>
            )}
          </div>
        ))}
      </div>
      <figcaption className="mt-3 font-mono text-[11px] text-fog-500">Request flow: left → right</figcaption>
    </figure>
  );
}
