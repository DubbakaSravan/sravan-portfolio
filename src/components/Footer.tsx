import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Github, Linkedin, Mail, Phone } from "lucide-react";
import { missingProfileFields, phoneHref, profile, venture } from "../data/profile";
import { NAV } from "./Navbar";

export function Footer() {
  const links = [
    profile.github && { icon: Github, href: profile.github, label: "GitHub" },
    profile.linkedin && { icon: Linkedin, href: profile.linkedin, label: "LinkedIn" },
    profile.email && { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
    profile.mobile && { icon: Phone, href: phoneHref(), label: "Call" },
  ].filter(Boolean) as { icon: typeof Github; href: string; label: string }[];
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold text-fog-100">{profile.name}</p>
          <p className="mt-1 text-sm text-fog-500">.NET Full Stack Developer · Founder of <a href={venture.url} target="_blank" rel="noreferrer" className="hover:text-fog-100">{venture.name}</a></p>
          <p className="mt-1 text-xs text-fog-500">Software Engineer in Hyderabad · From {profile.hometown}, Telangana</p>
          <p className="mt-2 text-sm text-fog-400">
            {profile.email && <a href={`mailto:${profile.email}`} className="hover:text-fog-100">{profile.email}</a>}
            {profile.mobile && <> · <a href={phoneHref()} className="hover:text-fog-100">{profile.mobile}</a></>}
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-fog-400">
          {NAV.map((n) => <a key={n.id} href={`#${n.id}`} className="hover:text-fog-100">{n.label}</a>)}
        </nav>
        {links.length > 0 && (
          <div className="flex gap-2">
            {links.map((l) => (
              <a key={l.label} href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={l.label} className="rounded-lg border border-line p-2.5 text-fog-400 transition hover:border-white/15 hover:text-fog-100"><l.icon className="h-4 w-4" /></a>
            ))}
          </div>
        )}
      </div>
      <div className="container-x flex flex-col gap-2 border-t border-line py-6 text-xs text-fog-500 sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
        <span className="font-mono">Built with React · TypeScript · Tailwind CSS · Framer Motion</span>
      </div>
    </footer>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.a href="#home" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} className="fixed bottom-5 right-5 z-40 rounded-full border border-line bg-ink-900/90 p-3 text-fog-300 shadow-card backdrop-blur transition hover:text-fog-100" aria-label="Back to top">
          <ArrowUp className="h-4 w-4" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

/** Development-only reminder of unfilled profile details (never shown in production builds). */
export function DevBanner() {
  const [hidden, setHidden] = useState(false);
  if (!import.meta.env.DEV || hidden || missingProfileFields.length === 0) return null;
  return (
    <div className="fixed bottom-5 left-5 z-40 max-w-xs rounded-xl border border-amber-400/30 bg-ink-900/95 p-4 text-xs text-amber-200 shadow-card backdrop-blur">
      <p className="font-semibold">Dev note — add in src/data/profile.ts:</p>
      <p className="mt-1 font-mono text-amber-200/80">{missingProfileFields.join(", ")}</p>
      <p className="mt-1 text-amber-200/60">Empty items are hidden on the live site.</p>
      <button onClick={() => setHidden(true)} className="mt-2 underline">Dismiss</button>
    </div>
  );
}
