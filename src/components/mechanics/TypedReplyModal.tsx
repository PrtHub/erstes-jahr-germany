import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Keyboard,
  Mic,
  MicOff,
  Volume2,
} from 'lucide-react';
import { evaluateTypedReply, type TypedEvalResult } from '../../engine/germanMatcher';
import { pronouncer } from '../../engine/pronouncer';
import {
  isSpeechRecognitionSupported,
  startGermanRecognition,
  type RecognitionHandle,
} from '../../engine/speechRecognizer';
import { soundEngine } from '../../engine/soundEngine';
import type { TypedReplyChallenge } from '../../types/game';

interface TypedReplyModalProps {
  challenge: TypedReplyChallenge;
  onComplete: (usedFreezeTier: number) => void;
  onBack?: () => void;
}

const UMLAUT_KEYS = ['ä', 'ö', 'ü', 'ß'] as const;

export function TypedReplyModal({
  challenge,
  onComplete,
  onBack,
}: TypedReplyModalProps) {
  const [draft, setDraft] = useState('');
  const [evalResult, setEvalResult] = useState<TypedEvalResult | null>(null);
  const [freezeTier, setFreezeTier] = useState(0);
  const [listening, setListening] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<RecognitionHandle | null>(null);
  const speechSupported = isSpeechRecognitionSupported();

  useEffect(() => {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
    setListening(false);
    setMicError(null);
    setDraft('');
    setEvalResult(null);
    setFreezeTier(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
    return () => {
      window.clearTimeout(timer);
      recognitionRef.current?.stop();
    };
  }, [challenge.id]);

  const handleToggleMic = () => {
    if (evalResult?.ok) return;
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    setMicError(null);
    setEvalResult(null);

    const handle = startGermanRecognition({
      onStart: () => setListening(true),
      onInterim: (text) => setDraft(text),
      onFinal: (finalText) => {
        setDraft(finalText);
        const result = evaluateTypedReply(finalText, challenge);
        setEvalResult(result);
        if (result.ok) {
          soundEngine.playKulturUp();
          if (pronouncer.isSupported()) {
            pronouncer.speakGerman(challenge.modelAnswerDe, { slow: false });
          }
        } else {
          soundEngine.playKulturDown();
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

  const insertChar = (ch: string) => {
    const el = inputRef.current;
    if (!el) {
      setDraft((prev) => prev + ch);
      return;
    }
    const start = el.selectionStart ?? draft.length;
    const end = el.selectionEnd ?? draft.length;
    const next = draft.slice(0, start) + ch + draft.slice(end);
    setDraft(next);
    window.requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + ch.length, start + ch.length);
    });
  };

  const handleCheck = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (evalResult?.ok) {
      onComplete(freezeTier);
      return;
    }
    const result = evaluateTypedReply(draft, challenge);
    setEvalResult(result);
    if (result.ok) {
      soundEngine.playKulturUp();
      if (pronouncer.isSupported()) {
        pronouncer.speakGerman(challenge.modelAnswerDe, { slow: false });
      }
    } else {
      soundEngine.playKulturDown();
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0c0a09]/82 p-4 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#e6c589]/28 bg-[#151210] shadow-[0_32px_90px_-14px_rgba(0,0,0,0.92)]"
      >
        {/* Editorial Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#f5efe3]/10 bg-[#1d1814] px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#d4a353]/40 bg-[#d4a353]/14">
              <Keyboard className="w-4 h-4 text-[#e6c589]" strokeWidth={1.8} />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#d4a353]">
                {speechSupported
                  ? 'Schreiben oder Sprechen · Aktiv-Produktion'
                  : 'Selbst schreiben · Aktiv-Produktion'}
              </p>
              <p className="font-editorial text-base font-medium text-[#f5efe3]">
                {challenge.contextDe}
              </p>
            </div>
          </div>

          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/18 bg-white/5 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#c8bca8] hover:text-[#f5efe3] transition cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Zurück
            </button>
          )}
        </div>

        {/* Body */}
        <form onSubmit={handleCheck} className="p-6 space-y-4">
          <p className="text-sm sm:text-[15px] text-[#e6dccb] leading-relaxed">
            {challenge.promptEn}
          </p>

          {/* German Text Input + Optional DE Voice Mic Button */}
          <div className="space-y-2">
            <div className="flex items-stretch gap-2">
              <input
                ref={inputRef}
                type="text"
                value={draft}
                disabled={Boolean(evalResult?.ok)}
                onChange={(e) => {
                  setDraft(e.target.value);
                  if (evalResult && !evalResult.ok) setEvalResult(null);
                  if (micError) setMicError(null);
                }}
                placeholder={
                  listening
                    ? 'Höre zu… sprich deinen deutschen Satz!'
                    : challenge.placeholderDe
                }
                autoComplete="off"
                spellCheck={false}
                className={`flex-1 rounded-xl border bg-[#100e0c] px-4 py-3.5 font-editorial text-lg text-[#faf6ee] placeholder-[#6e6456] focus:border-[#d4a353] focus:outline-none transition disabled:opacity-75 ${
                  listening ? 'border-[#c94a3c]/80' : 'border-[#f5efe3]/20'
                }`}
              />

              {speechSupported && !evalResult?.ok && (
                <button
                  type="button"
                  onClick={handleToggleMic}
                  title={
                    listening
                      ? 'Spracherkennung stoppen'
                      : 'Auf Deutsch sprechen (kostenloses Browser-Mikrofon)'
                  }
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold transition cursor-pointer shrink-0 ${
                    listening
                      ? 'border-[#c94a3c] bg-[#c94a3c] text-white shadow-[0_0_0_3px_rgba(201,74,60,0.28)]'
                      : 'border-[#d4a353]/40 bg-[#d4a353]/12 hover:bg-[#d4a353]/22 text-[#e6c589]'
                  }`}
                >
                  {listening ? (
                    <>
                      <MicOff className="w-4 h-4 animate-pulse" />
                      <span className="hidden sm:inline">Stopp</span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4" strokeWidth={2} />
                      <span className="hidden sm:inline">Sprechen</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {micError && (
              <p className="text-xs text-[#f7cbc3] pl-1">{micError}</p>
            )}

            {/* Quick Umlaut Buttons + Freeze Shield */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7d7263] mr-1">
                  Umlaute:
                </span>
                {UMLAUT_KEYS.map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    disabled={Boolean(evalResult?.ok)}
                    onClick={() => insertChar(ch)}
                    className="rounded-md border border-[#f5efe3]/14 bg-[#1c1815] hover:border-[#d4a353]/55 hover:text-[#f5efe3] px-2.5 py-1 font-mono text-xs text-[#c8bca8] transition cursor-pointer disabled:opacity-45"
                  >
                    {ch}
                  </button>
                ))}
                <span className="text-[11px] text-[#7d7263] hidden sm:inline ml-1">
                  (ae/oe/ue/ss also accepted)
                </span>
              </div>

              {!evalResult?.ok && (
                <button
                  type="button"
                  onClick={() => setFreezeTier((t) => (t < 3 ? t + 1 : 0))}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition cursor-pointer ${
                    freezeTier > 0
                      ? 'border-[#7db4e8]/50 bg-[#7db4e8]/12 text-[#a5ccf0]'
                      : 'border-[#f5efe3]/14 text-[#c8bca8] hover:text-[#f5efe3]'
                  }`}
                >
                  <Compass className="w-3.5 h-3.5" strokeWidth={1.8} />
                  {freezeTier === 0
                    ? 'Freeze Shield'
                    : freezeTier < 3
                    ? `Hint ${freezeTier}/3 · Next`
                    : 'Hide Hint'}
                </button>
              )}
            </div>
          </div>

          {/* Freeze Shield Hint Box */}
          {freezeTier > 0 && !evalResult?.ok && (
            <div className="rounded-xl border-l-2 border-l-[#7db4e8] bg-[#19202a]/85 px-4 py-3 text-xs text-[#d6e7f7] flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8ec0f0] mr-2">
                  Freeze Shield · Tier {freezeTier}/3
                </span>
                <span>{challenge.freezeHints[freezeTier - 1]}</span>
              </div>
              {freezeTier === 3 && (
                <button
                  type="button"
                  onClick={() => setDraft(challenge.modelAnswerDe)}
                  className="rounded-full border border-[#8ec0f0]/40 bg-[#7db4e8]/15 hover:bg-[#7db4e8]/25 px-3 py-1 font-mono text-[10px] text-[#d6e7f7] cursor-pointer shrink-0"
                >
                  Übernehmen
                </button>
              )}
            </div>
          )}

          {/* Evaluation Feedback */}
          {evalResult && (
            <div
              className={`rounded-xl border-l-2 px-4 py-3.5 text-xs sm:text-sm space-y-2 ${
                evalResult.ok
                  ? 'border-l-[#7bc99f] bg-[#132019] text-[#e6f5ec]'
                  : 'border-l-[#e88c7d] bg-[#241614] text-[#f7cbc3]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2">
                  {evalResult.ok && (
                    <CheckCircle2 className="w-4 h-4 text-[#8fd8b0] shrink-0 mt-0.5" />
                  )}
                  <p className="font-medium">{evalResult.feedbackDe}</p>
                </div>

                {evalResult.ok && pronouncer.isSupported() && (
                  <button
                    type="button"
                    onClick={() => pronouncer.toggleSpeakGerman(challenge.modelAnswerDe)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#7bc99f]/35 bg-[#7bc99f]/12 px-2.5 py-1 text-[11px] font-medium text-[#8fd8b0] hover:bg-[#7bc99f]/22 cursor-pointer shrink-0"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Anhören
                  </button>
                )}
              </div>

              {evalResult.ok && (
                <p className="text-xs text-[#b8d8c5] leading-relaxed border-t border-[#7bc99f]/15 pt-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8fd8b0] mr-1.5">
                    A1 Tipp
                  </span>
                  {challenge.grammarTip}
                </p>
              )}
            </div>
          )}

          {/* Footer Action */}
          <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#f5efe3]/8">
            {evalResult?.ok ? (
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#f5efe3] hover:bg-[#e6c589] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#110f0d] transition cursor-pointer"
              >
                Satz absenden & weiter
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
              </button>
            ) : (
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#f5efe3] hover:bg-[#e6c589] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#110f0d] transition cursor-pointer"
              >
                Prüfen (Enter)
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
              </button>
            )}
          </div>
        </form>
      </motion.div>
    </div>
  );
}
