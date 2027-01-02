import { lookupWord } from '../data/dictionary';
import type { LexiconEntry, XrayRule } from '../types/game';

export interface TextToken {
  id: string;
  raw: string;
  isWord: boolean;
  lexicon?: LexiconEntry;
  xray?: XrayRule;
}

/**
 * Splits a German sentence into alternating word and punctuation/space tokens,
 * enriching words with A1 dictionary entries and optional Grammar X-Ray roles.
 */
export function tokenizeGermanText(text: string, xrayRules: XrayRule[] = []): TextToken[] {
  // Keep German apostrophe contractions (e.g., „darf's“, „geht's“, „gibt's“) as a single word token
  const regex = /([\p{L}ÄÖÜäöüß]+(?:['’][\p{L}ÄÖÜäöüß]+)*)|([^\p{L}ÄÖÜäöüß]+)/gu;
  const tokens: TextToken[] = [];
  let match: RegExpExecArray | null;
  let index = 0;

  while ((match = regex.exec(text)) !== null) {
    const raw = match[0];
    const isWord = Boolean(match[1]);

    if (!isWord) {
      tokens.push({ id: `tok-${index++}`, raw, isWord: false });
      continue;
    }

    const lexicon = lookupWord(raw);
    const lowerRaw = raw.toLowerCase();
    const baseLower = lowerRaw.replace(/['’]s$/, '');

    const matchedXray = xrayRules.find((rule) => {
      const ruleWords = rule.match
        .split(/[\s-]+/)
        .map((w) => w.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '').toLowerCase())
        .filter(Boolean);
      return ruleWords.includes(lowerRaw) || ruleWords.includes(baseLower);
    });

    tokens.push({
      id: `tok-${index++}`,
      raw,
      isWord: true,
      lexicon,
      xray: matchedXray,
    });
  }

  return tokens;
}
