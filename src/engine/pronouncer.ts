import voiceManifestJson from '../data/voiceManifest.json';
import type { LexiconEntry } from '../types/game';
import { soundEngine } from './soundEngine';

/**
 * Hybrid German Voice & Pronunciation Engine for "Ankunft: Freiburg":
 *  1. Studio Neural Cast MP3s (pre-generated free via Microsoft edge-tts) for every
 *     German dialogue line, PA announcement (with Web Audio station-speaker EQ!), and
 *     narration beat — supporting 1.0× normal and pitch-preserved 0.72× slow replay.
 *  2. Ranked browser-native Web Speech API (de-DE) for instant individual word lookups
 *     and Notizbuch entries (with noun article der/die/das included).
 */

interface VoiceManifestEntry {
  url: string;
  speaker: string;
  voice: string;
  isPA: boolean;
}

const VOICE_MANIFEST = voiceManifestJson as Record<string, VoiceManifestEntry>;

export interface SpeechState {
  isSpeaking: boolean;
  activeText: string | null;
  activeKey: string | null;
  slow: boolean;
}

type SpeechListener = (state: SpeechState) => void;

function scoreGermanVoice(voice: SpeechSynthesisVoice): number {
  const lang = voice.lang.toLowerCase();
  if (!lang.startsWith('de')) return -1;

  const name = voice.name.toLowerCase();
  let score = lang === 'de-de' || lang === 'de_de' ? 40 : 20;

  if (name.includes('natural') || name.includes('online')) score += 60;
  if (name.includes('google deutsch')) score += 50;
  if (name.includes('katja') || name.includes('amala') || name.includes('conrad')) score += 25;
  if (name.includes('anna') || name.includes('helena') || name.includes('markus')) score += 25;
  if (name.includes('hedda') || name.includes('stefan')) score += 15;

  return score;
}

function cleanSpeechText(raw: string): string {
  return raw
    .replace(/\([^)]*\)/g, '')
    .replace(/[„“”«»()]/g, '')
    .replace(/·/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeManifestText(text: string, playerName?: string): string {
  let normalized = text.replace(/\s+/g, ' ').trim();
  if (playerName && playerName.trim()) {
    const escaped = playerName.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    normalized = normalized.replace(new RegExp(`\\b${escaped}\\b`, 'g'), '{player_name}');
  }
  return normalized;
}

class GermanPronouncer {
  private cachedVoice: SpeechSynthesisVoice | null = null;
  private duckTimer: number | null = null;
  private activeAudio: HTMLAudioElement | null = null;
  private paCtx: AudioContext | null = null;
  private listeners = new Set<SpeechListener>();
  private state: SpeechState = {
    isSpeaking: false,
    activeText: null,
    activeKey: null,
    slow: false,
  };

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.refreshVoice();
      window.speechSynthesis.onvoiceschanged = () => {
        this.refreshVoice();
      };
    }
  }

  isSupported(): boolean {
    return typeof window !== 'undefined' && ('Audio' in window || 'speechSynthesis' in window);
  }

  getState(): SpeechState {
    return this.state;
  }

  subscribe(listener: SpeechListener): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(next: SpeechState) {
    this.state = next;
    for (const cb of this.listeners) {
      cb(next);
    }
  }

  private refreshVoice(): SpeechSynthesisVoice | null {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return this.cachedVoice;

    let best: SpeechSynthesisVoice | null = null;
    let bestScore = -1;
    for (const v of voices) {
      const s = scoreGermanVoice(v);
      if (s > bestScore) {
        bestScore = s;
        best = v;
      }
    }
    this.cachedVoice = best;
    return best;
  }

  makeBeatKey(text: string, speakerId: string, playerName?: string): string {
    return `${speakerId}::${normalizeManifestText(text, playerName)}`;
  }

  /** Formats a lexicon entry cleanly for natural spoken German (includes der/die/das for nouns). */
  formatEntrySpeech(entry: LexiconEntry): string {
    const cleanLemma = entry.lemma.split('/')[0].trim();
    if (entry.partOfSpeech === 'noun' && entry.gender && entry.gender !== 'plural') {
      return `${entry.gender} ${cleanLemma}`;
    }
    return cleanLemma;
  }

  speakEntry(entry: LexiconEntry, options?: { slow?: boolean; muted?: boolean }) {
    this.speakGerman(this.formatEntrySpeech(entry), options);
  }

  /**
   * Speaks a full episode dialogue line using the pre-generated studio neural cast MP3
   * (with Web Audio PA speaker EQ for transit announcements!), falling back gracefully
   * to browser Web Speech if a clip is ever unmapped.
   */
  speakBeat(
    text: string,
    speakerId: string,
    options?: { slow?: boolean; playerName?: string; muted?: boolean }
  ) {
    if (options?.muted || typeof window === 'undefined') return;
    const slow = Boolean(options?.slow);
    const key = this.makeBeatKey(text, speakerId, options?.playerName);
    const exactMatch =
      VOICE_MANIFEST[key] ?? VOICE_MANIFEST[`${speakerId}::${text.replace(/\s+/g, ' ').trim()}`];

    if (exactMatch) {
      this.playStudioClip(exactMatch, key, cleanSpeechText(text), slow);
      return;
    }

    // Fallback to browser Web Speech if line is not in manifest
    this.speakGerman(text, { slow, muted: options?.muted, customKey: key });
  }

  toggleSpeakBeat(
    text: string,
    speakerId: string,
    options?: { slow?: boolean; playerName?: string }
  ) {
    const key = this.makeBeatKey(text, speakerId, options?.playerName);
    const wantSlow = Boolean(options?.slow);
    if (
      this.state.isSpeaking &&
      this.state.activeKey === key &&
      this.state.slow === wantSlow
    ) {
      this.stop();
      return;
    }
    this.speakBeat(text, speakerId, options);
  }

  private playStudioClip(
    entry: VoiceManifestEntry,
    key: string,
    cleanedText: string,
    slow: boolean
  ) {
    this.stop();

    const audio = new Audio(entry.url);
    audio.playbackRate = slow ? 0.72 : 1.0;
    // Preserve natural human voice pitch during 0.72× slow learner playback
    const extendedAudio = audio as HTMLAudioElement & {
      preservesPitch?: boolean;
      webkitPreservesPitch?: boolean;
    };
    if ('preservesPitch' in extendedAudio) extendedAudio.preservesPitch = true;
    if ('webkitPreservesPitch' in extendedAudio) extendedAudio.webkitPreservesPitch = true;

    // Route PA announcements through a crisp German station-speaker bandpass EQ!
    if (entry.isPA) {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) {
          if (!this.paCtx) this.paCtx = new AudioCtx();
          if (this.paCtx.state === 'suspended') void this.paCtx.resume();

          const src = this.paCtx.createMediaElementSource(audio);
          const hp = this.paCtx.createBiquadFilter();
          hp.type = 'highpass';
          hp.frequency.value = 360;

          const lp = this.paCtx.createBiquadFilter();
          lp.type = 'lowpass';
          lp.frequency.value = 3200;

          const mid = this.paCtx.createBiquadFilter();
          mid.type = 'peaking';
          mid.frequency.value = 1750;
          mid.gain.value = 3.5;

          src.connect(hp);
          hp.connect(lp);
          lp.connect(mid);
          mid.connect(this.paCtx.destination);
        }
      } catch {
        // Fallback to direct unprocessed audio playback
      }
    }

    this.activeAudio = audio;

    const finish = () => {
      if (this.activeAudio === audio) {
        this.activeAudio = null;
      }
      soundEngine.duckMusic(false);
      if (this.state.activeKey === key && this.state.slow === slow) {
        this.emit({ isSpeaking: false, activeText: null, activeKey: null, slow: false });
      }
    };

    audio.addEventListener('ended', finish, { once: true });
    audio.addEventListener('error', finish, { once: true });

    soundEngine.duckMusic(true);
    this.emit({ isSpeaking: true, activeText: cleanedText, activeKey: key, slow });

    audio.play().catch(() => {
      finish();
    });
  }

  /** Clicking while already speaking this exact text & speed stops it; otherwise plays immediately. */
  toggleSpeakGerman(text: string, options?: { slow?: boolean }) {
    const cleaned = cleanSpeechText(text);
    const wantSlow = Boolean(options?.slow);
    if (
      this.state.isSpeaking &&
      this.state.activeText === cleaned &&
      this.state.slow === wantSlow
    ) {
      this.stop();
      return;
    }
    this.speakGerman(text, options);
  }

  speakGerman(text: string, options?: { slow?: boolean; muted?: boolean; customKey?: string }) {
    if (options?.muted || typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const cleaned = cleanSpeechText(text);
    if (!cleaned) return;

    this.stop();

    const slow = Boolean(options?.slow);
    const synth = window.speechSynthesis;

    const utterance = new SpeechSynthesisUtterance(cleaned);
    utterance.lang = 'de-DE';
    utterance.rate = slow ? 0.62 : 0.94;
    utterance.pitch = 1.0;

    const voice = this.cachedVoice ?? this.refreshVoice();
    if (voice) {
      utterance.voice = voice;
    }

    const activeKey = options?.customKey ?? cleaned;

    const finish = () => {
      if (this.duckTimer !== null) {
        window.clearTimeout(this.duckTimer);
        this.duckTimer = null;
      }
      soundEngine.duckMusic(false);
      if (this.state.activeKey === activeKey && this.state.slow === slow) {
        this.emit({ isSpeaking: false, activeText: null, activeKey: null, slow: false });
      }
    };

    utterance.onstart = () => {
      soundEngine.duckMusic(true);
      this.emit({ isSpeaking: true, activeText: cleaned, activeKey, slow });
    };
    utterance.onend = finish;
    utterance.onerror = finish;

    soundEngine.duckMusic(true);
    this.emit({ isSpeaking: true, activeText: cleaned, activeKey, slow });

    if (this.duckTimer !== null) window.clearTimeout(this.duckTimer);
    this.duckTimer = window.setTimeout(finish, 10000);

    synth.speak(utterance);
  }

  stop() {
    if (this.activeAudio) {
      try {
        this.activeAudio.pause();
        this.activeAudio.currentTime = 0;
      } catch {
        // ignore
      }
      this.activeAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (this.duckTimer !== null) {
      window.clearTimeout(this.duckTimer);
      this.duckTimer = null;
    }
    soundEngine.duckMusic(false);
    if (this.state.isSpeaking) {
      this.emit({ isSpeaking: false, activeText: null, activeKey: null, slow: false });
    }
  }
}

export const pronouncer = new GermanPronouncer();
