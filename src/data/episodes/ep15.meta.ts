import type { PhoneMessage, PhrasingUpgrade, SatzbauChallenge } from '../../types/game';

export const EP15_PHONE_MESSAGES: Record<string, Omit<PhoneMessage, 'unread'>> = {
  buergeramt_ep15_called: {
    id: 'buergeramt_ep15_called',
    senderId: 'herr_hoffmann',
    senderName: 'Bürgeramt · Aufruf-Anzeige',
    time: '09:00',
    german:
      'Wartemarke A-042 — bitte jetzt zu Schalter 4 (Frau Dr. Ingrid Vogel). Bitte halten Sie Reisepass, Anmeldeformular und Wohnungsgeberbestätigung bereit!',
    englishHint:
      'Ticket A-042 — please proceed now to Desk 4 (Frau Dr. Ingrid Vogel). Please keep passport, registration form, and landlord confirmation ready!',
  },
  season2_leipzig_teaser: {
    id: 'season2_leipzig_teaser',
    senderId: 'mina',
    senderName: 'Uni-Austausch · Einladung Leipzig',
    time: '10:55',
    german:
      'Herzlichen Glückwunsch zum ersten Monat in Freiburg! Im Frühling lädt das Studentennetzwerk zum großen A2-Design- und Forschungs-Wochenende nach Leipzig ein — bist du in Staffel 2 dabei?',
    englishHint:
      'Congratulations on your first month in Freiburg! This spring the student network invites you to the big A2 Design & Research weekend in Leipzig — ready for Season 2?',
  },
};

export const EP15_SATZBAU: Record<string, SatzbauChallenge> = {
  ep15_boss_korrektur: {
    id: 'ep15_boss_korrektur',
    promptEn:
      'Correct Frau Dr. Vogel’s screen politely in formal German + Perfekt: “Excuse me, I live at Sundgauallee 36 and moved in on October 1st!”',
    contextDe: 'Frau Dr. Vogel schaut dich gespannt an Schalter 4 an — korrigiere die Hausnummer sauber:',
    targetTokens: ['Entschuldigung,', 'ich wohne', 'in der Sundgauallee 36', 'und bin', 'am ersten Oktober', 'eingezogen!'],
    distractorTokens: ['habe eingezogen', 'eins Oktober'],
    acceptedSolutions: [
      ['Entschuldigung,', 'ich wohne', 'in der Sundgauallee 36', 'und bin', 'am ersten Oktober', 'eingezogen!'],
    ],
    grammarTip:
      'Goethe A1 Boss Synthesis: „wohne“ (Präsens) + „und“ (Pos 0) + „bin … eingezogen“ (separable change-of-location Perfekt with „sein“) + ordinal date „am ersten Oktober“!',
    freezeHints: [
      'Start with „Entschuldigung, ich wohne in der Sundgauallee 36“ + „und bin am ersten Oktober eingezogen!“',
      'Entschuldigung, ich wohne in der ___ und bin am ___ ___!',
      'Entschuldigung, ich wohne in der Sundgauallee 36 und bin am ersten Oktober eingezogen!',
    ],
    kulturBonus: 8,
  },
  ep15_finale_perfekt: {
    id: 'ep15_finale_perfekt',
    promptEn:
      'Sum up your entire first month in Freiburg aboard the Black Forest train: “In one month I have learned so much, found new friends, and completed my Anmeldung!”',
    contextDe: 'Draußen ziehen die goldenen Tannen vom Schwarzwald vorbei — blicke stolz auf Tag 1 bis Tag 29 zurück:',
    targetTokens: ['In einem Monat', 'habe ich', 'so viel gelernt,', 'neue Freunde gefunden', 'und meine Anmeldung', 'geschafft!'],
    distractorTokens: ['bin gelernt', 'schaffen'],
    acceptedSolutions: [
      ['In einem Monat', 'habe ich', 'so viel gelernt,', 'neue Freunde gefunden', 'und meine Anmeldung', 'geschafft!'],
    ],
    grammarTip:
      'Season 1 Goethe A1 Finale: „In einem Monat“ in Pos 1 flips to „habe ich“ in Pos 2, followed by three proud Perfekt participles: „gelernt“, „gefunden“, and „geschafft“!',
    freezeHints: [
      'Start with „In einem Monat habe ich“ + „so viel gelernt,“ + „neue Freunde gefunden“ + „und meine Anmeldung geschafft!“',
      'In einem Monat habe ich so viel ___, neue Freunde ___ und meine Anmeldung ___!',
      'In einem Monat habe ich so viel gelernt, neue Freunde gefunden und meine Anmeldung geschafft!',
    ],
    kulturBonus: 8,
  },
};

export const EP15_UPGRADES: Record<string, PhrasingUpgrade> = {
  always_verify_meldebestaetigung: {
    id: 'always_verify_meldebestaetigung',
    whatYouSaid: 'Accepting „Sundgauallee 63“ instead of „36“ on your Amtliche Meldebestätigung',
    localWay: 'Immer Straße, Hausnummer & Geburtsdatum auf der Meldebestätigung prüfen!',
    explanation:
      'Your Tax ID (Steuer-ID) and official letters are mailed automatically to the exact address printed on your Meldebestätigung — catching a swapped house number saves weeks of headaches!',
  },
  listen_for_db_gleiswechsel: {
    id: 'listen_for_db_gleiswechsel',
    whatYouSaid: 'Waiting on old Gleis 7 despite the live DB „Gleiswechsel“ PA announcement',
    localWay: 'Bei „Achtung, Gleiswechsel!“ sofort die neue Gleisnummer (Gleis 5!) prüfen!',
    explanation:
      'Last-minute „Gleiswechsel“ (platform changes) are legendary at German train stations — listening for „nicht von Gleis X, sondern von Gleis Y“ is an essential German survival superpower!',
  },
};
