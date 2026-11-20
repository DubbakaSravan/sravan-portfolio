export type ProjectStatus = "production" | "live" | "personal" | "in-development" | "concept";

export type ProjectCategory = "Professional" | "Healthcare" | "Business SaaS" | "Data Platform";

export interface ArchitectureLayer {
  label: string;
  items: string[];
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  category: ProjectCategory;
  status: ProjectStatus;
  /** What the status means, in plain words (shown on the card). */
  statusNote: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  contribution: string[];
  stack: string[];
  architecture: ArchitectureLayer[];
  /** Visual theme for the generated preview artwork. */
  visual: { icon: "landmark" | "hospital" | "smile" | "scissors" | "camera" | "database" | "building"; hue: number };
  /** Only real, public URLs. Leave undefined rather than inventing links. */
  links?: { live?: string; code?: string };
}

export type Proficiency = "professional" | "working" | "exploring";

export interface Skill {
  name: string;
  level: Proficiency;
  note?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: "server" | "layout" | "database" | "cloud" | "sparkles" | "smartphone" | "compass";
  summary: string;
  skills: Skill[];
}

export interface Role {
  company: string;
  title: string;
  /** Leave dates null until verified — the UI shows the duration only. */
  start: string | null;
  end: string | null;
  duration: string;
  location?: string;
  project: string;
  summary: string;
  highlights: string[];
  stack: string[];
}
