import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Eye,
  EyeOff,
  Headphones,
  Mic,
  MicOff,
  Play,
  RotateCcw,
  Square,
  Volume2,
} from 'lucide-react';
import { CHARACTERS } from '../../data/characters';
import voiceManifestJson from '../../data/voiceManifest.json';
import { pronouncer, type SpeechState } from '../../engine/pronouncer';
import {
  isSpeechRecognitionSupported,
  scoreShadowingAttempt,
  startGermanRecognition,
  type RecognitionHandle,
  type ShadowScoreResult,
} from '../../engine/speechRecognizer';
import { soundEngine } from '../../engine/soundEngine';
import { useGameStore } from '../../store/useGameStore';

interface ManifestVoiceEntry {
  url: string;
  speaker: string;
  voice: string;
  isPA?: boolean;
}

interface ShadowClip {
  id: string;
  episode: number;
  speakerId: string;
  speakerName: string;
  text: string;
}

function extractEpisodeNumber(url: string): number {
  const m = url.match(/\/ep(\d+)\//i);
  return m ? Number(m[1]) : 1;
}

function buildShadowCatalog(playerName: string): ShadowClip[] {
  const manifest = voiceManifestJson as Record<string, ManifestVoiceEntry>;
  const clips: ShadowClip[] = [];

  for (const [key, entry] of Object.entries(manifest)) {
    if (!entry || entry.speaker === 'narrator' || entry.speaker === 'thought') continue;
    const sepIdx = key.indexOf('::');
    if (sepIdx < 0) continue;
    const rawText = key.slice(sepIdx + 2).replace(/\{player_name\}/g, playerName).trim();
    // Pick natural spoken lines ideal for shadowing (18–155 chars)
    if (rawText.length < 18 || rawText.length > 155) continue;

    const ep = extractEpisodeNumber(entry.url);
    const charName = CHARACTERS[entry.speaker]?.name ?? entry.speaker;

    clips.push({
      id: `${ep}-${entry.speaker}-${clips.length}`,
      episode: ep,
      speakerId: entry.speaker,
      speakerName: charName,
      text: rawText,
    });
  }

  return clips;
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function NotizbuchShadowing() {
  const { playerName, completedEpisodes, currentEpisode } = useGameStore();
  const [scope, setScope] = useState<'unlocked' | 'all'>('unlocked');
  const [seed, setSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [blindMode, setBlindMode] = useState(false);
  const [speechState, setSpeechState] = useState<SpeechState>(() => pronouncer.getState());

  // Live Web Speech API shadowing state
  const [listening, setListening] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [micError, setMicError] = useState<string | null>(null);
  const [scoreResult, setScoreResult] = useState<ShadowScoreResult | null>(null);
  const [practicedCount, setPracticedCount] = useState(0);
  const recognitionRef = useRef<RecognitionHandle | null>(null);

  // Self-recording (MediaRecorder) fallback & accent comparison
  const [recordingSelf, setRecordingSelf] = useState(false);
  const [selfAudioUrl, setSelfAudioUrl] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const speechSupported = isSpeechRecognitionSupported();
  const canSelfRecord =
    typeof window !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    typeof MediaRecorder !== 'undefined';

  useEffect(() => {
    return pronouncer.subscribe(setSpeechState);
  }, []);

  const catalog = useMemo(() => buildShadowCatalog(playerName), [playerName]);

  const unlockedSet = useMemo(() => {
    const set = new Set<number>([1, currentEpisode, ...completedEpisodes]);
    return set;
  }, [completedEpisodes, currentEpisode]);

  const deck = useMemo(() => {
    const pool =
      scope === 'all'
        ? catalog
        : catalog.filter((c) => unlockedSet.has(c.episode));
    return shuffle(pool.length > 0 ? pool : catalog).slice(0, 8);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scope, seed, catalog.length]);

  const clip = deck[index % Math.max(1, deck.length)];

  const cleanupAudioTools = useCallback(() => {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
    setListening(false);
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setRecordingSelf(false);
  }, []);

  useEffect(() => {
    return () => {
      cleanupAudioTools();
      if (selfAudioUrl) URL.revokeObjectURL(selfAudioUrl);
    };
  }, [cleanupAudioTools, selfAudioUrl]);

  const resetClipFeedback = useCallback(() => {
    cleanupAudioTools();
    setInterimText('');
    setMicError(null);
    setScoreResult(null);
    if (selfAudioUrl) {
      URL.revokeObjectURL(selfAudioUrl);
      setSelfAudioUrl(null);
    }
  }, [cleanupAudioTools, selfAudioUrl]);

  const handleNextClip = () => {
    pronouncer.stop();
    resetClipFeedback();
    if (index + 1 >= deck.length) {
      setIndex(0);
      setSeed((s) => s + 1);
    } else {
      setIndex((i) => i + 1);
    }
  };

  const handleToggleMicShadow = () => {
    if (!clip) return;
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    setMicError(null);
    setScoreResult(null);
    setInterimText('');

    const handle = startGermanRecognition({
      onStart: () => setListening(true),
      onInterim: (text) => setInterimText(text),
      onFinal: (finalText) => {
        setInterimText('');
        const scored = scoreShadowingAttempt(clip.text, finalText);
        setScoreResult(scored);
        setPracticedCount((c) => c + 1);
        if (scored.score >= 70) {
          soundEngine.playKulturUp();
        }
      },
      onError: (msg) => {
        setMicError(msg);
        setListening(false);
      },
      onEnd: () => {
        setListening(false);
        recognitionRef.current = null;
      },
    });
    recognitionRef.current = handle;
  };

  const handleToggleSelfRecord = async () => {
    if (recordingSelf) {
      mediaRecorderRef.current?.stop();
      setRecordingSelf(false);
      return;
    }
    if (!canSelfRecord) return;
    pronouncer.stop();
    setMicError(null);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        if (selfAudioUrl) URL.revokeObjectURL(selfAudioUrl);
        setSelfAudioUrl(URL.createObjectURL(blob));
        setPracticedCount((c) => c + 1);
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecordingSelf(true);
    } catch {
      setMicError('Mikrofon-Aufnahme wurde blockiert — bitte im Browser erlauben.');
    }
  };

  if (!clip) {
    return (
      <div className="flex flex-1 items-center justify-center p-6 text-center text-sm text-[#9c907f]">
        Keine Sprachclips gefunden.
      </div>
    );
  }

  const beatKey = pronouncer.makeBeatKey(clip.text, clip.speakerId, playerName);
  const playingThis = speechState.isSpeaking && speechState.activeKey === beatKey;

  return (
    <div className="flex flex-1 flex-col overflow-y-auto px-6 py-4 space-y-4">
      {/* Scope & Stats Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#f5efe3]/8">
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => {
              resetClipFeedback();
              setScope('unlocked');
              setIndex(0);
              setSeed((s) => s + 1);
            }}
            className={`rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer ${
              scope === 'unlocked'
                ? 'bg-[#f5efe3] text-[#110f0d]'
                : 'border border-[#f5efe3]/12 text-[#c8bca8] hover:text-[#f5efe3]'
            }`}
          >
            Aktuelle Episoden
          </button>
          <button
            type="button"
            onClick={() => {
              resetClipFeedback();
              setScope('all');
              setIndex(0);
              setSeed((s) => s + 1);
            }}
            className={`rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer ${
              scope === 'all'
                ? 'bg-[#f5efe3] text-[#110f0d]'
                : 'border border-[#f5efe3]/12 text-[#c8bca8] hover:text-[#f5efe3]'
            }`}
          >
            Alle 15 Episoden
          </button>
        </div>

        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8fd8b0]">
          {practicedCount}× gesprochen
        </span>
      </div>

      {/* Shadowing Guidance Banner */}
      <div className="rounded-xl border border-[#d4a353]/22 bg-[#1a1612] px-3.5 py-2.5 text-xs text-[#c8bca8] leading-relaxed">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d4a353] mr-1.5">
          Shadowing
        </span>
        1) Original anhören (1× oder 0.7×) · 2) laut im gleichen Rhythmus nachsprechen · 3) Aussprache-Check ansehen.
      </div>

      {/* Main Shadowing Card */}
      <div className="rounded-2xl border border-[#e6c589]/22 bg-[#1b1713] p-5 space-y-4 shadow-lg">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#d4a353]">
              Ep {String(clip.episode).padStart(2, '0')} · {clip.speakerName}
            </p>
            <p className="font-mono text-[10px] text-[#7d7263] mt-0.5">
              Zeile {(index % deck.length) + 1} / {deck.length}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setBlindMode((b) => !b)}
            className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/14 bg-white/5 hover:bg-white/10 px-2.5 py-1 text-[11px] text-[#c8bca8] hover:text-[#f5efe3] transition cursor-pointer"
          >
            {blindMode ? (
              <>
                <Eye className="w-3 h-3 text-[#e6c589]" />
                Text zeigen
              </>
            ) : (
              <>
                <EyeOff className="w-3 h-3" />
                Nur hören
              </>
            )}
          </button>
        </div>

        {/* Native Target Line (or Blind Listening Veil) */}
        {blindMode && !scoreResult ? (
          <div className="rounded-xl border border-dashed border-[#d4a353]/35 bg-[#14110f] px-4 py-5 text-center">
            <Headphones className="w-5 h-5 text-[#d4a353] mx-auto mb-1.5" strokeWidth={1.7} />
            <p className="font-editorial italic text-sm text-[#c8bca8]">
              Hör genau zu und sprich direkt aus dem Gehör nach!
            </p>
          </div>
        ) : (
          <p className="font-editorial text-lg sm:text-xl text-[#faf6ee] leading-snug">
            „{clip.text}“
          </p>
        )}

        {/* Step 1: Listen Native Studio Clip */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              pronouncer.toggleSpeakBeat(clip.text, clip.speakerId, {
                slow: false,
                playerName,
              })
            }
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              playingThis && !speechState.slow
                ? 'border-[#d4a353] bg-[#d4a353] text-[#110f0d]'
                : 'border-[#d4a353]/45 bg-[#d4a353]/12 text-[#f5efe3] hover:bg-[#d4a353]/22'
            }`}
          >
            <Volume2 className="w-4 h-4" strokeWidth={1.8} />
            {playingThis && !speechState.slow ? 'Stopp' : 'Original anhören (1×)'}
          </button>

          <button
            type="button"
            onClick={() =>
              pronouncer.toggleSpeakBeat(clip.text, clip.speakerId, {
                slow: true,
                playerName,
              })
            }
            className={`rounded-full border px-3.5 py-2 font-mono text-xs font-medium transition cursor-pointer ${
              playingThis && speechState.slow
                ? 'border-[#e6c589] bg-[#e6c589] text-[#110f0d]'
                : 'border-[#f5efe3]/16 bg-white/5 text-[#c8bca8] hover:text-[#f5efe3]'
            }`}
          >
            0.7×
          </button>
        </div>

        {/* Step 2: Speak / Shadow Action */}
        <div className="border-t border-[#f5efe3]/8 pt-4 space-y-2.5">
          {speechSupported && (
            <button
              type="button"
              onClick={handleToggleMicShadow}
              className={`inline-flex w-full items-center justify-center gap-2.5 rounded-full py-3 px-5 text-xs font-semibold tracking-wide transition cursor-pointer ${
                listening
                  ? 'bg-[#c94a3c] text-white shadow-[0_0_0_4px_rgba(201,74,60,0.28)]'
                  : 'bg-[#f5efe3] hover:bg-[#e6c589] text-[#110f0d]'
              }`}
            >
              {listening ? (
                <>
                  <MicOff className="w-4 h-4 animate-pulse" />
                  Höre zu… tippen zum Stoppen
                </>
              ) : (
                <>
                  <Mic className="w-4 h-4" strokeWidth={2} />
                  Nachsprechen & prüfen (DE Mikrofon)
                </>
              )}
            </button>
          )}

          {/* Optional Self-Record & Playback Accent Comparison */}
          {canSelfRecord && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleSelfRecord}
                className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border py-2 px-3 text-[11px] font-medium transition cursor-pointer ${
                  recordingSelf
                    ? 'border-[#e88c7d] bg-[#e88c7d]/20 text-[#f7cbc3]'
                    : 'border-[#f5efe3]/14 bg-white/4 text-[#c8bca8] hover:text-[#f5efe3]'
                }`}
              >
                {recordingSelf ? (
                  <>
                    <Square className="w-3 h-3 fill-current" />
                    Aufnahme stoppen
                  </>
                ) : (
                  <>
                    <Mic className="w-3.5 h-3.5 text-[#d4a353]" />
                    Eigene Stimme aufnehmen
                  </>
                )}
              </button>

              {selfAudioUrl && (
                <button
                  type="button"
                  onClick={() => {
                    const a = new Audio(selfAudioUrl);
                    void a.play();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#7bc99f]/45 bg-[#7bc99f]/14 hover:bg-[#7bc99f]/24 px-3.5 py-2 text-[11px] font-semibold text-[#8fd8b0] transition cursor-pointer"
                >
                  <Play className="w-3 h-3 fill-current" />
                  Selbst hören
                </button>
              )}
            </div>
          )}

          {/* Live Interim Transcript */}
          {listening && interimText && (
            <div className="rounded-xl border border-[#d4a353]/30 bg-[#14110f] px-3.5 py-2.5 text-xs text-[#e6c589] font-editorial italic">
              „{interimText}…“
            </div>
          )}

          {/* Error Notice */}
          {micError && (
            <div className="rounded-xl border-l-2 border-l-[#e88c7d] bg-[#241614] px-3.5 py-2.5 text-xs text-[#f7cbc3]">
              {micError}
            </div>
          )}

          {/* Word-by-Word Pronunciation Match Breakdown */}
          {scoreResult && (
            <div
              className={`rounded-xl border p-3.5 space-y-2.5 ${
                scoreResult.score >= 70
                  ? 'border-[#7bc99f]/35 bg-[#132019]'
                  : 'border-[#e88c7d]/35 bg-[#221614]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-[#f5efe3]">
                  Trefferquote: {scoreResult.score}% ({scoreResult.matchedCount}/
                  {scoreResult.totalCount})
                </span>
                <button
                  type="button"
                  onClick={handleToggleMicShadow}
                  className="inline-flex items-center gap-1 font-mono text-[10px] text-[#e6c589] hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Nochmal
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {scoreResult.words.map((w, i) => (
                  <span
                    key={`${w.word}-${i}`}
                    className={`rounded-md px-2 py-0.5 text-xs font-medium ${
                      w.matched
                        ? 'bg-[#7bc99f]/18 text-[#8fd8b0] border border-[#7bc99f]/30'
                        : 'bg-[#e88c7d]/18 text-[#f7cbc3] border border-[#e88c7d]/35'
                    }`}
                  >
                    {w.word}
                  </span>
                ))}
              </div>

              <p className="text-[11px] text-[#c8bca8]">
                Erkannt: <span className="italic text-[#f5efe3]">„{scoreResult.transcript}“</span>
              </p>
              <p className="text-xs font-medium text-[#e6dccb]">{scoreResult.feedbackDe}</p>
            </div>
          )}
        </div>
      </div>

      {/* Next Clip Button */}
      <button
        type="button"
        onClick={handleNextClip}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#f5efe3]/16 bg-white/5 hover:bg-white/10 px-4 py-2.5 text-xs font-semibold text-[#f5efe3] transition cursor-pointer"
      >
        Nächste Zeile zum Nachsprechen
        <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
      </button>
    </div>
  );
}
