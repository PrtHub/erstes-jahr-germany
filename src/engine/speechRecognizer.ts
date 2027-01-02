import { pronouncer } from './pronouncer';

interface BrowserSpeechRecognitionEvent {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      [altIndex: number]: {
        transcript: string;
        confidence: number;
      };
    };
  };
}

interface BrowserSpeechRecognitionErrorEvent {
  error: string;
}

interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onresult: ((event: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((event: BrowserSpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => BrowserSpeechRecognition;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getSpeechRecognitionCtor() !== null;
}

export interface RecognitionHandle {
  stop: () => void;
}

export interface RecognitionCallbacks {
  onStart?: () => void;
  onInterim?: (transcript: string) => void;
  onFinal?: (transcript: string) => void;
  onError?: (friendlyDe: string) => void;
  onEnd?: () => void;
}

const ERROR_MESSAGES_DE: Record<string, string> = {
  'not-allowed':
    'Mikrofon-Zugriff wurde blockiert — bitte im Browser erlauben.',
  'service-not-allowed':
    'Spracherkennung ist im Browser blockiert — du kannst weiterhin tippen oder aufnehmen.',
  'no-speech':
    'Kein Ton erkannt — sprich bitte etwas lauter und näher am Mikrofon.',
  'audio-capture':
    'Kein Mikrofon gefunden — bitte prüfe dein Audio-Gerät.',
  network:
    'Spracherkennung braucht kurz eine Internetverbindung (Chrome/Edge).',
  aborted: '',
};

/**
 * Starts a free browser-native `de-DE` Web Speech API recognition session.
 * Automatically stops any currently playing TTS audio so the microphone hears only the learner.
 */
export function startGermanRecognition(
  callbacks: RecognitionCallbacks
): RecognitionHandle | null {
  const Ctor = getSpeechRecognitionCtor();
  if (!Ctor) {
    callbacks.onError?.(
      'Spracherkennung wird in diesem Browser nicht unterstützt (nutze Chrome oder Edge).'
    );
    return null;
  }

  // Silence playback first so mic never transcribes the NPC audio
  pronouncer.stop();

  const recognition = new Ctor();
  recognition.lang = 'de-DE';
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  let bestTranscript = '';
  let deliveredFinal = false;

  recognition.onstart = () => {
    callbacks.onStart?.();
  };

  recognition.onresult = (event) => {
    let combined = '';
    let hasFinal = false;

    for (let i = 0; i < event.results.length; i += 1) {
      const res = event.results[i];
      if (res?.[0]?.transcript) {
        combined += res[0].transcript;
      }
      if (res?.isFinal) hasFinal = true;
    }

    const trimmed = combined.trim();
    if (!trimmed) return;
    bestTranscript = trimmed;

    if (hasFinal) {
      deliveredFinal = true;
      callbacks.onFinal?.(trimmed);
    } else {
      callbacks.onInterim?.(trimmed);
    }
  };

  recognition.onerror = (event) => {
    const msg =
      ERROR_MESSAGES_DE[event.error] ??
      'Spracherkennung kurz unterbrochen — probier es einfach nochmal!';
    if (msg) callbacks.onError?.(msg);
  };

  recognition.onend = () => {
    if (!deliveredFinal && bestTranscript) {
      deliveredFinal = true;
      callbacks.onFinal?.(bestTranscript);
    }
    callbacks.onEnd?.();
  };

  try {
    recognition.start();
  } catch {
    callbacks.onError?.('Mikrofon konnte nicht gestartet werden — bitte kurz erneut klicken.');
    return null;
  }

  return {
    stop: () => {
      try {
        recognition.stop();
      } catch {
        // Ignore already-stopped recognition instance
      }
    },
  };
}

const NUMBER_WORDS_DE: Record<string, string> = {
  '0': 'null',
  '1': 'eins',
  '2': 'zwei',
  '3': 'drei',
  '4': 'vier',
  '5': 'fuenf',
  '6': 'sechs',
  '7': 'sieben',
  '8': 'acht',
  '9': 'neun',
  '10': 'zehn',
  '11': 'elf',
  '12': 'zwoelf',
  '15': 'fuenfzehn',
  '20': 'zwanzig',
  '30': 'dreissig',
  '36': 'sechsunddreissig',
  '42': 'zweiundvierzig',
  '60': 'sechzig',
  '80': 'achtzig',
  '95': 'fuenfundneunzig',
  '200': 'zweihundert',
  '204': 'zweihundertvier',
  '230': 'zweihundertdreissig',
};

function normalizeWordForShadow(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/['’]s\b/g, '')
    .replace(/[^a-z0-9]/g, '');
  return NUMBER_WORDS_DE[cleaned] ?? cleaned;
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    let diag = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const temp = prev[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + cost);
      diag = temp;
    }
  }
  return prev[b.length];
}

export interface ShadowWordMatch {
  word: string;
  matched: boolean;
}

export interface ShadowScoreResult {
  score: number; // 0..100
  matchedCount: number;
  totalCount: number;
  words: ShadowWordMatch[];
  transcript: string;
  feedbackDe: string;
}

/**
 * Compares spoken German transcript against a target German sentence
 * with forgiving fuzzy pronunciation matching for A1 learners.
 */
export function scoreShadowingAttempt(
  targetDe: string,
  spokenDe: string
): ShadowScoreResult {
  const targetDisplayWords = targetDe
    .replace(/[„“"‚‘—–]/g, ' ')
    .split(/\s+/)
    .map((w) => w.replace(/^[^A-Za-zÄÖÜäöüß0-9]+|[^A-Za-zÄÖÜäöüß0-9]+$/g, ''))
    .filter(Boolean);

  const spokenTokens = spokenDe
    .split(/[\s\-–—]+/)
    .map(normalizeWordForShadow)
    .filter(Boolean);

  // Track which spoken tokens have been matched (allowing slight word-order shifts)
  const usedSpoken = new Set<number>();

  const words: ShadowWordMatch[] = targetDisplayWords.map((displayWord) => {
    const targetNorm = normalizeWordForShadow(displayWord);
    if (!targetNorm) return { word: displayWord, matched: true };

    let matchedIdx = -1;
    for (let i = 0; i < spokenTokens.length; i += 1) {
      if (usedSpoken.has(i)) continue;
      const cand = spokenTokens[i];
      if (cand === targetNorm) {
        matchedIdx = i;
        break;
      }
      // Allow 1 edit on words >= 4 chars, 2 edits on long compounds >= 9 chars
      const maxDist = targetNorm.length >= 9 ? 2 : targetNorm.length >= 4 ? 1 : 0;
      if (maxDist > 0 && levenshtein(cand, targetNorm) <= maxDist) {
        matchedIdx = i;
        break;
      }
    }

    if (matchedIdx >= 0) {
      usedSpoken.add(matchedIdx);
      return { word: displayWord, matched: true };
    }
    return { word: displayWord, matched: false };
  });

  const totalCount = words.length;
  const matchedCount = words.filter((w) => w.matched).length;
  const score = totalCount > 0 ? Math.round((matchedCount / totalCount) * 100) : 0;

  let feedbackDe = 'Nochmal langsam auf 0.7× anhören und nachsprechen!';
  if (score >= 90) {
    feedbackDe = 'Fantastisch ausgesprochen — klingt fast wie in Freiburg!';
  } else if (score >= 70) {
    feedbackDe = 'Stark! Die rot markierten Wörter noch einmal kurz nachsprechen.';
  } else if (score >= 45) {
    feedbackDe = 'Guter Start — hör die Zeile einmal auf 0.7× an und probier es nochmal!';
  }

  return {
    score,
    matchedCount,
    totalCount,
    words,
    transcript: spokenDe,
    feedbackDe,
  };
}
