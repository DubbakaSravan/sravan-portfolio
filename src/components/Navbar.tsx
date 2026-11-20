import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useActiveSection, useScrolled } from "../hooks/useActiveSection";
import { profile } from "../data/profile";

export const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "venture", label: "Venture" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "innovation", label: "AI" },
  { id: "contact", label: "Contact" },
];
const IDS = ["home", ...NAV.map((n) => n.id)];

export function Navbar() {
  const active = useActiveSection(IDS);
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? "border-b border-line bg-ink-950/80 backdrop-blur-xl" : "border-b border-transparent"}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-lg focus:bg-fog-100 focus:px-3 focus:py-2 focus:text-ink-950">Skip to content</a>
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Primary">
        <a href="#home" className="group flex items-center gap-2.5" aria-label={`${profile.name} — home`}>
          <img src={profile.avatar} alt="" width={32} height={32} className="h-8 w-8 rounded-full border border-line object-cover transition group-hover:border-accent/40" />
          <span className="hidden font-display text-sm font-semibold text-fog-100 sm:block">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-1 rounded-full border border-line bg-white/[0.02] p-1 md:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className={`relative block rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${active === n.id ? "text-fog-100" : "text-fog-400 hover:text-fog-100"}`} aria-current={active === n.id ? "true" : undefined}>
                {active === n.id && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/[0.07]" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
                <span className="relative">{n.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn-ghost hidden !px-3 !py-2 lg:inline-flex">Resume</a>
          <a href="#contact" className="btn-primary hidden !py-2 sm:inline-flex">Let's connect</a>
          <button className="rounded-lg p-2 text-fog-100 md:hidden" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "100vh" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-line bg-ink-950 md:hidden">
            <ul className="container-x flex flex-col py-6">
              {NAV.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                  <a href={`#${n.id}`} onClick={() => setOpen(false)} className={`flex items-center justify-between border-b border-line py-4 font-display text-2xl ${active === n.id ? "text-fog-100" : "text-fog-400"}`}>
                    {n.label}
                    <span className="font-mono text-xs text-fog-500">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
              <li className="grid grid-cols-2 gap-3 pt-6">
                <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn-secondary">Resume</a>
                <a href="#contact" onClick={() => setOpen(false)} className="btn-primary">Let's connect</a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
