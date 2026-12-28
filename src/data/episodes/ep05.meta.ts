import type { PhoneMessage, PhrasingUpgrade, SatzbauChallenge } from '../../types/game';

export const EP05_PHONE_MESSAGES: Record<string, Omit<PhoneMessage, 'unread'>> = {
  mina_ep5_kitchen: {
    id: 'mina_ep5_kitchen',
    senderId: 'mina',
    senderName: 'Mina Al-Mansoor',
    time: '17:52',
    german:
      'Komm schnell in die Gemeinschaftsküche! Herr Hoffmann kommt um Punkt 18 Uhr — wir retten schnell die vier Tonnen und gehen danach in die Altstadt 🌅',
    englishHint:
      'Come quickly to the shared kitchen! Herr Hoffmann is coming at 18:00 sharp — let’s fix the four bins fast and then go roam the Old Town at sunset.',
  },
  jonas_ep5_mensa_teaser: {
    id: 'jonas_ep5_mensa_teaser',
    senderId: 'jonas',
    senderName: 'Jonas Weber (StuSie)',
    time: '19:02',
    german:
      'Was für ein Abendlicht!! Morgen um halb eins treffen Mina und ich uns in der Uni-Mensa in der Rempartstraße — kommst du mit? 🍝',
    englishHint:
      'What a sunset!! Tomorrow at 12:30 Mina and I are meeting at the University Mensa on Rempartstraße — are you coming along?',
  },
};

export const EP05_SATZBAU: Record<string, SatzbauChallenge> = {
  ep05_separable_aufraeumen: {
    id: 'ep05_separable_aufraeumen',
    promptEn:
      'Team up with Jonas & Mina: “We are tidying up our kitchen properly now.” (Separable verb: „aufräumen“ splits!)',
    contextDe: 'Jonas schnappt den Lappen und fragt nach dem Plan vor 18 Uhr:',
    targetTokens: ['Wir', 'räumen', 'jetzt', 'unsere', 'Küche', 'ordentlich', 'auf.'],
    distractorTokens: ['aufräumen', 'unser'],
    acceptedSolutions: [
      ['Wir', 'räumen', 'jetzt', 'unsere', 'Küche', 'ordentlich', 'auf.'],
      ['Wir', 'räumen', 'unsere', 'Küche', 'jetzt', 'ordentlich', 'auf.'],
    ],
    grammarTip:
      'Goethe A1 Separable Verb Bracket: „aufräumen“ splits! The conjugated verb „räumen“ stays in Position 2, and its prefix „auf“ flies all the way to the END. And feminine „die Küche“ takes possessive „unsere Küche“!',
    freezeHints: [
      'Split „aufräumen“: put „räumen“ in Position 2 and „auf.“ at the very end!',
      'Wir räumen jetzt ___ Küche ordentlich ___.',
      'Wir räumen jetzt unsere Küche ordentlich auf.',
    ],
    kulturBonus: 6,
  },
  ep05_time_mitkommen: {
    id: 'ep05_time_mitkommen',
    promptEn:
      'Invite Jonas along at 6:30 PM: “Jonas, are you coming along to the Old Town at half-seven (18:30)?”',
    contextDe: 'Du lächelst Jonas an, nachdem ihr die Küche gerettet habt:',
    targetTokens: ['Jonas,', 'kommst', 'du', 'um', 'halb sieben', 'mit', 'in die Altstadt?'],
    distractorTokens: ['mitkommst', 'halb acht'],
    acceptedSolutions: [
      ['Jonas,', 'kommst', 'du', 'um', 'halb sieben', 'mit', 'in die Altstadt?'],
      ['Jonas,', 'kommst', 'du', 'um', 'halb sieben', 'in die Altstadt', 'mit?'],
    ],
    grammarTip:
      'Two classic A1 rules at once: „mitkommen“ splits into „kommst … mit“, and in German „halb sieben“ means 6:30 (halfway TO seven), NEVER 7:30!',
    freezeHints: [
      'Ja/Nein question puts „kommst“ first, and „mitkommen“ splits its prefix „mit“ away!',
      'Jonas, kommst du um ___ ___ in die Altstadt?',
      'Jonas, kommst du um halb sieben mit in die Altstadt?',
    ],
    kulturBonus: 6,
  },
};

export const EP05_UPGRADES: Record<string, PhrasingUpgrade> = {
  halb_sieben_time: {
    id: 'halb_sieben_time',
    whatYouSaid: 'Thinking „halb sieben“ means 19:30 (half past seven)',
    localWay: '„halb sieben“ = 18:30 Uhr (halb auf dem Weg zur Sieben!)',
    explanation:
      'One of the biggest surprises in real Germany: „halb sieben“ always looks FORWARD to the next hour (6:30, not 7:30) — just like „halb acht“ = 7:30!',
  },
  altstadt_sie_elder: {
    id: 'altstadt_sie_elder',
    whatYouSaid: '„Hallo! Dein Freiburg ist echt wunderschön!“ (using „du“ with an older local)',
    localWay: '„Guten Abend! Ihr Freiburg ist wirklich wunderschön!“',
    explanation:
      'Even in warm, friendly street conversations with older locals, opening with formal „Sie / Ihr“ shows genuine respect — and they will still smile and chat with you like an old friend!',
  },
};
