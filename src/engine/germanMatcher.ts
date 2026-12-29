import type { TypedReplyChallenge } from '../types/game';

export interface TypedEvalResult {
  ok: boolean;
  minorTypo?: boolean;
  feedbackDe: string;
}

/**
 * Normalizes German text for forgiving learner evaluation:
 * - Case-insensitive
 * - Converts ß -> ss, ä -> ae, ö -> oe, ü -> ue (so English keyboards work smoothly)
 * - Strips punctuation and collapses spaces
 */
export function normalizeGerman(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/ß/g, 'ss')
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/[.,!?;:„“”"'()—–-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const dp: number[] = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[b.length];
}

function wordsFuzzyMatch(userWords: string[], targetWords: string[]): {
  match: boolean;
  hadTypo: boolean;
} {
  if (userWords.length !== targetWords.length) {
    return { match: false, hadTypo: false };
  }
  let hadTypo = false;
  for (let i = 0; i < userWords.length; i += 1) {
    const u = userWords[i];
    const t = targetWords[i];
    if (u === t) continue;
    const dist = levenshtein(u, t);
    // Allow 1-char slip on words of length >= 4 (e.g., missing umlaut 'e' or small typo)
    if (t.length >= 4 && dist <= 1) {
      hadTypo = true;
      continue;
    }
    return { match: false, hadTypo: false };
  }
  return { match: true, hadTypo };
}

export function evaluateTypedReply(
  rawInput: string,
  challenge: TypedReplyChallenge
): TypedEvalResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {
      ok: false,
      feedbackDe: 'Tippe zuerst eine kurze deutsche Antwort ein (oder nutze den Freeze Shield).',
    };
  }

  const normInput = normalizeGerman(trimmed);
  const inputWords = normInput.split(' ').filter(Boolean);

  // 1. Check specific A1 diagnostic traps first (e.g., "ich will", "nicht eine", "ein kaffee")
  if (challenge.diagnostics) {
    for (const rule of challenge.diagnostics) {
      const re = new RegExp(rule.pattern, 'i');
      if (re.test(normInput) || re.test(trimmed)) {
        return { ok: false, feedbackDe: rule.feedbackDe };
      }
    }
  }

  // 2. Check exact or 1-char typo match against acceptedAnswers
  for (const candidate of challenge.acceptedAnswers) {
    const normCand = normalizeGerman(candidate);
    if (normInput === normCand) {
      return {
        ok: true,
        feedbackDe: 'Perfekt selbst geschrieben — genau so sagt man es in Freiburg!',
      };
    }
    const fuzzy = wordsFuzzyMatch(inputWords, normCand.split(' ').filter(Boolean));
    if (fuzzy.match) {
      return {
        ok: true,
        minorTypo: true,
        feedbackDe: `Stark! Kleine Tipp-Abweichung — die saubere Schreibweise ist: „${challenge.modelAnswerDe}“`,
      };
    }
  }

  // 3. Check flexible keyword groups (supports natural A1 variations & open-ended answers!)
  if (challenge.requiredKeywordGroups && challenge.requiredKeywordGroups.length > 0) {
    const allGroupsMatched = challenge.requiredKeywordGroups.every((group) =>
      group.some((kw) => {
        const nkw = normalizeGerman(kw);
        if (normInput.includes(nkw)) return true;
        return inputWords.some((w) => nkw.length >= 4 && levenshtein(w, nkw) <= 1);
      })
    );

    if (allGroupsMatched && inputWords.length >= 3) {
      return {
        ok: true,
        feedbackDe: 'Super! Natürliches, verständliches Deutsch — genau richtig produziert!',
      };
    }
  }

  return {
    ok: false,
    feedbackDe:
      'Noch nicht ganz — prüfe Wortstellung, Artikel oder nutze den Freeze Shield für einen kurzen Tipp!',
  };
}
