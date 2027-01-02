import type { NotebookEntry, WordMastery } from '../types/game';

/**
 * Lightweight Leitner / SM-2 Spaced Repetition intervals (in days):
 * Box 0: Immediate / Due Today (new card or recently missed)
 * Box 1: 1 day
 * Box 2: 3 days
 * Box 3: 7 days
 * Box 4: 14 days
 * Box 5: 30 days (Long-term mastered)
 */
export const SRS_INTERVAL_DAYS = [0, 1, 3, 7, 14, 30] as const;

const DAY_MS = 24 * 60 * 60 * 1000;

export function getMasteryBox(mastery?: WordMastery): number {
  if (!mastery) return 0;
  if (typeof mastery.box === 'number') {
    return Math.max(0, Math.min(SRS_INTERVAL_DAYS.length - 1, mastery.box));
  }
  // Backward-compatible migration from legacy streak-only WordMastery records
  if (mastery.wrong > 0 && mastery.streak === 0) return 0;
  return Math.max(0, Math.min(SRS_INTERVAL_DAYS.length - 1, mastery.streak));
}

export function isCardDue(mastery?: WordMastery, now: number = Date.now()): boolean {
  if (!mastery) return true;
  if (mastery.flaggedMistake) return true;
  const box = getMasteryBox(mastery);
  if (box === 0) return true;
  if (typeof mastery.nextReviewAt === 'number') {
    return mastery.nextReviewAt <= now;
  }
  // Legacy record without nextReviewAt: compute from lastReviewed + box interval
  const intervalMs = SRS_INTERVAL_DAYS[box] * DAY_MS;
  return (mastery.lastReviewed ?? 0) + intervalMs <= now;
}

export function computeNextMastery(
  prev: WordMastery | undefined,
  correct: boolean,
  now: number = Date.now()
): WordMastery {
  const base: WordMastery = prev ?? {
    correct: 0,
    wrong: 0,
    streak: 0,
    lastReviewed: 0,
    box: 0,
    nextReviewAt: now,
    flaggedMistake: false,
  };

  const prevBox = getMasteryBox(base);
  const nextBox = correct
    ? Math.min(SRS_INTERVAL_DAYS.length - 1, prevBox + 1)
    : 0;
  const intervalDays = SRS_INTERVAL_DAYS[nextBox];

  return {
    correct: base.correct + (correct ? 1 : 0),
    wrong: base.wrong + (correct ? 0 : 1),
    streak: correct ? base.streak + 1 : 0,
    lastReviewed: now,
    box: nextBox,
    nextReviewAt: now + intervalDays * DAY_MS,
    flaggedMistake: !correct,
  };
}

export function formatNextIntervalDe(mastery?: WordMastery, now: number = Date.now()): string {
  if (!mastery) return 'Neu · Fällig';
  if (mastery.flaggedMistake) return 'Fehler-Fokus · Fällig';
  if (isCardDue(mastery, now)) return 'Heute fällig';

  const box = getMasteryBox(mastery);
  const remainingMs = Math.max(0, (mastery.nextReviewAt ?? now) - now);
  const remainingDays = Math.max(1, Math.ceil(remainingMs / DAY_MS));

  if (box >= 5) return `Gemeistert · ${remainingDays}T`;
  return remainingDays === 1 ? 'In 1 Tag' : `In ${remainingDays} Tagen`;
}

export function formatNextIntervalAfterAnswer(correct: boolean, nextBox: number): string {
  if (!correct) return 'Kommt heute noch einmal dran';
  const days = SRS_INTERVAL_DAYS[Math.min(nextBox, SRS_INTERVAL_DAYS.length - 1)];
  if (days <= 1) return 'Nächste Wiederholung: in 1 Tag';
  if (nextBox >= 5) return `Langzeit-Gemeistert · nächste Prüfung in ${days} Tagen`;
  return `Nächste Wiederholung: in ${days} Tagen`;
}

export interface SrsDeckStats {
  total: number;
  dueCount: number;
  mistakeCount: number;
  masteredCount: number;
}

export function getSrsDeckStats(
  notizbuch: NotebookEntry[],
  wordMastery: Record<string, WordMastery>,
  now: number = Date.now()
): SrsDeckStats {
  let dueCount = 0;
  let mistakeCount = 0;
  let masteredCount = 0;

  for (const item of notizbuch) {
    const m = wordMastery[item.id];
    if (m?.flaggedMistake) mistakeCount += 1;
    if (isCardDue(m, now)) dueCount += 1;
    if (getMasteryBox(m) >= 2 && !m?.flaggedMistake) masteredCount += 1;
  }

  return {
    total: notizbuch.length,
    dueCount,
    mistakeCount,
    masteredCount,
  };
}
