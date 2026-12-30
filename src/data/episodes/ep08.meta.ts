import type { PhoneMessage, PhrasingUpgrade, SatzbauChallenge } from '../../types/game';

export const EP08_PHONE_MESSAGES: Record<string, Omit<PhoneMessage, 'unread'>> = {
  jonas_ep8_cancel_study: {
    id: 'jonas_ep8_cancel_study',
    senderId: 'jonas',
    senderName: 'Jonas Weber (StuSie)',
    time: '09:15',
    german:
      'Gute Besserung!! Kein Stress wegen unserer Lerngruppe — geh erst zur Akutsprechstunde bei Dr. Lindner und zeig deine Versichertenkarte! 🤒🍵',
    englishHint:
      'Get well soon!! No stress about our study session — go to Dr. Lindner’s walk-in acute hours first and show your health insurance card!',
  },
  mina_ep8_anmeldung_clock: {
    id: 'mina_ep8_anmeldung_clock',
    senderId: 'mina',
    senderName: 'Mina Al-Mansoor',
    time: '11:05',
    german:
      'Hab dir heißen Ingwertee vor Zimmer 204 gestellt! Ruh dich diese Woche gut aus — aber Achtung: Nächste Woche ist dein gebuchter Bürgeramt-Termin! Hast du Herr Hoffmanns Wohnungsgeberbestätigung schon? 📄⏰',
    englishHint:
      'Put hot ginger tea outside Room 204 for you! Rest well this week — but heads up: your booked Bürgeramt appointment is next week! Do you have Herr Hoffmann’s landlord confirmation yet?',
  },
};

export const EP08_SATZBAU: Record<string, SatzbauChallenge> = {
  ep08_praeteritum_war_hatte: {
    id: 'ep08_praeteritum_war_hatte',
    promptEn:
      'Explain the timeline to Dr. Lindner using Präteritum („war“ & „hatte“): “On Saturday I was on the Schlossberg, and yesterday I had a fever.”',
    contextDe: 'Dr. Lindner fragt nach dem Verlauf deiner Erkältung:',
    targetTokens: [
      'Am Samstag',
      'war',
      'ich',
      'auf dem Schlossberg,',
      'und',
      'gestern',
      'hatte',
      'ich',
      'Fieber.',
    ],
    distractorTokens: ['bin', 'habe'],
    acceptedSolutions: [
      [
        'Am Samstag',
        'war',
        'ich',
        'auf dem Schlossberg,',
        'und',
        'gestern',
        'hatte',
        'ich',
        'Fieber.',
      ],
    ],
    grammarTip:
      'Goethe A1 Präteritum for „sein“ & „haben“: In spoken German, ALWAYS use „ich war“ (was) and „ich hatte“ (had) for past states — and notice Position-2 inversion after „Am Samstag“ and „gestern“!',
    freezeHints: [
      'Put „war“ right after „Am Samstag“, and „hatte“ right after „gestern“!',
      'Am Samstag war ich auf dem Schlossberg, und gestern ___ ich ___.',
      'Am Samstag war ich auf dem Schlossberg, und gestern hatte ich Fieber.',
    ],
    kulturBonus: 6,
  },
  ep08_modal_sollen: {
    id: 'ep08_modal_sollen',
    promptEn:
      'Confirm the pharmacist’s instruction using modal „sollen“: “I should take the tablets three times daily after eating.”',
    contextDe: 'Apotheker Herr Kramer prüft freundlich, ob die Dosierung klar ist:',
    targetTokens: [
      'Ich',
      'soll',
      'die Tabletten',
      'dreimal täglich',
      'nach dem Essen',
      'nehmen.',
    ],
    distractorTokens: ['muss', 'nehme'],
    acceptedSolutions: [
      ['Ich', 'soll', 'die Tabletten', 'dreimal täglich', 'nach dem Essen', 'nehmen.'],
      ['Ich', 'soll', 'dreimal täglich', 'die Tabletten', 'nach dem Essen', 'nehmen.'],
    ],
    grammarTip:
      'Modal verb „sollen“ expresses doctor’s advice or instructions („ich soll … nehmen“) — conjugated „soll“ in Position 2, infinitive „nehmen“ at the END!',
    freezeHints: [
      'Use „Ich soll“ (I am supposed to / should) with infinitive „nehmen.“ at the very end!',
      'Ich soll die Tabletten ___ nach dem Essen ___.',
      'Ich soll die Tabletten dreimal täglich nach dem Essen nehmen.',
    ],
    kulturBonus: 6,
  },
};

export const EP08_UPGRADES: Record<string, PhrasingUpgrade> = {
  versichertenkarte_rule: {
    id: 'versichertenkarte_rule',
    whatYouSaid: 'Showing your UniCard (student ID) at the German doctor’s desk',
    localWay: 'Immer die elektronische Gesundheitskarte (Versichertenkarte) vorzeigen!',
    explanation:
      'At any German Arztpraxis, the very first thing reception asks for every quarter is your Versichertenkarte (health insurance card) — without it, they cannot bill your statutory insurance!',
  },
  au_krankschreibung: {
    id: 'au_krankschreibung',
    whatYouSaid: 'Skipping the Krankschreibung (AU) when sick during semester',
    localWay: 'Bei Krankheit immer nach einer Krankschreibung (AU / Attest) fragen!',
    explanation:
      'In Germany, employers and university exams require an official doctor’s sick note (Krankschreibung / Arbeitsunfähigkeitsbescheinigung — AU), which your Hausarzt issues for free!',
  },
  dosage_empty_stomach: {
    id: 'dosage_empty_stomach',
    whatYouSaid: 'Taking throat/fever tablets „vor dem Essen“ (on an empty stomach)',
    localWay: 'Genau lesen: „3× täglich nach dem Essen“ schont den Magen!',
    explanation:
      'German pharmacy labels always specify „vor dem Essen“ (before), „zum Essen“ (with), or „nach dem Essen“ (after meals) — paying attention avoids an upset stomach!',
  },
};
