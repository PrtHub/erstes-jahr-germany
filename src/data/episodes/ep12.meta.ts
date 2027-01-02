import type { PhoneMessage, PhrasingUpgrade, SatzbauChallenge } from '../../types/game';

export const EP12_PHONE_MESSAGES: Record<string, Omit<PhoneMessage, 'unread'>> = {
  lukas_ep12_table: {
    id: 'lukas_ep12_table',
    senderId: 'lukas',
    senderName: 'Lukas Stein',
    time: '14:22',
    german:
      'Wir sitzen schon am Fenster im Café Dreisamblick mit Blick auf den Fluss! Die Schwarzwälder Kirschtorte sieht heute unglaublich aus!',
    englishHint:
      'We’re already sitting by the window at Café Dreisamblick overlooking the river! The Black Forest cherry cake looks unbelievable today!',
  },
  jonas_ep12_bike_teaser: {
    id: 'jonas_ep12_bike_teaser',
    senderId: 'jonas',
    senderName: 'Jonas Weber (StuSie)',
    time: '16:28',
    german:
      'Hey! Mein Kumpel Tobi verkauft sein altes Stadtrad für 95 Euro VB — Licht und Schloss sind dabei! Wollen wir es am Montag (Tag 22) am Stühlinger Kirchplatz anschauen?',
    englishHint:
      'Hey! My buddy Tobi is selling his used city bike for €95 negotiable (VB) — lights and lock included! Want to check it out Monday (Day 22) at Stühlinger Kirchplatz?',
  },
};

export const EP12_SATZBAU: Record<string, SatzbauChallenge> = {
  ep12_perfekt_familie: {
    id: 'ep12_perfekt_familie',
    promptEn:
      'Tell Mina and Jonas in Perfekt: “On Sunday I called my family for a long time and talked about Freiburg.”',
    contextDe: 'Mina fragt dich bei Kaffee und Kuchen nach deiner Familie zu Hause:',
    targetTokens: ['Am Sonntag', 'habe ich', 'lange', 'mit meiner Familie', 'telefoniert', 'und von Freiburg', 'erzählt.'],
    distractorTokens: ['bin', 'telefonieren'],
    acceptedSolutions: [
      ['Am Sonntag', 'habe ich', 'lange', 'mit meiner Familie', 'telefoniert', 'und von Freiburg', 'erzählt.'],
    ],
    grammarTip:
      'Verbs ending in „-ieren“ (telefoniert, studiert, fotografiert) and inseparable prefixes like „er-“ (erzählt) NEVER take „ge-“ in Perfekt!',
    freezeHints: [
      'Both „telefoniert“ (-ieren) and „erzählt“ (er-) skip „ge-“! Put „habe ich“ right after „Am Sonntag“.',
      'Am Sonntag habe ich lange mit meiner Familie ___ und von Freiburg ___.',
      'Am Sonntag habe ich lange mit meiner Familie telefoniert und von Freiburg erzählt.',
    ],
    kulturBonus: 6,
  },
  ep12_dreisam_perfekt: {
    id: 'ep12_dreisam_perfekt',
    promptEn:
      'Sum up your Saturday in Perfekt: “The cake tasted great, and we went for a walk together along the Dreisam!”',
    contextDe: 'Am goldenen Dreisam-Ufer lächelst du über diesen perfekten Samstag:',
    targetTokens: ['Der Kuchen', 'hat', 'super geschmeckt,', 'und wir', 'sind zusammen', 'an der Dreisam', 'spazieren gegangen!'],
    distractorTokens: ['haben gegangen', 'schmeckt'],
    acceptedSolutions: [
      ['Der Kuchen', 'hat', 'super geschmeckt,', 'und wir', 'sind zusammen', 'an der Dreisam', 'spazieren gegangen!'],
    ],
    grammarTip:
      'Notice both Perfekt auxiliaries side by side: „Der Kuchen hat geschmeckt“ (haben) + „wir sind spazieren gegangen“ (sein for walking/movement)!',
    freezeHints: [
      '„hat super geschmeckt“ for the cake, then „und wir sind … spazieren gegangen!“ for walking together!',
      'Der Kuchen hat ___ und wir sind zusammen an der Dreisam ___!',
      'Der Kuchen hat super geschmeckt, und wir sind zusammen an der Dreisam spazieren gegangen!',
    ],
    kulturBonus: 6,
  },
};

export const EP12_UPGRADES: Record<string, PhrasingUpgrade> = {
  german_tip_round_up: {
    id: 'german_tip_round_up',
    whatYouSaid: 'Paying exact coins (€8.40) without rounding up for friendly table service',
    localWay: '„Getrennt, bitte! Machen Sie neun Euro — stimmt so!“',
    explanation:
      'In German cafés and restaurants, tipping ~5–10% is done verbally right as you pay — just tell the server the rounded-up total („Machen Sie 9 Euro!“ or „Stimmt so!“) instead of leaving coins on the table.',
  },
  split_bill_getrennt: {
    id: 'split_bill_getrennt',
    whatYouSaid: 'Accidentally paying the entire table’s €32.60 check („Zusammen!“)',
    localWay: '„Getrennt, bitte!“ — splitting bills is 100% normal among German friends!',
    explanation:
      'Waiters in Germany always ask „Zusammen oder getrennt?“ (Together or separate?) and happily ring up each person’s items individually.',
  },
};
