/**
 * Dual-Deck Streaming Audio & Foley Engine for "Ankunft: Freiburg".
 *
 * Streams the 5 studio-quality Lyria 3 MP3 tracks from public/assets/audio/ via
 * HTMLAudioElement routed through Web Audio GainNodes for instant playback (<100ms),
 * silky 1.4s crossfades between Freiburg locations, smooth speech ducking during
 * German pronunciation, and crisp UI/world foley SFX.
 */

export type MusicThemeId =
  | 'title'
  | 'hbf_platform'
  | 'hbf_tram_bridge'
  | 'tram_vag_interior'
  | 'stusie_exterior'
  | 'stusie_corridor'
  | 'stusie_room'
  | 'sedanstrasse_morning'
  | 'baeckerei_becker'
  | 'rewe_pfand'
  | 'rewe_checkout'
  | 'stusie_kitchen'
  | 'freiburg_altstadt_sunset'
  | 'mensa_hall'
  | 'uni_courtyard'
  | 'muenstermarkt'
  | 'schlossberg_view'
  | 'hausarzt_praxis'
  | 'apotheke_freiburg'
  | 'sparkasse_freiburg'
  | 'handy_shop'
  | 'stusie_mailboxes'
  | 'dhl_paketshop'
  | 'international_office'
  | 'kg1_hallway'
  | 'cafe_dreisam'
  | 'dreisam_ufer'
  | 'stuehlinger_kirchplatz'
  | 'fahrrad_laden'
  | 'hoffmann_office'
  | 'stusie_dinner'
  | 'buergeramt_schalter'
  | 'schwarzwald_train'
  | 'autopsy';

export interface ThemeMeta {
  id: MusicThemeId;
  titleDe: string;
  subtitle: string;
  audioUrl: string;
}

export const THEME_META: Record<MusicThemeId, ThemeMeta> = {
  title: {
    id: 'title',
    titleDe: 'Morgen am Gleis',
    subtitle: 'Title & Freiburg Hbf',
    audioUrl: '/assets/audio/01_morgen_am_gleis.mp3',
  },
  hbf_platform: {
    id: 'hbf_platform',
    titleDe: 'Morgen am Gleis',
    subtitle: 'Freiburg Hauptbahnhof',
    audioUrl: '/assets/audio/01_morgen_am_gleis.mp3',
  },
  hbf_tram_bridge: {
    id: 'hbf_tram_bridge',
    titleDe: 'Freiburg im Licht',
    subtitle: 'Stühlingerbrücke',
    audioUrl: '/assets/audio/02_freiburg_im_licht.mp3',
  },
  tram_vag_interior: {
    id: 'tram_vag_interior',
    titleDe: 'Linie 4 · Richtung Messe',
    subtitle: 'VAG Straßenbahn',
    audioUrl: '/assets/audio/03_linie_4_tram.mp3',
  },
  stusie_exterior: {
    id: 'stusie_exterior',
    titleDe: 'Ankunft in der StuSie',
    subtitle: 'Studentensiedlung',
    audioUrl: '/assets/audio/04_ankunft_stusie.mp3',
  },
  stusie_corridor: {
    id: 'stusie_corridor',
    titleDe: 'Freiburg im Licht',
    subtitle: 'StuSie · Hausmeisterbüro',
    audioUrl: '/assets/audio/02_freiburg_im_licht.mp3',
  },
  stusie_room: {
    id: 'stusie_room',
    titleDe: 'Ankunft in der StuSie',
    subtitle: 'Dein Zimmer · Nr. 204',
    audioUrl: '/assets/audio/04_ankunft_stusie.mp3',
  },
  sedanstrasse_morning: {
    id: 'sedanstrasse_morning',
    titleDe: 'Freiburg im Licht',
    subtitle: 'Sedanstraße · Morgen',
    audioUrl: '/assets/audio/02_freiburg_im_licht.mp3',
  },
  baeckerei_becker: {
    id: 'baeckerei_becker',
    titleDe: 'Morgen am Gleis',
    subtitle: 'Bäckerei Becker',
    audioUrl: '/assets/audio/01_morgen_am_gleis.mp3',
  },
  rewe_pfand: {
    id: 'rewe_pfand',
    titleDe: 'Freiburg im Licht',
    subtitle: 'REWE · Pfandautomat',
    audioUrl: '/assets/audio/02_freiburg_im_licht.mp3',
  },
  rewe_checkout: {
    id: 'rewe_checkout',
    titleDe: 'Linie 4 · Richtung Messe',
    subtitle: 'REWE · Kasse 2 Rush',
    audioUrl: '/assets/audio/03_linie_4_tram.mp3',
  },
  stusie_kitchen: {
    id: 'stusie_kitchen',
    titleDe: 'Ankunft in der StuSie',
    subtitle: 'StuSie · Gemeinschaftsküche',
    audioUrl: '/assets/audio/04_ankunft_stusie.mp3',
  },
  freiburg_altstadt_sunset: {
    id: 'freiburg_altstadt_sunset',
    titleDe: 'Abendlicht über Freiburg',
    subtitle: 'Freiburger Altstadt · Sonnenuntergang',
    audioUrl: '/assets/audio/05_abendlicht_dossier.mp3',
  },
  mensa_hall: {
    id: 'mensa_hall',
    titleDe: 'Freiburg im Licht',
    subtitle: 'Uni-Mensa Rempartstraße',
    audioUrl: '/assets/audio/02_freiburg_im_licht.mp3',
  },
  uni_courtyard: {
    id: 'uni_courtyard',
    titleDe: 'Ankunft in der StuSie',
    subtitle: 'Uni-Innenhof · Kaffeepause',
    audioUrl: '/assets/audio/04_ankunft_stusie.mp3',
  },
  muenstermarkt: {
    id: 'muenstermarkt',
    titleDe: 'Morgen am Gleis',
    subtitle: 'Samstag · Münstermarkt',
    audioUrl: '/assets/audio/01_morgen_am_gleis.mp3',
  },
  schlossberg_view: {
    id: 'schlossberg_view',
    titleDe: 'Abendlicht über Freiburg',
    subtitle: 'Schlossberg · Panorama',
    audioUrl: '/assets/audio/05_abendlicht_dossier.mp3',
  },
  hausarzt_praxis: {
    id: 'hausarzt_praxis',
    titleDe: 'Ankunft in der StuSie',
    subtitle: 'Hausarztpraxis Dr. Lindner',
    audioUrl: '/assets/audio/04_ankunft_stusie.mp3',
  },
  apotheke_freiburg: {
    id: 'apotheke_freiburg',
    titleDe: 'Morgen am Gleis',
    subtitle: 'Löwen-Apotheke Freiburg',
    audioUrl: '/assets/audio/01_morgen_am_gleis.mp3',
  },
  sparkasse_freiburg: {
    id: 'sparkasse_freiburg',
    titleDe: 'Freiburg im Licht',
    subtitle: 'Sparkasse Freiburg · Beratung',
    audioUrl: '/assets/audio/02_freiburg_im_licht.mp3',
  },
  handy_shop: {
    id: 'handy_shop',
    titleDe: 'Ankunft in der StuSie',
    subtitle: 'Freiburger Handy-Shop',
    audioUrl: '/assets/audio/04_ankunft_stusie.mp3',
  },
  stusie_mailboxes: {
    id: 'stusie_mailboxes',
    titleDe: 'Ankunft in der StuSie',
    subtitle: 'StuSie · Briefkästen',
    audioUrl: '/assets/audio/04_ankunft_stusie.mp3',
  },
  dhl_paketshop: {
    id: 'dhl_paketshop',
    titleDe: 'Freiburg im Licht',
    subtitle: 'Kiosk & DHL-Paketshop',
    audioUrl: '/assets/audio/02_freiburg_im_licht.mp3',
  },
  international_office: {
    id: 'international_office',
    titleDe: 'Freiburg im Licht',
    subtitle: 'Uni Freiburg · Service Center',
    audioUrl: '/assets/audio/02_freiburg_im_licht.mp3',
  },
  kg1_hallway: {
    id: 'kg1_hallway',
    titleDe: 'Ankunft in der StuSie',
    subtitle: 'Kollegiengebäude I · Campus',
    audioUrl: '/assets/audio/04_ankunft_stusie.mp3',
  },
  cafe_dreisam: {
    id: 'cafe_dreisam',
    titleDe: 'Morgen am Gleis',
    subtitle: 'Café Dreisamblick · Kuchen',
    audioUrl: '/assets/audio/01_morgen_am_gleis.mp3',
  },
  dreisam_ufer: {
    id: 'dreisam_ufer',
    titleDe: 'Abendlicht über Freiburg',
    subtitle: 'Dreisam-Ufer · Spaziergang',
    audioUrl: '/assets/audio/05_abendlicht_dossier.mp3',
  },
  stuehlinger_kirchplatz: {
    id: 'stuehlinger_kirchplatz',
    titleDe: 'Freiburg im Licht',
    subtitle: 'Stühlinger Kirchplatz · Radkauf',
    audioUrl: '/assets/audio/02_freiburg_im_licht.mp3',
  },
  fahrrad_laden: {
    id: 'fahrrad_laden',
    titleDe: 'Ankunft in der StuSie',
    subtitle: 'Freiburger Fahrradwerkstatt',
    audioUrl: '/assets/audio/04_ankunft_stusie.mp3',
  },
  hoffmann_office: {
    id: 'hoffmann_office',
    titleDe: 'Freiburg im Licht',
    subtitle: 'Hausmeisterbüro · Formular',
    audioUrl: '/assets/audio/02_freiburg_im_licht.mp3',
  },
  stusie_dinner: {
    id: 'stusie_dinner',
    titleDe: 'Abendlicht über Freiburg',
    subtitle: 'StuSie · WG-Abendessen',
    audioUrl: '/assets/audio/05_abendlicht_dossier.mp3',
  },
  buergeramt_schalter: {
    id: 'buergeramt_schalter',
    titleDe: 'Freiburg im Licht',
    subtitle: 'Rathaus im Stühlinger · Schalter 4',
    audioUrl: '/assets/audio/02_freiburg_im_licht.mp3',
  },
  schwarzwald_train: {
    id: 'schwarzwald_train',
    titleDe: 'Abendlicht über Freiburg',
    subtitle: 'Höllentalbahn · Schwarzwald-Finale',
    audioUrl: '/assets/audio/05_abendlicht_dossier.mp3',
  },
  autopsy: {
    id: 'autopsy',
    titleDe: 'Abendlicht über Freiburg',
    subtitle: 'Auswertung · Epilog',
    audioUrl: '/assets/audio/05_abendlicht_dossier.mp3',
  },
};

export const AUDITION_TRACKS: ThemeMeta[] = [
  THEME_META.hbf_platform,
  THEME_META.hbf_tram_bridge,
  THEME_META.tram_vag_interior,
  THEME_META.stusie_exterior,
  THEME_META.autopsy,
];

interface AudioDeck {
  el: HTMLAudioElement;
  gain: GainNode;
  url: string;
  stopTimer: number | null;
}

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

class FreiburgSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private sfxBus: GainNode | null = null;

  private activeDeck: AudioDeck | null = null;
  private muted = false;
  private volume = 0.65;
  private currentTheme: MusicThemeId = 'title';

  /** Base comfortable background mix for mastered studio MP3s */
  private readonly MUSIC_BUS_NORMAL = 0.52;
  private readonly MUSIC_BUS_DUCKED = 0.14;

  unlock(): boolean {
    if (typeof window === 'undefined') return false;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return false;

      const ctx = new AudioCtx();
      this.ctx = ctx;

      const master = ctx.createGain();
      master.gain.value = this.muted ? 0 : this.volume;
      master.connect(ctx.destination);
      this.masterGain = master;

      const musicBus = ctx.createGain();
      musicBus.gain.value = this.MUSIC_BUS_NORMAL;
      musicBus.connect(master);
      this.musicBus = musicBus;

      const sfxBus = ctx.createGain();
      sfxBus.gain.value = 0.78;
      sfxBus.connect(master);
      this.sfxBus = sfxBus;
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    if (!this.activeDeck && !this.muted) {
      this.crossfadeTo(this.currentTheme);
    }

    return true;
  }

  private crossfadeTo(theme: MusicThemeId) {
    if (!this.ctx || !this.musicBus) return;
    const url = THEME_META[theme]?.audioUrl ?? THEME_META.title.audioUrl;

    // Already playing this exact MP3
    if (this.activeDeck && this.activeDeck.url === url && !this.activeDeck.el.paused) {
      return;
    }

    const now = this.ctx.currentTime;

    // Smoothly fade out & dispose previous deck
    if (this.activeDeck) {
      const prev = this.activeDeck;
      if (prev.stopTimer !== null) window.clearTimeout(prev.stopTimer);
      prev.gain.gain.cancelScheduledValues(now);
      prev.gain.gain.setValueAtTime(prev.gain.gain.value, now);
      prev.gain.gain.linearRampToValueAtTime(0.0001, now + 1.35);
      prev.stopTimer = window.setTimeout(() => {
        prev.el.pause();
        prev.el.src = '';
        try {
          prev.gain.disconnect();
        } catch {
          // already disconnected
        }
      }, 1500);
    }

    // Spin up streaming MP3 deck connected into Web Audio graph
    const el = new Audio(url);
    el.loop = true;
    el.preload = 'auto';

    const source = this.ctx.createMediaElementSource(el);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(1.0, now + 1.4);

    source.connect(gain);
    gain.connect(this.musicBus);

    const deck: AudioDeck = { el, gain, url, stopTimer: null };
    this.activeDeck = deck;

    el.play().catch(() => {
      // Autoplay will resume cleanly on the next user gesture
    });
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(muted ? 0 : this.volume, now, 0.14);
    }
    if (!muted && this.ctx) {
      if (!this.activeDeck) {
        this.crossfadeTo(this.currentTheme);
      } else if (this.activeDeck.el.paused) {
        void this.activeDeck.el.play().catch(() => {});
      }
    }
  }

  setVolume(volume: number) {
    this.volume = Math.max(0, Math.min(1, volume));
    if (this.ctx && this.masterGain && !this.muted) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08);
    }
  }

  /** Smoothly lowers music bed while German pronunciation plays, then restores it. */
  duckMusic(ducked: boolean) {
    if (!this.ctx || !this.musicBus) return;
    const now = this.ctx.currentTime;
    this.musicBus.gain.cancelScheduledValues(now);
    this.musicBus.gain.setTargetAtTime(
      ducked ? this.MUSIC_BUS_DUCKED : this.MUSIC_BUS_NORMAL,
      now,
      ducked ? 0.08 : 0.3
    );
  }

  setTheme(theme: MusicThemeId) {
    this.currentTheme = theme;
    if (this.ctx && !this.muted) {
      this.crossfadeTo(theme);
    }
  }

  // ---------------------------------------------------------------------------
  // Tactile European Cinema UI & World Foley SFX
  // ---------------------------------------------------------------------------

  playStep() {
    if (this.muted || !this.unlock() || !this.ctx || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(170, now + 0.045);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.05, now);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

    osc.connect(env);
    env.connect(this.sfxBus);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  playWordTap(gender?: string | null) {
    if (this.muted || !this.unlock() || !this.ctx || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    const noteMap: Record<string, number> = {
      der: 69,
      die: 72,
      das: 74,
      plural: 76,
    };
    const midi = (gender && noteMap[gender]) || 67;
    this.playSimpleTone(midiToFreq(midi), now, 0.14, 0.045);
  }

  playChoice() {
    if (this.muted || !this.unlock() || !this.ctx || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    this.playSimpleTone(523.25, now, 0.14, 0.065);
    this.playSimpleTone(659.25, now + 0.055, 0.22, 0.06);
  }

  playPhonePing() {
    if (this.muted || !this.unlock() || !this.ctx || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    this.playSimpleTone(880, now, 0.22, 0.085);
    this.playSimpleTone(1174.66, now + 0.11, 0.35, 0.075);
  }

  playKulturUp() {
    if (this.muted || !this.unlock() || !this.ctx || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    this.playSimpleTone(587.33, now, 0.22, 0.07);
    this.playSimpleTone(880, now + 0.08, 0.34, 0.07);
  }

  playKulturDown() {
    if (this.muted || !this.unlock() || !this.ctx || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    this.playSimpleTone(329.63, now, 0.2, 0.07);
    this.playSimpleTone(261.63, now + 0.1, 0.28, 0.07);
  }

  playEuro() {
    if (this.muted || !this.unlock() || !this.ctx || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    this.playSimpleTone(1046.5, now, 0.16, 0.06);
    this.playSimpleTone(1318.5, now + 0.06, 0.24, 0.05);
  }

  /** Mechanical German tram Entwerter punch: KLICK-KLACK! */
  playEntwerter() {
    if (this.muted || !this.unlock() || !this.ctx || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    this.playMechanicalClick(now, 950);
    this.playMechanicalClick(now + 0.085, 680);
  }

  playSatzbauSuccess() {
    if (this.muted || !this.unlock() || !this.ctx || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    [523.25, 659.25, 783.99, 987.77].forEach((freq, i) => {
      this.playSimpleTone(freq, now + i * 0.075, 0.45, 0.075);
    });
  }

  private playSimpleTone(freq: number, start: number, dur: number, peak: number) {
    if (!this.ctx || !this.sfxBus) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, start);
    env.gain.linearRampToValueAtTime(peak, start + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    osc.connect(env);
    env.connect(this.sfxBus);
    osc.start(start);
    osc.stop(start + dur + 0.04);
  }

  private playMechanicalClick(start: number, freq: number) {
    if (!this.ctx || !this.sfxBus) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);
    osc.frequency.exponentialRampToValueAtTime(140, start + 0.04);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.15, start);
    env.gain.exponentialRampToValueAtTime(0.0001, start + 0.045);

    osc.connect(env);
    env.connect(this.sfxBus);
    osc.start(start);
    osc.stop(start + 0.05);
  }
}

export const soundEngine = new FreiburgSoundEngine();
