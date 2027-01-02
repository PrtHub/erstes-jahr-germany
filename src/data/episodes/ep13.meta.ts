import type { PhoneMessage, PhrasingUpgrade, SatzbauChallenge } from '../../types/game';

export const EP13_PHONE_MESSAGES: Record<string, Omit<PhoneMessage, 'unread'>> = {
  tobi_ep13_here: {
    id: 'tobi_ep13_here',
    senderId: 'tobi',
    senderName: 'Tobi Berger',
    time: '16:10',
    german:
      'Hey! Ich stehe mit dem dunkelgrünen Stadtrad direkt vor der Kirche am Stühlinger Kirchplatz. Bis gleich!',
    englishHint:
      'Hey! I’m standing with the dark-green city bike right in front of the church at Stühlinger Kirchplatz. See you in a minute!',
  },
  hoffmann_ep13_anmeldung_teaser: {
    id: 'hoffmann_ep13_anmeldung_teaser',
    senderId: 'herr_hoffmann',
    senderName: 'Herr Hoffmann (StuSie)',
    time: '17:38',
    german:
      'Guten Abend! Kurze Erinnerung: Ihr Bürgeramt-Termin ist am Montag (Tag 29). Kommen Sie am Donnerstag (Tag 25) um 17:00 Uhr in mein Büro für die unterschriebene Wohnungsgeberbestätigung!',
    englishHint:
      'Good evening! Quick reminder: your Bürgeramt appointment is Monday (Day 29). Come to my office Thursday (Day 25) at 5:00 PM for your signed landlord confirmation (Wohnungsgeberbestätigung)!',
  },
};

export const EP13_SATZBAU: Record<string, SatzbauChallenge> = {
  ep13_perfekt_gefahren: {
    id: 'ep13_perfekt_gefahren',
    promptEn:
      'Report back to Tobi in Perfekt with „sein“: “I rode once around the church square — the brakes work great!”',
    contextDe: 'Du kommst nach deiner Probefahrt lächelnd zu Tobi zurück:',
    targetTokens: ['Ich', 'bin', 'einmal', 'um den Kirchplatz', 'gefahren', '— die Bremsen', 'funktionieren super!'],
    distractorTokens: ['habe', 'fahren'],
    acceptedSolutions: [
      ['Ich', 'bin', 'einmal', 'um den Kirchplatz', 'gefahren', '— die Bremsen', 'funktionieren super!'],
    ],
    grammarTip:
      'Movement verb „fahren“ ALWAYS uses „sein“ in Perfekt: „Ich bin gefahren!“ — helper verb „bin“ in Pos 2, „gefahren“ at the end!',
    freezeHints: [
      'Use „Ich bin“ (NOT „habe“) + „einmal um den Kirchplatz“ + „gefahren“!',
      'Ich bin einmal um den Kirchplatz ___ — die Bremsen ___!',
      'Ich bin einmal um den Kirchplatz gefahren — die Bremsen funktionieren super!',
    ],
    kulturBonus: 6,
  },
  ep13_rad_stvzo: {
    id: 'ep13_rad_stvzo',
    promptEn:
      'Explain Germany’s bike-light rule using „muss“ + „denn“: “In the evening my light must work, because the police check along the bike path!”',
    contextDe: 'Jonas lacht in der Fahrradwerkstatt über die Freiburger Fahrradkontrollen:',
    targetTokens: ['Am Abend', 'muss', 'mein Licht', 'funktionieren,', 'denn', 'die Polizei', 'kontrolliert am Radweg!'],
    distractorTokens: ['kontrolliert die Polizei', 'müssen'],
    acceptedSolutions: [
      ['Am Abend', 'muss', 'mein Licht', 'funktionieren,', 'denn', 'die Polizei', 'kontrolliert am Radweg!'],
    ],
    grammarTip:
      'Modal bracket + Position-0 „denn“: „Am Abend muss mein Licht funktionieren“ (muss in Pos 2, infinitive at end), then normal order after „denn“!',
    freezeHints: [
      'Start with „Am Abend muss mein Licht funktionieren,“ then „denn“ + subject „die Polizei“ + verb „kontrolliert“!',
      'Am Abend muss mein Licht ___, denn die Polizei ___!',
      'Am Abend muss mein Licht funktionieren, denn die Polizei kontrolliert am Radweg!',
    ],
    kulturBonus: 6,
  },
};

export const EP13_UPGRADES: Record<string, PhrasingUpgrade> = {
  always_check_bike_lights: {
    id: 'always_check_bike_lights',
    whatYouSaid: 'Buying the bike for full €95 without checking the broken rear light',
    localWay: 'Immer Bremsen, Reifen, Klingel UND Rücklicht prüfen — und bei „VB“ höflich verhandeln!',
    explanation:
      'In German classified ads, „VB“ (Verhandlungsbasis) literally invites polite bargaining! Spotting a missing or broken rear light easily saves €10–15 to cover a new StVZO light.',
  },
};
