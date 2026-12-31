import type { PhoneMessage, PhrasingUpgrade, SatzbauChallenge } from '../../types/game';

export const EP11_PHONE_MESSAGES: Record<string, Omit<PhoneMessage, 'unread'>> = {
  mina_ep11_kg1: {
    id: 'mina_ep11_kg1',
    senderId: 'mina',
    senderName: 'Mina Al-Mansoor',
    time: '09:52',
    german:
      'Viel Erfolg im International Office! Nach deinem Termin warten Lukas und ich im Kollegiengebäude I (KG I) auf dich — wir helfen dir mit dem Stundenplan!',
    englishHint:
      'Good luck at the International Office! After your appointment Lukas and I will wait for you in Kollegiengebäude I (KG I) — we’ll help you with your timetable!',
  },
  mina_ep11_dreisam_teaser: {
    id: 'mina_ep11_dreisam_teaser',
    senderId: 'mina',
    senderName: 'Mina Al-Mansoor',
    time: '11:32',
    german:
      'Herzlichen Glückwunsch zur Immatrikulation!! Am Samstag (Tag 20) feiern wir mit Kaffee und Schwarzwälder Kirschtorte an der Dreisam — bist du dabei?',
    englishHint:
      'Congratulations on your enrollment!! On Saturday (Day 20) we’ll celebrate with coffee and Black Forest cherry cake by the Dreisam river — are you in?',
  },
};

export const EP11_SATZBAU: Record<string, SatzbauChallenge> = {
  ep11_connector_denn: {
    id: 'ep11_connector_denn',
    promptEn:
      'Explain to Frau Schulz using „denn“ (because): “I need the Semesterticket, because I ride the tram every day.”',
    contextDe: 'Frau Schulz fragt, ob du das Semesterticket aktivieren möchtest:',
    targetTokens: ['Ich brauche', 'das Semesterticket,', 'denn', 'ich', 'fahre', 'jeden Tag', 'Straßenbahn.'],
    distractorTokens: ['fahre ich', 'weil'],
    acceptedSolutions: [
      ['Ich brauche', 'das Semesterticket,', 'denn', 'ich', 'fahre', 'jeden Tag', 'Straßenbahn.'],
    ],
    grammarTip:
      'Position-0 connectors („und, aber, oder, denn“) NEVER move the verb! After „denn“, normal word order continues: Subject („ich“) + Verb in Pos 2 („fahre“)!',
    freezeHints: [
      'After „denn“, keep normal word order: Subject „ich“ FIRST, then verb „fahre“!',
      'Ich brauche das Semesterticket, denn ich ___ jeden Tag ___.',
      'Ich brauche das Semesterticket, denn ich fahre jeden Tag Straßenbahn.',
    ],
    kulturBonus: 6,
  },
  ep11_ordinal_datum: {
    id: 'ep11_ordinal_datum',
    promptEn:
      'Say the official start date with German ordinals: “On the 16th of October my first German course starts!”',
    contextDe: 'Lukas fragt dich im KG I nach deinem ersten Kurstag:',
    targetTokens: ['Am', 'sechzehnten Oktober', 'beginnt', 'mein erster', 'Deutschkurs!'],
    distractorTokens: ['sechzehn Oktober', 'beginnen'],
    acceptedSolutions: [
      ['Am', 'sechzehnten Oktober', 'beginnt', 'mein erster', 'Deutschkurs!'],
    ],
    grammarTip:
      'German calendar dates after „am“ ALWAYS end in „-ten“ (1–19) or „-sten“ (20–31): „am sechzehnten Oktober“ — and „am 16. Oktober“ moves the verb „beginnt“ straight to Position 2!',
    freezeHints: [
      'With „Am“, use ordinal „sechzehnten Oktober“ + conjugated verb „beginnt“ right after it!',
      'Am ___ beginnt mein erster ___!',
      'Am sechzehnten Oktober beginnt mein erster Deutschkurs!',
    ],
    kulturBonus: 6,
  },
};

export const EP11_UPGRADES: Record<string, PhrasingUpgrade> = {
  always_activate_semesterticket: {
    id: 'always_activate_semesterticket',
    whatYouSaid: 'Skipping the Semesterticket activation on your UniCard',
    localWay: 'Das Semesterticket sofort auf der UniCard aktivieren!',
    explanation:
      'Single VAG tram rides cost €2.80 each — activating your student Semesterticket gives you unlimited buses and trams across Freiburg and the region!',
  },
  uni_ct_academic_quarter: {
    id: 'uni_ct_academic_quarter',
    whatYouSaid: 'Thinking „12:00 Uhr c.t.“ starts at 12:00 sharp',
    localWay: '„c.t.“ (cum tempore) = +15 Minuten (12:15 Uhr) · „s.t.“ = pünktlich!',
    explanation:
      'At German universities, „c.t.“ stands for „cum tempore“ (the academic quarter: +15 minutes), while „s.t.“ („sine tempore“) means strictly on the dot!',
  },
};
