import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Briefcase, FileText, Github, Linkedin, MapPin, Rocket } from "lucide-react";
import { experienceYears, profile, venture } from "../data/profile";

/** Faint, slowly drifting code texture — decorative only. */
const CODE_LINES = [
  "app.MapGet(\"/api/loans/{id}\", async (Guid id, LoanDb db) => ...)",
  "services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)",
  "SELECT l.id, l.status FROM loans l WHERE l.branch_id = @branch;",
  "builder.Configuration.AddAzureKeyVault(vaultUri, credential);",
  "this.loans$ = this.api.getLoans().pipe(shareReplay(1));",
  "CREATE INDEX ix_loans_status ON loans (status, due_date);",
  "await using var tx = await db.Database.BeginTransactionAsync();",
  "- uses: azure/webapps-deploy@v3   # GitHub Actions",
  "var answer = await llm.CompleteAsync(prompt, context: chunks);",
];

function CodeBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_70%,transparent)]" aria-hidden>
      <div className="animate-drift absolute right-[-5%] top-0 w-[60%] font-mono text-[12px] leading-[2.4] text-white/[0.035]">
        {[...CODE_LINES, ...CODE_LINES, ...CODE_LINES, ...CODE_LINES].map((l, i) => (
          <p key={i} className="whitespace-nowrap" style={{ paddingLeft: `${(i * 37) % 120}px` }}>{l}</p>
        ))}
      </div>
    </div>
  );
}

function FloatingBadge({ className, delay, children }: { className: string; delay: number; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
      transition={{ opacity: { delay, duration: 0.5 }, scale: { delay, duration: 0.5 }, y: { delay, duration: 5, repeat: Infinity, ease: "easeInOut" } }}
      className={`absolute z-10 flex items-center gap-2.5 rounded-2xl border border-white/10 bg-ink-900/85 px-3.5 py-2.5 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.7)] backdrop-blur-md ${className}`}
    >
      {children}
    </motion.div>
  );
}

function PortraitCard() {
  const years = experienceYears();
  return (
    <div className="group relative mx-auto w-full max-w-[400px]">
      {/* Soft glow behind the card */}
      <div className="absolute -inset-6 rounded-[40px] bg-[radial-gradient(circle_at_30%_20%,rgba(111,156,255,0.35),transparent_60%),radial-gradient(circle_at_80%_90%,rgba(52,211,153,0.22),transparent_55%)] blur-2xl" aria-hidden />

      {/* Rotating gradient border */}
      <div className="relative overflow-hidden rounded-[30px] p-[1.5px]">
        <div className="absolute inset-[-60%] animate-[spin_9s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,#6f9cff_70deg,transparent_140deg,transparent_180deg,#34d399_250deg,transparent_320deg)] motion-reduce:animate-none" aria-hidden />
      <figure className="relative overflow-hidden rounded-[28px] bg-ink-900 p-2">
        <div className="relative overflow-hidden rounded-[22px] bg-[#d9dde3]">
          <img src={profile.photo} alt="Sravan Dubbaka — .NET Full Stack Developer and Software Engineer, Hyderabad" width={900} height={1198} fetchPriority="high" className="aspect-[4/5] w-full object-cover object-[50%_15%] transition duration-700 ease-out group-hover:scale-[1.03]" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-950/95 via-ink-950/40 to-transparent" />
          <figcaption className="absolute inset-x-0 bottom-0 p-5">
            <p className="font-display text-xl font-semibold text-white">{profile.name}</p>
            <p className="mt-0.5 text-sm text-fog-300">{profile.title}</p>
          </figcaption>
        </div>
        <div className="grid gap-1 px-3 pb-2 pt-3">
          <div className="flex items-center gap-3 rounded-xl px-2 py-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-white/[0.03] text-accent-soft"><Briefcase className="h-4 w-4" /></span>
            <div className="min-w-0 text-[13px]">
              <p className="truncate text-fog-100">Software Engineer · {profile.currentCompany}</p>
              <p className="text-fog-500">May 2023 – Present</p>
            </div>
          </div>
          <a href="#venture" className="flex items-center gap-3 rounded-xl px-2 py-2 transition hover:bg-white/[0.04]">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-white/[0.03] text-emerald-300"><Rocket className="h-4 w-4" /></span>
            <div className="min-w-0 text-[13px]">
              <p className="truncate text-fog-100">{venture.role} · {venture.name}</p>
              <p className="text-fog-500">AI & enterprise software engineering</p>
            </div>
          </a>
        </div>
      </figure>
      </div>

      <FloatingBadge className="right-3 top-5 sm:-right-6" delay={0.8}>
        <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /></span>
        <span className="text-[12px] font-medium text-fog-100">Open to opportunities</span>
      </FloatingBadge>
      <FloatingBadge className="left-3 top-[42%] sm:-left-8" delay={1.1}>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-accent-soft"><BadgeCheck className="h-4 w-4" /></span>
        <span className="leading-tight">
          <span className="block font-display text-sm font-semibold text-fog-100">{years} years</span>
          <span className="block text-[11px] text-fog-500">.NET · Angular · Azure</span>
        </span>
      </FloatingBadge>
    </div>
  );
}

const STACK = ["C#", ".NET Core", "ASP.NET Core Web API", "Angular v18", "PostgreSQL", "SQL Server", "Azure", "GitHub Actions"];

export function Hero() {
  const years = experienceYears();
  const [first, second] = profile.headline.split(". ");
  const stats = [
    { value: years, label: "Years of experience" },
    { value: "40%", label: "Faster SQL queries at FiNSTA" },
    { value: "Full-stack", label: ".NET Core + Angular" },
    { value: "Founder", label: venture.name },
  ];
  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-28 sm:pt-36">
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" aria-hidden />
      <div className="pointer-events-none absolute -top-48 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-accent-deep/15 blur-[130px]" aria-hidden />
      <CodeBackdrop />

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-fog-400">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-900 px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Software Engineer · Founder
            </span>
            <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> Hyderabad, India</span>
          </motion.div>

          <h1 className="mt-7 text-[2.3rem] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-[3.4rem]">
            <span className="sr-only">Sravan Dubbaka, .NET Full Stack Developer and Software Engineer — </span>
            <motion.span className="block" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
              {first}.
            </motion.span>
            <motion.span className="block bg-gradient-to-r from-accent-soft via-white to-emerald-200 bg-clip-text pb-1 text-transparent" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
              {second}
            </motion.span>
          </h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.32 }} className="mt-6 max-w-xl text-[16px] leading-relaxed text-fog-400">
            I'm <span className="text-fog-100">Sravan Dubbaka</span> — a .NET full stack developer and software engineer in Hyderabad with {years} years building enterprise FinTech software at{" "}
            <span className="text-fog-100">{profile.currentCompany}</span>, and the founder of{" "}
            <a href={venture.url} target="_blank" rel="noreferrer" className="text-fog-100 underline decoration-accent/50 underline-offset-4 hover:decoration-accent">{venture.name}</a>, where we build AI-powered and enterprise
            software for growing businesses.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.42 }} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">Explore my work <ArrowRight className="h-4 w-4" /></a>
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn-secondary"><FileText className="h-4 w-4" /> View resume</a>
            <a href="#contact" className="btn-ghost">Let's connect</a>
            <span className="mx-1 hidden h-5 w-px bg-line sm:block" />
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full p-2 text-fog-400 transition hover:bg-white/[0.05] hover:text-fog-100"><Linkedin className="h-[18px] w-[18px]" /></a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full p-2 text-fog-400 transition hover:bg-white/[0.05] hover:text-fog-100"><Github className="h-[18px] w-[18px]" /></a>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
          <PortraitCard />
        </motion.div>
      </div>

      <div className="container-x relative mt-14">
        <motion.dl initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-ink-900 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`flex flex-col-reverse p-5 sm:p-6 ${i % 2 === 1 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
              <dt className="mt-1 text-[12px] text-fog-500">{s.label}</dt>
              <dd className="font-display text-2xl font-semibold text-fog-100 sm:text-[1.75rem]">{s.value}</dd>
            </div>
          ))}
        </motion.dl>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-6 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[12px] text-fog-500">Daily stack</span>
          {STACK.map((t) => <span key={t} className="chip !text-[11.5px]">{t}</span>)}
        </motion.div>
      </div>
    </section>
  );
}
