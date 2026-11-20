import type { Role } from "../types";

/** Source: Sravan's resume. */
export const experience: Role[] = [
  {
    company: "Kapil IT Solutions Pvt. Ltd.",
    title: "Software Engineer · Full-Stack (.NET Core + Angular)",
    start: "May 2023",
    end: null,
    duration: "",
    location: "Hyderabad, India",
    project: "FiNSTA — Enterprise NBFC Loan Management Platform",
    summary:
      "FinTech / digital transformation: building the platform NBFCs use to run lending end to end — from digital onboarding and loan origination to disbursement and collections.",
    highlights: [
      "Engineered the digital transformation of core lending workflows — Loan Origination, Credit Processing, Disbursement and Collections — with .NET Core Web API and PostgreSQL.",
      "Built Angular v18 modules: digital onboarding portals, real-time loan-tracking dashboards and customer self-service interfaces.",
      "Cut SQL query response times by 40% by refactoring stored procedures, adding strategic indexes and optimising PostgreSQL schemas.",
      "Secured financial data with JWT authentication, Azure Key Vault for secrets and Azure Blob Storage for regulatory documents.",
      "Applied SOLID principles and Clean Architecture for a modular, testable backend that ships new features without regressions.",
      "Built GitHub Actions CI/CD pipelines to build, test and release to Azure App Services and IIS with zero-downtime deployments.",
      "Integrated credit bureaus, payment gateways and third-party financial systems through secure REST APIs.",
      "Authored Swagger/OpenAPI documentation and added structured logging and observability, reducing time to resolve production incidents.",
    ],
    stack: [".NET Core Web API", "C#", "Angular v18", "PostgreSQL", "Azure", "GitHub Actions", "JWT", "Swagger"],
  },
];

/** Key achievements (from the resume) — shown as the "Impact" strip. */
export const achievements = [
  { metric: "40%", label: "Faster SQL queries", detail: "Refactored PostgreSQL stored procedures, indexing and schema design under high-concurrency production load." },
  { metric: "CI/CD", label: "Automated releases", detail: "GitHub Actions pipelines replaced manual deployment steps across multiple environments." },
  { metric: "JWT + Key Vault", label: "Enterprise security", detail: "Security model across a multi-module FinTech platform for sensitive financial and customer data." },
  { metric: "OpenAPI", label: "Documented APIs", detail: "Swagger documentation across microservice APIs, speeding up front-end and third-party integration." },
  { metric: "Onboarding", label: "Faster loan applications", detail: "Angular digital-onboarding portal with automated workflows and real-time status visibility." },
];
