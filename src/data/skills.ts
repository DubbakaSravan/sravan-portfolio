import type { Proficiency, SkillGroup } from "../types";

/**
 * Honest proficiency levels:
 *  professional — used in day-to-day production work (per resume)
 *  working      — used confidently in projects
 *  exploring    — learning, experiments and personal prototypes
 */
export const PROFICIENCY: Record<Proficiency, { label: string; description: string; dots: number }> = {
  professional: { label: "Professional", description: "Used in production work", dots: 3 },
  working: { label: "Working knowledge", description: "Used confidently in projects", dots: 2 },
  exploring: { label: "Exploring", description: "Learning & personal prototypes", dots: 1 },
};

export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    title: "Backend Engineering",
    icon: "server",
    summary: "My core strength — APIs, microservices, business logic and data access in .NET.",
    skills: [
      { name: "C#", level: "professional" },
      { name: ".NET Core / .NET 8", level: "professional" },
      { name: "ASP.NET Core Web API", level: "professional" },
      { name: "Microservices", level: "professional" },
      { name: "REST APIs", level: "professional" },
      { name: "Entity Framework Core", level: "professional" },
      { name: "ADO.NET", level: "professional" },
      { name: "LINQ", level: "professional" },
      { name: "JWT Authentication", level: "professional" },
      { name: "Swagger / OpenAPI", level: "professional" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Engineering",
    icon: "layout",
    summary: "Angular front ends for onboarding portals, dashboards and self-service apps.",
    skills: [
      { name: "Angular v18", level: "professional" },
      { name: "TypeScript", level: "professional" },
      { name: "RxJS", level: "professional" },
      { name: "JavaScript", level: "professional" },
      { name: "HTML5 / CSS3", level: "professional" },
      { name: "Bootstrap", level: "working" },
      { name: "React / Next.js", level: "working", note: "Personal products" },
    ],
  },
  {
    id: "database",
    title: "Database Engineering",
    icon: "database",
    summary: "Relational design and the performance work that keeps transactional systems fast.",
    skills: [
      { name: "PostgreSQL", level: "professional" },
      { name: "MS SQL Server", level: "professional" },
      { name: "Stored Procedures & Functions", level: "professional" },
      { name: "Query Optimisation", level: "professional", note: "40% faster queries at FiNSTA" },
      { name: "Indexing & Performance Tuning", level: "professional" },
      { name: "Database Design", level: "professional" },
      { name: "MongoDB", level: "exploring" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    icon: "cloud",
    summary: "Shipping and running software reliably on Azure.",
    skills: [
      { name: "Azure App Services", level: "professional" },
      { name: "Azure Key Vault", level: "professional" },
      { name: "Azure Blob Storage", level: "professional" },
      { name: "Azure Functions", level: "working" },
      { name: "GitHub Actions CI/CD", level: "professional" },
      { name: "IIS", level: "professional" },
      { name: "Git & GitHub", level: "professional" },
      { name: "Docker", level: "working" },
    ],
  },
  {
    id: "ai",
    title: "AI & Automation",
    icon: "sparkles",
    summary: "Where I'm investing my learning — practical AI features inside real products.",
    skills: [
      { name: "LLM Integration", level: "exploring" },
      { name: "Generative AI", level: "exploring" },
      { name: "Gemini API", level: "exploring" },
      { name: "Ollama (local LLMs)", level: "exploring" },
      { name: "AI Agents", level: "exploring" },
      { name: "RAG", level: "exploring" },
      { name: "Workflow Automation", level: "working", note: "WhatsApp & notification automations" },
    ],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    icon: "smartphone",
    summary: "Cross-platform apps backed by .NET APIs.",
    skills: [{ name: "Flutter", level: "working", note: "SmileCare clinic app" }],
  },
  {
    id: "architecture",
    title: "Practices & Domain",
    icon: "compass",
    summary: "How I build — and the domain I know best.",
    skills: [
      { name: "SOLID & Clean Architecture", level: "professional" },
      { name: "Agile / Scrum", level: "professional" },
      { name: "Code Reviews", level: "professional" },
      { name: "Unit Testing", level: "working" },
      { name: "Technical Documentation", level: "professional" },
      { name: "Third-party API Integration", level: "professional", note: "Credit bureaus, payment gateways" },
      { name: "FinTech · NBFC · Loan Management", level: "professional", note: "Domain expertise" },
    ],
  },
];
