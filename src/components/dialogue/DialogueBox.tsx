import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Eye,
  Feather,
  Headphones,
  Mic,
  MicOff,
  Radio,
  Search,
  Volume2,
  X,
} from 'lucide-react';
import { CHARACTERS } from '../../data/characters';
import { SCENES } from '../../data/scenes';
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
import type { StoryBeat, StoryChoice } from '../../types/game';
import { InteractiveText } from './InteractiveText';

interface DialogueBoxProps {
  beat: StoryBeat | null;
  choices: StoryChoice[];
  canContinue: boolean;
  canGoBack: boolean;
  keyboardDisabled?: boolean;
  onContinue: () => void;
  onBack: () => void;
  onChoose: (index: number) => void;
}

export function DialogueBox({
  beat,
  choices,
  canContinue,
  canGoBack,
  keyboardDisabled = false,
  onContinue,
  onBack,
  onChoose,
}: DialogueBoxProps) {
  const { settings, playerName, day } = useGameStore();
  const [freezeTier, setFreezeTier] = useState<number>(0);
  const [decodeChoices, setDecodeChoices] = useState<boolean>(false);
  const [revealedListeningBeatId, setRevealedListeningBeatId] = useState<string | null>(null);
  const [speechState, setSpeechState] = useState<SpeechState>(() => pronouncer.getState());
  const [shadowListening, setShadowListening] = useState(false);
  const [shadowInterim, setShadowInterim] = useState('');
  const [shadowResult, setShadowResult] = useState<ShadowScoreResult | null>(null);
  const [shadowError, setShadowError] = useState<string | null>(null);
  const shadowRecRef = useRef<RecognitionHandle | null>(null);
  const speechSupported = isSpeechRecognitionSupported();

  useEffect(() => {
    return pronouncer.subscribe(setSpeechState);
  }, []);

  useEffect(() => {
    shadowRecRef.current?.stop();
    shadowRecRef.current = null;
    setShadowListening(false);
    setShadowInterim('');
    setShadowResult(null);
    setShadowError(null);
    setFreezeTier(0);
    setDecodeChoices(false);
    setRevealedListeningBeatId(null);
  }, [beat?.id]);

  useEffect(() => {
    return () => shadowRecRef.current?.stop();
  }, []);

  const handleToggleInlineShadow = (targetText: string) => {
    if (shadowListening) {
      shadowRecRef.current?.stop();
      setShadowListening(false);
      return;
    }
    setShadowError(null);
    setShadowResult(null);
    setShadowInterim('');

    const handle = startGermanRecognition({
      onStart: () => setShadowListening(true),
      onInterim: (t) => setShadowInterim(t),
      onFinal: (finalText) => {
        setShadowInterim('');
        const scored = scoreShadowingAttempt(targetText, finalText);
        setShadowResult(scored);
        if (scored.score >= 70) soundEngine.playKulturUp();
      },
      onError: (msg) => {
        setShadowError(msg);
        setShadowListening(false);
      },
      onEnd: () => {
        setShadowListening(false);
        shadowRecRef.current = null;
      },
    });
    shadowRecRef.current = handle;
  };

  const isBeatListeningVeiled = Boolean(
    beat &&
      settings.listeningFirst &&
      beat.speakerId !== 'thought' &&
      beat.register !== 'thought' &&
      beat.speakerId !== 'narrator' &&
      revealedListeningBeatId !== beat.id
  );

  useEffect(() => {
    if (keyboardDisabled) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'BUTTON'].includes(target.tagName)) return;

      if ((e.code === 'ArrowLeft' || e.code === 'Backspace') && canGoBack) {
        e.preventDefault();
        onBack();
        return;
      }

      if (beat && isBeatListeningVeiled) {
        if (e.code === 'KeyR') {
          e.preventDefault();
          pronouncer.speakBeat(beat.text, beat.speakerId, { slow: false, playerName });
          return;
        }
        if (e.code === 'KeyS') {
          e.preventDefault();
          pronouncer.speakBeat(beat.text, beat.speakerId, { slow: true, playerName });
          return;
        }
        if (e.code === 'Space' || e.code === 'Enter') {
          e.preventDefault();
          setRevealedListeningBeatId(beat.id);
          return;
        }
      }

      if (choices.length > 0 || !canContinue) return;
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        onContinue();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    beat,
    isBeatListeningVeiled,
    playerName,
    choices.length,
    canContinue,
    canGoBack,
    keyboardDisabled,
    onContinue,
    onBack,
  ]);

  if (!beat) return null;

  const speaker = CHARACTERS[beat.speakerId] ?? CHARACTERS.narrator;
  const scene = SCENES[beat.sceneId];
  const isNarrator = beat.speakerId === 'narrator';
  const isThought = beat.speakerId === 'thought' || beat.register === 'thought';
  const isPA = beat.speakerId === 'pa' || beat.register === 'pa';
  const displayName =
    beat.speakerId === 'player' || beat.speakerId === 'thought'
      ? playerName
      : speaker.name;

  const availableHints = beat.tags.freezeHints.filter((h): h is string => Boolean(h));
  const hasFreezeHints = choices.length > 0 && availableHints.length > 0;

  return (
    <div className="relative z-20 mx-auto mt-auto w-full max-w-4xl px-4 sm:px-6 pb-4 pt-2">
      {/* Editorial Choices & Quiet Assist Controls */}
      <AnimatePresence mode="wait">
        {choices.length > 0 && (
          <motion.div
            key={`choices-${beat.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mb-2.5 space-y-1.5 max-w-2xl"
          >
            {/* Whisper-quiet utility strip — Freeze Shield hint expands ONLY when requested */}
            <div className="flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setDecodeChoices((d) => !d)}
                className={`surface-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium transition cursor-pointer ${
                  decodeChoices
                    ? 'border-[#d4a353]/60 text-[#e6c589]'
                    : 'text-[#c8bca8] hover:text-[#f5efe3]'
                }`}
              >
                <Search className="w-3 h-3" strokeWidth={1.8} />
                {decodeChoices ? 'Tap words in options to decode' : 'Decode Choices'}
              </button>

              {hasFreezeHints && (
                <button
                  type="button"
                  onClick={() =>
                    setFreezeTier((t) => (t < availableHints.length ? t + 1 : 0))
                  }
                  className={`surface-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium transition cursor-pointer ${
                    freezeTier > 0
                      ? 'border-[#7db4e8]/50 text-[#a5ccf0]'
                      : 'text-[#c8bca8] hover:text-[#f5efe3]'
                  }`}
                >
                  <Compass className="w-3 h-3" strokeWidth={1.8} />
                  {freezeTier === 0
                    ? 'Freeze Shield'
                    : freezeTier < availableHints.length
                    ? `Hint ${freezeTier}/${availableHints.length} · Next`
                    : 'Hide Hint'}
                </button>
              )}
            </div>

            {freezeTier > 0 && hasFreezeHints && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="surface-pill rounded-xl border-l-2 border-l-[#7db4e8] px-4 py-2.5 text-xs text-[#d6e7f7]"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8ec0f0] mr-2">
                  Freeze Shield · Tier {freezeTier}/{availableHints.length}
                </span>
                {availableHints[freezeTier - 1]}
              </motion.div>
            )}

            {/* Editorial Option Cards */}
            <div className="grid gap-1.5">
              {choices.map((choice, idx) => {
                const indexLabel = String(idx + 1).padStart(2, '0');
                return decodeChoices ? (
                  <div
                    key={choice.index}
                    className="surface-cinema rounded-xl border-[#d4a353]/35 px-4 py-2.5 text-left"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-baseline gap-3 flex-1">
                        <span className="font-mono text-xs text-[#d4a353] shrink-0">
                          {indexLabel}
                        </span>
                        <div className="flex-1">
                          <InteractiveText
                            text={choice.cleanText}
                            sceneTitle={scene?.title ?? 'Freiburg'}
                            popoverPosition="inline"
                            className="text-sm sm:text-[15px] font-medium leading-snug text-[#f5efe3]"
                          />
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onChoose(choice.index)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#f5efe3] hover:bg-[#e6c589] px-3.5 py-1.5 text-xs font-semibold text-[#110f0d] transition cursor-pointer shrink-0"
                      >
                        Wählen
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    key={choice.index}
                    type="button"
                    onClick={() => onChoose(choice.index)}
                    className="surface-cinema group flex items-center justify-between gap-4 rounded-xl px-4 py-2.5 text-left transition duration-200 hover:border-[#d4a353]/60 hover:bg-[#1f1a16]/92 cursor-pointer"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#9c907f] group-hover:text-[#d4a353] transition shrink-0">
                        {indexLabel}
                      </span>
                      <span className="text-sm sm:text-[15px] font-medium leading-snug text-[#f5efe3]">
                        {choice.cleanText}
                      </span>
                    </div>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 text-[#7d7263] transition duration-200 group-hover:translate-x-1 group-hover:text-[#d4a353]"
                      strokeWidth={1.7}
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Fine-Press Cinema Dialogue Canvas */}
      <motion.div
        key={beat.id}
        initial={{ opacity: 0.8, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        onClick={() => {
          if (isBeatListeningVeiled) {
            setRevealedListeningBeatId(beat.id);
            return;
          }
          if (choices.length === 0 && canContinue) {
            onContinue();
          }
        }}
        className={`rounded-2xl transition ${
          isPA
            ? 'border border-[#7db4e8]/30 bg-[#0d1c36]/90 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.8)] backdrop-blur-xl'
            : isThought
            ? 'surface-cinema border-l-2 border-l-[#d4a353]/75 bg-[#171412]/88'
            : 'surface-cinema'
        } ${choices.length === 0 && canContinue ? 'cursor-pointer hover:border-[#e6c589]/35' : ''}`}
      >
        {/* Minimalist Editorial Speaker Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f5efe3]/8 px-6 py-3">
          <div className="flex items-baseline gap-2.5">
            {isThought && (
              <Feather className="w-3.5 h-3.5 text-[#d4a353] self-center" strokeWidth={1.7} />
            )}
            {isPA && (
              <Radio className="w-3.5 h-3.5 text-[#7db4e8] self-center" strokeWidth={1.8} />
            )}
            <span className="font-editorial text-base font-medium tracking-wide text-[#f5efe3]">
              {displayName}
            </span>
            <span className="text-xs text-[#9c907f] hidden sm:inline">
              {isNarrator ? `Tag ${day}` : speaker.role}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {!isThought && (() => {
              const beatKey = pronouncer.makeBeatKey(beat.text, beat.speakerId, playerName);
              const speakingThis =
                speechState.isSpeaking && speechState.activeKey === beatKey;
              const normalPlaying = speakingThis && !speechState.slow;
              const slowPlaying = speakingThis && speechState.slow;

              return (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center rounded-full border border-[#f5efe3]/14 bg-[#12100e]/80 p-0.5"
                >
                  <button
                    type="button"
                    onClick={() =>
                      pronouncer.toggleSpeakBeat(beat.text, beat.speakerId, {
                        slow: false,
                        playerName,
                      })
                    }
                    title="Ganzen Satz auf Deutsch anhören (1×)"
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-medium transition cursor-pointer ${
                      normalPlaying
                        ? 'bg-[#f5efe3] text-[#110f0d]'
                        : 'text-[#c8bca8] hover:text-[#f5efe3]'
                    }`}
                  >
                    {normalPlaying ? (
                      <span className="inline-flex items-end gap-[1.5px] h-2.5">
                        <span className="animate-eq-1 w-[2px] h-full rounded-full bg-[#110f0d]" />
                        <span className="animate-eq-2 w-[2px] h-full rounded-full bg-[#110f0d]" />
                        <span className="animate-eq-3 w-[2px] h-full rounded-full bg-[#110f0d]" />
                      </span>
                    ) : (
                      <Volume2 className="w-3 h-3" strokeWidth={1.8} />
                    )}
                    {normalPlaying ? 'Stopp' : 'Vorlesen'}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      pronouncer.toggleSpeakBeat(beat.text, beat.speakerId, {
                        slow: true,
                        playerName,
                      })
                    }
                    title="Ganzen Satz langsam anhören (0.7×)"
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-medium transition cursor-pointer ${
                      slowPlaying
                        ? 'bg-[#e6c589] text-[#110f0d]'
                        : 'text-[#9c907f] hover:text-[#f5efe3]'
                    }`}
                  >
                    0.7×
                  </button>

                  {speechSupported && !isNarrator && !isBeatListeningVeiled && (
                    <button
                      type="button"
                      onClick={() => handleToggleInlineShadow(beat.text)}
                      title="Nachsprechen (Shadowing — Aussprache direkt prüfen)"
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium transition cursor-pointer ${
                        shadowListening
                          ? 'bg-[#c94a3c] text-white'
                          : shadowResult
                          ? 'bg-[#7bc99f]/20 text-[#8fd8b0]'
                          : 'text-[#9c907f] hover:text-[#8fd8b0]'
                      }`}
                    >
                      {shadowListening ? (
                        <MicOff className="w-3 h-3 animate-pulse" />
                      ) : (
                        <Mic className="w-3 h-3" strokeWidth={1.9} />
                      )}
                      <span className="hidden sm:inline">
                        {shadowListening ? 'Stopp' : 'Nachsprechen'}
                      </span>
                    </button>
                  )}
                </div>
              );
            })()}
            {beat.register === 'Sie' && (
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#e6c589] border border-[#d4a353]/35 bg-[#d4a353]/10 rounded-full px-2.5 py-0.5">
                Sie · Formal
              </span>
            )}
            {beat.register === 'du' && (
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8fd8b0] border border-[#7bc99f]/35 bg-[#7bc99f]/10 rounded-full px-2.5 py-0.5">
                du · Casual
              </span>
            )}
            {isThought && (
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#c8bca8]">
                Gedanken
              </span>
            )}
            {isPA && (
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8ec0f0]">
                Durchsage · Live
              </span>
            )}
          </div>
        </div>

        {/* German Dialogue / Literary Thought Body */}
        <div className="px-6 py-4">
          {isBeatListeningVeiled ? (() => {
            const beatKey = pronouncer.makeBeatKey(beat.text, beat.speakerId, playerName);
            const speakingThis =
              speechState.isSpeaking && speechState.activeKey === beatKey;

            return (
              <div
                onClick={(e) => e.stopPropagation()}
                className="rounded-xl border border-[#d4a353]/28 bg-[#12100e]/85 px-4 py-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition ${
                        speakingThis
                          ? 'border-[#d4a353]/65 bg-[#d4a353]/18 text-[#e6c589]'
                          : 'border-[#f5efe3]/15 bg-[#f5efe3]/6 text-[#c8bca8]'
                      }`}
                    >
                      {speakingThis ? (
                        <span className="inline-flex items-end gap-[2px] h-3.5">
                          <span className="animate-eq-1 w-[2.5px] h-full rounded-full bg-[#e6c589]" />
                          <span className="animate-eq-2 w-[2.5px] h-full rounded-full bg-[#e6c589]" />
                          <span className="animate-eq-3 w-[2.5px] h-full rounded-full bg-[#e6c589]" />
                        </span>
                      ) : (
                        <Headphones className="w-4 h-4" strokeWidth={1.8} />
                      )}
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#d4a353]">
                        Hörverstehen · Erst zuhören
                      </p>
                      <p className="font-editorial text-sm sm:text-[15px] text-[#e6dccb] mt-0.5">
                        {speakingThis
                          ? `${displayName} spricht gerade…`
                          : `Konntest du verstehen, was ${displayName} gesagt hat?`}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        pronouncer.toggleSpeakBeat(beat.text, beat.speakerId, {
                          slow: false,
                          playerName,
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#f5efe3]/16 bg-white/6 hover:bg-white/12 px-3 py-1.5 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-[#e6c589]" strokeWidth={1.8} />
                      Nochmal
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        pronouncer.toggleSpeakBeat(beat.text, beat.speakerId, {
                          slow: true,
                          playerName,
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/16 bg-white/6 hover:bg-white/12 px-3 py-1.5 font-mono text-[11px] font-medium text-[#c8bca8] hover:text-[#f5efe3] transition cursor-pointer"
                    >
                      0.7×
                    </button>
                    <button
                      type="button"
                      onClick={() => setRevealedListeningBeatId(beat.id)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#f5efe3] hover:bg-[#e6c589] px-3.5 py-1.5 text-xs font-semibold text-[#110f0d] transition cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" strokeWidth={2} />
                      Text zeigen
                    </button>
                  </div>
                </div>
              </div>
            );
          })() : (
            <>
              <InteractiveText
                text={beat.text}
                xrayRules={beat.tags.xray}
                sceneTitle={scene?.title ?? 'Freiburg'}
                popoverPosition="above"
                enableLookup={!isThought}
                className={`text-lg sm:text-[21px] ${
                  isThought
                    ? 'font-editorial italic text-[#e8dfd0] font-normal leading-[1.65]'
                    : isPA
                    ? 'font-mono text-base sm:text-lg text-[#e3effc] tracking-tight'
                    : isNarrator
                    ? 'font-editorial italic text-[#e6dccb] font-normal'
                    : 'font-normal text-[#faf6ee] tracking-[-0.005em]'
                }`}
              />

              {/* Subtle English Assist Subtitle */}
              {!isThought && settings.showEnglishSub && beat.tags.englishSub && (
                <p className="mt-3 border-t border-[#f5efe3]/8 pt-2.5 text-xs sm:text-sm text-[#9c907f]">
                  {beat.tags.englishSub}
                </p>
              )}

              {/* Whisper-Quiet Inline Shadowing Feedback Strip */}
              {(shadowListening || shadowResult || shadowError) && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="mt-3 rounded-xl border border-[#7bc99f]/28 bg-[#121915]/95 px-3.5 py-2.5 text-xs space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8fd8b0]">
                      {shadowListening
                        ? 'Nachsprechen · Höre zu…'
                        : shadowResult
                        ? `Aussprache · ${shadowResult.score}% (${shadowResult.matchedCount}/${shadowResult.totalCount})`
                        : 'Nachsprechen'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        shadowRecRef.current?.stop();
                        setShadowListening(false);
                        setShadowResult(null);
                        setShadowError(null);
                        setShadowInterim('');
                      }}
                      className="text-[#9c907f] hover:text-[#f5efe3] cursor-pointer"
                      aria-label="Aussprache-Ergebnis schließen"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {shadowListening && (
                    <p className="font-editorial italic text-[#e6c589]">
                      {shadowInterim ? `„${shadowInterim}…“` : 'Sprich den Satz jetzt laut nach…'}
                    </p>
                  )}

                  {shadowError && <p className="text-[#f7cbc3]">{shadowError}</p>}

                  {shadowResult && (
                    <>
                      <div className="flex flex-wrap gap-1">
                        {shadowResult.words.map((w, i) => (
                          <span
                            key={`${w.word}-${i}`}
                            className={`rounded px-1.5 py-0.5 text-[11px] font-medium ${
                              w.matched
                                ? 'bg-[#7bc99f]/18 text-[#8fd8b0]'
                                : 'bg-[#e88c7d]/18 text-[#f7cbc3]'
                            }`}
                          >
                            {w.word}
                          </span>
                        ))}
                      </div>
                      <p className="text-[11px] text-[#c8bca8]">{shadowResult.feedbackDe}</p>
                    </>
                  )}
                </div>
              )}
            </>
          )}

          {/* Clean Navigation Footer */}
          <div className="mt-4 flex items-center justify-between gap-2 pt-2 border-t border-[#f5efe3]/6">
            <div className="flex items-center gap-3">
              {canGoBack && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onBack();
                  }}
                  title="Step back (Left Arrow / Backspace)"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#f5efe3]/12 px-3 py-1 text-xs font-medium text-[#c8bca8] hover:border-[#f5efe3]/30 hover:text-[#f5efe3] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.7} />
                  Zurück
                </button>
              )}

              {!isThought && (
                <span className="text-[11px] text-[#7d7263] hidden md:inline">
                  {isBeatListeningVeiled
                    ? 'Tasten: R (1×) · S (0.7×) · Leertaste (Text zeigen)'
                    : 'Tap any German word to decode'}
                </span>
              )}
            </div>

            {choices.length === 0 && canContinue && !isBeatListeningVeiled && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onContinue();
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#f5efe3] hover:bg-[#e6c589] px-4 py-1.5 text-xs font-semibold tracking-wide text-[#110f0d] transition cursor-pointer"
              >
                Weiter
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
