import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Check, GraduationCap, Lock, Mic } from 'lucide-react';
import { SEASON_1_EPISODES } from '../data/episodes/ep01.meta';
import { EPISODE_REGISTRY } from '../data/episodes/registry';
import { getSrsDeckStats } from '../engine/srs';
import { useGameStore } from '../store/useGameStore';
import { MusicControl } from './stage/MusicControl';

interface TitleScreenProps {
  onPlayEpisode: (episodeNumber: number) => void;
  onResumeSaved?: () => void;
}

export function TitleScreen({ onPlayEpisode, onResumeSaved }: TitleScreenProps) {
  const {
    playerName,
    setPlayerName,
    completedEpisodes,
    notizbuch,
    wordMastery,
    activeEpisodeSave,
    setNotizbuchOpen,
  } = useGameStore();
  const [draftName, setDraftName] = useState(playerName);
  const srsStats = useMemo(
    () => getSrsDeckStats(notizbuch, wordMastery),
    [notizbuch, wordMastery]
  );

  const handleLaunch = (episodeNumber: number) => {
    setPlayerName(draftName);
    onPlayEpisode(episodeNumber);
  };

  const playableEpisodes = SEASON_1_EPISODES.filter((e) => e.playable);
  const upcomingEpisodes = SEASON_1_EPISODES.filter((e) => !e.playable);

  // Recommend next uncompleted playable episode for primary hero CTA
  const recommendedEp =
    playableEpisodes.find((e) => !completedEpisodes.includes(e.number)) ?? playableEpisodes[0];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#110f0d] text-[#f5efe3]">
      {/* Full-Bleed Cinema Hero Section */}
      <section className="relative min-h-[82vh] flex flex-col justify-between overflow-hidden">
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <img
            src="/assets/scenes/hbf_platform.jpg"
            alt="Freiburg Hauptbahnhof"
            className="animate-ken-burns h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#110f0d]/92 via-[#110f0d]/58 to-[#110f0d]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#110f0d] via-transparent to-[#110f0d]/72" />
        </div>

        {/* Editorial Top Masthead */}
        <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 sm:px-10 pt-8">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-7 bg-[#d4a353]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#e6c589]">
              Erstes Jahr · Saison I
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs text-[#e6dccb]">
            <span className="font-mono uppercase tracking-[0.16em] hidden md:inline drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
              Goethe A1 · Freiburg im Breisgau
            </span>
            {notizbuch.length > 0 && (
              <button
                type="button"
                onClick={() => setNotizbuchOpen(true, 'entries')}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#e6c589] hover:text-[#faf6ee] transition cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" strokeWidth={1.6} />
                {notizbuch.length} Wörter
              </button>
            )}
            <MusicControl themeId="title" showTrackLabel />
          </div>
        </header>

        {/* Left-Aligned A24 Cinema Title Composition */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10 pb-16 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#d4a353]">
              Interactive German Life Simulator
            </p>
            <h1 className="mt-3 font-editorial text-5xl sm:text-7xl font-medium tracking-[-0.02em] text-[#faf6ee] leading-[1.03]">
              Ankunft: <span className="italic font-normal text-[#f2d49b]">Freiburg</span>
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg text-[#e6dccb]/90 leading-relaxed font-normal">
              Two suitcases, €450, your first month in Germany — and a city that does not pause
              for textbook German. Tap every word, decode real signs, and live through your first
              thirty days in Freiburg.
            </p>

            {/* Minimalist Name Field + Warm Parchment Primary CTA */}
            <div className="mt-9 flex flex-col sm:flex-row sm:items-end gap-4">
              <label htmlFor="protagonist-name" className="block sm:w-56">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c8bca8]">
                  Protagonist Name
                </span>
                <input
                  id="protagonist-name"
                  name="protagonistName"
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  maxLength={24}
                  placeholder="Alex"
                  className="mt-1.5 w-full border-b border-[#f5efe3]/35 bg-transparent pb-2 pt-1 font-editorial text-lg text-[#faf6ee] placeholder-[#7d7263] focus:border-[#d4a353] focus:outline-none transition"
                />
              </label>

              <button
                type="button"
                onClick={() => handleLaunch(recommendedEp.number)}
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#f5efe3] hover:bg-[#e6c589] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#110f0d] shadow-[0_18px_45px_-10px_rgba(212,163,83,0.45)] transition cursor-pointer"
              >
                <span>
                  Episode {String(recommendedEp.number).padStart(2, '0')} starten: „
                  {recommendedEp.titleDe}“
                </span>
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </button>

              {activeEpisodeSave && onResumeSaved && (
                <button
                  type="button"
                  onClick={onResumeSaved}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d4a353]/55 bg-[#191511]/85 hover:bg-[#261f18] px-5 py-3.5 text-xs font-semibold tracking-wide text-[#e6c589] transition cursor-pointer"
                >
                  <span>
                    Ep {String(activeEpisodeSave.episodeNumber).padStart(2, '0')} fortsetzen (Tag{' '}
                    {activeEpisodeSave.day})
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                </button>
              )}
            </div>

            {/* Quiet Daily Training Strip: Direct SRS Active Recall & Shadowing Studio */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9c907f] mr-1">
                5-Minuten-Training:
              </span>
              <button
                type="button"
                onClick={() => setNotizbuchOpen(true, 'quiz')}
                className="surface-pill inline-flex items-center gap-2 rounded-full border border-[#d4a353]/40 hover:border-[#e6c589] px-3.5 py-1.5 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
              >
                <GraduationCap className="w-3.5 h-3.5 text-[#d4a353]" strokeWidth={1.8} />
                <span>SRS-Wortschatz</span>
                {srsStats.dueCount > 0 && (
                  <span className="rounded-full bg-[#e88c7d]/25 border border-[#e88c7d]/45 px-1.5 py-0.2 font-mono text-[10px] font-semibold text-[#f7cbc3]">
                    {srsStats.dueCount} fällig
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setNotizbuchOpen(true, 'shadow')}
                className="surface-pill inline-flex items-center gap-2 rounded-full border border-[#7bc99f]/35 hover:border-[#8fd8b0] px-3.5 py-1.5 text-xs font-medium text-[#e6dccb] hover:text-[#f5efe3] transition cursor-pointer"
              >
                <Mic className="w-3.5 h-3.5 text-[#8fd8b0]" strokeWidth={1.8} />
                <span>Nachsprechen (Shadowing)</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Season 1 Editorial Program Guide */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 py-14 border-t border-[#f5efe3]/10">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#d4a353]">
              Programm · Staffel I
            </p>
            <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-medium text-[#f5efe3]">
              Der erste Monat · Freiburg (30 Tage)
            </h2>
          </div>
          <span className="font-mono text-xs text-[#9c907f]">
            {completedEpisodes.length} / {SEASON_1_EPISODES.length} Episodes completed ·{' '}
            {playableEpisodes.length} playable
          </span>
        </div>

        {/* Playable Widescreen Cinema Cards (Episode 01 & Episode 02) */}
        <div className="space-y-5 mb-10">
          {playableEpisodes.map((ep) => {
            const isDone = completedEpisodes.includes(ep.number);
            const bundle = EPISODE_REGISTRY[ep.number];
            return (
              <div
                key={ep.number}
                onClick={() => handleLaunch(ep.number)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleLaunch(ep.number);
                }}
                className="group relative grid overflow-hidden rounded-[22px] border border-[#f5efe3]/14 bg-[#171411] hover:border-[#d4a353]/55 transition md:grid-cols-12 cursor-pointer"
              >
                <div className="relative md:col-span-5 h-56 md:h-auto overflow-hidden">
                  <img
                    src={bundle?.heroBackdropUrl ?? '/assets/scenes/hbf_tram_bridge.jpg'}
                    alt={ep.titleDe}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#171411]/80 hidden md:block" />
                  <span className="absolute left-4 top-4 rounded-full bg-[#110f0d]/80 backdrop-blur-md border border-[#f5efe3]/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#e6c589]">
                    {isDone ? 'Completed' : ep.number === 15 ? 'Season 1 Finale' : 'Playable'}
                  </span>
                </div>

                <div className="p-6 sm:p-8 md:col-span-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9c907f]">
                      <span className="text-[#d4a353]">
                        Episode {String(ep.number).padStart(2, '0')}
                      </span>
                      <span>·</span>
                      <span>Tag {ep.day}</span>
                      <span>·</span>
                      <span>{ep.setting}</span>
                    </div>

                    <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-medium text-[#faf6ee]">
                      „{ep.titleDe}“
                    </h3>
                    <p className="mt-2 text-sm text-[#c8bca8] leading-relaxed max-w-xl">
                      {ep.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#f5efe3]/8 pt-4">
                    <div className="flex flex-wrap gap-2">
                      {ep.grammarGoals.map((g) => (
                        <span
                          key={g}
                          className="font-mono text-[10px] tracking-wide text-[#c8bca8] rounded-full border border-[#f5efe3]/10 px-2.5 py-0.5"
                        >
                          {g}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e6c589] group-hover:text-[#f5efe3] transition">
                      {isDone ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#7bc99f]" />
                          Replay Episode {String(ep.number).padStart(2, '0')}
                        </>
                      ) : (
                        <>
                          Play Episode {String(ep.number).padStart(2, '0')}
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </>
                      )}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean Architectural Chapter Index for Upcoming Episodes 03–10 */}
        <div className="divide-y divide-[#f5efe3]/8 border-t border-b border-[#f5efe3]/8">
          {upcomingEpisodes.map((ep) => (
            <div
              key={ep.number}
              className="grid gap-3 py-5 sm:grid-cols-12 sm:items-center opacity-75"
            >
              <div className="sm:col-span-1 font-mono text-xs text-[#9c907f]">
                {String(ep.number).padStart(2, '0')}
              </div>

              <div className="sm:col-span-4">
                <h3 className="font-editorial text-lg font-medium text-[#e6dccb]">
                  „{ep.titleDe}“
                </h3>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9c907f] mt-0.5">
                  Tag {ep.day} · {ep.setting}
                </p>
              </div>

              <div className="sm:col-span-5 text-xs text-[#b3a796] leading-relaxed">
                {ep.description}
              </div>

              <div className="sm:col-span-2 flex sm:justify-end">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9c907f]">
                  <Lock className="w-3 h-3" strokeWidth={1.6} />
                  In Produktion
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
