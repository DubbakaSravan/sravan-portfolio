/**
 * ─── Personal details ───
 * Source: Sravan's resume and confirmed links. Anything left empty is hidden on the site.
 */
export const profile = {
  name: "Sravan Dubbaka",
  firstName: "Sravan",
  title: "Full-Stack Software Engineer",
  roles: [".NET Core", "Angular", "Azure", "Microservices", "PostgreSQL"],
  /** Career start (YYYY-MM) — years of experience are calculated from this, so they stay current. */
  careerStart: "2023-05",
  currentCompany: "Kapil IT Solutions",
  location: "Hyderabad, Telangana, India",
  hometown: "Thadikal, Karimnagar",
  headline: "Engineering Scalable Solutions. Building Intelligent Products.",
  philosophy: "Don't just write code. Engineer solutions that create impact.",
  focusAreas: ["Full Stack Development", "Backend Engineering", "Cloud & DevOps", "AI & Automation"],
  languages: ["English (Professional)", "Telugu (Native)", "Hindi (Conversational)"],

  /** Professional headshot (optimised copies in public/images). */
  photo: "/images/sravan-dubbaka.jpg",
  avatar: "/images/sravan-dubbaka-avatar.jpg",

  email: "sravandubbaka99@gmail.com" as string,
  mobile: "+91 9963867283" as string,
  linkedin: "https://www.linkedin.com/in/sravan-dubbaka" as string,
  github: "https://github.com/DubbakaSravan" as string,
  /** Resume hosted on Google Drive (opens in a new tab). */
  resumeUrl: "https://drive.google.com/file/d/19_8w1twjOAE-rs129Nqg6cgLhOt0NRje/view?usp=drive_link" as string,
  /**
   * Contact form delivery. Paste a form endpoint (e.g. Formspree: https://formspree.io/f/xxxx)
   * or set VITE_CONTACT_ENDPOINT. Without it, the form opens the visitor's email app instead.
   */
  contactEndpoint: (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) ?? "",
} as const;

/** Sravan's company. Source: globaltechbeat.com. */
export const venture = {
  name: "Global Tech Beat",
  role: "Founder",
  url: "https://globaltechbeat.com",
  domain: "globaltechbeat.com",
  email: "hello@globaltechbeat.com",
  tagline: "Technology that keeps business's pulse.",
  description:
    "An AI and enterprise software engineering company that designs and builds AI-powered applications, enterprise software and web platforms for businesses that need their systems to run cleanly — not just launch well.",
  services: [
    { title: "AI & Machine Learning", text: "Generative AI features, assistants, RAG systems and document intelligence on real business data." },
    { title: "Custom Software", text: "Enterprise applications, internal tools, workflow systems and API platforms." },
    { title: "Web & Mobile", text: "Web apps, progressive web apps, mobile apps and customer portals." },
    { title: "Cloud & DevOps", text: "Cloud architecture, CI/CD pipelines, infrastructure and monitoring." },
    { title: "Data & Analytics", text: "Data platforms, dashboards, analytics and data migration." },
    { title: "Digital Transformation", text: "Legacy modernisation, process automation and system integration." },
  ],
  principles: ["Intelligent", "Scalable", "Secure", "Outcome-driven"],
  industries: ["Financial Services", "Healthcare", "Real Estate", "Retail", "Education", "Startups"],
} as const;

/** Display a phone number as "+91 99638 67283" and link it as tel:+919963867283. */
export const phoneHref = () => `tel:${profile.mobile.replace(/[^\d+]/g, "")}`;

/** Whole years + months since careerStart, e.g. "3.5+" for 3 years 6 months. */
export function experienceYears(now = new Date()) {
  const [y, m] = profile.careerStart.split("-").map(Number);
  const months = (now.getFullYear() - y!) * 12 + (now.getMonth() + 1 - m!);
  return `${Math.floor((months / 12) * 10) / 10}+`;
}

export const education = [
  { degree: "B.Tech — Computer Science & Engineering", institution: "Vivekananda Institute of Technology and Sciences, Karimnagar", note: "Affiliated to JNTUH", period: "2018 – 2022" },
  { degree: "Intermediate (MPC)", institution: "SPR Junior College, Hanamkonda", note: "", period: "2016 – 2018" },
  { degree: "SSC", institution: "TS Residential School, Karimnagar", note: "", period: "2015 – 2016" },
] as const;

export const missingProfileFields = (["email", "linkedin", "github", "resumeUrl", "contactEndpoint"] as const).filter((k) => !profile[k]);
