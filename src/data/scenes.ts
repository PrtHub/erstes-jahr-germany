import type { SceneProfile } from '../types/game';

export const SCENES: Record<string, SceneProfile> = {
  hbf_platform: {
    id: 'hbf_platform',
    title: 'Freiburg Hauptbahnhof',
    subtitle: 'Gleis 3 · 09:42 Uhr',
    locationDe: 'Freiburg (Breisgau) Hbf',
    backdropUrl: '/assets/scenes/hbf_platform.jpg',
    defaultLighting: 'morning_gold',
  },
  hbf_tram_bridge: {
    id: 'hbf_tram_bridge',
    title: 'Stadtbahnbrücke',
    subtitle: 'VAG Haltestelle Hauptbahnhof · 09:51 Uhr',
    locationDe: 'Stühlingerbrücke · Linie 4',
    backdropUrl: '/assets/scenes/hbf_tram_bridge.jpg',
    defaultLighting: 'daylight_crisp',
  },
  tram_vag_interior: {
    id: 'tram_vag_interior',
    title: 'VAG Straßenbahn · Linie 4',
    subtitle: 'Richtung Messe · 09:56 Uhr',
    locationDe: 'In der Straßenbahn',
    backdropUrl: '/assets/scenes/tram_vag_interior.jpg',
    defaultLighting: 'warm_tram',
  },
  stusie_exterior: {
    id: 'stusie_exterior',
    title: 'Studentensiedlung (StuSie)',
    subtitle: 'Sundgauallee · 10:12 Uhr',
    locationDe: 'Wohnheim StuSie',
    backdropUrl: '/assets/scenes/stusie_exterior.jpg',
    defaultLighting: 'morning_gold',
  },
  stusie_corridor: {
    id: 'stusie_corridor',
    title: 'StuSie · Hausmeisterbüro & Flur',
    subtitle: '2. Stock · 10:25 Uhr',
    locationDe: 'Wohnheim Flur',
    backdropUrl: '/assets/scenes/stusie_corridor.jpg',
    defaultLighting: 'daylight_crisp',
  },
  stusie_room: {
    id: 'stusie_room',
    title: 'Dein Zimmer · Nr. 204',
    subtitle: 'StuSie 2. Stock · 10:42 Uhr',
    locationDe: 'Zimmer 204',
    backdropUrl: '/assets/scenes/stusie_room.jpg',
    defaultLighting: 'morning_gold',
  },
};
