import { motion } from 'framer-motion';
import { ArrowRight, Award, Check, ChevronLeft, RotateCcw } from 'lucide-react';
import { EPISODE_REGISTRY, getEpisodeBundle } from '../../data/episodes/registry';
import { useGameStore } from '../../store/useGameStore';

interface EpisodeAutopsyProps {
  onReplay: () => void;
  onPlayNextEpisode?: (nextEpisode: number) => void;
}

export function EpisodeAutopsy({ onReplay, onPlayNextEpisode }: EpisodeAutopsyProps) {
  const { currentEpisode, completedEpisodes, euros, kulturMeter, notizbuch, upgrades, setScreen } =
    useGameStore();
  const bundle = getEpisodeBundle(currentEpisode);
  const nextBundle = EPISODE_REGISTRY[currentEpisode + 1];
  const isSeasonFinale = currentEpisode === 15;
  const spent = Math.max(0, Number((bundle.startingEuros - euros).toFixed(2)));

  const kulturRank =
    kulturMeter >= 75
      ? 'Freiburg-Profi'
      : kulturMeter >= 58
      ? 'Höflicher Neustart'
      : 'Echter Überlebenskampf';

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#110f0d] px-4 py-12 flex items-center justify-center">
      {/* Episode Watercolor Backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <img
          src={bundle.autopsyBackdropUrl}
          alt={bundle.meta.titleDe}
          className="h-full w-full object-cover opacity-22"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#110f0d]/70 via-[#110f0d]/88 to-[#110f0d]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="surface-cinema relative z-10 w-full max-w-3xl rounded-[26px] p-7 sm:p-10"
      >
        {/* Editorial Dossier Masthead */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#f5efe3]/10 pb-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d4a353]">
              Episode {String(bundle.number).padStart(2, '0')} · Auswertung · Tag {bundle.meta.day}{' '}
              / 30
            </p>
            <h1 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-[#f5efe3]">
              „{bundle.meta.titleDe}“
            </h1>
            <p className="mt-1.5 text-sm text-[#c8bca8]">{bundle.nextEpisodeTeaser}</p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a353]/40 bg-[#d4a353]/12 px-4 py-1.5">
            <Award className="w-4 h-4 text-[#d4a353]" strokeWidth={1.7} />
            <span className="font-editorial text-sm font-medium text-[#f5efe3]">{kulturRank}</span>
          </div>
        </div>

        {/* Architectural Ledger Stats */}
        <div className="mt-6 grid grid-cols-3 divide-x divide-[#f5efe3]/10 rounded-2xl border border-[#f5efe3]/10 bg-[#14110f]/90 py-5">
          <div className="px-4 sm:px-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9c907f]">
              Konto
            </p>
            <p className="mt-1.5 font-mono tabular-nums text-xl sm:text-2xl font-medium text-[#f5efe3]">
              €{euros.toFixed(2)}
            </p>
            <p className="mt-0.5 text-[11px] text-[#7d7263]">Spent €{spent.toFixed(2)}</p>
          </div>

          <div className="px-4 sm:px-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9c907f]">
              Kultur-Meter
            </p>
            <p className="mt-1.5 font-mono tabular-nums text-xl sm:text-2xl font-medium text-[#e6c589]">
              {kulturMeter}
              <span className="text-sm text-[#7d7263]">/100</span>
            </p>
            <p className="mt-0.5 text-[11px] text-[#7d7263]">Sie / du & rules</p>
          </div>

          <div className="px-4 sm:px-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9c907f]">
              Notizbuch
            </p>
            <p className="mt-1.5 font-mono tabular-nums text-xl sm:text-2xl font-medium text-[#8ec0f0]">
              {notizbuch.length}
            </p>
            <p className="mt-0.5 text-[11px] text-[#7d7263]">A1 words logged</p>
          </div>
        </div>

        {/* Phrasing & Culture Notes */}
        <div className="mt-7">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#d4a353]">
            Phrasing & Culture Upgrades
          </h2>

          {upgrades.length === 0 ? (
            <div className="mt-3 rounded-xl border-l-2 border-l-[#7bc99f] bg-[#7bc99f]/8 p-4 text-sm text-[#e6dccb] leading-relaxed">
              <strong className="font-editorial text-base font-medium text-[#f5efe3] block mb-1">
                Makellos — Flawless Episode {String(bundle.number).padStart(2, '0')}!
              </strong>
              You handled every German cultural rule, formal <em>Sie</em> / casual <em>du</em>{' '}
              register, and real-world document like a local. Replay anytime to test alternate
              branches!
            </div>
          ) : (
            <div className="mt-3 space-y-2.5">
              {upgrades.map((u) => (
                <div
                  key={u.id}
                  className="rounded-xl border border-[#f5efe3]/10 bg-[#161310] p-4"
                >
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="text-[#e88c7d] line-through">{u.whatYouSaid}</span>
                    <span className="text-[#7d7263]">→</span>
                    <span className="font-semibold text-[#8fd8b0]">{u.localWay}</span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#c8bca8] leading-relaxed">{u.explanation}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Goethe A1 Skills */}
        <div className="mt-7">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9c907f]">
            Goethe A1 Skills Practiced
          </h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {bundle.meta.a1Skills.map((skill) => (
              <div
                key={skill}
                className="flex items-start gap-2.5 rounded-xl border border-[#f5efe3]/8 bg-[#14110f]/80 p-3 text-xs text-[#e6dccb]"
              >
                <Check className="w-3.5 h-3.5 text-[#7bc99f] shrink-0 mt-0.5" strokeWidth={2.2} />
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#f5efe3]/10 pt-6">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setScreen('title')}
              className="inline-flex items-center gap-2 rounded-full border border-[#f5efe3]/16 px-4 py-2 text-xs font-medium text-[#e6dccb] hover:border-[#f5efe3]/35 hover:text-white transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              Staffelübersicht
            </button>

            <button
              type="button"
              onClick={onReplay}
              className="inline-flex items-center gap-2 rounded-full border border-[#f5efe3]/16 px-4 py-2 text-xs font-medium text-[#e6dccb] hover:border-[#d4a353]/50 hover:text-[#e6c589] transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Wiederholen
            </button>
          </div>

          {nextBundle && onPlayNextEpisode ? (
            <button
              type="button"
              onClick={() => onPlayNextEpisode(nextBundle.number)}
              className="inline-flex items-center gap-2 rounded-full bg-[#f5efe3] hover:bg-[#e6c589] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#110f0d] transition cursor-pointer"
            >
              Weiter zu Episode {String(nextBundle.number).padStart(2, '0')}: „
              {nextBundle.meta.titleDe}“
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
            </button>
          ) : isSeasonFinale ? (
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a353]/50 bg-[#d4a353]/15 px-5 py-2.5 text-xs font-semibold tracking-wide text-[#f5efe3]">
              <Award className="w-4 h-4 text-[#e6c589]" strokeWidth={1.9} />
              Staffel 1 abgeschlossen · Goethe A1 ({completedEpisodes.length}/15 Ep.) · Staffel 2: Leipzig A2
            </div>
          ) : null}
        </div>
      </motion.div>
    </div>
  );
}
