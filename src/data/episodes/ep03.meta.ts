import type {
  PhoneMessage,
  PhrasingUpgrade,
  SatzbauChallenge,
} from '../../types/game';

export const EP03_PHONE_MESSAGES: Record<string, Omit<PhoneMessage, 'unread'>> = {
  mina_ep3_morning: {
    id: 'mina_ep3_morning',
    senderId: 'mina',
    senderName: 'Mina Al-Mansoor (StuSie)',
    time: '08:10',
    german:
      'Guten Morgen! Ich warte schon unten vor Bäckerei Becker auf der Sedanstraße! Tipp: Sag bei Frau Becker „Ich hätte gern…“, nicht „Ich will…“ — und vergiss dein Bargeld nicht!',
    englishHint:
      'Good morning! I’m already waiting downstairs outside Bäckerei Becker on Sedanstraße! Tip: Say „Ich hätte gern…“ to Frau Becker, not „Ich will…“ — and don’t forget your cash!',
  },
  jonas_ep3_rewe_teaser: {
    id: 'jonas_ep3_rewe_teaser',
    senderId: 'jonas',
    senderName: 'Jonas Weber (StuSie)',
    time: '08:40',
    german:
      'Na, wie schmeckt die Brezel von Bäckerei Becker?! Morgen Nachmittag müssen wir zu REWE einkaufen — bring deine leeren Flaschen für den Pfandautomat mit!',
    englishHint:
      'So, how does the pretzel from Bäckerei Becker taste?! Tomorrow afternoon we need to go shopping at REWE — bring your empty bottles for the Pfandautomat!',
  },
};

export const EP03_SATZBAU: Record<string, SatzbauChallenge> = {
  ep03_pivot_order: {
    id: 'ep03_pivot_order',
    promptEn:
      'Croissants are sold out! Pivot politely: “No problem! Then I’ll take a pretzel and a coffee, please.”',
    contextDe: 'Hinter dir warten drei Freiburger in der Schlange — bleib ruhig und bestelle um:',
    targetTokens: ['Kein Problem!', 'Dann', 'nehme', 'ich', 'eine Brezel', 'und', 'einen Kaffee,', 'bitte.'],
    distractorTokens: ['ein Kaffee,', 'nimmst'],
    acceptedSolutions: [
      ['Kein Problem!', 'Dann', 'nehme', 'ich', 'eine Brezel', 'und', 'einen Kaffee,', 'bitte.'],
    ],
    grammarTip:
      'Two classic A1 rules in one sentence: 1) After „Dann“ (Pos 1), the verb „nehme“ stays in Position 2 (Inversion: „Dann nehme ich“)! 2) Masculine „der Kaffee“ becomes Accusative „einen Kaffee“!',
    freezeHints: [
      'Inversion after „Dann“ → verb „nehme“ comes BEFORE „ich“ („Dann nehme ich…“).',
      'Use Accusative masculine „einen Kaffee“ (NOT „ein Kaffee“) and „eine Brezel“.',
      'Kein Problem! Dann nehme ich eine Brezel und einen Kaffee, bitte.',
    ],
    kulturBonus: 6,
  },
  ep03_polite_exit: {
    id: 'ep03_polite_exit',
    promptEn:
      'Say a warm German shop goodbye: “Thank you very much! Goodbye and have a nice day!”',
    contextDe: 'Du nimmst deine warme Papiertüte von der Theke — in Deutschland verabschiedet man sich immer:',
    targetTokens: ['Vielen Dank!', 'Auf Wiedersehen', 'und', 'einen', 'schönen Tag', 'noch!'],
    distractorTokens: ['ein', 'Tschüssi'],
    acceptedSolutions: [
      ['Vielen Dank!', 'Auf Wiedersehen', 'und', 'einen', 'schönen Tag', 'noch!'],
    ],
    grammarTip:
      '„einen schönen Tag noch!“ uses Accusative masculine („einen schönen Tag“) because the full phrase is „Ich wünsche Ihnen einen schönen Tag noch!“',
    freezeHints: [
      'Formal goodbye for a shop owner: „Auf Wiedersehen“ + Accusative „einen schönen Tag noch!“',
      'Vielen Dank! Auf Wiedersehen und ___ ___ Tag noch!',
      'Vielen Dank! Auf Wiedersehen und einen schönen Tag noch!',
    ],
    kulturBonus: 5,
  },
};

export const EP03_UPGRADES: Record<string, PhrasingUpgrade> = {
  blunt_ich_will: {
    id: 'blunt_ich_will',
    whatYouSaid: '„Ich will ein Croissant und ein Kaffee.“',
    localWay: '„Ich hätte gern ein Croissant und einen Kaffee, bitte.“',
    explanation:
      'In German shops and cafés, „Ich will…“ sounds blunt or childish. Always order with „Ich hätte gern…“ or „Ich möchte…“ — and remember Accusative „einen Kaffee“!',
  },
  tried_card_under_10: {
    id: 'tried_card_under_10',
    whatYouSaid: 'Trying to tap your card for under €10',
    localWay: 'Immer etwas Bargeld (10–20 €) in Bäckereien dabeihaben!',
    explanation:
      'Cash is still king at many German neighborhood bakeries, cafés, and markets — always check for „Kartenzahlung erst ab 10 Euro“ signs!',
  },
  whole_bread_surprise: {
    id: 'whole_bread_surprise',
    whatYouSaid: 'Choosing „am Stück“ without a bread knife at the dorm',
    localWay: '„Geschnitten, bitte!“ (sliced by the bakery machine!)',
    explanation:
      'When a German baker asks „Geschnitten oder am Stück?“, saying „Geschnitten, bitte!“ gets your crusty Vollkornbrot neatly sliced for free!',
  },
};
