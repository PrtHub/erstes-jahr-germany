import ep01InkSource from './ep01.ink?raw';
import ep02InkSource from './ep02.ink?raw';
import ep03InkSource from './ep03.ink?raw';
import ep04InkSource from './ep04.ink?raw';
import ep05InkSource from './ep05.ink?raw';
import ep06InkSource from './ep06.ink?raw';
import ep07InkSource from './ep07.ink?raw';
import ep08InkSource from './ep08.ink?raw';
import ep09InkSource from './ep09.ink?raw';
import ep10InkSource from './ep10.ink?raw';
import ep11InkSource from './ep11.ink?raw';
import ep12InkSource from './ep12.ink?raw';
import ep13InkSource from './ep13.ink?raw';
import ep14InkSource from './ep14.ink?raw';
import ep15InkSource from './ep15.ink?raw';
import {
  EP01_PHONE_MESSAGES,
  EP01_SATZBAU,
  EP01_UPGRADES,
  SEASON_1_EPISODES,
} from './ep01.meta';
import {
  EP02_PHONE_MESSAGES,
  EP02_SATZBAU,
  EP02_UPGRADES,
} from './ep02.meta';
import {
  EP03_PHONE_MESSAGES,
  EP03_SATZBAU,
  EP03_UPGRADES,
} from './ep03.meta';
import {
  EP04_PHONE_MESSAGES,
  EP04_SATZBAU,
  EP04_UPGRADES,
} from './ep04.meta';
import {
  EP05_PHONE_MESSAGES,
  EP05_SATZBAU,
  EP05_UPGRADES,
} from './ep05.meta';
import {
  EP06_PHONE_MESSAGES,
  EP06_SATZBAU,
  EP06_UPGRADES,
} from './ep06.meta';
import {
  EP07_PHONE_MESSAGES,
  EP07_SATZBAU,
  EP07_UPGRADES,
} from './ep07.meta';
import {
  EP08_PHONE_MESSAGES,
  EP08_SATZBAU,
  EP08_UPGRADES,
} from './ep08.meta';
import {
  EP09_PHONE_MESSAGES,
  EP09_SATZBAU,
  EP09_UPGRADES,
} from './ep09.meta';
import {
  EP10_PHONE_MESSAGES,
  EP10_SATZBAU,
  EP10_UPGRADES,
} from './ep10.meta';
import {
  EP11_PHONE_MESSAGES,
  EP11_SATZBAU,
  EP11_UPGRADES,
} from './ep11.meta';
import {
  EP12_PHONE_MESSAGES,
  EP12_SATZBAU,
  EP12_UPGRADES,
} from './ep12.meta';
import {
  EP13_PHONE_MESSAGES,
  EP13_SATZBAU,
  EP13_UPGRADES,
} from './ep13.meta';
import {
  EP14_PHONE_MESSAGES,
  EP14_SATZBAU,
  EP14_UPGRADES,
} from './ep14.meta';
import {
  EP15_PHONE_MESSAGES,
  EP15_SATZBAU,
  EP15_UPGRADES,
} from './ep15.meta';
import {
  EP01_TYPED,
  EP02_TYPED,
  EP03_TYPED,
  EP04_TYPED,
  EP05_TYPED,
  EP06_TYPED,
  EP07_TYPED,
  EP08_TYPED,
  EP09_TYPED,
  EP10_TYPED,
  EP11_TYPED,
  EP12_TYPED,
  EP13_TYPED,
  EP14_TYPED,
  EP15_TYPED,
} from './typedChallenges';
import type {
  EpisodeSummaryMeta,
  PhoneMessage,
  PhrasingUpgrade,
  SatzbauChallenge,
  TypedReplyChallenge,
} from '../../types/game';

export interface EpisodeBundle {
  number: number;
  inkSource: string;
  meta: EpisodeSummaryMeta;
  phoneMessages: Record<string, Omit<PhoneMessage, 'unread'>>;
  satzbau: Record<string, SatzbauChallenge>;
  typedReplies?: Record<string, TypedReplyChallenge>;
  upgrades: Record<string, PhrasingUpgrade>;
  defaultScene: string;
  heroBackdropUrl: string;
  autopsyBackdropUrl: string;
  startingEuros: number;
  startingKultur: number;
  nextEpisodeTeaser: string;
}

export const EPISODE_REGISTRY: Record<number, EpisodeBundle> = {
  1: {
    number: 1,
    inkSource: ep01InkSource,
    meta: SEASON_1_EPISODES[0],
    phoneMessages: EP01_PHONE_MESSAGES,
    satzbau: EP01_SATZBAU,
    typedReplies: EP01_TYPED,
    upgrades: EP01_UPGRADES,
    defaultScene: 'hbf_platform',
    heroBackdropUrl: '/assets/scenes/hbf_tram_bridge.jpg',
    autopsyBackdropUrl: '/assets/scenes/stusie_exterior.jpg',
    startingEuros: 450.0,
    startingKultur: 50,
    nextEpisodeTeaser:
      'Day 1 in Freiburg survived. Next up in Episode 02: Hausmeister Herr Hoffmann, the Hausordnung, and your Zimmer 204 key.',
  },
  2: {
    number: 2,
    inkSource: ep02InkSource,
    meta: SEASON_1_EPISODES[1],
    phoneMessages: EP02_PHONE_MESSAGES,
    satzbau: EP02_SATZBAU,
    typedReplies: EP02_TYPED,
    upgrades: EP02_UPGRADES,
    defaultScene: 'stusie_corridor',
    heroBackdropUrl: '/assets/scenes/stusie_room.jpg',
    autopsyBackdropUrl: '/assets/scenes/stusie_room.jpg',
    startingEuros: 447.2,
    startingKultur: 60,
    nextEpisodeTeaser:
      'Zimmer 204 is yours! Next up in Episode 03: your first German morning at Bäckerei Becker („Nur Barzahlung!“).',
  },
  3: {
    number: 3,
    inkSource: ep03InkSource,
    meta: SEASON_1_EPISODES[2],
    phoneMessages: EP03_PHONE_MESSAGES,
    satzbau: EP03_SATZBAU,
    typedReplies: EP03_TYPED,
    upgrades: EP03_UPGRADES,
    defaultScene: 'sedanstrasse_morning',
    heroBackdropUrl: '/assets/scenes/baeckerei_becker.jpg',
    autopsyBackdropUrl: '/assets/scenes/sedanstrasse_morning.jpg',
    startingEuros: 442.2,
    startingKultur: 68,
    nextEpisodeTeaser:
      'Bäckerei Becker survived! Next up in Episode 04: REWE Supermarkt, Pfandautomat bottles, and Kevin’s lightning-fast checkout.',
  },
  4: {
    number: 4,
    inkSource: ep04InkSource,
    meta: SEASON_1_EPISODES[3],
    phoneMessages: EP04_PHONE_MESSAGES,
    satzbau: EP04_SATZBAU,
    typedReplies: EP04_TYPED,
    upgrades: EP04_UPGRADES,
    defaultScene: 'rewe_pfand',
    heroBackdropUrl: '/assets/scenes/rewe_checkout.jpg',
    autopsyBackdropUrl: '/assets/scenes/rewe_pfand.jpg',
    startingEuros: 434.4,
    startingKultur: 75,
    nextEpisodeTeaser:
      'REWE turbo checkout conquered! Next up in Episode 05: Herr Hoffmann’s dorm kitchen warning — Mülltrennung & Mitbewohner.',
  },
  5: {
    number: 5,
    inkSource: ep05InkSource,
    meta: SEASON_1_EPISODES[4],
    phoneMessages: EP05_PHONE_MESSAGES,
    satzbau: EP05_SATZBAU,
    typedReplies: EP05_TYPED,
    upgrades: EP05_UPGRADES,
    defaultScene: 'stusie_kitchen',
    heroBackdropUrl: '/assets/scenes/freiburg_altstadt_sunset.jpg',
    autopsyBackdropUrl: '/assets/scenes/freiburg_altstadt_sunset.jpg',
    startingEuros: 426.73,
    startingKultur: 80,
    nextEpisodeTeaser:
      'Mülltrennung mastered & Freiburg’s sunset Altstadt discovered! Next up in Episode 06: lunch with Jonas & Mina at the Uni-Mensa.',
  },
  6: {
    number: 6,
    inkSource: ep06InkSource,
    meta: SEASON_1_EPISODES[5],
    phoneMessages: EP06_PHONE_MESSAGES,
    satzbau: EP06_SATZBAU,
    typedReplies: EP06_TYPED,
    upgrades: EP06_UPGRADES,
    defaultScene: 'mensa_hall',
    heroBackdropUrl: '/assets/scenes/uni_courtyard.jpg',
    autopsyBackdropUrl: '/assets/scenes/uni_courtyard.jpg',
    startingEuros: 426.73,
    startingKultur: 84,
    nextEpisodeTeaser:
      'Campus friends & Saturday plans locked in! Next up in Episode 07: Saturday morning at the Freiburger Münstermarkt & Schlossberg.',
  },
  7: {
    number: 7,
    inkSource: ep07InkSource,
    meta: SEASON_1_EPISODES[6],
    phoneMessages: EP07_PHONE_MESSAGES,
    satzbau: EP07_SATZBAU,
    typedReplies: EP07_TYPED,
    upgrades: EP07_UPGRADES,
    defaultScene: 'muenstermarkt',
    heroBackdropUrl: '/assets/scenes/schlossberg_view.jpg',
    autopsyBackdropUrl: '/assets/scenes/schlossberg_view.jpg',
    startingEuros: 423.33,
    startingKultur: 88,
    nextEpisodeTeaser:
      'Münstermarkt & Schlossberg conquered! Next up in Episode 08: that icy wind caught up with you — „Ich habe Fieber!“ (Hausarzt & Apotheke).',
  },
  8: {
    number: 8,
    inkSource: ep08InkSource,
    meta: SEASON_1_EPISODES[7],
    phoneMessages: EP08_PHONE_MESSAGES,
    satzbau: EP08_SATZBAU,
    typedReplies: EP08_TYPED,
    upgrades: EP08_UPGRADES,
    defaultScene: 'hausarzt_praxis',
    heroBackdropUrl: '/assets/scenes/apotheke_freiburg.jpg',
    autopsyBackdropUrl: '/assets/scenes/apotheke_freiburg.jpg',
    startingEuros: 412.93,
    startingKultur: 90,
    nextEpisodeTeaser:
      'Doctor & Apotheke mastered! Next up in Episode 09 (Tag 11): open your free student Girokonto & German Prepaid SIM.',
  },
  9: {
    number: 9,
    inkSource: ep09InkSource,
    meta: SEASON_1_EPISODES[8],
    phoneMessages: EP09_PHONE_MESSAGES,
    satzbau: EP09_SATZBAU,
    typedReplies: EP09_TYPED,
    upgrades: EP09_UPGRADES,
    defaultScene: 'sparkasse_freiburg',
    heroBackdropUrl: '/assets/scenes/sparkasse_freiburg.jpg',
    autopsyBackdropUrl: '/assets/scenes/handy_shop.jpg',
    startingEuros: 400.43,
    startingKultur: 92,
    nextEpisodeTeaser:
      'German IBAN & +49 number live! Next up in Episode 10: a yellow DHL Abholkarte is waiting in your mailbox — „Paket für Zimmer 204!“',
  },
  10: {
    number: 10,
    inkSource: ep10InkSource,
    meta: SEASON_1_EPISODES[9],
    phoneMessages: EP10_PHONE_MESSAGES,
    satzbau: EP10_SATZBAU,
    typedReplies: EP10_TYPED,
    upgrades: EP10_UPGRADES,
    defaultScene: 'stusie_mailboxes',
    heroBackdropUrl: '/assets/scenes/dhl_paketshop.jpg',
    autopsyBackdropUrl: '/assets/scenes/stusie_mailboxes.jpg',
    startingEuros: 390.44,
    startingKultur: 94,
    nextEpisodeTeaser:
      'Yellow DHL slip decoded & parcel rescued! Next up in Episode 11 (Tag 16): Uni Freiburg’s International Office for your Immatrikulation, Semesterticket & Stundenplan.',
  },
  11: {
    number: 11,
    inkSource: ep11InkSource,
    meta: SEASON_1_EPISODES[10],
    phoneMessages: EP11_PHONE_MESSAGES,
    satzbau: EP11_SATZBAU,
    typedReplies: EP11_TYPED,
    upgrades: EP11_UPGRADES,
    defaultScene: 'international_office',
    heroBackdropUrl: '/assets/scenes/kg1_hallway.jpg',
    autopsyBackdropUrl: '/assets/scenes/international_office.jpg',
    startingEuros: 390.44,
    startingKultur: 96,
    nextEpisodeTeaser:
      'Officially enrolled at Uni Freiburg with Semesterticket & timetable! Next up in Episode 12 (Tag 20): Saturday „Kaffee & Kuchen an der Dreisam“ with Mina, Jonas & Lukas!',
  },
  12: {
    number: 12,
    inkSource: ep12InkSource,
    meta: SEASON_1_EPISODES[11],
    phoneMessages: EP12_PHONE_MESSAGES,
    satzbau: EP12_SATZBAU,
    typedReplies: EP12_TYPED,
    upgrades: EP12_UPGRADES,
    defaultScene: 'cafe_dreisam',
    heroBackdropUrl: '/assets/scenes/dreisam_ufer.jpg',
    autopsyBackdropUrl: '/assets/scenes/cafe_dreisam.jpg',
    startingEuros: 390.44,
    startingKultur: 98,
    nextEpisodeTeaser:
      'Kaffee & Kuchen by the Dreisam conquered! Next up in Episode 13 (Tag 22): test-riding & negotiating your own used Freiburg student bicycle!',
  },
  13: {
    number: 13,
    inkSource: ep13InkSource,
    meta: SEASON_1_EPISODES[12],
    phoneMessages: EP13_PHONE_MESSAGES,
    satzbau: EP13_SATZBAU,
    typedReplies: EP13_TYPED,
    upgrades: EP13_UPGRADES,
    defaultScene: 'stuehlinger_kirchplatz',
    heroBackdropUrl: '/assets/scenes/stuehlinger_kirchplatz.jpg',
    autopsyBackdropUrl: '/assets/scenes/fahrrad_laden.jpg',
    startingEuros: 381.44,
    startingKultur: 98,
    nextEpisodeTeaser:
      'Your own dark-green Freiburg bicycle is road-legal & ready! Next up in Episode 14 (Tag 25): WG dinner, Herr Hoffmann’s Wohnungsgeberbestätigung & filling your real Anmeldeformular!',
  },
  14: {
    number: 14,
    inkSource: ep14InkSource,
    meta: SEASON_1_EPISODES[13],
    phoneMessages: EP14_PHONE_MESSAGES,
    satzbau: EP14_SATZBAU,
    typedReplies: EP14_TYPED,
    upgrades: EP14_UPGRADES,
    defaultScene: 'hoffmann_office',
    heroBackdropUrl: '/assets/scenes/stusie_dinner.jpg',
    autopsyBackdropUrl: '/assets/scenes/hoffmann_office.jpg',
    startingEuros: 291.54,
    startingKultur: 98,
    nextEpisodeTeaser:
      'Blue Bürgeramt folder 100% ready! Next up — the Season 1 Finale: Episode 15 (Tag 29) „Die Anmeldung & Schwarzwald-Fahrt“ at Rathaus im Stühlinger!',
  },
  15: {
    number: 15,
    inkSource: ep15InkSource,
    meta: SEASON_1_EPISODES[14],
    phoneMessages: EP15_PHONE_MESSAGES,
    satzbau: EP15_SATZBAU,
    typedReplies: EP15_TYPED,
    upgrades: EP15_UPGRADES,
    defaultScene: 'buergeramt_schalter',
    heroBackdropUrl: '/assets/scenes/schwarzwald_train.jpg',
    autopsyBackdropUrl: '/assets/scenes/schwarzwald_train.jpg',
    startingEuros: 291.54,
    startingKultur: 98,
    nextEpisodeTeaser:
      'STAFFEL 1 ABGESCHLOSSEN! Amtliche Meldebestätigung stamped, DB Gleiswechsel mastered, and Black Forest train boarded — Goethe A1 in Freiburg is yours. Season 2 (Leipzig · Goethe A2) awaits!',
  },
};

export function getEpisodeBundle(episodeNumber: number): EpisodeBundle {
  return EPISODE_REGISTRY[episodeNumber] ?? EPISODE_REGISTRY[1];
}
