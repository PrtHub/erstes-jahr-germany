import type { TypedReplyChallenge } from '../../types/game';

export const EP01_TYPED: Record<string, TypedReplyChallenge> = {
  ep01_type_slow: {
    id: 'ep01_type_slow',
    promptEn:
      'Type Germany’s #1 Day-1 survival phrase yourself: ask Frau Sommer politely to speak slower! (e.g., „Entschuldigung, langsamer, bitte!“)',
    contextDe: 'Frau Sommer spricht auf der windigen Brücke schnell — antworte selbst auf Deutsch:',
    placeholderDe: 'z. B. Entschuldigung, langsamer, bitte!',
    modelAnswerDe: 'Entschuldigung, langsamer, bitte!',
    acceptedAnswers: [
      'Entschuldigung, langsamer, bitte!',
      'Wie bitte? Langsamer, bitte!',
      'Langsamer, bitte!',
      'Bitte sprechen Sie langsamer!',
      'Können Sie langsamer sprechen, bitte?',
      'Können Sie bitte langsamer sprechen?',
      'Entschuldigung, können Sie langsamer sprechen?',
      'Entschuldigung, bitte langsamer!',
    ],
    requiredKeywordGroups: [['langsamer'], ['bitte', 'entschuldigung', 'sprechen']],
    diagnostics: [
      {
        pattern: '\\b(kannst|sprichst|du)\\b',
        feedbackDe:
          'Achtung Sie vs. du! Bei einer fremden Frau am Bahnhof lieber höflich „Sie“ oder einfach „Entschuldigung, langsamer, bitte!“',
      },
      {
        pattern: '\\b(slow|slower|please|sorry)\\b',
        feedbackDe: 'Versuch es direkt auf Deutsch! Tipp: „langsamer“ + „bitte“.',
      },
    ],
    grammarTip:
      'Short, polite survival phrases like „Entschuldigung, langsamer, bitte!“ work EVERYWHERE in Germany — no complex grammar needed!',
    freezeHints: [
      'Start with „Entschuldigung,“ or „Wie bitte?“ and use the key word „langsamer“ (slower).',
      'Entschuldigung, ___ , bitte!',
      'Entschuldigung, langsamer, bitte!',
    ],
    kulturBonus: 6,
  },
};

export const EP02_TYPED: Record<string, TypedReplyChallenge> = {
  ep02_type_key: {
    id: 'ep02_type_key',
    promptEn:
      'Type a polite formal German sentence to Herr Hoffmann: “Good day! I need my key, please.” (or ask “Where is Room 204, please?”)',
    contextDe: 'Du stehst vor Herr Hoffmann im StuSie-Flur:',
    placeholderDe: 'z. B. Guten Tag! Ich brauche meinen Schlüssel, bitte.',
    modelAnswerDe: 'Guten Tag! Ich brauche meinen Schlüssel, bitte.',
    acceptedAnswers: [
      'Guten Tag! Ich brauche meinen Schlüssel, bitte.',
      'Guten Tag, ich brauche meinen Schlüssel, bitte.',
      'Ich brauche meinen Schlüssel, bitte.',
      'Ich brauche den Schlüssel, bitte.',
      'Entschuldigung, ich brauche meinen Schlüssel, bitte.',
      'Wo ist bitte Zimmer 204?',
      'Entschuldigung, wo ist Zimmer 204?',
      'Guten Tag! Wo ist mein Zimmer, bitte?',
    ],
    requiredKeywordGroups: [
      ['schluessel', 'zimmer'],
      ['brauche', 'wo', 'bitte', 'haette', 'moechte'],
    ],
    diagnostics: [
      {
        pattern: '\\b(du|dein|deine|hast du|kannst du)\\b',
        feedbackDe:
          'Vorsicht! Herr Hoffmann besteht auf formalem „Sie“ — niemals „du“ benutzen!',
      },
      {
        pattern: '\\b(key|room|need|please)\\b',
        feedbackDe: 'Auf Deutsch! „key“ = Schlüssel, „need“ = ich brauche.',
      },
    ],
    grammarTip:
      'Masculine „der Schlüssel“ becomes Accusative „meinen Schlüssel“ (or „den Schlüssel“) after „ich brauche“!',
    freezeHints: [
      'Use „ich brauche“ (I need) + „meinen Schlüssel“ (my key) + „bitte“.',
      'Guten Tag! Ich brauche meinen ___, bitte.',
      'Guten Tag! Ich brauche meinen Schlüssel, bitte.',
    ],
    kulturBonus: 6,
  },
};

export const EP03_TYPED: Record<string, TypedReplyChallenge> = {
  ep03_type_order: {
    id: 'ep03_type_order',
    promptEn:
      'Type your own polite German bakery order for Frau Becker: “I would like a pretzel and a coffee, please.” (Watch Accusative masculine „einen Kaffee“!)',
    contextDe: 'Frau Becker lächelt an der Theke — bestell selbst auf Deutsch:',
    placeholderDe: 'z. B. Ich hätte gern eine Brezel und einen Kaffee, bitte.',
    modelAnswerDe: 'Ich hätte gern eine Brezel und einen Kaffee, bitte.',
    acceptedAnswers: [
      'Ich hätte gern eine Brezel und einen Kaffee, bitte.',
      'Ich hätte gern eine Laugenbrezel und einen Kaffee, bitte.',
      'Ich möchte eine Brezel und einen Kaffee, bitte.',
      'Ich möchte gern eine Brezel und einen Kaffee, bitte.',
      'Guten Morgen, ich hätte gern eine Brezel und einen Kaffee, bitte.',
      'Dann nehme ich eine Brezel und einen Kaffee, bitte.',
    ],
    requiredKeywordGroups: [
      ['haette', 'moechte', 'nehme'],
      ['brezel', 'laugenbrezel', 'broetchen'],
      ['einen kaffee'],
    ],
    diagnostics: [
      {
        pattern: '\\bich will\\b',
        feedbackDe:
          'Nicht „Ich will“ an der Bäckerei-Theke! Das klingt zu direkt — nutze höflich „Ich hätte gern…“ oder „Ich möchte…“!',
      },
      {
        pattern: '\\bein kaffee\\b',
        feedbackDe:
          'Fast perfekt! Aber „der Kaffee“ ist maskulin → im Akkusativ heißt es „einen Kaffee“ (nicht „ein Kaffee“)!',
      },
    ],
    grammarTip:
      '„Ich hätte gern“ + Accusative „einen Kaffee“ (der → einen) is the gold-standard polite order in every German bakery and café!',
    freezeHints: [
      'Open with „Ich hätte gern“ (or „Ich möchte“) — never „Ich will“!',
      'Ich hätte gern eine Brezel und ___ Kaffee, bitte.',
      'Ich hätte gern eine Brezel und einen Kaffee, bitte.',
    ],
    kulturBonus: 6,
  },
};

export const EP04_TYPED: Record<string, TypedReplyChallenge> = {
  ep04_type_negation: {
    id: 'ep04_type_negation',
    promptEn:
      'Answer Kevin at lightning speed by typing: “No, thank you, I do not have a Payback card.” (Use „keine“, NOT „nicht“!)',
    contextDe: 'Kevin scannt an Kasse 2 und fragt: „Sammeln Sie Payback-Punkte?“',
    placeholderDe: 'z. B. Nein, danke, ich habe keine Payback-Karte.',
    modelAnswerDe: 'Nein, danke, ich habe keine Payback-Karte.',
    acceptedAnswers: [
      'Nein, danke, ich habe keine Payback-Karte.',
      'Nein, ich habe keine Payback-Karte.',
      'Ich habe keine Payback-Karte.',
      'Nein, danke, ich habe keine Karte.',
      'Ich habe keine Karte, danke.',
    ],
    requiredKeywordGroups: [['habe'], ['keine'], ['karte', 'payback']],
    diagnostics: [
      {
        pattern: '\\bnicht\\b',
        feedbackDe:
          'Achtung Negation! „Payback-Karte“ ist ein Nomen ohne Artikel — negiere es mit „keine“, NICHT mit „nicht“!',
      },
      {
        pattern: '\\bkeinen\\s+(payback|karte)',
        feedbackDe:
          'Fast! „die Karte“ ist feminin — deshalb „keine Karte“ (nicht „keinen“)!',
      },
    ],
    grammarTip:
      'Indefinite nouns are ALWAYS negated with „kein / keine / keinen“: „Ich habe keine Payback-Karte.“ / „Ich brauche keine Tüte.“',
    freezeHints: [
      'Negate feminine „die Karte“ with „keine“, never „nicht“!',
      'Nein, danke, ich habe ___ Payback-Karte.',
      'Nein, danke, ich habe keine Payback-Karte.',
    ],
    kulturBonus: 6,
  },
};

export const EP05_TYPED: Record<string, TypedReplyChallenge> = {
  ep05_type_time: {
    id: 'ep05_type_time',
    promptEn:
      'Confirm your sunset walk plan with Mina by typing: “I am coming along at 6:30 (halb sieben)!” (Separable verb „mitkommen“ splits!)',
    contextDe: 'Mina schnappt sich ihren Schal in der Küche:',
    placeholderDe: 'z. B. Ich komme um halb sieben mit!',
    modelAnswerDe: 'Ich komme um halb sieben mit!',
    acceptedAnswers: [
      'Ich komme um halb sieben mit!',
      'Ja, ich komme um halb sieben mit!',
      'Klar, ich komme um halb sieben mit!',
      'Ich komme gern um halb sieben mit!',
      'Wir treffen uns um halb sieben.',
      'Wir gehen um halb sieben in die Altstadt.',
    ],
    requiredKeywordGroups: [['halb sieben'], ['komme', 'treffen', 'gehen']],
    diagnostics: [
      {
        pattern: 'halb\\s+acht|19:?30',
        feedbackDe:
          'Stopp! 18:30 Uhr heißt auf Deutsch „halb sieben“ (halb auf dem Weg zur Sieben!), nicht halb acht oder 19:30!',
      },
      {
        pattern: '\\bmitkomme\\b',
        feedbackDe:
          'Fast! Im Hauptsatz trennt sich „mitkommen“: „Ich komme … mit!“ (Präfix „mit“ ans Ende!).',
      },
    ],
    grammarTip:
      'Separable verb + German clock time: „Ich komme um halb sieben (18:30) mit!“ — „komme“ in Position 2, „mit“ at the end!',
    freezeHints: [
      'Remember: 18:30 = „halb sieben“, and „mitkommen“ splits into „komme … mit“.',
      'Ich komme um ___ ___!',
      'Ich komme um halb sieben mit!',
    ],
    kulturBonus: 6,
  },
};

export const EP06_TYPED: Record<string, TypedReplyChallenge> = {
  ep06_type_hobby: {
    id: 'ep06_type_hobby',
    promptEn:
      'Tell Lukas YOUR real hobby in German using „gern“ or „lieber“! (e.g., „Ich wandere gern.“, „Ich koche gern.“, „Ich trinke gern Kaffee.“, „Ich fotografiere gern.“)',
    contextDe: 'Lukas lächelt im sonnigen Uni-Innenhof: „Was machst du in deiner Freizeit gern?“',
    placeholderDe: 'z. B. Ich wandere gern / Ich koche gern / Ich höre gern Musik.',
    modelAnswerDe: 'Ich wandere und fotografiere sehr gern.',
    acceptedAnswers: [
      'Ich wandere gern.',
      'Ich wandere sehr gern.',
      'Ich wandere und fotografiere sehr gern.',
      'Ich koche gern.',
      'Ich fotografiere gern.',
      'Ich fahre gern Fahrrad.',
      'Ich trinke gern Kaffee.',
      'Ich höre gern Musik.',
      'Ich lese gern.',
      'Ich spiele gern Fußball.',
      'Ich lerne gern Deutsch.',
    ],
    requiredKeywordGroups: [
      ['ich'],
      ['gern', 'gerne', 'lieber', 'liebsten'],
      [
        'wandere',
        'fotografiere',
        'koche',
        'trinke',
        'fahre',
        'lese',
        'hoere',
        'spiele',
        'lerne',
        'schwimme',
        'laufe',
        'reisen',
        'reise',
        'male',
        'singe',
        'tanze',
        'schlafe',
        'esse',
        'mache',
        'gehe',
      ],
    ],
    diagnostics: [
      {
        pattern: '\\bich bin\\s+(wandern|kochen|lesen|spielen|lernen)\\b',
        feedbackDe:
          'Fast! Im Deutschen brauchen wir kein „am/bin“ — konjugiere das Verb direkt: „Ich wandere gern.“ / „Ich koche gern.“!',
      },
      {
        pattern: '\\b(like|love|hike|cook|music|read|coffee)\\b',
        feedbackDe:
          'Probier es direkt auf Deutsch! Nutze „Ich [Verb] gern.“ — z. B. „Ich koche gern.“ oder „Ich wandere gern.“',
      },
    ],
    grammarTip:
      'In German, you don’t need a verb for „to like doing“ — just put „gern“ right after your conjugated verb: „Ich koche gern“, „Ich wandere gern“!',
    freezeHints: [
      'Formula: Ich + [verb ending in -e] + gern! (e.g., wandere, koche, lese, fotografiere, trinke)',
      'Ich ___ sehr gern.',
      'Ich wandere und fotografiere sehr gern.',
    ],
    kulturBonus: 6,
  },
};

export const EP07_TYPED: Record<string, TypedReplyChallenge> = {
  ep07_type_cheese: {
    id: 'ep07_type_cheese',
    promptEn:
      'Order fresh mountain cheese by weight yourself at Frau Bauer’s stand: “I would like 200 grams of mountain cheese, please.”',
    contextDe: 'Frau Bauer schneidet den Bergkäse frisch vom Laib — bestell selbst:',
    placeholderDe: 'z. B. Ich hätte gern 200 Gramm Bergkäse, bitte.',
    modelAnswerDe: 'Ich hätte gern 200 Gramm Bergkäse, bitte.',
    acceptedAnswers: [
      'Ich hätte gern 200 Gramm Bergkäse, bitte.',
      'Ich hätte gern zweihundert Gramm Bergkäse, bitte.',
      'Ich möchte 200 Gramm Bergkäse, bitte.',
      'Ich möchte zweihundert Gramm Bergkäse, bitte.',
      'Ich hätte gern 200 Gramm Käse, bitte.',
      '200 Gramm Bergkäse, bitte.',
    ],
    requiredKeywordGroups: [
      ['200', 'zweihundert'],
      ['gramm'],
      ['bergkaese', 'kaese'],
    ],
    diagnostics: [
      {
        pattern: '\\bgramms\\b',
        feedbackDe:
          'Kleine A1-Regel: Gewichte bleiben im Singular! Immer „200 Gramm“ (niemals „Gramms“)!',
      },
      {
        pattern: '\\bich will\\b',
        feedbackDe:
          'Am Marktstand lieber höflich: „Ich hätte gern 200 Gramm Bergkäse, bitte.“ statt „Ich will“!',
      },
    ],
    grammarTip:
      'Weights & measures stay singular after numbers in German: „200 Gramm Bergkäse“, „ein halbes Kilo Trauben“!',
    freezeHints: [
      'Use „Ich hätte gern“ + „200 Gramm“ (singular!) + „Bergkäse, bitte.“',
      'Ich hätte gern 200 ___ Bergkäse, bitte.',
      'Ich hätte gern 200 Gramm Bergkäse, bitte.',
    ],
    kulturBonus: 6,
  },
};

export const EP08_TYPED: Record<string, TypedReplyChallenge> = {
  ep08_type_symptoms: {
    id: 'ep08_type_symptoms',
    promptEn:
      'Tell Dr. Lindner your symptoms and since when in German! (e.g., „Seit Sonntag habe ich Fieber und Halsschmerzen.“ or „Ich habe seit gestern Kopfschmerzen und Husten.“)',
    contextDe: 'Dr. Lindner hört dir ruhig im Sprechzimmer zu:',
    placeholderDe: 'z. B. Seit Sonntag habe ich Fieber und Halsschmerzen.',
    modelAnswerDe: 'Seit Sonntag habe ich Fieber und Halsschmerzen.',
    acceptedAnswers: [
      'Seit Sonntag habe ich Fieber und Halsschmerzen.',
      'Ich habe seit Sonntag Fieber und Halsschmerzen.',
      'Seit gestern habe ich Fieber und Halsschmerzen.',
      'Ich habe seit gestern Fieber und Kopfschmerzen.',
      'Seit Sonntag habe ich Kopfschmerzen und Fieber.',
      'Ich habe Fieber, Husten und Halsschmerzen.',
      'Gestern hatte ich schon Fieber und Kopfschmerzen.',
    ],
    requiredKeywordGroups: [
      ['habe', 'hatte', 'tut'],
      ['fieber', 'halsschmerzen', 'kopfschmerzen', 'husten', 'erkaeltung', 'hals', 'kopf'],
      ['seit', 'gestern', 'sonntag', 'samstag', 'heute'],
    ],
    diagnostics: [
      {
        pattern: '\\b(fever|headache|cough|throat|since|yesterday)\\b',
        feedbackDe:
          'Probier es direkt auf Deutsch! „fever“ = Fieber, „since“ = seit, „yesterday“ = gestern.',
      },
      {
        pattern: '\\bich bin fieber\\b',
        feedbackDe:
          'Achtung Verb! Im Deutschen sagt man „Ich habe Fieber“ (mit „haben“, nicht „sein“)!',
      },
    ],
    grammarTip:
      'With „seit“ (since) for something STILL ongoing, German uses Präsens: „Seit Sonntag habe ich Fieber!“ (Verb „habe“ in Position 2 right after „Seit Sonntag“!).',
    freezeHints: [
      'Start with „Seit Sonntag“ (or „Seit gestern“) + „habe ich“ + your symptoms (Fieber, Halsschmerzen, Kopfschmerzen, Husten).',
      'Seit Sonntag habe ich ___ und ___.',
      'Seit Sonntag habe ich Fieber und Halsschmerzen.',
    ],
    kulturBonus: 6,
  },
};

export const EP09_TYPED: Record<string, TypedReplyChallenge> = {
  ep09_type_konto: {
    id: 'ep09_type_konto',
    promptEn:
      'Tell Frau Keller politely in German: “Good morning! I would like to open a bank account (Girokonto) for students.”',
    contextDe: 'Frau Keller lächelt freundlich am Beratungsplatz der Sparkasse Freiburg:',
    placeholderDe: 'z. B. Guten Morgen! Ich möchte ein Girokonto für Studierende eröffnen.',
    modelAnswerDe: 'Guten Morgen! Ich möchte ein Girokonto für Studierende eröffnen.',
    acceptedAnswers: [
      'Guten Morgen! Ich möchte ein Girokonto für Studierende eröffnen.',
      'Ich möchte ein Girokonto für Studierende eröffnen.',
      'Ich möchte gern ein Girokonto eröffnen.',
      'Ich möchte ein Girokonto eröffnen, bitte.',
      'Ich möchte ein Studentenkonto eröffnen.',
      'Kann ich hier ein Girokonto eröffnen?',
      'Guten Tag! Ich möchte ein Konto eröffnen.',
    ],
    requiredKeywordGroups: [
      ['moechte', 'kann', 'haette'],
      ['girokonto', 'konto', 'studentenkonto'],
      ['eroeffnen', 'brauche', 'bitte'],
    ],
    diagnostics: [
      {
        pattern: '\\bich will\\b',
        feedbackDe:
          'In einer deutschen Bank lieber höflich mit „Ich möchte gern…“ statt „Ich will“!',
      },
      {
        pattern: '\\b(du|kannst du)\\b',
        feedbackDe:
          'Bei einer Bankberaterin immer formelles „Sie“ nutzen — oder „Ich möchte ein Girokonto eröffnen.“!',
      },
      {
        pattern: '\\b(bank account|open|student)\\b',
        feedbackDe:
          'Versuch es auf Deutsch! „bank account“ = Girokonto / Konto, „open“ = eröffnen.',
      },
    ],
    grammarTip:
      'Modal verb bracket in formal banking German: „Ich möchte ein Girokonto eröffnen.“ („möchte“ in Pos 2, infinitive „eröffnen“ at the END!)',
    freezeHints: [
      'Use modal verb „Ich möchte“ + „ein Girokonto“ + infinitive „eröffnen“ at the end!',
      'Guten Morgen! Ich möchte ein ___ für Studierende ___.',
      'Guten Morgen! Ich möchte ein Girokonto für Studierende eröffnen.',
    ],
    kulturBonus: 6,
  },
};

export const EP10_TYPED: Record<string, TypedReplyChallenge> = {
  ep10_type_paket: {
    id: 'ep10_type_paket',
    promptEn:
      'Tell Herr Demir politely in German: “Good morning! I would like to pick up a parcel (Paket). Here is my card.”',
    contextDe: 'Herr Demir steht freundlich hinter der Kiosk-Theke:',
    placeholderDe: 'z. B. Guten Morgen! Ich möchte gern ein Paket abholen.',
    modelAnswerDe: 'Guten Morgen! Ich möchte gern ein Paket abholen.',
    acceptedAnswers: [
      'Guten Morgen! Ich möchte gern ein Paket abholen.',
      'Ich möchte gern ein Paket abholen.',
      'Ich möchte ein Paket abholen, bitte.',
      'Ich möchte ein Paket abholen.',
      'Guten Tag! Ich möchte ein Paket abholen.',
      'Ich möchte mein Paket abholen, bitte.',
      'Kann ich hier mein Paket abholen?',
    ],
    requiredKeywordGroups: [
      ['moechte', 'kann', 'haette', 'will'],
      ['paket', 'paeckchen'],
      ['abholen', 'holen'],
    ],
    diagnostics: [
      {
        pattern: '\\bich will\\b',
        feedbackDe:
          'Im deutschen Kiosk und Paketshop klingt „Ich möchte gern ein Paket abholen“ viel höflicher als „Ich will“!',
      },
      {
        pattern: '\\b(parcel|package|pick up)\\b',
        feedbackDe:
          'Versuch es auf Deutsch! „parcel“ = Paket, „to pick up“ = abholen!',
      },
      {
        pattern: '\\b(du|kannst du)\\b',
        feedbackDe:
          'Bei Herr Demir im Paketshop immer formelles „Sie“ nutzen — oder „Ich möchte ein Paket abholen, bitte.“',
      },
    ],
    grammarTip:
      'Separable verb with modal verb: „abholen“ stays glued together as one word at the very END → „Ich möchte gern ein Paket abholen.“!',
    freezeHints: [
      'Use modal „Ich möchte gern“ + „ein Paket“ + separable infinitive „abholen“ at the end!',
      'Guten Morgen! Ich möchte gern ein ___ ___.',
      'Guten Morgen! Ich möchte gern ein Paket abholen.',
    ],
    kulturBonus: 6,
  },
};

export const EP11_TYPED: Record<string, TypedReplyChallenge> = {
  ep11_type_immatrikulation: {
    id: 'ep11_type_immatrikulation',
    promptEn:
      'Tell Frau Schulz politely in German: “Good morning! I have an appointment at 10 o’clock for my enrollment (Immatrikulation).”',
    contextDe: 'Frau Schulz lächelt freundlich am Schreibtisch im International Office:',
    placeholderDe: 'z. B. Guten Morgen! Ich habe um 10 Uhr einen Termin für meine Immatrikulation.',
    modelAnswerDe: 'Guten Morgen! Ich habe um zehn Uhr einen Termin für meine Immatrikulation.',
    acceptedAnswers: [
      'Guten Morgen! Ich habe um zehn Uhr einen Termin für meine Immatrikulation.',
      'Guten Morgen! Ich habe um 10 Uhr einen Termin für meine Immatrikulation.',
      'Ja, ich habe um 10 Uhr einen Termin für die Immatrikulation.',
      'Ja, ich habe um zehn Uhr einen Termin.',
      'Ich habe um 10 Uhr einen Termin für meine Immatrikulation.',
      'Ich habe heute einen Termin für meine Immatrikulation.',
      'Ich habe um 10 Uhr einen Termin, bitte.',
    ],
    requiredKeywordGroups: [
      ['habe'],
      ['termin'],
      ['10', 'zehn', 'immatrikulation', 'heute', 'anmeldung', 'studium'],
    ],
    diagnostics: [
      {
        pattern: '\\bein termin\\b',
        feedbackDe:
          'Fast perfekt! „der Termin“ ist maskulin im Akkusativ → „Ich habe einen Termin“ (mit „einen“)!',
      },
      {
        pattern: '\\b(appointment|enrollment|ten)\\b',
        feedbackDe:
          'Probier es direkt auf Deutsch! „appointment“ = Termin, „enrollment“ = Immatrikulation, „ten“ = zehn!',
      },
    ],
    grammarTip:
      'Masculine Accusative + time phrase: „Ich habe um zehn Uhr einen Termin.“ (Time „um 10 Uhr“ sits naturally right after „Ich habe“!)',
    freezeHints: [
      'Use „Ich habe“ + „um 10 Uhr“ + Accusative „einen Termin“ (+ „für meine Immatrikulation“)!',
      'Guten Morgen! Ich habe um 10 Uhr ___ ___ für meine ___.',
      'Guten Morgen! Ich habe um 10 Uhr einen Termin für meine Immatrikulation.',
    ],
    kulturBonus: 6,
  },
};

export const EP12_TYPED: Record<string, TypedReplyChallenge> = {
  ep12_type_cafe_order: {
    id: 'ep12_type_cafe_order',
    promptEn:
      'Order your cake & drink yourself politely from Lena: “I would like a piece of Schwarzwälder Kirschtorte (or Apfelstrudel) and a Cappuccino (or Apfelschorle), please.”',
    contextDe: 'Lena steht mit dem Notizblock an eurem Tisch am Fenster:',
    placeholderDe: 'z. B. Ich hätte gern ein Stück Kirschtorte und einen Cappuccino, bitte.',
    modelAnswerDe: 'Ich hätte gern ein Stück Kirschtorte und einen Cappuccino, bitte.',
    acceptedAnswers: [
      'Ich hätte gern ein Stück Kirschtorte und einen Cappuccino, bitte.',
      'Ich hätte gern ein Stück Schwarzwälder Kirschtorte und einen Cappuccino, bitte.',
      'Ich möchte ein Stück Kirschtorte und einen Cappuccino, bitte.',
      'Ich hätte gern einen Apfelstrudel und eine Apfelschorle, bitte.',
      'Ich möchte einen Apfelstrudel und einen Kaffee, bitte.',
      'Ich hätte gern ein Stück Kuchen und einen Kaffee, bitte.',
      'Ein Stück Kirschtorte und einen Cappuccino, bitte.',
    ],
    requiredKeywordGroups: [
      ['haette', 'moechte', 'nehme', 'bitte'],
      ['kirschtorte', 'torte', 'kuchen', 'apfelstrudel', 'strudel'],
      ['cappuccino', 'kaffee', 'apfelschorle', 'schorle', 'espresso', 'tee'],
    ],
    diagnostics: [
      {
        pattern: '\\bein cappuccino\\b|\\bein kaffee\\b',
        feedbackDe:
          'Fast perfekt! „der Cappuccino / der Kaffee“ sind maskulin im Akkusativ → „einen Cappuccino“ / „einen Kaffee“!',
      },
      {
        pattern: '\\bich will\\b',
        feedbackDe:
          'Im deutschen Café klingt „Ich hätte gern…“ oder „Ich möchte…“ viel freundlicher als „Ich will“!',
      },
      {
        pattern: '\\b(cake|coffee|please)\\b',
        feedbackDe:
          'Bestell direkt auf Deutsch! „cake“ = Kuchen / Kirschtorte, „coffee“ = Kaffee / Cappuccino, „please“ = bitte!',
      },
    ],
    grammarTip:
      'Polite German café order: „Ich hätte gern ein Stück Kirschtorte (neut.) und einen Cappuccino (masc. Acc.), bitte!“',
    freezeHints: [
      'Start with „Ich hätte gern“ + „ein Stück Kirschtorte“ (or „einen Apfelstrudel“) + „und einen Cappuccino, bitte.“',
      'Ich hätte gern ein Stück ___ und einen ___, bitte.',
      'Ich hätte gern ein Stück Kirschtorte und einen Cappuccino, bitte.',
    ],
    kulturBonus: 6,
  },
};

export const EP13_TYPED: Record<string, TypedReplyChallenge> = {
  ep13_type_probefahrt: {
    id: 'ep13_type_probefahrt',
    promptEn:
      'Ask Tobi naturally in German for a quick test ride: “Can I do a quick test ride (Probefahrt)?” or “May I test the bicycle?”',
    contextDe: 'Tobi hält das dunkelgrüne Stadtrad bereit — frag ihn nach einer Probefahrt:',
    placeholderDe: 'z. B. Kann ich kurz eine Probefahrt machen?',
    modelAnswerDe: 'Kann ich kurz eine Probefahrt machen?',
    acceptedAnswers: [
      'Kann ich kurz eine Probefahrt machen?',
      'Kann ich eine Probefahrt machen?',
      'Darf ich eine Probefahrt machen?',
      'Darf ich kurz eine Probefahrt machen?',
      'Kann ich das Fahrrad kurz testen?',
      'Darf ich das Fahrrad kurz fahren?',
      'Kann ich eine Runde fahren?',
    ],
    requiredKeywordGroups: [
      ['kann', 'darf', 'koennte'],
      ['ich'],
      ['probefahrt', 'testen', 'fahren', 'runde', 'ausprobieren'],
    ],
    diagnostics: [
      {
        pattern: '\\bein probefahrt\\b',
        feedbackDe:
          'Fast perfekt! „die Probefahrt“ ist feminin → „eine Probefahrt machen“!',
      },
      {
        pattern: '\\b(test ride|bike|try)\\b',
        feedbackDe:
          'Frag Tobi direkt auf Deutsch! „test ride“ = Probefahrt, „to test“ = testen / fahren!',
      },
    ],
    grammarTip:
      'Modal Ja/Nein question: „Kann ich kurz eine Probefahrt machen?“ („Kann“ in Position 1, infinitive „machen“ at the very END!)',
    freezeHints: [
      'Start with modal „Kann ich“ (or „Darf ich“) + „eine Probefahrt“ + „machen?“ at the end!',
      'Kann ich kurz eine ___ ___?',
      'Kann ich kurz eine Probefahrt machen?',
    ],
    kulturBonus: 6,
  },
};

export const EP14_TYPED: Record<string, TypedReplyChallenge> = {
  ep14_type_hoffmann: {
    id: 'ep14_type_hoffmann',
    promptEn:
      'Ask Herr Hoffmann politely in formal „Sie“: “Good afternoon, Herr Hoffmann! I need your signature for the Wohnungsgeberbestätigung (or Anmeldung), please.”',
    contextDe: 'Herr Hoffmann blickt dich erwartungsvoll über seinen Schreibtisch hinweg an:',
    placeholderDe: 'z. B. Guten Tag, Herr Hoffmann! Ich brauche bitte die Wohnungsgeberbestätigung für meine Anmeldung.',
    modelAnswerDe: 'Guten Tag, Herr Hoffmann! Ich brauche bitte die Wohnungsgeberbestätigung für meine Anmeldung.',
    acceptedAnswers: [
      'Guten Tag, Herr Hoffmann! Ich brauche bitte die Wohnungsgeberbestätigung für meine Anmeldung.',
      'Ich brauche bitte Ihre Unterschrift für die Wohnungsgeberbestätigung.',
      'Ich brauche bitte die Wohnungsgeberbestätigung für das Bürgeramt.',
      'Können Sie bitte meine Wohnungsgeberbestätigung unterschreiben?',
      'Ich brauche das Formular für meine Anmeldung, bitte.',
      'Guten Tag! Ich brauche die Bestätigung für meine Anmeldung, bitte.',
    ],
    requiredKeywordGroups: [
      ['brauche', 'moechte', 'koennen', 'haette', 'bitte'],
      ['wohnungsgeberbestaetigung', 'bestaetigung', 'unterschrift', 'formular', 'dokument'],
      ['anmeldung', 'buergeramt', 'bitte', 'unterschreiben', 'ihre'],
    ],
    diagnostics: [
      {
        pattern: '\\b(du|kannst du|deine)\\b',
        feedbackDe:
          'Vorsicht bei Herr Hoffmann! Immer formelles „Sie / Ihre“ nutzen — sonst wird er wieder streng!',
      },
      {
        pattern: '\\b(signature|landlord|registration|form)\\b',
        feedbackDe:
          'Schreib auf Deutsch! „signature“ = Unterschrift, „registration“ = Anmeldung, „form“ = Formular!',
      },
    ],
    grammarTip:
      'Formal German office request: „Ich brauche bitte Ihre Unterschrift für die Anmeldung“ or „Können Sie bitte das Formular unterschreiben?“',
    freezeHints: [
      'Always use formal „Sie / Ihre“ with Herr Hoffmann! Combine „Ich brauche bitte“ + „die Wohnungsgeberbestätigung“ (or „Ihre Unterschrift“) + „für meine Anmeldung“.',
      'Guten Tag, Herr Hoffmann! Ich brauche bitte die ___ für meine ___.',
      'Guten Tag, Herr Hoffmann! Ich brauche bitte die Wohnungsgeberbestätigung für meine Anmeldung.',
    ],
    kulturBonus: 6,
  },
};

export const EP15_TYPED: Record<string, TypedReplyChallenge> = {
  ep15_type_anmeldung: {
    id: 'ep15_type_anmeldung',
    promptEn:
      'Final Boss Opening at Desk 4: tell Frau Dr. Vogel yourself in polite German: “Good morning! I would like to register in Freiburg today. Here are my documents.”',
    contextDe: 'Frau Dr. Vogel sitzt an Schalter 4 im Rathaus im Stühlinger — eröffne deine Anmeldung selbst:',
    placeholderDe: 'z. B. Guten Morgen! Ich möchte mich heute in Freiburg anmelden. Hier sind meine Unterlagen.',
    modelAnswerDe: 'Guten Morgen! Ich möchte mich heute in Freiburg anmelden. Hier sind meine Unterlagen.',
    acceptedAnswers: [
      'Guten Morgen! Ich möchte mich heute in Freiburg anmelden. Hier sind meine Unterlagen.',
      'Guten Morgen! Ich möchte mich heute anmelden. Hier sind meine Unterlagen.',
      'Guten Morgen! Ich möchte mich in Freiburg anmelden.',
      'Ich möchte mich heute anmelden, bitte.',
      'Guten Tag! Ich möchte meine Anmeldung machen. Hier ist mein Reisepass.',
      'Ich habe heute einen Termin für meine Anmeldung.',
      'Ich möchte mich anmelden. Hier sind mein Reisepass und mein Formular.',
    ],
    requiredKeywordGroups: [
      ['moechte', 'habe', 'bin', 'bitte'],
      ['anmelden', 'anmeldung'],
      ['freiburg', 'heute', 'unterlagen', 'reisepass', 'formular', 'termin', 'mich', 'bitte'],
    ],
    diagnostics: [
      {
        pattern: '\\b(du|kannst du)\\b',
        feedbackDe:
          'Im deutschen Bürgeramt an Schalter 4 IMMER formelles „Sie“ nutzen!',
      },
      {
        pattern: '\\b(register|registration|documents|passport)\\b',
        feedbackDe:
          'Finale auf Deutsch! „register“ = anmelden, „registration“ = Anmeldung, „documents“ = Unterlagen!',
      },
    ],
    grammarTip:
      'Reflexive modal bracket: „Ich möchte mich heute in Freiburg anmelden.“ („möchte“ in Pos 2, „mich“ right after, separable infinitive „anmelden“ at the END!)',
    freezeHints: [
      'Use „Ich möchte mich“ + „heute in Freiburg“ + „anmelden“ at the end! (Or add „Hier sind meine Unterlagen.“)',
      'Guten Morgen! Ich möchte mich heute in Freiburg ___. Hier sind meine ___.',
      'Guten Morgen! Ich möchte mich heute in Freiburg anmelden. Hier sind meine Unterlagen.',
    ],
    kulturBonus: 8,
  },
};
