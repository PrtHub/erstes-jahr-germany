import type { LexiconEntry } from '../types/game';
import { soundEngine } from './soundEngine';

/**
 * 100% Free German Pronunciation Engine using the browser's Web Speech API (de-DE),
 * with reactive live speaking-state subscriptions so UI controls can render real-time
 * audio waveforms, toggle stop/play cleanly, and duck the Freiburg soundtrack smoothly.
 */

export interface SpeechState {
  isSpeaking: boolean;
  activeText: string | null;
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
    .replace(/[„“”«»()]/g, '')
    .replace(/·/g, ', ')
    .trim();
}

class GermanPronouncer {
  private cachedVoice: SpeechSynthesisVoice | null = null;
  private duckTimer: number | null = null;
  private listeners = new Set<SpeechListener>();
  private state: SpeechState = { isSpeaking: false, activeText: null, slow: false };

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.refreshVoice();
      window.speechSynthesis.onvoiceschanged = () => {
        this.refreshVoice();
      };
    }
  }

  isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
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
    if (!this.isSupported()) return null;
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

  speakGerman(text: string, options?: { slow?: boolean; muted?: boolean }) {
    if (options?.muted || !this.isSupported()) return;

    const cleaned = cleanSpeechText(text);
    if (!cleaned) return;

    const slow = Boolean(options?.slow);
    const synth = window.speechSynthesis;
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(cleaned);
    utterance.lang = 'de-DE';
    utterance.rate = slow ? 0.62 : 0.94;
    utterance.pitch = 1.0;

    const voice = this.cachedVoice ?? this.refreshVoice();
    if (voice) {
      utterance.voice = voice;
    }

    const finish = () => {
      if (this.duckTimer !== null) {
        window.clearTimeout(this.duckTimer);
        this.duckTimer = null;
      }
      soundEngine.duckMusic(false);
      // Only clear if still representing this utterance
      if (this.state.activeText === cleaned && this.state.slow === slow) {
        this.emit({ isSpeaking: false, activeText: null, slow: false });
      }
    };

    utterance.onstart = () => {
      soundEngine.duckMusic(true);
      this.emit({ isSpeaking: true, activeText: cleaned, slow });
    };
    utterance.onend = finish;
    utterance.onerror = finish;

    // Immediately show responsive visual feedback before OS speech engine fires onstart
    soundEngine.duckMusic(true);
    this.emit({ isSpeaking: true, activeText: cleaned, slow });

    if (this.duckTimer !== null) window.clearTimeout(this.duckTimer);
    this.duckTimer = window.setTimeout(finish, 9000);

    synth.speak(utterance);
  }

  stop() {
    if (!this.isSupported()) return;
    window.speechSynthesis.cancel();
    if (this.duckTimer !== null) {
      window.clearTimeout(this.duckTimer);
      this.duckTimer = null;
    }
    soundEngine.duckMusic(false);
    this.emit({ isSpeaking: false, activeText: null, slow: false });
  }
}

export const pronouncer = new GermanPronouncer();
