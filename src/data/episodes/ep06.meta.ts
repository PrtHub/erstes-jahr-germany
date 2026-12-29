import type { PhoneMessage, PhrasingUpgrade, SatzbauChallenge } from '../../types/game';

export const EP06_PHONE_MESSAGES: Record<string, Omit<PhoneMessage, 'unread'>> = {
  jonas_ep6_mensa_table: {
    id: 'jonas_ep6_mensa_table',
    senderId: 'jonas',
    senderName: 'Jonas Weber (StuSie)',
    time: '12:26',
    german:
      'Mina und ich sitzen schon am Fenster in der Mensa! Vergiss deine UniCard nicht — ohne Karte zahlst du den Gästepreis! 🍽️',
    englishHint:
      'Mina and I are already sitting by the window in the Mensa! Don’t forget your UniCard — without the card you pay the guest price!',
  },
  lukas_ep6_saturday_invite: {
    id: 'lukas_ep6_saturday_invite',
    senderId: 'lukas',
    senderName: 'Lukas Stein (Uni Freiburg)',
    time: '13:34',
    german:
      'Richtig cool, dich kennenzulernen! Samstag um 10:00 Uhr treffen wir uns am Münstermarkt — danach geht’s hoch auf den Schlossberg! 🌲🥨',
    englishHint:
      'Really cool meeting you! Saturday at 10:00 AM we’re meeting at the Münstermarkt — afterwards we head up the Schlossberg!',
  },
};

export const EP06_SATZBAU: Record<string, SatzbauChallenge> = {
  ep06_modal_essen: {
    id: 'ep06_modal_essen',
    promptEn:
      'Tell Jonas what you would like to eat at the Mensa: “Today I would like to eat Käsespätzle and a salad.” (Modal verb bracket: infinitive at the END!)',
    contextDe: 'Jonas schaut auf den Speiseplan und fragt: „Und, was nimmst du heute?“',
    targetTokens: ['Ich', 'möchte', 'heute', 'gern', 'Käsespätzle', 'und', 'einen Salat', 'essen.'],
    distractorTokens: ['isst', 'esse'],
    acceptedSolutions: [
      ['Ich', 'möchte', 'heute', 'gern', 'Käsespätzle', 'und', 'einen Salat', 'essen.'],
      ['Ich', 'möchte', 'gern', 'heute', 'Käsespätzle', 'und', 'einen Salat', 'essen.'],
    ],
    grammarTip:
      'Goethe A1 Modal Verb Bracket (Satzklammer): „möchte“ sits in Position 2, and the second verb stays in its full infinitive form („essen“) all the way at the END!',
    freezeHints: [
      'With a modal verb („möchte“), the second verb is NEVER conjugated — put infinitive „essen.“ at the very end!',
      'Ich möchte heute gern ___ und einen Salat ___.',
      'Ich möchte heute gern Käsespätzle und einen Salat essen.',
    ],
    kulturBonus: 6,
  },
  ep06_modal_samstag: {
    id: 'ep06_modal_samstag',
    promptEn:
      'Accept Lukas’s Saturday invite: “On Saturday I can very gladly come along up the Schlossberg!”',
    contextDe: 'Lukas grinst im sonnigen Innenhof: „Hast du am Samstag Zeit für den Münstermarkt und den Schlossberg?“',
    targetTokens: ['Am Samstag', 'kann', 'ich', 'sehr gern', 'auf den Schlossberg', 'mitkommen!'],
    distractorTokens: ['können', 'komme'],
    acceptedSolutions: [
      ['Am Samstag', 'kann', 'ich', 'sehr gern', 'auf den Schlossberg', 'mitkommen!'],
      ['Am Samstag', 'kann', 'ich', 'auf den Schlossberg', 'sehr gern', 'mitkommen!'],
    ],
    grammarTip:
      'Two A1 superpowers together: (1) Starting with „Am Samstag“ puts „kann“ in Position 2 (Inversion: „Am Samstag kann ich…“). (2) With modal „kann“, separable „mitkommen“ stays glued together as an infinitive at the END!',
    freezeHints: [
      'After „Am Samstag“, put the conjugated modal verb „kann“ in Position 2 before „ich“!',
      'Am Samstag kann ich ___ auf den Schlossberg ___.',
      'Am Samstag kann ich sehr gern auf den Schlossberg mitkommen!',
    ],
    kulturBonus: 6,
  },
};

export const EP06_UPGRADES: Record<string, PhrasingUpgrade> = {
  mensa_guest_price: {
    id: 'mensa_guest_price',
    whatYouSaid: 'Paying the Gästepreis (€5.90) instead of scanning your UniCard',
    localWay: 'Immer die UniCard an der Mensa-Kasse auflegen → Studierendenpreis (€3.10–€3.90)!',
    explanation:
      'At German university Mensas, your student ID (UniCard) unlocks subsidized student pricing — saving €2.50 on every single hot meal!',
  },
  stem_change_essen: {
    id: 'stem_change_essen',
    whatYouSaid: '„Jonas esst gern Curry.“ (regularizing an irregular stem-changing verb)',
    localWay: '„Jonas isst gern Curry!“ (e → i stem change for du/er/sie/es)',
    explanation:
      'Watch out for Goethe A1 stem-changing verbs in du / er / sie / es: essen → er isst, nehmen → er nimmt, sprechen → sie spricht, fahren → er fährt!',
  },
};
