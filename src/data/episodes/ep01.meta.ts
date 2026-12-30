import type {
  EpisodeSummaryMeta,
  PhoneMessage,
  PhrasingUpgrade,
  SatzbauChallenge,
} from '../../types/game';

export const SEASON_1_EPISODES: EpisodeSummaryMeta[] = [
  {
    number: 1,
    titleDe: 'Endlich in Freiburg',
    titleEn: 'Finally in Freiburg',
    setting: 'Freiburg Hbf & VAG Linie 4',
    day: 1,
    playable: true,
    grammarGoals: ['Sie vs. du', '„Langsamer, bitte!“ Survival', 'sein (bin/bist/ist/sind)', 'Ja/Nein-Fragen & Preise'],
    a1Skills: [
      'Survive fast real-world German with „Wie bitte? Langsamer, bitte?“',
      'Decode pure-German DB signs & VAG ticket kiosks (Preisstufe 1)',
      'Validate (entwerten) a paper transit ticket & handle an inspection in „Sie“',
      'Switch naturally to student „du“ and introduce yourself to Jonas',
    ],
    description:
      'Step off the ICE at Gleis 3 with two heavy suitcases, €450, and 8% battery. Navigate the VAG tram to StuSie without getting hit with a €60 fine.',
  },
  {
    number: 2,
    titleDe: 'Willkommen im Wohnheim',
    titleEn: 'Welcome to the Dorm',
    setting: 'StuSie Korridor & Zimmer 204',
    day: 1,
    playable: true,
    grammarGoals: ['Präsens (wohnen, studieren)', 'Strenges Sie vs. du', 'W-Fragen (Wo ist…?)', 'Hausordnung & Formular'],
    a1Skills: [
      'Handle a strict German Hausmeister in formal „Sie“ (avoid „per Du“!)',
      'Decode a real German Hausordnung (Ruhezeit, Stoßlüften, Mülltrennung)',
      'Ask polite W-questions (Wo ist bitte die Waschküche?) & buy Waschmarken',
      'Inspect a German Übergabeprotokoll & report a broken lamp to protect your Kaution',
    ],
    description:
      'Collect your Room 204 key from strict Hausmeister Herr Hoffmann, survive his Hausordnung quiz, and catch a hidden flaw on your Übergabeprotokoll.',
  },
  {
    number: 3,
    titleDe: 'Einmal Brötchen, bitte!',
    titleEn: 'Bread Rolls, Please!',
    setting: 'Sedanstraße & Bäckerei Becker',
    day: 2,
    playable: true,
    grammarGoals: ['der / die / das & ein / eine / einen', 'ich hätte gern / ich möchte', 'Preise & Barzahlung', 'Geschnitten oder am Stück?'],
    a1Skills: [
      'Decode „Was darf’s sein?“ & order politely with „Ich hätte gern…“ + Accusative „einen Kaffee“',
      'Read a pure-German bakery Preistafel (including local Freiburg „Weckle“)',
      'Pivot smoothly when pastries are „leider gerade aus“ (Inversion: „Dann nehme ich…“)',
      'Handle „Geschnitten oder am Stück?“, „Nur Barzahlung!“ under €10 & polite shop goodbyes',
    ],
    description:
      'Step into Bäckerei Becker with Mina as a morning queue builds—handle sold-out croissants, „Geschnitten oder am Stück?“, and a strict cash-only counter.',
  },
  {
    number: 4,
    titleDe: 'Kasse 2 öffnet!',
    titleEn: 'Register 2 Now Open!',
    setting: 'REWE Supermarkt · Pfand & Kasse',
    day: 4,
    playable: true,
    grammarGoals: ['Akkusativ (den/einen/keinen)', 'Negation (nicht vs. kein)', 'Plural (Äpfel, Eier, Flaschen)', 'Pfand & Kassenband'],
    a1Skills: [
      'Return bottles at a pure-German Pfandautomat (Einweg vs. Mehrweg vs. kein Pfand)',
      'Master German negation: „keine Payback-Karte / keine Tüte“ vs. „brauche den Bon nicht“',
      'Use Accusative masculine („einen Pfandbon“, „den Kassenbon“) under real checkout speed',
      'Survive „Kasse 2 öffnet!“, Warentrenner divider etiquette & Olympic-speed bagging',
    ],
    description:
      'Stock your dorm fridge with Jonas: feed bottles into the Pfandautomat, place the sacred Warentrenner bar, and survive Kevin’s lightning-fast checkout.',
  },
  {
    number: 5,
    titleDe: 'Mülltrennung & Abendlicht',
    titleEn: 'Trash Sorting & Golden Hour',
    setting: 'StuSie Küche & Freiburger Altstadt',
    day: 8,
    playable: true,
    grammarGoals: ['Possessivartikel (mein/dein/unser/Ihr)', 'Trennbare Verben (aufräumen, mitkommen)', 'Uhrzeit (halb sieben!)', 'Spontaner Smalltalk'],
    a1Skills: [
      'Master Germany’s 4-bin Mülltrennung (Biomüll, Gelber Sack, Papier, Restmüll)',
      'Build German separable-verb sentence brackets („Wir räumen unsere Küche auf“)',
      'Decode casual German clock time („halb sieben“ = 18:30, NOT 19:30!)',
      'Roam Freiburg’s sunset Altstadt, read local landmarks & chat warmly with a local',
    ],
    description:
      'Team up with Jonas & Mina to fix Herr Hoffmann’s kitchen trash crisis — then step outside to roam Freiburg’s glowing Altstadt at sunset and chat with a friendly local.',
  },
  {
    number: 6,
    titleDe: 'Kaffee in der Mensa',
    titleEn: 'Coffee at the Mensa',
    setting: 'Uni-Mensa & Uni-Innenhof',
    day: 10,
    playable: true,
    grammarGoals: ['Modalverben (können/müssen/wollen)', 'Stammvokalwechsel (isst/nimmt/fährt)', 'gern / lieber', 'Wochentage (am Samstag)'],
    a1Skills: [
      'Decode a real German Uni-Mensa Speiseplan (Studierendenpreis vs. Gästepreis & UniCard)',
      'Master Modal Verb sentence brackets („Am Samstag kann ich gern mitkommen!“)',
      'Use stem-changing A1 verbs naturally (essen → isst, nehmen → nimmt, fahren → fährt)',
      'Make real friends on campus — talk hobbies, preferences (gern/lieber) & weekend plans',
    ],
    description:
      'Meet Jonas, Mina, and new friend Lukas at the sunlit Uni-Mensa — decode the Speiseplan, talk hobbies over campus coffee, and plan a Black Forest weekend.',
  },
  {
    number: 7,
    titleDe: 'Samstag auf dem Münstermarkt',
    titleEn: 'Saturday at the Cathedral Market',
    setting: 'Freiburger Münstermarkt & Schlossberg',
    day: 13,
    playable: true,
    grammarGoals: ['Imperativ (du / ihr / Sie)', 'Gewichte (200 Gramm / halbes Kilo)', 'Lokale Präpositionen (am/auf/im)', 'Wetter & Sonntagsruhe'],
    a1Skills: [
      'Order fresh produce by weight („200 Gramm“, „ein halbes Kilo“) & handle „Darf’s ein bisschen mehr sein?“',
      'Use all three German Imperatives naturally („Probieren Sie mal!“, „Pass auf!“, „Schaut mal!“)',
      'Decode a real German Wetterbericht & plan around Germany’s strict Sonntagsruhe',
      'Hike up Freiburg’s Schlossberg with friends and admire the Black Forest panorama',
    ],
    description:
      'Shop fresh cheese, grapes, and a Lange Rote beneath the soaring Münster with Lukas, Mina & Jonas — then hike up the Schlossberg as a crisp autumn wind rolls in.',
  },
  {
    number: 8,
    titleDe: 'Ich habe Fieber!',
    titleEn: 'I Have a Fever!',
    setting: 'Hausarztpraxis & Löwen-Apotheke',
    day: 15,
    playable: true,
    grammarGoals: ['Modalverb sollen', 'Präteritum (war / hatte)', 'Temporale Präpositionen (am/um/seit/von…bis)', 'Arzt & Apotheke'],
    a1Skills: [
      'Navigate a real German Hausarztpraxis (Akutsprechstunde, Versichertenkarte & Krankschreibung)',
      'Describe symptoms & past onset with Präteritum (war/hatte) and „seit“',
      'Understand doctor advice with modal „sollen“ („Sie sollen im Bett bleiben“)',
      'Decode a German pharmacy prescription & dosage label („3× täglich nach dem Essen“)',
    ],
    description:
      'That icy Schlossberg wind caught up with you. Present your Versichertenkarte at Dr. Lindner’s clinic, explain your symptoms in German, and decode your dosage at the Apotheke.',
  },
  {
    number: 9,
    titleDe: 'Wo ist das Formular?',
    titleEn: 'Where Is the Form?',
    setting: 'StuSie & Copyshop',
    day: 24,
    playable: false,
    grammarGoals: ['Perfekt (haben & sein)', 'Konnektoren (und/aber/oder/denn)', 'Datum'],
    a1Skills: ['Recount yesterday in Perfekt & fill the Anmeldeformular'],
    description: 'Fully recovered and four days before your Bürgeramt Termin—track down your Wohnungsgeberbestätigung!',
  },
  {
    number: 10,
    titleDe: 'Die Anmeldung (Finale)',
    titleEn: 'The Registration (Season Finale)',
    setting: 'Rathaus im Stühlinger & Hbf',
    day: 28,
    playable: false,
    grammarGoals: ['Kompletter Goethe-A1-Mix', 'Formelles Sie', 'Durchsagen lesen'],
    a1Skills: ['Survive Desk #4 with Frau Dr. Vogel & decode a Gleiswechsel'],
    description: 'Season 1 Boss Fight: win your Meldebestätigung stamp and catch your celebration train.',
  },
];

export const EP01_PHONE_MESSAGES: Record<string, Omit<PhoneMessage, 'unread'>> = {
  jonas_welcome: {
    id: 'jonas_welcome',
    senderId: 'jonas',
    senderName: 'Jonas Weber (StuSie)',
    time: '09:50',
    german:
      'Hey! Ich bin Jonas, dein Nachbar in der StuSie 👋 Nimm oben auf der Brücke die Linie 4 Richtung Messe bis „Berliner Allee / StuSie“. Und vergiss nicht, dein Ticket im gelben Entwerter zu stempeln!!',
    englishHint:
      'Hey! I’m Jonas, your neighbor at StuSie. Take Line 4 toward Messe up on the bridge to "Berliner Allee / StuSie". And don’t forget to stamp your ticket in the yellow validator!!',
  },
  jonas_coffee_invite: {
    id: 'jonas_coffee_invite',
    senderId: 'jonas',
    senderName: 'Jonas Weber (StuSie)',
    time: '10:15',
    german:
      'Super, dass du da bist! Nach dem Termin bei Herr Hoffmann trinken wir einen Kaffee in der Küche ☕',
    englishHint:
      'Awesome that you’re here! After your check-in with Herr Hoffmann we’ll grab a coffee in the kitchen.',
  },
};

export const EP01_SATZBAU: Record<string, SatzbauChallenge> = {
  ep01_ask_tram: {
    id: 'ep01_ask_tram',
    promptEn: 'Ask politely: “Excuse me, does Line 4 go to the student dorms (Studentensiedlung)?”',
    contextDe: 'Du fragst eine Freiburgerin an der Haltestelle Stadtbahnbrücke:',
    targetTokens: ['Entschuldigung,', 'fährt', 'die', 'Linie 4', 'zur', 'Studentensiedlung?'],
    distractorTokens: ['gehen', 'der'],
    acceptedSolutions: [
      ['Entschuldigung,', 'fährt', 'die', 'Linie 4', 'zur', 'Studentensiedlung?'],
    ],
    grammarTip:
      'In a German Ja/Nein question, the conjugated verb („fährt“) moves straight to Position 1 right after „Entschuldigung,“!',
    freezeHints: [
      'Start with „Entschuldigung,“ then put the verb „fährt“ first (Ja/Nein question).',
      'Entschuldigung, fährt die ___ zur ___?',
      'Entschuldigung, fährt die Linie 4 zur Studentensiedlung?',
    ],
    kulturBonus: 5,
  },
  ep01_intro_jonas: {
    id: 'ep01_intro_jonas',
    promptEn: 'Introduce yourself to Jonas: “Hello Jonas! I am new here and I study in Freiburg.”',
    contextDe: 'Jonas lächelt dich im Hof der StuSie an:',
    targetTokens: ['Hallo Jonas!', 'Ich', 'bin', 'neu', 'hier', 'und', 'studiere', 'in Freiburg.'],
    distractorTokens: ['sind', 'kommst'],
    acceptedSolutions: [
      ['Hallo Jonas!', 'Ich', 'bin', 'neu', 'hier', 'und', 'studiere', 'in Freiburg.'],
      ['Hallo Jonas!', 'Ich', 'bin', 'hier', 'neu', 'und', 'studiere', 'in Freiburg.'],
    ],
    grammarTip:
      'German V2 rule: The conjugated verb „bin“ always stands in Position 2 after the subject „Ich“.',
    freezeHints: [
      'Use „Ich bin“ (not „sind“) for „I am“, then connect with „und studiere“.',
      'Hallo Jonas! Ich bin ___ ___ und ___ in Freiburg.',
      'Hallo Jonas! Ich bin neu hier und studiere in Freiburg.',
    ],
    kulturBonus: 5,
  },
};

export const EP01_UPGRADES: Record<string, PhrasingUpgrade> = {
  sie_vs_du_stranger: {
    id: 'sie_vs_du_stranger',
    whatYouSaid: '„Hi! Kannst du mir helfen?“',
    localWay: '„Entschuldigung, können Sie mir bitte helfen?“',
    explanation:
      'With strangers and older adults in Germany, always open with formal „Sie“. Save „du“ for students, peers, and friends.',
  },
  expensive_day_ticket: {
    id: 'expensive_day_ticket',
    whatYouSaid: 'Regio24 Tagesticket (€10.80)',
    localWay: 'Einzelfahrschein Preisstufe 1 (€2.80)',
    explanation:
      'For a single ride within Freiburg city zone (Preisstufe 1), an Einzelfahrschein saves you €8.00.',
  },
  no_ticket_risk: {
    id: 'no_ticket_risk',
    whatYouSaid: 'Riding without a ticket (Schwarzfahren)',
    localWay: 'Einzelfahrschein kaufen + entwerten (€2.80)',
    explanation:
      'German trams have no turnstiles—they run on random inspections with a €60 fine.',
  },
  always_entwerten: {
    id: 'always_entwerten',
    whatYouSaid: 'Keeping an unstamped paper ticket in your pocket',
    localWay: 'Ticket sofort im gelben Entwerter stempeln!',
    explanation:
      'Paper tickets bought at Freiburg VAG machines must be stamped in the yellow box inside the tram to become valid.',
  },
  greet_inspector_politely: {
    id: 'greet_inspector_politely',
    whatYouSaid: '„Hier.“ (silent handoff)',
    localWay: '„Guten Tag! Hier ist meine Fahrkarte, bitte.“',
    explanation:
      'A quick „Guten Tag“ and „bitte“ instantly makes German bureaucratic and transit encounters warmer.',
  },
};
