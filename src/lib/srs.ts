import { createEmptyCard, fsrs, generatorParameters, Rating, State } from "ts-fsrs";
import type { Card as FsrsCard, Grade } from "ts-fsrs";

/**
 * Spaced repetition on FSRS (the scheduler Anki switched to).
 * 90% target retention is the standard trade-off between workload and recall.
 */
export const NEW_CARDS_PER_DAY = 10;

const scheduler = fsrs(
  generatorParameters({ request_retention: 0.9, enable_fuzz: true, maximum_interval: 365 }),
);

export type { FsrsCard, Grade };
export { Rating, State };

export function newCard(now: Date): FsrsCard {
  return createEmptyCard(now);
}

export function serialize(card: FsrsCard): string {
  return JSON.stringify(card);
}

export function deserialize(json: string): FsrsCard {
  const raw = JSON.parse(json) as FsrsCard & { due: string; last_review?: string };
  return {
    ...raw,
    due: new Date(raw.due),
    last_review: raw.last_review ? new Date(raw.last_review) : undefined,
  };
}

export function review(card: FsrsCard, grade: Grade, now: Date): FsrsCard {
  return scheduler.next(card, now, grade).card;
}

/** Human-readable next intervals for the four answer buttons. */
export function previewIntervals(card: FsrsCard, now: Date): Record<Grade, string> {
  const preview = scheduler.repeat(card, now);
  const out = {} as Record<Grade, string>;
  for (const grade of [Rating.Again, Rating.Hard, Rating.Good, Rating.Easy] as Grade[]) {
    out[grade] = formatInterval(preview[grade].card.due.getTime() - now.getTime());
  }
  return out;
}

export function formatInterval(ms: number): string {
  const min = Math.max(1, Math.round(ms / 60000));
  if (min < 60) return `${min} хв`;
  const hours = Math.round(min / 60);
  if (hours < 24) return `${hours} год`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days} дн`;
  return `${Math.round(days / 30)} міс`;
}
