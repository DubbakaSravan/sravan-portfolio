import { profile } from "../data/profile";

export const PREFILL_EVENT = "portfolio:prefill-contact";

/** Resume link: the real file when configured, otherwise the contact section. */
export function resumeHref() {
  return profile.resumeUrl || "#contact";
}

/** When no resume file is configured, pre-fills the contact form with a resume request. */
export function onResumeClick() {
  if (!profile.resumeUrl) window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: "resume" }));
}

export function mailtoHref(subject: string, body: string) {
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
