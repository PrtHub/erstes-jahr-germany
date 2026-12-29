import type { PhoneMessage, PhrasingUpgrade, SatzbauChallenge } from '../../types/game';

export const EP07_PHONE_MESSAGES: Record<string, Omit<PhoneMessage, 'unread'>> = {
  lukas_ep7_market_here: {
    id: 'lukas_ep7_market_here',
    senderId: 'lukas',
    senderName: 'Lukas Stein (Uni Freiburg)',
    time: '10:08',
    german:
      'Wir stehen direkt vor dem Münster-Turm neben dem Käsestand! Kauf heute genug ein — morgen ist Sonntag, da haben alle Supermärkte zu! 🧀🍇',
    englishHint:
      'We’re standing right in front of the cathedral tower next to the cheese stall! Buy enough today — tomorrow is Sunday, so all supermarkets are closed!',
  },
  mina_ep7_cold_teaser: {
    id: 'mina_ep7_cold_teaser',
    senderId: 'mina',
    senderName: 'Mina Al-Mansoor',
    time: '13:05',
    german:
      'Gesundheit!! Der Wind auf dem Schlossberg war echt eisig — trink heute Abend heißen Ingwertee, sonst liegst du am Montag mit Fieber im Bett! 🫖🤧',
    englishHint:
      'Bless you!! The wind on the Schlossberg was really icy — drink hot ginger tea tonight or you’ll be in bed with a fever on Monday!',
  },
};

export const EP07_SATZBAU: Record<string, SatzbauChallenge> = {
  ep07_market_weight: {
    id: 'ep07_market_weight',
    promptEn:
      'Order fresh picnic supplies at Frau Bauer’s stand: “I would like two hundred grams of mountain cheese and half a kilo of grapes, please.”',
    contextDe: 'Frau Bauer hält ihr Käsemesser bereit und lächelt dich an:',
    targetTokens: [
      'Ich',
      'hätte gern',
      'zweihundert Gramm',
      'Bergkäse',
      'und',
      'ein halbes Kilo',
      'Trauben,',
      'bitte.',
    ],
    distractorTokens: ['halbe', 'will'],
    acceptedSolutions: [
      [
        'Ich',
        'hätte gern',
        'zweihundert Gramm',
        'Bergkäse',
        'und',
        'ein halbes Kilo',
        'Trauben,',
        'bitte.',
      ],
    ],
    grammarTip:
      'Market quantities in German: „das Kilo“ is neuter → „ein halbes Kilo“ (500 g)! And weights like „zweihundert Gramm“ stay singular (never „Gramms“!).',
    freezeHints: [
      'Open politely with „Ich hätte gern“, then put „zweihundert Gramm Bergkäse“.',
      'Ich hätte gern zweihundert Gramm Bergkäse und ___ Trauben, bitte.',
      'Ich hätte gern zweihundert Gramm Bergkäse und ein halbes Kilo Trauben, bitte.',
    ],
    kulturBonus: 6,
  },
  ep07_imperativ_ihr: {
    id: 'ep07_imperativ_ihr',
    promptEn:
      'Call your three friends over to the Schlossberg railing (plural „ihr“ Imperative!): “Come here quickly and look down at the cathedral!”',
    contextDe: 'Du stehst am Holzgeländer auf dem Schlossberg und rufst Lukas, Mina und Jonas:',
    targetTokens: ['Kommt', 'schnell', 'her', 'und', 'schaut', 'mal', 'auf das Münster!'],
    distractorTokens: ['Komm', 'schauen'],
    acceptedSolutions: [
      ['Kommt', 'schnell', 'her', 'und', 'schaut', 'mal', 'auf das Münster!'],
    ],
    grammarTip:
      'Goethe A1 Imperative for a group of friends („ihr“): Just take the „ihr“ present-tense verb and DROP the pronoun „ihr“! → „Kommt!“ & „Schaut mal!“',
    freezeHints: [
      'Addressing multiple friends („ihr“): use „Kommt“ and „schaut“ (ending in -t) without saying „ihr“!',
      'Kommt schnell her und ___ mal auf das Münster!',
      'Kommt schnell her und schaut mal auf das Münster!',
    ],
    kulturBonus: 6,
  },
};

export const EP07_UPGRADES: Record<string, PhrasingUpgrade> = {
  sunday_closed_surprise: {
    id: 'sunday_closed_surprise',
    whatYouSaid: 'Planning to buy Sunday groceries at REWE tomorrow',
    localWay: 'Immer am Samstag einkaufen — in Deutschland gilt strenge Sonntagsruhe!',
    explanation:
      'Unlike many countries, German supermarkets, bakeries (mostly), and retail shops are legally closed on Sundays (Sonntagsruhe) — Saturday is stock-up day!',
  },
  market_more_okay: {
    id: 'market_more_okay',
    whatYouSaid: 'Freezing when asked „Darf’s ein bisschen mehr sein?“',
    localWay: '„Ja, kein Problem — das passt!“ oder „Lieber genau 200 Gramm, bitte.“',
    explanation:
      'Every German cheese, deli, and market vendor asks „Darf’s ein bisschen mehr sein?“ when slicing slightly over — both „Ja, das passt!“ and „Lieber genau…“ are totally normal!',
  },
};
