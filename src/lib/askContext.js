// src/lib/askContext.js
import { PROFILE, PROJECTS } from "@/data/portfolio";

export function buildPortfolioContext() {
  const projectsText = PROJECTS.map((p) =>
    [
      `Project: ${p.title} (${p.slug})`,
      `Problem: ${p.problem}`,
      `Constraint: ${p.constraint}`,
      `Outcome: ${p.outcome}`,
      `Stack: ${p.stack.join(", ")}`,
      `Next improvement: ${p.whatToImproveNext}`,
    ].join("\n")
  ).join("\n\n");

  return [
    `Profile: ${PROFILE.name} — ${PROFILE.role}`,
    `Summary: ${PROFILE.summary}`,
    `Core Stack: ${PROFILE.stack.join(", ")}`,
    "",
    projectsText,
  ].join("\n");
}

export function buildFallbackAnswer(question) {
  const q = question.toLowerCase();

  const matchedProjects = PROJECTS.filter((p) => {
    const haystack = `${p.title} ${p.slug} ${p.problem} ${p.constraint} ${
      p.outcome
    } ${p.stack.join(" ")}`.toLowerCase();
    return q
      .split(/\s+/)
      .filter((word) => word.length >= 3)
      .some((word) => haystack.includes(word));
  });

  if (matchedProjects.length > 0) {
    const top = matchedProjects[0];
    return {
      mode: "fallback",
      answer: `${top.title}: ${top.outcome} Trade-off/constraint: ${top.constraint} Next step: ${top.whatToImproveNext}`,
      sources: [top.slug],
    };
  }

  return {
    mode: "fallback",
    answer: `${PROFILE.name} (${PROFILE.role}) uses ${PROFILE.stack.join(
      ", "
    )}. Available case studies: ${PROJECTS.map((p) => p.title).join(", ")}.`,
    sources: PROJECTS.map((p) => p.slug),
  };
}
