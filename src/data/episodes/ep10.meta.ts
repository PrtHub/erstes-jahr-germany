import type { PhoneMessage, PhrasingUpgrade, SatzbauChallenge } from '../../types/game';

export const EP10_PHONE_MESSAGES: Record<string, Omit<PhoneMessage, 'unread'>> = {
  jonas_ep10_mailbox: {
    id: 'jonas_ep10_mailbox',
    senderId: 'jonas',
    senderName: 'Jonas Weber (StuSie)',
    time: '10:15',
    german:
      'Guten Morgen! Unten im Briefkasten 204 klemmt ein knallgelber DHL-Zettel für dich! Ich stehe schon im Eingang — komm runter!',
    englishHint:
      'Good morning! Downstairs in mailbox 204 there is a bright yellow DHL slip sticking out for you! I’m already in the lobby — come on down!',
  },
  intl_office_ep10_teaser: {
    id: 'intl_office_ep10_teaser',
    senderId: 'frau_schulz',
    senderName: 'Uni Freiburg · International Office',
    time: '11:08',
    german:
      'Erinnerung: Am Dienstag (Tag 16) um 10:00 Uhr ist Ihr Termin im Service Center (Sedanstraße 6) für Immatrikulation, Semesterticket und Stundenplan. Bitte Reisepass und Zulassung mitbringen!',
    englishHint:
      'Reminder: On Tuesday (Day 16) at 10:00 AM is your appointment at the Service Center (Sedanstraße 6) for enrollment, Semesterticket, and timetable. Please bring your passport and admission letter!',
  },
};

export const EP10_SATZBAU: Record<string, SatzbauChallenge> = {
  ep10_perfekt_sein: {
    id: 'ep10_perfekt_sein',
    promptEn:
      'Explain to Jonas in Perfekt why you missed the delivery: “On Thursday I went to the bank and opened an account.”',
    contextDe: 'Jonas fragt, warum du am Donnerstag nicht im Zimmer warst:',
    targetTokens: ['Am Donnerstag', 'bin ich', 'zur Bank', 'gegangen', 'und habe', 'ein Konto', 'eröffnet.'],
    distractorTokens: ['habe gegangen', 'gehe'],
    acceptedSolutions: [
      ['Am Donnerstag', 'bin ich', 'zur Bank', 'gegangen', 'und habe', 'ein Konto', 'eröffnet.'],
    ],
    grammarTip:
      'Golden Goethe A1 Perfekt rule: movement verbs (gehen → gegangen, kommen → gekommen, fahren → gefahren) take „sein“ („ich bin gegangen“), while regular actions take „haben“ („ich habe eröffnet“)!',
    freezeHints: [
      'Start with „Am Donnerstag“ → verb in Pos 2: „bin ich“ + „zur Bank“ + „gegangen“!',
      'Am Donnerstag bin ich zur Bank ___ und habe ein Konto ___.',
      'Am Donnerstag bin ich zur Bank gegangen und habe ein Konto eröffnet.',
    ],
    kulturBonus: 6,
  },
  ep10_paket_abgeholt: {
    id: 'ep10_paket_abgeholt',
    promptEn:
      'Tell Mina proudly in Perfekt: “I picked up my parcel at the Paketshop and showed my passport!”',
    contextDe: 'Du schreibst Mina triumphierend mit dem warmen Paket im Arm:',
    targetTokens: ['Ich', 'habe', 'mein Paket', 'im Paketshop', 'abgeholt', 'und meinen Ausweis', 'gezeigt!'],
    distractorTokens: ['bin', 'abholen'],
    acceptedSolutions: [
      ['Ich', 'habe', 'mein Paket', 'im Paketshop', 'abgeholt', 'und meinen Ausweis', 'gezeigt!'],
    ],
    grammarTip:
      'Separable verb Perfekt bracket: „abholen“ puts „ge“ right in the middle → „abgeholt“ at the end! „Ich habe mein Paket abgeholt.“',
    freezeHints: [
      'Helper verb „habe“ in Pos 2, separable participle „abgeholt“ at the end of clause 1, „gezeigt“ at the end of clause 2!',
      'Ich habe mein Paket im Paketshop ___ und meinen Ausweis ___!',
      'Ich habe mein Paket im Paketshop abgeholt und meinen Ausweis gezeigt!',
    ],
    kulturBonus: 6,
  },
};

export const EP10_UPGRADES: Record<string, PhrasingUpgrade> = {
  dhl_always_bring_id: {
    id: 'dhl_always_bring_id',
    whatYouSaid: 'Walking to the DHL-Paketshop with only the yellow slip (no passport!)',
    localWay: 'Immer die gelbe Abholkarte UND deinen Reisepass / Ausweis mitnehmen!',
    explanation:
      'German Paketshops are legally required to check photo ID before handing over any parcel — without your passport or Personalausweis, you have to walk all the way back home!',
  },
  dhl_check_sender_label: {
    id: 'dhl_check_sender_label',
    whatYouSaid: 'Signing the handheld scanner without checking Empfänger & Zimmernummer',
    localWay: 'Kurz „Empfänger“ und Adresse prüfen, dann sauber unterschreiben!',
    explanation:
      'In big student dorms like StuSie, parcels with similar surnames get mixed up fast — always glance at „Empfänger“ (recipient) before signing the scanner.',
  },
};
