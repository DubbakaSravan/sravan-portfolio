import type { Project, ProjectStatus } from "../types";

export const STATUS_META: Record<ProjectStatus, { label: string; tone: string }> = {
  production: { label: "Production · Professional", tone: "emerald" },
  live: { label: "Live demo · Personal", tone: "emerald" },
  personal: { label: "Personal project", tone: "sky" },
  "in-development": { label: "In development", tone: "amber" },
  concept: { label: "Concept", tone: "violet" },
};

/**
 * Project data. Statuses are deliberately conservative — update them as projects ship.
 * Add `links.live` / `links.code` only for real, public URLs.
 */
export const projects: Project[] = [
  {
    slug: "finsta",
    name: "FiNSTA",
    tagline: "Enterprise NBFC loan management platform",
    category: "Professional",
    status: "production",
    statusNote: "Enterprise product at Kapil IT Solutions (May 2023 – present). I work full-stack across .NET Core and Angular as part of the team.",
    overview:
      "FiNSTA is an enterprise loan management platform that digitally transforms how Non-Banking Financial Companies run lending — from onboarding and origination to disbursement and collections.",
    problem:
      "NBFCs process high volumes of loans through manual, paper-heavy steps. They need fast, auditable workflows, secure handling of sensitive financial data, and integrations with credit bureaus and payment systems.",
    solution:
      ".NET Core Web API microservices over PostgreSQL with Angular v18 front ends, secured with JWT and Azure Key Vault, documented with OpenAPI and released through GitHub Actions to Azure App Services and IIS.",
    features: [
      "Loan origination, credit processing, disbursement and collections workflows",
      "Digital onboarding portal and customer self-service",
      "Real-time loan-tracking dashboards",
      "Credit bureau, payment gateway and third-party integrations",
      "Regulatory document handling on Azure Blob Storage",
      "Structured logging and observability",
    ],
    contribution: [
      "Built lending workflows with .NET Core Web API and PostgreSQL",
      "Developed Angular v18 onboarding, dashboard and self-service modules",
      "Cut SQL query response times by 40% (stored procedures, indexing, schema design)",
      "Implemented JWT + Azure Key Vault security and Blob Storage document handling",
      "Built GitHub Actions CI/CD to Azure App Services and IIS",
      "Wrote Swagger/OpenAPI docs for microservice APIs",
    ],
    stack: [".NET Core Web API", "C#", "Angular v18", "PostgreSQL", "Azure", "GitHub Actions", "JWT", "Swagger"],
    architecture: [
      { label: "Clients", items: ["Angular v18 portals", "Partner integrations"] },
      { label: "API layer", items: [".NET Core Web API microservices", "JWT · OpenAPI"] },
      { label: "Domain", items: ["Origination · Credit", "Disbursement · Collections"] },
      { label: "Data & cloud", items: ["PostgreSQL", "Azure Key Vault · Blob Storage"] },
    ],
    visual: { icon: "landmark", hue: 222 },
  },
  {
    slug: "nestiq",
    name: "NestIQ",
    tagline: "Smart PG & hostel management",
    category: "Business SaaS",
    status: "live",
    statusNote: "Personal product — deployed on Vercel with a public demo and source code.",
    overview:
      "NestIQ runs a paying-guest hostel end to end: an owner portal for rooms, tenants, rent and complaints, a tenant portal for payments and requests, and ten WhatsApp automations.",
    problem:
      "PG owners chase rent, complaints and electricity bills through phone calls and notebooks, and tenants have no single place to pay or track requests.",
    solution:
      "A Next.js 14 app with Google Sheets as a lightweight data store, Razorpay for online rent payments and Twilio WhatsApp for automated reminders, receipts and notices — deployed free on Vercel.",
    features: [
      "Owner dashboard with revenue and occupancy charts",
      "Interactive floor-wise room allocation view",
      "Tenant onboarding with automatic WhatsApp welcome and portal login",
      "Monthly rent generation, online payments (UPI/cards) and reminders",
      "Complaints, electricity bills and notices",
      "10 WhatsApp automation triggers",
    ],
    contribution: ["Designed and built the whole product", "Data model across 7 sheet tabs", "Razorpay and Twilio WhatsApp integrations", "Deployment on Vercel"],
    stack: ["Next.js 14", "JavaScript", "Google Sheets API", "Razorpay", "Twilio WhatsApp", "Vercel"],
    architecture: [
      { label: "Clients", items: ["Owner portal", "Tenant portal"] },
      { label: "App", items: ["Next.js 14 (API routes)"] },
      { label: "Services", items: ["Razorpay payments", "Twilio WhatsApp"] },
      { label: "Data", items: ["Google Sheets (7 tabs)"] },
    ],
    visual: { icon: "building", hue: 150 },
    links: { live: "https://pg-management-blush.vercel.app", code: "https://github.com/DubbakaSravan/PG-Management" },
  },
  {
    slug: "hospital-management",
    name: "Hospital Management System",
    tagline: "End-to-end hospital operations platform",
    category: "Healthcare",
    status: "personal",
    statusNote: "Full-stack project I designed and built end to end.",
    overview:
      "A hospital management platform covering patient registration through billing and reporting, built with a .NET 8 backend and an Angular 18 front end.",
    problem:
      "Small and mid-size hospitals often juggle separate tools (or paper) for registration, OP, pharmacy and billing, which leads to duplicate data entry and slow patient flow.",
    solution:
      "A single platform with role-based modules sharing one PostgreSQL database, exposed through a .NET 8 Web API and consumed by an Angular 18 SPA.",
    features: ["Patient management", "Doctor scheduling", "OP management", "Pharmacy management", "Billing", "Reports", "Hospital administration"],
    contribution: ["Architecture and database design", "Backend APIs with ADO.NET over PostgreSQL", "Angular 18 front end", "Billing and reporting logic"],
    stack: [".NET 8", "ADO.NET", "PostgreSQL", "Angular 18", "TypeScript"],
    architecture: [
      { label: "Client", items: ["Angular 18 SPA", "Role-based screens"] },
      { label: "API", items: [".NET 8 Web API", "Auth & roles"] },
      { label: "Modules", items: ["Patients · OP · Doctors", "Pharmacy · Billing · Reports"] },
      { label: "Data", items: ["ADO.NET", "PostgreSQL"] },
    ],
    visual: { icon: "hospital", hue: 190 },
  },
  {
    slug: "smilecare",
    name: "SmileCare",
    tagline: "Dental clinic management — web API + mobile app",
    category: "Healthcare",
    status: "personal",
    statusNote: "Full-stack project with a Flutter client.",
    overview:
      "SmileCare manages the daily running of a dental clinic: patients, appointments, treatments, billing and reports, with a Flutter app for the doctor.",
    problem:
      "Dental clinics need to track multi-visit treatment plans and appointments; generic clinic software rarely fits that workflow on a phone.",
    solution:
      "A .NET 8 API over PostgreSQL with a Flutter client, focused on a fast doctor dashboard and treatment tracking across visits.",
    features: ["Doctor dashboard", "Patient management", "Appointment scheduling", "Billing", "Treatment tracking", "Reports", "Clinic management"],
    contribution: ["API and database design", ".NET 8 backend", "Flutter mobile client", "Treatment-plan and billing workflows"],
    stack: [".NET 8", "Flutter", "PostgreSQL", "REST"],
    architecture: [
      { label: "Client", items: ["Flutter app", "Doctor dashboard"] },
      { label: "API", items: [".NET 8 Web API"] },
      { label: "Modules", items: ["Appointments · Patients", "Treatments · Billing"] },
      { label: "Data", items: ["PostgreSQL"] },
    ],
    visual: { icon: "smile", hue: 168 },
  },
  {
    slug: "salonflow",
    name: "SalonFlow",
    tagline: "Salon booking & business management platform",
    category: "Business SaaS",
    status: "personal",
    statusNote: "Product-style personal project.",
    overview:
      "SalonFlow helps salon owners run the business: customer bookings, staff, attendance, commissions and revenue — with WhatsApp notifications for customers.",
    problem:
      "Salon owners track bookings in chats, staff commissions on paper and revenue in their heads, which makes growth and accountability hard.",
    solution:
      "A booking front end for customers and an owner dashboard backed by a single data model for appointments, staff and payments, plus automated WhatsApp messages.",
    features: ["Customer booking", "Staff management", "Owner dashboard", "Revenue analytics", "Commission management", "Attendance", "WhatsApp notifications", "Business reporting"],
    contribution: ["Product scoping and data model", "Booking and dashboard features", "Commission and reporting logic", "WhatsApp notification integration"],
    stack: ["Full-stack web", "REST APIs", "Relational database", "WhatsApp integration"],
    architecture: [
      { label: "Clients", items: ["Customer booking", "Owner dashboard"] },
      { label: "API", items: ["Bookings · Staff", "Payments · Reports"] },
      { label: "Services", items: ["Commission engine", "Notifications (WhatsApp)"] },
      { label: "Data", items: ["Relational database"] },
    ],
    visual: { icon: "scissors", hue: 330 },
  },
  {
    slug: "studiolens",
    name: "StudioLens",
    tagline: "Studio booking & client management",
    category: "Business SaaS",
    status: "in-development",
    statusNote: "Actively being built as a reusable template for studios.",
    overview:
      "StudioLens is a booking and management platform for photography studios: bookings, leads, events, QR check-in and private album access for customers.",
    problem:
      "Studios lose leads across Instagram DMs and phone calls, and sharing albums securely with each client is manual.",
    solution:
      "A Next.js web app with a NestJS + Prisma API over PostgreSQL, sharing validation schemas between front end and back end.",
    features: ["Studio booking", "Lead management", "QR-based check-in", "Instagram integration", "Customer album access", "Event management"],
    contribution: ["Monorepo architecture", "Booking and lead workflows", "Shared Zod validation", "Admin-configurable branding"],
    stack: ["Next.js", "TypeScript", "NestJS", "Prisma", "PostgreSQL", "Tailwind CSS"],
    architecture: [
      { label: "Client", items: ["Next.js web app", "Admin panel"] },
      { label: "API", items: ["NestJS", "Shared Zod schemas"] },
      { label: "Services", items: ["Bookings · Leads · Events", "Albums · QR check-in"] },
      { label: "Data", items: ["Prisma", "PostgreSQL"] },
    ],
    visual: { icon: "camera", hue: 40 },
  },
  {
    slug: "data-migration",
    name: "Intelligent Data Migration Platform",
    tagline: "Validated, auditable migrations between systems",
    category: "Data Platform",
    status: "concept",
    statusNote: "Product concept and architecture — not yet built or launched.",
    overview:
      "A platform concept for moving data between databases and systems safely: connectors, schema mapping, validation, transformation, monitoring and full audit trails — with AI-assisted field mapping.",
    problem:
      "Data migrations are usually one-off scripts with little validation or traceability, so errors surface late and are hard to explain.",
    solution:
      "A pipeline of pluggable source/destination connectors, a mapping and transformation engine, validation rules and an audit log, with an LLM suggesting schema mappings for a human to approve.",
    features: ["Source & destination connectors", "Schema mapping", "Data validation", "Transformation engine", "Migration monitoring", "Audit logs", "AI-assisted mapping"],
    contribution: ["Problem definition", "System architecture", "Feature and data-flow design"],
    stack: [".NET (planned)", "PostgreSQL (planned)", "LLM integration (planned)"],
    architecture: [
      { label: "Sources", items: ["SQL Server · PostgreSQL", "Files · APIs"] },
      { label: "Engine", items: ["Schema mapping (AI-assisted)", "Transform · Validate"] },
      { label: "Control", items: ["Monitoring", "Audit trail · Error tracking"] },
      { label: "Destinations", items: ["Target databases", "Reports"] },
    ],
    visual: { icon: "database", hue: 265 },
  },
];

export const projectFilters = ["All", "Professional", "Healthcare", "Business SaaS", "Data Platform"] as const;
