import type { PhoneMessage, PhrasingUpgrade, SatzbauChallenge } from '../../types/game';

export const EP09_PHONE_MESSAGES: Record<string, Omit<PhoneMessage, 'unread'>> = {
  buergeramt_ep9_confirm: {
    id: 'buergeramt_ep9_confirm',
    senderId: 'studentenwerk',
    senderName: 'Bürgeramt Freiburg (Termin)',
    time: '09:42',
    german:
      'Terminbestätigung: Ihre Online-Anfrage aus Woche 1 ist bestätigt! Ihr Anmeldungstermin im Rathaus im Stühlinger ist am Montag (Tag 29) um 10:15 Uhr, Schalter 4.',
    englishHint:
      'Appointment confirmation: Your Week-1 online request is confirmed! Your registration appointment at Rathaus im Stühlinger is Monday (Day 29) at 10:15 AM, Desk 4.',
  },
  dhl_ep9_parcel_teaser: {
    id: 'dhl_ep9_parcel_teaser',
    senderId: 'jonas',
    senderName: 'Jonas Weber (StuSie)',
    time: '11:45',
    german:
      'Glückwunsch zur neuen deutschen Nummer!! 📱 Ach übrigens: In deinem StuSie-Briefkasten steckt eine gelbe DHL-Abholkarte — der Paketbote hat geklingelt, als du beim Arzt warst!',
    englishHint:
      'Congrats on your new German number!! Oh by the way: there is a yellow DHL pickup card in your StuSie mailbox — the delivery driver rang while you were at the doctor!',
  },
};

export const EP09_SATZBAU: Record<string, SatzbauChallenge> = {
  ep09_perfekt_mitgebracht: {
    id: 'ep09_perfekt_mitgebracht',
    promptEn:
      'Build your first spoken Perfekt sentence bracket for Frau Keller: “I have brought my passport and my rental contract with me.”',
    contextDe: 'Frau Keller prüft deine Unterlagen am Beratungsplatz:',
    targetTokens: [
      'Ich',
      'habe',
      'meinen Reisepass',
      'und',
      'meinen Mietvertrag',
      'mitgebracht.',
    ],
    distractorTokens: ['bin', 'mitbringen'],
    acceptedSolutions: [
      ['Ich', 'habe', 'meinen Reisepass', 'und', 'meinen Mietvertrag', 'mitgebracht.'],
      ['Ich', 'habe', 'meinen Mietvertrag', 'und', 'meinen Reisepass', 'mitgebracht.'],
    ],
    grammarTip:
      'Welcome to Goethe A1 Perfekt (spoken past tense)! The helper verb „habe“ sits in Position 2, and the Partizip II („mitgebracht“) flies all the way to the END!',
    freezeHints: [
      'Use „Ich habe“ in Positions 1–2, and put Partizip II „mitgebracht.“ at the very end!',
      'Ich habe meinen Reisepass und meinen Mietvertrag ___.',
      'Ich habe meinen Reisepass und meinen Mietvertrag mitgebracht.',
    ],
    kulturBonus: 6,
  },
  ep09_sim_prepaid: {
    id: 'ep09_sim_prepaid',
    promptEn:
      'Tell the phone shop clearly: “I would like a prepaid SIM card without a contract for 9.99 Euros.”',
    contextDe: 'Im Freiburger Handy-Shop liegen verschiedene Tarife auf der Theke:',
    targetTokens: [
      'Ich',
      'möchte',
      'eine Prepaid-Karte',
      'ohne Vertrag',
      'für',
      'neun Euro neunundneunzig.',
    ],
    distractorTokens: ['mit Vertrag', 'will'],
    acceptedSolutions: [
      ['Ich', 'möchte', 'eine Prepaid-Karte', 'ohne Vertrag', 'für', 'neun Euro neunundneunzig.'],
    ],
    grammarTip:
      'Always say „ohne Vertrag“ (without a binding 24-month contract) when buying a starter SIM in Germany — and notice „neunundneunzig“ = 99 (nine-and-ninety)!',
    freezeHints: [
      'Open with „Ich möchte eine Prepaid-Karte“ and specify „ohne Vertrag“!',
      'Ich möchte eine Prepaid-Karte ___ für neun Euro neunundneunzig.',
      'Ich möchte eine Prepaid-Karte ohne Vertrag für neun Euro neunundneunzig.',
    ],
    kulturBonus: 6,
  },
};

export const EP09_UPGRADES: Record<string, PhrasingUpgrade> = {
  campus_konto_free: {
    id: 'campus_konto_free',
    whatYouSaid: 'Picking the €6.90/month Klassik-Konto instead of Girokonto Campus',
    localWay: 'Als Student immer nach dem kostenlosen „Studentenkonto / Girokonto Campus“ fragen!',
    explanation:
      'German banks offer free Girokonten (0,00 € Kontoführungsgebühren) for students under 27–30 — never pay €6.90/month unnecessarily!',
  },
  telecom_24m_trap: {
    id: 'telecom_24m_trap',
    whatYouSaid: 'Signing a 24-month mobile contract (€29.99/month) on Day 11',
    localWay: 'Am Anfang lieber eine günstige Prepaid-Karte (9,99 € / 4 Wochen, ohne Vertrag)!',
    explanation:
      'German 24-month phone contracts (Laufzeitverträge) lock you in for two full years — a flexible Prepaid SIM saves €240/year and works immediately after passport verification!',
  },
};
