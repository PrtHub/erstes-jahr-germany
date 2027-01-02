import type { PhoneMessage, PhrasingUpgrade, SatzbauChallenge } from '../../types/game';

export const EP14_PHONE_MESSAGES: Record<string, Omit<PhoneMessage, 'unread'>> = {
  mina_ep14_dinner: {
    id: 'mina_ep14_dinner',
    senderId: 'mina',
    senderName: 'Mina Al-Mansoor',
    time: '16:50',
    german:
      'Hol dir schnell die Wohnungsgeberbestätigung bei Herr Hoffmann — danach kochen wir Pasta in der Küche und füllen zusammen dein Anmeldeformular aus!',
    englishHint:
      'Grab your Wohnungsgeberbestätigung from Herr Hoffmann — afterwards we’re cooking pasta in the kitchen and filling out your Anmeldeformular together!',
  },
  buergeramt_ep14_finale_ping: {
    id: 'buergeramt_ep14_finale_ping',
    senderId: 'herr_hoffmann',
    senderName: 'Bürgeramt Freiburg · Erinnerung',
    time: '20:15',
    german:
      'Termin-Erinnerung: Montag, Tag 29, 09:00 Uhr · Rathaus im Stühlinger · Schalter 4 (Frau Dr. Vogel) · Wartemarke A-042. Bitte Reisepass, Wohnungsgeberbestätigung und Anmeldeformular mitbringen!',
    englishHint:
      'Appointment Reminder: Monday, Day 29, 9:00 AM · Rathaus im Stühlinger · Desk 4 (Frau Dr. Vogel) · Ticket A-042. Please bring passport, landlord confirmation, and registration form!',
  },
};

export const EP14_SATZBAU: Record<string, SatzbauChallenge> = {
  ep14_perfekt_formular: {
    id: 'ep14_perfekt_formular',
    promptEn:
      'Tell Mina proudly in Perfekt: “I filled out the form and checked my room number carefully!”',
    contextDe: 'Dein blaues Mäppchen für das Bürgeramt liegt fertig auf dem Küchentisch:',
    targetTokens: ['Ich', 'habe', 'das Formular', 'ausgefüllt', 'und meine Zimmernummer', 'genau', 'geprüft!'],
    distractorTokens: ['bin', 'ausfüllen'],
    acceptedSolutions: [
      ['Ich', 'habe', 'das Formular', 'ausgefüllt', 'und meine Zimmernummer', 'genau', 'geprüft!'],
    ],
    grammarTip:
      'Separable verb Perfekt: „ausfüllen“ puts „ge“ right in the middle → „ausgefüllt“ at the end! Plus regular „geprüft“ in clause 2.',
    freezeHints: [
      'Helper verb „habe“ in Pos 2, separable participle „ausgefüllt“ at the end of clause 1, „geprüft“ at the end of clause 2!',
      'Ich habe das Formular ___ und meine Zimmernummer genau ___!',
      'Ich habe das Formular ausgefüllt und meine Zimmernummer genau geprüft!',
    ],
    kulturBonus: 6,
  },
  ep14_connectors_dinner: {
    id: 'ep14_connectors_dinner',
    promptEn:
      'Toast with your friends using Position-0 „aber“: “On Monday I am a little nervous, but I have all documents with me!”',
    contextDe: 'Ihr hebt beim gemütlichen WG-Abendessen die Gläser auf deinen Termin:',
    targetTokens: ['Am Montag', 'bin ich', 'ein bisschen nervös,', 'aber', 'ich', 'habe', 'alle Unterlagen dabei!'],
    distractorTokens: ['habe ich', 'weil'],
    acceptedSolutions: [
      ['Am Montag', 'bin ich', 'ein bisschen nervös,', 'aber', 'ich', 'habe', 'alle Unterlagen dabei!'],
    ],
    grammarTip:
      'Position-0 connector „aber“ NEVER flips the verb! After „aber“, keep normal word order: Subject („ich“) + Verb in Pos 2 („habe“)!',
    freezeHints: [
      'After „Am Montag“, flip to „bin ich“ — then after „aber“, keep normal order „ich habe“!',
      'Am Montag bin ich ein bisschen nervös, aber ich ___ alle Unterlagen ___!',
      'Am Montag bin ich ein bisschen nervös, aber ich habe alle Unterlagen dabei!',
    ],
    kulturBonus: 6,
  },
};

export const EP14_UPGRADES: Record<string, PhrasingUpgrade> = {
  check_wohnungsgeber_typo: {
    id: 'check_wohnungsgeber_typo',
    whatYouSaid: 'Accepting the Wohnungsgeberbestätigung with wrong room number „Zi. 205“',
    localWay: 'Immer Adresse, Zimmernummer & Einzugsdatum auf offiziellen Dokumenten prüfen!',
    explanation:
      'German Bürgeramt clerks reject Anmeldung paperwork if even a single digit (like Zimmer 205 vs. 204) disagrees with your rental contract!',
  },
  decode_familienstand_ledig: {
    id: 'decode_familienstand_ledig',
    whatYouSaid: 'Checking „verheiratet“ (married) instead of „ledig“ (single) on the Anmeldeformular',
    localWay: '„Familienstand: ledig“ = single/unmarried · „verheiratet“ = married!',
    explanation:
      '„Familienstand“ (marital status) appears on almost every official German form — „ledig“ is the word for single/unmarried.',
  },
};
