import {
  industryQuestion,
  notSureLabel,
  priorityHelper,
  priorityPrompt,
  priorityUnsureLabel,
  revenueQuestion,
  roleQuestion,
  systemOrder,
  teamSizeQuestion,
  timelineQuestion,
} from "./content";
import { niches } from "./niches";
import type { NicheKey, NicheSystemCopy, QuizQuestion, SystemKey } from "./types";

/** Same length for every niche, so the progress bar is right before the industry is picked. */
export const QUESTION_COUNT = 16;

export function nicheForIndustry(label: string | null | undefined): NicheKey | null {
  if (!label) return null;
  return industryQuestion.options.find((o) => o.label === label)?.niche ?? null;
}

const cache = new Map<NicheKey, QuizQuestion[]>();

/**
 * The full question list for one niche: industry, priority, the 8 systems,
 * volume, value, team size, role, revenue, timeline.
 */
export function buildQuestions(niche: NicheKey): QuizQuestion[] {
  const cached = cache.get(niche);
  if (cached) return cached;

  const copy = niches[niche];
  const list: QuizQuestion[] = [
    industryQuestion,
    {
      id: "priority",
      kind: "context",
      prompt: priorityPrompt,
      helper: priorityHelper,
      multi: true,
      options: [
        ...copy.priorityOptions.map((o) => ({ label: o.label, system: o.system })),
        { label: priorityUnsureLabel },
      ],
    },
    ...systemOrder.map(
      (key): QuizQuestion => ({
        id: key,
        kind: "system",
        prompt: copy.systems[key].prompt,
        options: copy.systems[key].options.map((label, points) => ({ label, points })),
      })
    ),
    {
      id: "volume",
      kind: "context",
      prompt: copy.volume.prompt,
      options: [...copy.volume.options.map((label) => ({ label })), { label: notSureLabel }],
    },
    {
      id: "ticket",
      kind: "context",
      prompt: copy.ticket.prompt,
      options: [...copy.ticket.options.map((label) => ({ label })), { label: notSureLabel }],
    },
    teamSizeQuestion,
    roleQuestion,
    { ...revenueQuestion, prompt: copy.revenuePrompt ?? revenueQuestion.prompt },
    timelineQuestion,
  ];

  cache.set(niche, list);
  return list;
}

/** The niche-specific copy for one system: hook, leak math, AI employees, first steps. */
export function systemContent(niche: NicheKey, key: SystemKey): NicheSystemCopy {
  return niches[niche].systems[key];
}
