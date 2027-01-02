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
    day: 3,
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
    day: 4,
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
    day: 5,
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
    day: 6,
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
    day: 8,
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
    titleDe: 'Konto & SIM-Karte!',
    titleEn: 'Bank Account & SIM Card!',
    setting: 'Sparkasse Freiburg & Handy-Shop',
    day: 11,
    playable: true,
    grammarGoals: ['Perfekt-Einstieg (habe mitgebracht / gebucht)', 'Formelles Sie & Gebühren', 'Große Zahlen & IBAN', 'Prepaid vs. Vertrag'],
    a1Skills: [
      'Open a free German student Girokonto (avoiding monthly fees & understanding PIN-per-Post!)',
      'Use your first Perfekt brackets („Ich habe meinen Reisepass mitgebracht“)',
      'Avoid the 24-month telecom contract trap and activate a €9.99 German Prepaid SIM',
      'Connect early with offices & confirm your Bürgeramt Anmeldung appointment',
    ],
    description:
      'Recovered and ready for Month-1 essentials: open your free Campus Girokonto at Sparkasse Freiburg and activate a German Prepaid SIM without falling into a 24-month contract.',
  },
  {
    number: 10,
    titleDe: 'Paket für Zimmer 204!',
    titleEn: 'Parcel for Room 204!',
    setting: 'StuSie Briefkasten & DHL-Paketshop',
    day: 13,
    playable: true,
    grammarGoals: ['Perfekt mit sein & haben', 'Trennbare Verben im Perfekt (abgeholt)', 'Abholkarte & Ausweis', 'Nachbar-Smalltalk'],
    a1Skills: [
      'Decode a real yellow German DHL Benachrichtigungskarte (Abholort, 7 Werktage, Ausweis)',
      'Master Perfekt with sein vs. haben („Ich bin zur Bank gegangen“, „Ich habe mein Paket abgeholt“)',
      'Pick up a parcel in polite formal German at a Freiburg Kiosk-Paketshop & sign the scanner',
      'Handle German neighbor parcel etiquette („beim Nachbarn abgegeben“) & check your Girocard mail',
    ],
    description:
      'Your new Sparkasse Girocard is in your StuSie mailbox — right next to a mythic yellow DHL Abholkarte! Decode the card, bring your passport, and rescue your care package at Kiosk Demir.',
  },
  {
    number: 11,
    titleDe: 'International Office & Stundenplan',
    titleEn: 'International Office & Timetable',
    setting: 'Uni Freiburg Service Center & KG I',
    day: 16,
    playable: true,
    grammarGoals: ['Konnektoren (und/aber/oder/denn)', 'Ordinalzahlen & Datum (am 16. Oktober)', 'c.t. vs. s.t. & 1. OG', 'Formelles Sie im Büro'],
    a1Skills: [
      'Complete your Immatrikulation, receive your Studienbescheinigung & activate your Semesterticket',
      'Master Position-0 connector „denn“ („Ich brauche das Ticket, denn ich fahre täglich Tram“)',
      'Decode Germany’s legendary „c.t.“ (+15 min academic quarter!) vs. „s.t.“ (sharp) university timetable',
      'Use German ordinal numbers & dates („am sechzehnten Oktober“, „im ersten Obergeschoss“)',
    ],
    description:
      'Step into Uni Freiburg’s Service Center to complete your Immatrikulation and activate your Semesterticket — then decode the cryptic „c.t.“ timetable inside historic Kollegiengebäude I!',
  },
  {
    number: 12,
    titleDe: 'Kaffee & Kuchen an der Dreisam',
    titleEn: 'Coffee & Cake by the River',
    setting: 'Café Dreisamblick & Dreisam-Ufer',
    day: 20,
    playable: true,
    grammarGoals: ['Perfekt im Gespräch (telefoniert, erzählt, geschmeckt)', 'Zusammen oder getrennt?', 'Trinkgeld („Stimmt so!“)', 'Familie & Heimat'],
    a1Skills: [
      'Order authentic Black Forest café treats (Schwarzwälder Kirschtorte, Apfelstrudel, Apfelschorle)',
      'Share real stories about your family and home in conversational German Perfekt',
      'Master Germany’s classic „Zusammen oder getrennt?“ bill split & rounding-up tip („Machen Sie 9 Euro — stimmt so!“)',
      'Enjoy a golden-hour riverside stroll along Freiburg’s Dreisam with Mina, Jonas & Lukas',
    ],
    description:
      'Pure Saturday Freiburg wonder: celebrate your enrollment with Schwarzwälder Kirschtorte at Café Dreisamblick, master „Zusammen oder getrennt?“, and stroll along the glowing Dreisam river.',
  },
  {
    number: 13,
    titleDe: 'Ein gebrauchtes Fahrrad!',
    titleEn: 'A Second-Hand Bicycle!',
    setting: 'Stühlinger Kirchplatz & Fahrradwerkstatt',
    day: 22,
    playable: true,
    grammarGoals: ['Perfekt mit sein (bin gefahren)', 'Adjektive & Farben (dunkelgrün, bequem, sicher)', 'Höflich verhandeln (VB)', 'StVZO Licht-Regel'],
    a1Skills: [
      'Inspect a used bicycle in German (Bremsen, Reifen, Klingel, Rücklicht, Schloss) & spot a hidden defect',
      'Ask for a test ride („Kann ich kurz eine Probefahrt machen?“) & report back in Perfekt („bin gefahren“)',
      'Negotiate politely on „Verhandlungsbasis (VB)“ and save €15 on your student budget',
      'Master Germany’s mandatory bike-light law (StVZO) so you avoid a €20 evening fine on the Dreisam path',
    ],
    description:
      'Every Freiburg student needs a bike! Meet Tobi at Stühlinger Kirchplatz, inspect his dark-green Stadtrad, negotiate politely on 95 € VB, and make it 100% StVZO night-safe.',
  },
  {
    number: 14,
    titleDe: 'Wo ist das Formular?',
    titleEn: 'Where Is the Form?',
    setting: 'Hausmeisterbüro & StuSie WG-Abend',
    day: 25,
    playable: true,
    grammarGoals: ['Wohnungsgeberbestätigung & Anmeldeformular', 'Perfekt (ausgefüllt, geprüft, unterschrieben)', 'Konnektoren (aber / denn)', 'Formelles Sie & Erinnerung'],
    a1Skills: [
      'Experience real cross-episode payoff as Herr Hoffmann remembers your Ep 2 & Ep 5 conduct',
      'Spot a room-number typo on your official § 19 BMG Wohnungsgeberbestätigung before signing',
      'Decode every real German Anmeldeformular field (Familienname, Geburtsdatum, Familienstand: ledig, Einzugsdatum)',
      'Celebrate Month 1 at a cozy StuSie WG dinner & rehearse for Monday’s Bürgeramt Season Finale',
    ],
    description:
      'Four days before your Bürgeramt Termin! Collect Herr Hoffmann’s signed Wohnungsgeberbestätigung (where your past choices pay off!), fill your real Anmeldeformular, and celebrate at a cozy WG dinner.',
  },
  {
    number: 15,
    titleDe: 'Die Anmeldung & Schwarzwald-Fahrt',
    titleEn: 'The Registration (Season 1 Finale)',
    setting: 'Rathaus im Stühlinger, Hbf & Schwarzwald',
    day: 29,
    playable: true,
    grammarGoals: ['Kompletter Goethe-A1-Mix', 'Formelles Sie am Schalter 4', 'Gleiswechsel-Durchsage', 'Perfekt-Finale & Rückblick'],
    a1Skills: [
      'Survive the German Bürgeramt Boss Fight at Schalter 4 with Frau Dr. Vogel in confident formal „Sie“',
      'Spot a swapped street number („63“ vs. „36“) on your Amtliche Meldebestätigung & correct it politely',
      'Decode a live DB „Gleiswechsel“ PA announcement & departure board at Freiburg Hbf (full-circle Ep 1 callback!)',
      'Celebrate Month 1 aboard the Black Forest Höllentalbahn with Mina, Jonas & Lukas + unlock Season 2 (Leipzig A2) teaser!',
    ],
    description:
      'Season 1 Finale: face Frau Dr. Vogel at Desk #4, win your stamped Amtliche Meldebestätigung, conquer a live DB Gleiswechsel at Freiburg Hbf, and ride the Höllentalbahn into the Black Forest!',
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
