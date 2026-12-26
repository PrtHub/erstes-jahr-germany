import type {
  PhoneMessage,
  PhrasingUpgrade,
  SatzbauChallenge,
} from '../../types/game';

export const EP02_PHONE_MESSAGES: Record<string, Omit<PhoneMessage, 'unread'>> = {
  jonas_ep2_hint: {
    id: 'jonas_ep2_hint',
    senderId: 'jonas',
    senderName: 'Jonas Weber (StuSie)',
    time: '10:24',
    german:
      'Bin kurz in der Küche! Herr Hoffmann ist im Büro im 2. Stock. Lies unbedingt die Hausordnung an der Tür — er fragt immer nach der Ruhezeit!',
    englishHint:
      'I’m quickly in the kitchen! Herr Hoffmann is in his office on the 2nd floor. Definitely read the Hausordnung on the door — he always quizzes about quiet hours!',
  },
  mina_ep2_welcome: {
    id: 'mina_ep2_welcome',
    senderId: 'mina',
    senderName: 'Mina Al-Mansoor (StuSie)',
    time: '10:55',
    german:
      'Hey! Jonas hat mir geschrieben, dass du neu in Zimmer 204 bist! Willkommen in Freiburg! Morgen früh zeige ich dir Bäckerei Becker — nimm aber unbedingt Bargeld mit!',
    englishHint:
      'Hey! Jonas told me you’re new in Room 204! Welcome to Freiburg! Tomorrow morning I’ll show you Bäckerei Becker — definitely bring cash though!',
  },
};

export const EP02_SATZBAU: Record<string, SatzbauChallenge> = {
  ep02_ask_waschkueche: {
    id: 'ep02_ask_waschkueche',
    promptEn: 'Ask Herr Hoffmann politely: “Excuse me, where is the laundry room, please?”',
    contextDe: 'Du möchtest wissen, wo du deine Wäsche waschen kannst:',
    targetTokens: ['Entschuldigung,', 'wo', 'ist', 'bitte', 'die', 'Waschküche?'],
    distractorTokens: ['sind', 'der'],
    acceptedSolutions: [
      ['Entschuldigung,', 'wo', 'ist', 'bitte', 'die', 'Waschküche?'],
      ['Entschuldigung,', 'wo', 'ist', 'die', 'Waschküche,', 'bitte?'],
    ],
    grammarTip:
      'In a W-Frage (W-question), the W-word („wo“) takes Position 1 and the conjugated verb („ist“) stands strictly in Position 2!',
    freezeHints: [
      'W-question order: „wo“ (Pos 1) + „ist“ (Pos 2, singular for „die Waschküche“).',
      'Entschuldigung, wo ist bitte ___ ___?',
      'Entschuldigung, wo ist bitte die Waschküche?',
    ],
    kulturBonus: 5,
  },
  ep02_tell_jonas: {
    id: 'ep02_tell_jonas',
    promptEn: 'Tell Jonas in casual German: “I live in Room 204 now and learn German every day.”',
    contextDe: 'Jonas klopft an deiner neuen Zimmertür und fragt, wie es dir gefällt:',
    targetTokens: ['Ich', 'wohne', 'jetzt', 'in Zimmer 204', 'und', 'lerne', 'jeden Tag', 'Deutsch.'],
    distractorTokens: ['wohnst', 'lernt'],
    acceptedSolutions: [
      ['Ich', 'wohne', 'jetzt', 'in Zimmer 204', 'und', 'lerne', 'jeden Tag', 'Deutsch.'],
      ['Ich', 'wohne', 'in Zimmer 204', 'jetzt', 'und', 'lerne', 'jeden Tag', 'Deutsch.'],
    ],
    grammarTip:
      'Regular Präsens verbs with „ich“ end in „-e“: ich wohn-e, ich lern-e. Notice how „und“ sits in Position 0 and connects two clean clauses!',
    freezeHints: [
      'With „ich“, regular verbs end in „-e“ („wohne“, „lerne“ — not „wohnst“ or „lernt“).',
      'Ich wohne ___ in Zimmer 204 und ___ jeden Tag Deutsch.',
      'Ich wohne jetzt in Zimmer 204 und lerne jeden Tag Deutsch.',
    ],
    kulturBonus: 5,
  },
};

export const EP02_UPGRADES: Record<string, PhrasingUpgrade> = {
  per_du_hoffmann: {
    id: 'per_du_hoffmann',
    whatYouSaid: '„Hallo! Hast du meinen Schlüssel?“',
    localWay: '„Guten Tag, Herr Hoffmann! Haben Sie meinen Zimmerschlüssel?“',
    explanation:
      'German Hausmeister, landlords, and officials are always formal „Sie“. Saying „du“ can trigger the classic boundary: „Wir sind hier nicht per Du!“',
  },
  missed_ruhezeit: {
    id: 'missed_ruhezeit',
    whatYouSaid: 'Guessing midnight (00:00) for quiet hours',
    localWay: 'Ruhezeit: 22:00–07:00 Uhr & ganztägig am Sonntag',
    explanation:
      'In Germany, quiet hours („Ruhezeit“) begin strictly at 22:00 (10 PM) — and apply all day on Sundays.',
  },
  missed_lamp_defect: {
    id: 'missed_lamp_defect',
    whatYouSaid: 'Signing the Übergabeprotokoll without noting the broken lamp',
    localWay: 'Mangel notieren: „Die Schreibtischlampe funktioniert nicht.“',
    explanation:
      'Always record existing flaws on your German Übergabeprotokoll on move-in day so you are not charged from your Kaution deposit later!',
  },
};
