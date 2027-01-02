import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Eye,
  Headphones,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { DICTIONARY } from '../../data/dictionary';
import { pronouncer, type SpeechState } from '../../engine/pronouncer';
import { soundEngine } from '../../engine/soundEngine';
import {
  formatNextIntervalAfterAnswer,
  getMasteryBox,
  getSrsDeckStats,
  isCardDue,
} from '../../engine/srs';
import { useGameStore } from '../../store/useGameStore';
import type { NotebookEntry, NounGender, WordMastery } from '../../types/game';

type DrillFilter = 'due' | 'mixed' | 'artikel' | 'hoer';
type CardKind = 'artikel' | 'hoer' | 'recall';

interface QuizCard {
  entry: NotebookEntry;
  kind: CardKind;
  nounBare: string;
  options: string[];
}

interface ReviewResult {
  entry: NotebookEntry;
  correct: boolean;
  newlyMastered: boolean;
}

const STARTER_IDS = [
  'der_koffer',
  'die_fahrkarte',
  'das_gleis',
  'die_ruhezeit',
  'das_broetchen',
  'die_barzahlung',
  'entwerten',
  'haette',
];

const ARTICLE_BUTTONS: Array<{
  article: 'der' | 'die' | 'das';
  label: string;
  idle: string;
  active: string;
}> = [
  {
    article: 'der',
    label: 'der',
    idle: 'border-[#7db4e8]/30 bg-[#7db4e8]/8 text-[#8ec0f0] hover:border-[#7db4e8]/65 hover:bg-[#7db4e8]/16',
    active: 'border-[#7db4e8] bg-[#7db4e8] text-[#110f0d]',
  },
  {
    article: 'die',
    label: 'die',
    idle: 'border-[#e88c7d]/30 bg-[#e88c7d]/8 text-[#f0a092] hover:border-[#e88c7d]/65 hover:bg-[#e88c7d]/16',
    active: 'border-[#e88c7d] bg-[#e88c7d] text-[#110f0d]',
  },
  {
    article: 'das',
    label: 'das',
    idle: 'border-[#7bc99f]/30 bg-[#7bc99f]/8 text-[#8fd8b0] hover:border-[#7bc99f]/65 hover:bg-[#7bc99f]/16',
    active: 'border-[#7bc99f] bg-[#7bc99f] text-[#110f0d]',
  },
];

function stripArticle(german: string): string {
  return german.replace(/^(der|die|das)\s+/i, '').trim();
}

function isSingularGender(gender: NounGender): gender is 'der' | 'die' | 'das' {
  return gender === 'der' || gender === 'die' || gender === 'das';
}

function buildStarterDeck(): NotebookEntry[] {
  const entries: NotebookEntry[] = [];
  for (const id of STARTER_IDS) {
    const lex = DICTIONARY.find((d) => d.id === id);
    if (!lex) continue;
    entries.push({
      id: lex.id,
      german: lex.gender ? `${lex.gender} ${lex.lemma}` : lex.lemma,
      english: lex.english,
      gender: lex.gender,
      note: lex.note ?? lex.breakdown,
      episode: 1,
      sceneTitle: 'Freiburg A1',
    });
  }
  return entries;
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickDistractors(target: NotebookEntry, pool: NotebookEntry[]): string[] {
  const seen = new Set<string>([target.english.toLowerCase()]);
  const candidates: string[] = [];

  for (const item of shuffle(pool)) {
    if (candidates.length >= 3) break;
    const key = item.english.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      candidates.push(item.english);
    }
  }

  if (candidates.length < 3) {
    for (const lex of shuffle(DICTIONARY)) {
      if (candidates.length >= 3) break;
      const key = lex.english.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        candidates.push(lex.english);
      }
    }
  }

  return shuffle([target.english, ...candidates.slice(0, 3)]);
}

function buildSprintDeck(
  sourcePool: NotebookEntry[],
  wordMastery: Record<string, WordMastery>,
  mode: DrillFilter
): QuizCard[] {
  const now = Date.now();
  const filtered =
    mode === 'artikel'
      ? sourcePool.filter((e) => isSingularGender(e.gender))
      : mode === 'due'
      ? sourcePool.filter((e) => isCardDue(wordMastery[e.id], now))
      : sourcePool;

  const activePool = filtered.length > 0 ? filtered : sourcePool;

  // True Spaced Repetition priority:
  // 0 = Flagged in-episode mistake / missed card
  // 1 = Due today (nextReviewAt <= now or brand new)
  // 2 = Lowest SRS box
  // 3 = Oldest reviewed
  const ranked = [...activePool].sort((a, b) => {
    const ma = wordMastery[a.id];
    const mb = wordMastery[b.id];
    const tierA = ma?.flaggedMistake
      ? 0
      : isCardDue(ma, now)
      ? 1
      : 2 + getMasteryBox(ma);
    const tierB = mb?.flaggedMistake
      ? 0
      : isCardDue(mb, now)
      ? 1
      : 2 + getMasteryBox(mb);
    if (tierA !== tierB) return tierA - tierB;
    return (ma?.lastReviewed ?? 0) - (mb?.lastReviewed ?? 0);
  });

  // Keep flagged mistakes pinned at top, lightly shuffle remaining due candidates
  const pinnedMistakes = ranked.filter((e) => wordMastery[e.id]?.flaggedMistake).slice(0, 3);
  const pinnedIds = new Set(pinnedMistakes.map((e) => e.id));
  const restCandidates = shuffle(
    ranked.filter((e) => !pinnedIds.has(e.id)).slice(0, 10)
  );
  const topSlice = [...pinnedMistakes, ...restCandidates].slice(0, 6);

  return topSlice.map((entry, idx) => {
    let kind: CardKind;
    if (entry.kind === 'upgrade') {
      kind = 'recall';
    } else if (mode === 'artikel') {
      kind = 'artikel';
    } else if (mode === 'hoer') {
      kind = 'hoer';
    } else if (isSingularGender(entry.gender) && idx % 3 === 0) {
      kind = 'artikel';
    } else if (idx % 3 === 1) {
      kind = 'hoer';
    } else {
      kind = 'recall';
    }

    return {
      entry,
      kind,
      nounBare: stripArticle(entry.german),
      options: kind === 'hoer' ? pickDistractors(entry, sourcePool) : [],
    };
  });
}

interface NotizbuchQuizProps {
  onBackToEntries: () => void;
}

export function NotizbuchQuiz({ onBackToEntries }: NotizbuchQuizProps) {
  const { notizbuch, wordMastery, recordWordReview } = useGameStore();
  const srsStats = useMemo(
    () => getSrsDeckStats(notizbuch, wordMastery),
    [notizbuch, wordMastery]
  );
  const [drillMode, setDrillMode] = useState<DrillFilter>(() =>
    srsStats.dueCount > 0 ? 'due' : 'mixed'
  );
  const [roundSeed, setRoundSeed] = useState<number>(0);
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [answered, setAnswered] = useState<{
    correct: boolean;
    chosen?: string;
    nextBox: number;
  } | null>(null);
  const [recallRevealed, setRecallRevealed] = useState<boolean>(false);
  const [results, setResults] = useState<ReviewResult[]>([]);
  const [speechState, setSpeechState] = useState<SpeechState>(() => pronouncer.getState());

  useEffect(() => {
    return pronouncer.subscribe(setSpeechState);
  }, []);

  const usingStarterDeck = notizbuch.length < 4;
  const sourcePool = useMemo(() => {
    if (!usingStarterDeck) return notizbuch;
    const starter = buildStarterDeck();
    const ids = new Set(notizbuch.map((n) => n.id));
    return [...notizbuch, ...starter.filter((s) => !ids.has(s.id))];
  }, [notizbuch, usingStarterDeck]);

  const deck = useMemo(
    () => buildSprintDeck(sourcePool, wordMastery, drillMode),
    // Intentionally snapshot the deck per roundSeed/drillMode so answering mid-round never re-sorts cards!
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [drillMode, roundSeed, sourcePool.length]
  );

  const currentCard = deck[cardIndex];
  const isFinished = deck.length > 0 && cardIndex >= deck.length;

  // Auto-play audio on Hör-Quiz cards so the learner truly hears first!
  useEffect(() => {
    if (!currentCard || currentCard.kind !== 'hoer' || answered) return;
    if (!pronouncer.isSupported()) return;
    const timer = window.setTimeout(() => {
      pronouncer.speakGerman(currentCard.entry.german, { slow: false });
    }, 180);
    return () => window.clearTimeout(timer);
  }, [currentCard, answered]);

  const startFreshRound = useCallback((nextMode?: DrillFilter) => {
    pronouncer.stop();
    if (nextMode) setDrillMode(nextMode);
    setCardIndex(0);
    setAnswered(null);
    setRecallRevealed(false);
    setResults([]);
    setRoundSeed((s) => s + 1);
  }, []);

  const submitAnswer = (correct: boolean, chosen?: string) => {
    if (!currentCard || answered) return;
    const prevMastery = wordMastery[currentCard.entry.id];
    const prevBox = getMasteryBox(prevMastery);
    const nextBox = correct ? Math.min(5, prevBox + 1) : 0;
    const newlyMastered = correct && prevBox < 2 && nextBox >= 2;

    recordWordReview(currentCard.entry.id, correct);
    setAnswered({ correct, chosen, nextBox });
    setResults((prev) => [...prev, { entry: currentCard.entry, correct, newlyMastered }]);

    if (correct) {
      soundEngine.playKulturUp();
    } else {
      soundEngine.playKulturDown();
    }

    // On Artikel-Blitz, immediately speak the full gendered noun so article + noun lock in together
    if (currentCard.kind === 'artikel' && pronouncer.isSupported()) {
      pronouncer.speakGerman(currentCard.entry.german, { slow: false });
    }
  };

  const handleNextCard = () => {
    pronouncer.stop();
    setAnswered(null);
    setRecallRevealed(false);
    setCardIndex((i) => i + 1);
  };

  const totalGenderedNouns = sourcePool.filter((e) => isSingularGender(e.gender)).length;

  return (
    <div className="flex flex-1 flex-col overflow-y-auto px-6 py-4">
      {/* Mode Selector Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#f5efe3]/8">
        <div className="flex flex-wrap gap-1.5">
          {[
            {
              id: 'due' as const,
              label: `Fällig (${srsStats.dueCount})`,
              disabled: false,
            },
            { id: 'mixed' as const, label: 'Alle' },
            {
              id: 'artikel' as const,
              label: 'der · die · das',
              disabled: totalGenderedNouns === 0,
            },
            { id: 'hoer' as const, label: 'Hör-Quiz' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              disabled={tab.disabled}
              onClick={() => startFreshRound(tab.id)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                drillMode === tab.id
                  ? 'bg-[#f5efe3] text-[#110f0d]'
                  : tab.disabled
                  ? 'border border-[#f5efe3]/8 text-[#5c5347] cursor-not-allowed'
                  : 'border border-[#f5efe3]/12 text-[#c8bca8] hover:text-[#f5efe3] cursor-pointer'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {usingStarterDeck && (
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#d4a353]">
            Starter-Deck
          </span>
        )}
      </div>

      {/* Empty Guard */}
      {deck.length === 0 ? (
        <div className="my-auto py-12 text-center">
          <p className="font-editorial italic text-sm text-[#9c907f]">
            Noch keine passenden Wörter in diesem Modus.
          </p>
        </div>
      ) : isFinished ? (
        /* Sprint Completion Scorecard */
        <div className="my-auto py-6 space-y-5">
          {(() => {
            const correctCount = results.filter((r) => r.correct).length;
            const masteredCount = results.filter((r) => r.newlyMastered).length;
            const missed = results.filter((r) => !r.correct);
            const pct = Math.round((correctCount / Math.max(1, results.length)) * 100);

            return (
              <>
                <div className="rounded-2xl border border-[#d4a353]/30 bg-[#1b1713] p-5 text-center">
                  <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#d4a353]/16 border border-[#d4a353]/40 text-[#e6c589]">
                    <Award className="w-5 h-5" strokeWidth={1.7} />
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#d4a353]">
                    Training abgeschlossen
                  </p>
                  <h3 className="mt-1 font-editorial text-2xl font-medium text-[#f5efe3]">
                    {correctCount} / {results.length} richtig ({pct}%)
                  </h3>
                  <p className="mt-1.5 text-xs text-[#c8bca8]">
                    {masteredCount > 0
                      ? `${masteredCount} ${masteredCount === 1 ? 'Wort neu gemeistert!' : 'Wörter neu gemeistert!'}`
                      : pct === 100
                      ? 'Stark! Dein Freiburg-Wortschatz sitzt richtig gut.'
                      : 'Jede Wiederholung verankert die Wörter im Langzeitgedächtnis.'}
                  </p>
                </div>

                {missed.length > 0 && (
                  <div className="rounded-xl border border-[#f5efe3]/10 bg-[#191512] p-4 space-y-2.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#e88c7d]">
                      Kurz noch einmal anschauen
                    </p>
                    {missed.map((item) => (
                      <div
                        key={item.entry.id}
                        className="flex items-center justify-between gap-3 border-t border-[#f5efe3]/8 pt-2 first:border-t-0 first:pt-0"
                      >
                        <div className="min-w-0">
                          <p className="font-editorial text-sm font-medium text-[#f5efe3]">
                            {item.entry.german}
                          </p>
                          <p className="text-xs text-[#9c907f] truncate">{item.entry.english}</p>
                        </div>
                        {pronouncer.isSupported() && (
                          <button
                            type="button"
                            onClick={() => pronouncer.toggleSpeakGerman(item.entry.german)}
                            className="shrink-0 rounded-full p-1.5 text-[#c8bca8] hover:bg-white/10 hover:text-[#e6c589] cursor-pointer"
                            title="Anhören"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => startFreshRound()}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f5efe3] hover:bg-[#e6c589] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#110f0d] transition cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" strokeWidth={2} />
                    Neue 6-Karten-Runde
                  </button>
                  <button
                    type="button"
                    onClick={onBackToEntries}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#f5efe3]/15 hover:border-[#f5efe3]/30 px-5 py-2 text-xs font-medium text-[#c8bca8] hover:text-[#f5efe3] transition cursor-pointer"
                  >
                    Zurück zum Notizbuch
                  </button>
                </div>
              </>
            );
          })()}
        </div>
      ) : (
        /* Active Recall Card */
        <div className="flex flex-1 flex-col pt-4">
          {/* Progress Header */}
          <div className="flex items-center justify-between gap-3 mb-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9c907f]">
              Karte {cardIndex + 1} / {deck.length}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d4a353]">
              {currentCard.kind === 'artikel'
                ? 'Artikel-Blitz'
                : currentCard.kind === 'hoer'
                ? 'Hör-Quiz'
                : 'Aktiver Abruf'}
            </span>
          </div>
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10 mb-5">
            <div
              className="h-full rounded-full bg-[#d4a353] transition-all duration-300"
              style={{ width: `${((cardIndex + (answered ? 1 : 0)) / deck.length) * 100}%` }}
            />
          </div>

          {/* Card Surface */}
          <div className="rounded-2xl border border-[#e6c589]/22 bg-[#1b1713] p-5 shadow-lg">
            {/* ---- MODE 1: ARTIKEL-BLITZ (der / die / das) ---- */}
            {currentCard.kind === 'artikel' && (
              <div className="space-y-4">
                <div className="text-center py-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9c907f]">
                    Welcher Artikel passt?
                  </p>
                  <div className="mt-3 flex items-baseline justify-center gap-2.5">
                    <span
                      className={`inline-block min-w-[48px] rounded-lg border px-2.5 py-0.5 font-mono text-base font-semibold ${
                        answered
                          ? currentCard.entry.gender === 'der'
                            ? 'border-[#7db4e8]/60 bg-[#7db4e8]/18 text-[#8ec0f0]'
                            : currentCard.entry.gender === 'die'
                            ? 'border-[#e88c7d]/60 bg-[#e88c7d]/18 text-[#f0a092]'
                            : 'border-[#7bc99f]/60 bg-[#7bc99f]/18 text-[#8fd8b0]'
                          : 'border-dashed border-[#d4a353]/45 text-[#d4a353]'
                      }`}
                    >
                      {answered ? currentCard.entry.gender : '___'}
                    </span>
                    <span className="font-editorial text-2xl font-medium text-[#f5efe3]">
                      {currentCard.nounBare}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#c8bca8]">{currentCard.entry.english}</p>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {ARTICLE_BUTTONS.map((btn) => {
                    const isCorrectArticle = currentCard.entry.gender === btn.article;
                    const isChosen = answered?.chosen === btn.article;
                    let stateClass = btn.idle;
                    if (answered) {
                      if (isCorrectArticle) stateClass = btn.active;
                      else if (isChosen)
                        stateClass =
                          'border-[#e88c7d]/70 bg-[#e88c7d]/20 text-[#f7cbc3] line-through';
                      else stateClass = 'border-[#f5efe3]/8 bg-white/3 text-[#7d7263] opacity-55';
                    }

                    return (
                      <button
                        key={btn.article}
                        type="button"
                        disabled={Boolean(answered)}
                        onClick={() => submitAnswer(isCorrectArticle, btn.article)}
                        className={`rounded-xl border py-3 font-mono text-sm font-semibold transition ${stateClass} ${
                          !answered ? 'cursor-pointer' : ''
                        }`}
                      >
                        {btn.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ---- MODE 2: HÖR-QUIZ (Audio-First Multiple Choice) ---- */}
            {currentCard.kind === 'hoer' && (() => {
              const speakingThis =
                speechState.isSpeaking &&
                speechState.activeText === currentCard.entry.german;

              return (
                <div className="space-y-4">
                  <div className="text-center py-2">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9c907f]">
                      Hör genau zu · Was bedeutet das?
                    </p>

                    <div className="mt-3 flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          pronouncer.toggleSpeakGerman(currentCard.entry.german, { slow: false })
                        }
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                          speakingThis && !speechState.slow
                            ? 'border-[#d4a353] bg-[#d4a353] text-[#110f0d]'
                            : 'border-[#d4a353]/45 bg-[#d4a353]/12 text-[#f5efe3] hover:bg-[#d4a353]/22'
                        }`}
                      >
                        <Headphones className="w-4 h-4" strokeWidth={1.8} />
                        Anhören (1×)
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          pronouncer.toggleSpeakGerman(currentCard.entry.german, { slow: true })
                        }
                        className={`rounded-full border px-3 py-2 font-mono text-[11px] font-medium transition cursor-pointer ${
                          speakingThis && speechState.slow
                            ? 'border-[#e6c589] bg-[#e6c589] text-[#110f0d]'
                            : 'border-[#f5efe3]/15 bg-white/5 text-[#c8bca8] hover:text-[#f5efe3]'
                        }`}
                      >
                        0.6×
                      </button>
                    </div>

                    {answered && (
                      <p className="mt-3 font-editorial text-xl font-medium text-[#e6c589]">
                        {currentCard.entry.german}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    {currentCard.options.map((opt) => {
                      const isCorrectOpt = opt === currentCard.entry.english;
                      const isChosen = answered?.chosen === opt;
                      let optClass =
                        'border-[#f5efe3]/12 bg-[#14110f] text-[#e6dccb] hover:border-[#d4a353]/55 hover:text-[#f5efe3] cursor-pointer';
                      if (answered) {
                        if (isCorrectOpt) {
                          optClass =
                            'border-[#7bc99f]/65 bg-[#7bc99f]/16 text-[#f5efe3]';
                        } else if (isChosen) {
                          optClass =
                            'border-[#e88c7d]/65 bg-[#e88c7d]/15 text-[#f7cbc3]';
                        } else {
                          optClass = 'border-[#f5efe3]/6 bg-[#14110f]/50 text-[#7d7263]';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={Boolean(answered)}
                          onClick={() => submitAnswer(isCorrectOpt, opt)}
                          className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm font-medium transition ${optClass}`}
                        >
                          <span>{opt}</span>
                          {answered && isCorrectOpt && (
                            <Check className="w-4 h-4 text-[#8fd8b0] shrink-0" />
                          )}
                          {answered && isChosen && !isCorrectOpt && (
                            <X className="w-4 h-4 text-[#f0a092] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            {/* ---- MODE 3: ACTIVE RECALL FLASHCARD ---- */}
            {currentCard.kind === 'recall' && (
              <div className="space-y-4">
                <div className="text-center py-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9c907f]">
                    Kennst du die Bedeutung?
                  </p>
                  <div className="mt-3 flex items-center justify-center gap-2">
                    <span className="font-editorial text-2xl font-medium text-[#f5efe3]">
                      {currentCard.entry.german}
                    </span>
                    {pronouncer.isSupported() && (
                      <button
                        type="button"
                        onClick={() => pronouncer.toggleSpeakGerman(currentCard.entry.german)}
                        className="rounded-full p-1.5 text-[#c8bca8] hover:bg-white/10 hover:text-[#e6c589] cursor-pointer"
                        title="Anhören"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-[#7d7263]">
                    Ep {String(currentCard.entry.episode).padStart(2, '0')} ·{' '}
                    {currentCard.entry.sceneTitle}
                    {currentCard.entry.kind === 'upgrade' ? ' · Fehler-Upgrade' : ''}
                  </p>
                </div>

                {!recallRevealed ? (
                  <button
                    type="button"
                    onClick={() => setRecallRevealed(true)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#d4a353]/40 bg-[#d4a353]/12 hover:bg-[#d4a353]/22 py-3 text-xs font-semibold text-[#f5efe3] transition cursor-pointer"
                  >
                    <Eye className="w-4 h-4 text-[#e6c589]" />
                    Antwort zeigen
                  </button>
                ) : (
                  <div className="space-y-3">
                    <div className="rounded-xl border border-[#f5efe3]/10 bg-[#14110f] px-4 py-3 text-center">
                      <p className="text-sm font-medium text-[#f5efe3]">
                        {currentCard.entry.english}
                      </p>
                      {currentCard.entry.note && (
                        <p className="mt-1.5 text-xs text-[#9c907f] leading-relaxed">
                          {currentCard.entry.note}
                        </p>
                      )}
                    </div>

                    {!answered && (
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => submitAnswer(false)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#e88c7d]/40 bg-[#e88c7d]/10 hover:bg-[#e88c7d]/20 py-2.5 text-xs font-semibold text-[#f0a092] transition cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                          Noch üben
                        </button>
                        <button
                          type="button"
                          onClick={() => submitAnswer(true)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#7bc99f]/45 bg-[#7bc99f]/15 hover:bg-[#7bc99f]/25 py-2.5 text-xs font-semibold text-[#8fd8b0] transition cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          Sitzt!
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Unified Post-Answer Feedback + Next Button */}
            {answered && (
              <div className="mt-4 border-t border-[#f5efe3]/10 pt-3.5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p
                      className={`text-xs font-semibold ${
                        answered.correct ? 'text-[#8fd8b0]' : 'text-[#f0a092]'
                      }`}
                    >
                      {answered.correct
                        ? 'Richtig! Weiter so.'
                        : `Richtige Antwort: ${currentCard.entry.german}`}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-[#d4a353]">
                      {formatNextIntervalAfterAnswer(answered.correct, answered.nextBox)}
                    </p>
                    {currentCard.kind !== 'recall' && currentCard.entry.note && (
                      <p className="mt-1 text-xs text-[#9c907f] leading-relaxed">
                        {currentCard.entry.note}
                      </p>
                    )}
                  </div>
                  {(wordMastery[currentCard.entry.id]?.streak ?? 0) >= 2 && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#7bc99f]/14 border border-[#7bc99f]/35 px-2 py-0.5 font-mono text-[10px] text-[#8fd8b0] shrink-0">
                      <Sparkles className="w-3 h-3" />
                      Gemeistert
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleNextCard}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f5efe3] hover:bg-[#e6c589] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#110f0d] transition cursor-pointer"
                >
                  {cardIndex + 1 < deck.length ? 'Nächste Karte' : 'Auswertung anzeigen'}
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
