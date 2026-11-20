import { useEffect, useState } from "react";
import { AlertCircle, ArrowUpRight, CheckCircle2, Download, Github, Linkedin, Loader2, Mail, Phone, Send } from "lucide-react";
import { phoneHref, profile } from "../data/profile";
import { mailtoHref, onResumeClick, PREFILL_EVENT, resumeHref } from "../utils/links";
import { Reveal, SectionHeader } from "./ui";

type Field = "name" | "email" | "subject" | "message";
type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "mailto" } | { kind: "error"; message: string };

const EMPTY: Record<Field, string> = { name: "", email: "", subject: "", message: "" };

function validate(v: Record<Field, string>) {
  const e: Partial<Record<Field, string>> = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.subject.trim().length < 3) e.subject = "Add a short subject.";
  if (v.message.trim().length < 20) e.message = "Tell me a bit more (at least 20 characters).";
  if (v.message.length > 3000) e.message = "Please keep it under 3,000 characters.";
  return e;
}

export function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  // "Request resume" buttons pre-fill the form.
  useEffect(() => {
    const onPrefill = () => setValues((v) => ({ ...v, subject: v.subject || "Resume request", message: v.message || "Hi Sravan, could you please share your latest resume? " }));
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  const set = (f: Field, val: string) => {
    const next = { ...values, [f]: val };
    setValues(next);
    if (touched[f]) setErrors(validate(next));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(errs).length || honeypot) return;

    if (profile.contactEndpoint) {
      setStatus({ kind: "sending" });
      try {
        const res = await fetch(profile.contactEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...values, _subject: `Portfolio: ${values.subject}` }),
        });
        if (!res.ok) throw new Error(`The message service responded with ${res.status}.`);
        setStatus({ kind: "sent" });
        setValues(EMPTY);
        setTouched({});
      } catch (err) {
        setStatus({ kind: "error", message: (err as Error).message || "Network error." });
      }
      return;
    }
    if (profile.email) {
      // No delivery service configured: hand off to the visitor's email app — never pretend it was sent.
      window.location.href = mailtoHref(values.subject, `${values.message}\n\n— ${values.name} (${values.email})`);
      setStatus({ kind: "mailto" });
      return;
    }
    setStatus({ kind: "error", message: "The contact form isn't connected yet. Please reach out via LinkedIn or GitHub instead." });
  };

  const channels = [
    profile.email && { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    profile.mobile && { icon: Phone, label: "Phone", value: profile.mobile, href: phoneHref() },
    profile.linkedin && { icon: Linkedin, label: "LinkedIn", value: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: profile.linkedin },
    profile.github && { icon: Github, label: "GitHub", value: profile.github.replace(/^https?:\/\/(www\.)?/, ""), href: profile.github },
  ].filter(Boolean) as { icon: typeof Mail; label: string; value: string; href: string }[];

  const fieldClass = (f: Field) => `input ${touched[f] && errors[f] ? "!border-rose-400/60 focus:!ring-rose-400/20" : ""}`;

  return (
    <section id="contact" className="section">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] bg-gradient-to-t from-accent-deep/10 to-transparent" aria-hidden />
      <div className="container-x relative">
        <SectionHeader index="09" eyebrow="Contact" title={<>Have an idea? <span className="text-gradient">Let's engineer something great.</span></>} intro="Open to software engineering roles, product collaborations and freelance builds. I usually reply within a couple of days." />
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="space-y-4">
            {channels.map((c) => (
              <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="card card-hover group flex items-center gap-4 p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white/[0.03] text-accent-soft"><c.icon className="h-5 w-5" /></span>
                <span className="min-w-0">
                  <span className="block text-xs uppercase tracking-wider text-fog-500">{c.label}</span>
                  <span className="block truncate text-sm text-fog-100">{c.value}</span>
                </span>
                <ArrowUpRight className="ml-auto h-4 w-4 text-fog-500 transition group-hover:text-fog-100" />
              </a>
            ))}
            <a href={resumeHref()} onClick={onResumeClick} {...(profile.resumeUrl ? { target: "_blank", rel: "noreferrer" } : {})} className="card card-hover group flex items-center gap-4 p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white/[0.03] text-accent-soft"><Download className="h-5 w-5" /></span>
              <span>
                <span className="block text-xs uppercase tracking-wider text-fog-500">Resume</span>
                <span className="block text-sm text-fog-100">{profile.resumeUrl ? "View / download (PDF)" : "Request my latest resume"}</span>
              </span>
              <ArrowUpRight className="ml-auto h-4 w-4 text-fog-500 transition group-hover:text-fog-100" />
            </a>
            <div className="card p-5 text-sm leading-relaxed text-fog-400">
              <p className="text-fog-100">Good fit for</p>
              <ul className="mt-2 space-y-1.5">
                <li>• .NET backend & full-stack engineering roles</li>
                <li>• Founders turning an idea into a working product</li>
                <li>• Businesses needing AI or custom software — via <a href="https://globaltechbeat.com" target="_blank" rel="noreferrer" className="text-fog-100 underline decoration-accent/50 underline-offset-4">Global Tech Beat</a></li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form onSubmit={submit} noValidate className="card space-y-5 p-6 sm:p-8" aria-describedby="form-status">
              <div className="grid gap-5 sm:grid-cols-2">
                {(["name", "email"] as const).map((f) => (
                  <div key={f}>
                    <label htmlFor={f} className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-fog-400">{f === "name" ? "Name" : "Email"}</label>
                    <input id={f} type={f === "email" ? "email" : "text"} autoComplete={f} value={values[f]} onChange={(e) => set(f, e.target.value)} onBlur={() => { setTouched((t) => ({ ...t, [f]: true })); setErrors(validate(values)); }} className={fieldClass(f)} aria-invalid={!!(touched[f] && errors[f])} aria-describedby={`${f}-error`} placeholder={f === "name" ? "Your name" : "you@company.com"} />
                    {touched[f] && errors[f] && <p id={`${f}-error`} className="mt-1.5 text-xs text-rose-300">{errors[f]}</p>}
                  </div>
                ))}
              </div>
              <div>
                <label htmlFor="subject" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-fog-400">Subject</label>
                <input id="subject" value={values.subject} onChange={(e) => set("subject", e.target.value)} onBlur={() => { setTouched((t) => ({ ...t, subject: true })); setErrors(validate(values)); }} className={fieldClass("subject")} aria-invalid={!!(touched.subject && errors.subject)} aria-describedby="subject-error" placeholder="Role, project or idea" />
                {touched.subject && errors.subject && <p id="subject-error" className="mt-1.5 text-xs text-rose-300">{errors.subject}</p>}
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-fog-400">Message</label>
                <textarea id="message" rows={6} value={values.message} onChange={(e) => set("message", e.target.value)} onBlur={() => { setTouched((t) => ({ ...t, message: true })); setErrors(validate(values)); }} className={fieldClass("message")} aria-invalid={!!(touched.message && errors.message)} aria-describedby="message-error" placeholder="What are you building, and how can I help?" />
                <div className="mt-1.5 flex justify-between text-xs">
                  <span className="text-rose-300" id="message-error">{touched.message && errors.message}</span>
                  <span className="font-mono text-fog-500">{values.message.length}/3000</span>
                </div>
              </div>
              {/* Honeypot: hidden from people, often filled by bots. */}
              <input type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} className="hidden" aria-hidden="true" />

              <div id="form-status" aria-live="polite">
                {status.kind === "sent" && <p className="flex items-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-400/10 p-3 text-sm text-emerald-200"><CheckCircle2 className="h-4 w-4" /> Thanks — your message was delivered. I'll get back to you soon.</p>}
                {status.kind === "mailto" && <p className="flex items-center gap-2 rounded-xl border border-sky-400/25 bg-sky-400/10 p-3 text-sm text-sky-200"><Mail className="h-4 w-4" /> Your email app should have opened with the message ready — just press send.</p>}
                {status.kind === "error" && <p className="flex items-center gap-2 rounded-xl border border-rose-400/25 bg-rose-400/10 p-3 text-sm text-rose-200"><AlertCircle className="h-4 w-4 shrink-0" /> {status.message}</p>}
              </div>

              <button type="submit" disabled={status.kind === "sending"} className="btn-primary w-full sm:w-auto">
                {status.kind === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                {profile.contactEndpoint ? "Send message" : profile.email ? "Compose email" : "Send message"}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
