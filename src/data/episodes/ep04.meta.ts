import type { PhoneMessage, PhrasingUpgrade, SatzbauChallenge } from '../../types/game';

export const EP04_PHONE_MESSAGES: Record<string, Omit<PhoneMessage, 'unread'>> = {
  jonas_ep4_meeting: {
    id: 'jonas_ep4_meeting',
    senderId: 'jonas',
    senderName: 'Jonas Weber (StuSie)',
    time: '16:08',
    german:
      'Stehe direkt beim Pfandautomat am REWE-Eingang! Bring deine leeren Flaschen mit — ich hab auch noch welche dabei ♻️',
    englishHint:
      'Standing right by the bottle-return machine at the REWE entrance! Bring your empty bottles — I brought some too.',
  },
  hoffmann_ep4_muell_teaser: {
    id: 'hoffmann_ep4_muell_teaser',
    senderId: 'herr_hoffmann',
    senderName: 'Herr Hoffmann (Hausmeister)',
    time: '16:42',
    german:
      'Achtung Flur 2: In der Gemeinschaftsküche liegt wieder Plastik im Biomüll! Bitte morgen um 18 Uhr die Mülltrennung prüfen. — M. Hoffmann',
    englishHint:
      'Attention Floor 2: Plastic was put in the organic waste bin in the shared kitchen again! Please check trash sorting tomorrow at 18:00. — M. Hoffmann',
  },
};

export const EP04_SATZBAU: Record<string, SatzbauChallenge> = {
  ep04_kein_payback: {
    id: 'ep04_kein_payback',
    promptEn:
      'Answer Kevin politely at the register: “No, thank you — I do not have a Payback card.” (Use „keine“, NOT „nicht“!)',
    contextDe: 'Kevin scannt blitzschnell und fragt: „Sammeln Sie Payback-Punkte?“',
    targetTokens: ['Nein, danke —', 'ich', 'habe', 'keine', 'Payback-Karte.'],
    distractorTokens: ['nicht', 'keinen'],
    acceptedSolutions: [
      ['Nein, danke —', 'ich', 'habe', 'keine', 'Payback-Karte.'],
    ],
    grammarTip:
      'Key Goethe A1 Negation rule: Use „kein / keine / keinen“ to negate a noun without „der/die/das“! Feminine „die Karte“ → „keine Payback-Karte“ (never „ich habe nicht eine Karte“!).',
    freezeHints: [
      'Negate a noun („Payback-Karte“) with „keine“, NOT „nicht“!',
      'Nein, danke — ich habe ___ Payback-Karte.',
      'Nein, danke — ich habe keine Payback-Karte.',
    ],
    kulturBonus: 6,
  },
  ep04_keine_tuete_karte: {
    id: 'ep04_keine_tuete_karte',
    promptEn:
      'Tell Kevin cleanly: “I do not need a bag, and I am paying by card, please.”',
    contextDe: 'Kevin fragt im Sekundentakt: „Brauchen Sie eine Tüte? Bar oder mit Karte?“',
    targetTokens: ['Ich', 'brauche', 'keine', 'Tüte,', 'und', 'ich', 'zahle', 'mit Karte,', 'bitte.'],
    distractorTokens: ['nicht', 'einen'],
    acceptedSolutions: [
      ['Ich', 'brauche', 'keine', 'Tüte,', 'und', 'ich', 'zahle', 'mit Karte,', 'bitte.'],
    ],
    grammarTip:
      '„die Tüte“ is feminine → Accusative negation is „keine Tüte“! And „und“ sits in Position 0, so „ich“ stays in Position 1 and „zahle“ stays in Position 2.',
    freezeHints: [
      'Use „keine Tüte“ (not „nicht Tüte“) and „ich zahle mit Karte“.',
      'Ich brauche ___ Tüte, und ich ___ mit Karte, bitte.',
      'Ich brauche keine Tüte, und ich zahle mit Karte, bitte.',
    ],
    kulturBonus: 6,
  },
};

export const EP04_UPGRADES: Record<string, PhrasingUpgrade> = {
  warentrenner_rule: {
    id: 'warentrenner_rule',
    whatYouSaid: 'Leaving no divider bar behind your groceries on the Kassenband',
    localWay: 'Immer den roten Warentrenner hinter deine Einkäufe legen!',
    explanation:
      'In German supermarkets, placing the „Warentrenner“ (divider bar) after your items is sacred unspoken etiquette — otherwise the next shopper’s groceries get scanned onto your bill!',
  },
  pfandbon_vergessen: {
    id: 'pfandbon_vergessen',
    whatYouSaid: 'Forgetting to hand over your €0.58 Pfandbon at checkout',
    localWay: '„Ach, ich habe noch einen Pfandbon!“ direkt aufs Band legen!',
    explanation:
      'A Pfandbon is real cash credit — hand it to the cashier BEFORE paying (and note Accusative masculine: „der Pfandbon“ → „einen Pfandbon“!).',
  },
  nicht_vs_kein_bon: {
    id: 'nicht_vs_kein_bon',
    whatYouSaid: '„Ich brauche keinen den Bon.“ (mixing kein + definite article)',
    localWay: '„Nein, danke — ich brauche den Bon nicht.“',
    explanation:
      'When a noun has a definite article („den Bon“), negate with „nicht“ at the end — save „kein/keine/keinen“ for indefinite nouns („keine Tüte“, „keine Karte“)!',
  },
};
