import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Check, GraduationCap, Mic, Volume2, X } from 'lucide-react';
import { pronouncer, type SpeechState } from '../../engine/pronouncer';
import {
  formatNextIntervalDe,
  getMasteryBox,
  getSrsDeckStats,
  isCardDue,
} from '../../engine/srs';
import { useGameStore } from '../../store/useGameStore';
import type { NounGender } from '../../types/game';
import { NotizbuchQuiz } from './NotizbuchQuiz';
import { NotizbuchShadowing } from './NotizbuchShadowing';

const GENDER_DOT: Record<Exclude<NounGender, null>, { dot: string; text: string }> = {
  der: { dot: 'bg-[#7db4e8]', text: 'text-[#8ec0f0]' },
  die: { dot: 'bg-[#e88c7d]', text: 'text-[#f0a092]' },
  das: { dot: 'bg-[#7bc99f]', text: 'text-[#8fd8b0]' },
  plural: { dot: 'bg-[#c4a0e8]', text: 'text-[#d2b4f2]' },
};

export function NotizbuchDrawer() {
  const {
    activeNotizbuchOpen,
    setNotizbuchOpen,
    notizbuchTab,
    setNotizbuchTab,
    notizbuch,
    wordMastery,
  } = useGameStore();
  const [filter, setFilter] = useState<'all' | 'due' | 'mistakes' | 'der' | 'die' | 'das' | 'other'>('all');
  const [speechState, setSpeechState] = useState<SpeechState>(() => pronouncer.getState());
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return pronouncer.subscribe(setSpeechState);
  }, []);

  useEffect(() => {
    if (activeNotizbuchOpen && listRef.current) {
      listRef.current.scrollTop = 0;
    }
  }, [activeNotizbuchOpen, filter, notizbuchTab]);

  const srsStats = useMemo(
    () => getSrsDeckStats(notizbuch, wordMastery),
    [notizbuch, wordMastery]
  );

  const filtered = notizbuch.filter((entry) => {
    if (filter === 'all') return true;
    if (filter === 'due') return isCardDue(wordMastery[entry.id]);
    if (filter === 'mistakes') {
      return Boolean(wordMastery[entry.id]?.flaggedMistake || entry.kind === 'upgrade');
    }
    if (filter === 'other') return entry.gender === null;
    return entry.gender === filter;
  });

  return (
    <AnimatePresence>
      {activeNotizbuchOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#0c0a09]/68 backdrop-blur-sm">
          <div className="flex-1" onClick={() => setNotizbuchOpen(false)} />

          {/* Moleskine / Leuchtturm1917 Pocket Notebook Drawer */}
          <motion.aside
            initial={{ x: 420, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 420, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full max-w-md flex-col border-l border-[#e6c589]/20 bg-[#151210] shadow-2xl"
          >
            {/* Editorial Notebook Header */}
            <div className="flex items-center justify-between border-b border-[#f5efe3]/10 px-6 py-4">
              <div className="flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-[#d4a353]" strokeWidth={1.6} />
                <div>
                  <h2 className="font-editorial text-xl font-medium text-[#f5efe3]">
                    Mein Notizbuch
                  </h2>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9c907f]">
                    {srsStats.total} Einträge · {srsStats.dueCount} fällig · {srsStats.masteredCount} gemeistert
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setNotizbuchOpen(false)}
                aria-label="Close notebook"
                className="rounded-full p-1.5 text-[#9c907f] hover:bg-white/10 hover:text-[#f5efe3] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 3-Tab Editorial Segmented Strip: Einträge · SRS Üben · Nachsprechen */}
            <div className="grid grid-cols-3 gap-1.5 border-b border-[#f5efe3]/8 bg-[#120f0d] px-5 py-2.5">
              <button
                type="button"
                onClick={() => setNotizbuchTab('entries')}
                className={`inline-flex items-center justify-center gap-1 rounded-full py-1.5 text-[11px] font-medium transition cursor-pointer ${
                  notizbuchTab === 'entries'
                    ? 'bg-[#f5efe3] text-[#110f0d] font-semibold'
                    : 'text-[#c8bca8] hover:text-[#f5efe3]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" strokeWidth={1.8} />
                Einträge
              </button>
              <button
                type="button"
                onClick={() => setNotizbuchTab('quiz')}
                className={`inline-flex items-center justify-center gap-1 rounded-full py-1.5 text-[11px] font-medium transition cursor-pointer ${
                  notizbuchTab === 'quiz'
                    ? 'bg-[#d4a353] text-[#110f0d] font-semibold'
                    : 'text-[#e6c589] hover:bg-[#d4a353]/12'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" strokeWidth={1.9} />
                SRS
                {srsStats.dueCount > 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.2 font-mono text-[9px] font-bold ${
                      notizbuchTab === 'quiz'
                        ? 'bg-[#110f0d]/20 text-[#110f0d]'
                        : 'bg-[#e88c7d]/25 text-[#f7cbc3]'
                    }`}
                  >
                    {srsStats.dueCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setNotizbuchTab('shadow')}
                className={`inline-flex items-center justify-center gap-1 rounded-full py-1.5 text-[11px] font-medium transition cursor-pointer ${
                  notizbuchTab === 'shadow'
                    ? 'bg-[#7bc99f] text-[#110f0d] font-semibold'
                    : 'text-[#8fd8b0] hover:bg-[#7bc99f]/12'
                }`}
              >
                <Mic className="w-3.5 h-3.5" strokeWidth={1.9} />
                Sprechen
              </button>
            </div>

            {notizbuchTab === 'quiz' ? (
              <NotizbuchQuiz onBackToEntries={() => setNotizbuchTab('entries')} />
            ) : notizbuchTab === 'shadow' ? (
              <NotizbuchShadowing />
            ) : (
              <>
                {/* Minimal Filter Tabs including SRS Due & Mistakes */}
                <div className="flex flex-wrap gap-1.5 border-b border-[#f5efe3]/8 px-6 py-3">
                  {[
                    { id: 'all' as const, label: 'Alle' },
                    { id: 'due' as const, label: `Fällig (${srsStats.dueCount})` },
                    ...(srsStats.mistakeCount > 0
                      ? [{ id: 'mistakes' as const, label: `Fehler (${srsStats.mistakeCount})` }]
                      : []),
                    { id: 'der' as const, label: 'der' },
                    { id: 'die' as const, label: 'die' },
                    { id: 'das' as const, label: 'das' },
                    { id: 'other' as const, label: 'Verben & Mehr' },
                  ].map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => setFilter(chip.id)}
                      className={`rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer ${
                        filter === chip.id
                          ? 'bg-[#f5efe3] text-[#110f0d]'
                          : 'border border-[#f5efe3]/10 text-[#c8bca8] hover:text-[#f5efe3]'
                      }`}
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>

                {/* Ruled Notebook Entries */}
                <div
                  ref={listRef}
                  className="flex-1 overflow-y-auto px-6 py-2 divide-y divide-[#f5efe3]/8"
                >
                  {filtered.length === 0 ? (
                    <p className="py-12 text-center font-editorial italic text-sm text-[#7d7263]">
                      Keine Einträge in diesem Filter. Tippe im Dialog auf ein deutsches Wort und
                      wähle „Merken“.
                    </p>
                  ) : (
                    filtered.map((item) => {
                      const g = item.gender ? GENDER_DOT[item.gender] : null;
                      const mastery = wordMastery[item.id];
                      const box = getMasteryBox(mastery);
                      const isDue = isCardDue(mastery);
                      const isMistake = Boolean(mastery?.flaggedMistake);
                      const isMastered = box >= 2 && !isMistake;
                      const srsLabel = formatNextIntervalDe(mastery);

                      return (
                        <div key={item.id} className="py-4">
                          <div className="flex items-baseline justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              {g && <span className={`h-2 w-2 rounded-full shrink-0 ${g.dot}`} />}
                              <span
                                className={`font-editorial text-base font-medium truncate ${
                                  g ? g.text : 'text-[#f5efe3]'
                                }`}
                              >
                                {item.german}
                              </span>
                              {pronouncer.isSupported() && (() => {
                                const speakingThis =
                                  speechState.isSpeaking &&
                                  speechState.activeText === item.german;
                                return (
                                  <button
                                    type="button"
                                    onClick={() => pronouncer.toggleSpeakGerman(item.german)}
                                    title={`„${item.german}“ anhören`}
                                    className={`inline-flex items-center justify-center rounded-full p-1 transition cursor-pointer shrink-0 ${
                                      speakingThis
                                        ? 'bg-[#d4a353]/20 text-[#e6c589]'
                                        : 'text-[#9c907f] hover:bg-white/10 hover:text-[#e6c589]'
                                    }`}
                                  >
                                    {speakingThis ? (
                                      <span className="inline-flex items-end gap-[1.5px] h-3 w-3 justify-center">
                                        <span className="animate-eq-1 w-[2px] h-full rounded-full bg-[#d4a353]" />
                                        <span className="animate-eq-2 w-[2px] h-full rounded-full bg-[#d4a353]" />
                                        <span className="animate-eq-3 w-[2px] h-full rounded-full bg-[#d4a353]" />
                                      </span>
                                    ) : (
                                      <Volume2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                                    )}
                                  </button>
                                );
                              })()}
                              {isMistake ? (
                                <span className="rounded-full bg-[#e88c7d]/16 border border-[#e88c7d]/35 px-1.5 py-0.5 font-mono text-[9px] text-[#f7cbc3] shrink-0">
                                  Fehler
                                </span>
                              ) : isMastered ? (
                                <span
                                  title={srsLabel}
                                  className="inline-flex items-center gap-0.5 rounded-full bg-[#7bc99f]/14 border border-[#7bc99f]/30 px-1.5 py-0.5 font-mono text-[9px] text-[#8fd8b0] shrink-0"
                                >
                                  <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                                  {srsLabel}
                                </span>
                              ) : isDue ? (
                                <span className="rounded-full bg-[#d4a353]/14 border border-[#d4a353]/30 px-1.5 py-0.5 font-mono text-[9px] text-[#e6c589] shrink-0">
                                  Fällig
                                </span>
                              ) : (
                                <span className="font-mono text-[9px] text-[#7d7263] shrink-0">
                                  {srsLabel}
                                </span>
                              )}
                            </div>
                            <span className="font-mono text-[10px] text-[#7d7263] shrink-0">
                              Ep {String(item.episode).padStart(2, '0')} · {item.sceneTitle}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-[#e6dccb]">{item.english}</p>
                          {item.note && (
                            <p className="mt-1 text-xs text-[#9c907f] leading-relaxed">
                              {item.note}
                            </p>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Quick Active-Recall & Shadowing Launch Footer */}
                <div className="border-t border-[#f5efe3]/10 bg-[#120f0d] px-6 py-3.5 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setNotizbuchTab('quiz')}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#d4a353]/45 bg-[#d4a353]/14 hover:bg-[#d4a353]/24 px-3 py-2 text-xs font-semibold text-[#e6c589] transition cursor-pointer"
                  >
                    <GraduationCap className="w-4 h-4" strokeWidth={1.8} />
                    SRS ({srsStats.dueCount} fällig)
                  </button>
                  <button
                    type="button"
                    onClick={() => setNotizbuchTab('shadow')}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#7bc99f]/45 bg-[#7bc99f]/14 hover:bg-[#7bc99f]/24 px-3 py-2 text-xs font-semibold text-[#8fd8b0] transition cursor-pointer"
                  >
                    <Mic className="w-4 h-4" strokeWidth={1.8} />
                    Nachsprechen
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
