import { useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  ChevronLeft,
  History,
  Smartphone,
} from 'lucide-react';
import type { MusicThemeId } from '../../engine/soundEngine';
import { getSrsDeckStats } from '../../engine/srs';
import { useGameStore } from '../../store/useGameStore';
import { MusicControl } from './MusicControl';

interface HudBarProps {
  themeId: MusicThemeId;
}

export function HudBar({ themeId }: HudBarProps) {
  const {
    currentEpisode,
    day,
    euros,
    kulturMeter,
    messages,
    notizbuch,
    wordMastery,
    settings,
    toasts,
    toggleSetting,
    setPhoneOpen,
    setNotizbuchOpen,
    setHistoryOpen,
    setScreen,
  } = useGameStore();

  const unreadCount = messages.filter((m) => m.unread).length;
  const srsStats = useMemo(
    () => getSrsDeckStats(notizbuch, wordMastery),
    [notizbuch, wordMastery]
  );

  return (
    <>
      {/* Whisper-quiet floating edge HUD — lets watercolor sky breathe edge-to-edge */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 px-4 sm:px-6 pt-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          {/* Left Cluster: Minimalist Film Telemetry */}
          <div className="pointer-events-auto surface-pill flex items-center gap-3 rounded-full px-3 py-1.5">
            <button
              type="button"
              onClick={() => setScreen('title')}
              title="Zurück zur Staffelübersicht"
              className="flex h-7 w-7 items-center justify-center rounded-full text-[#c8bca8] hover:bg-white/10 hover:text-[#f5efe3] transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
            </button>

            <div className="hidden md:flex items-center gap-2 pr-1">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#d4a353]">
                Ep {String(currentEpisode).padStart(2, '0')}
              </span>
              <span className="h-3 w-px bg-[#f5efe3]/15" />
              <span className="text-xs text-[#c8bca8]">Tag {day} / 30</span>
            </div>

            <span className="hidden md:block h-3.5 w-px bg-[#f5efe3]/15" />

            {/* Konto Balance */}
            <button
              type="button"
              onClick={() => setPhoneOpen(true)}
              title="Konto öffnen"
              className="font-mono tabular-nums text-xs font-medium text-[#f5efe3] hover:text-[#d4a353] transition cursor-pointer"
            >
              €{euros.toFixed(2)}
            </button>

            <span className="h-3.5 w-px bg-[#f5efe3]/15" />

            {/* Refined Kultur-Meter */}
            <div
              title="Kultur-Meter (German Social Etiquette)"
              className="flex items-center gap-2 pr-1.5"
            >
              <span className="hidden sm:inline text-[11px] uppercase tracking-[0.12em] text-[#c8bca8]">
                Kultur
              </span>
              <div className="h-[3px] w-10 sm:w-14 overflow-hidden rounded-full bg-white/12">
                <div
                  className="h-full rounded-full bg-[#d4a353] transition-all duration-500"
                  style={{ width: `${kulturMeter}%` }}
                />
              </div>
              <span className="font-mono tabular-nums text-[11px] font-medium text-[#e6c589]">
                {kulturMeter}
              </span>
            </div>
          </div>

          {/* Right Cluster: Segmented Study Toggles + Companion Drawers + Music */}
          <div className="pointer-events-auto flex items-center gap-2">
            <MusicControl themeId={themeId} />

            {/* Compact Study Assist Pill */}
            <div className="surface-pill hidden sm:flex items-center rounded-full p-1 gap-0.5">
              {[
                { key: 'showGenderColors' as const, label: 'der·die·das', title: 'Noun gender colors' },
                { key: 'showGrammarXray' as const, label: 'X-Ray', title: 'Grammar X-Ray (V2 & cases)' },
                { key: 'autoSpeakDialogue' as const, label: 'Voice', title: 'Auto-speak German character voices' },
                {
                  key: 'listeningFirst' as const,
                  label: 'Hören',
                  title: 'Listening-First Mode (Hörverstehen): hear German first, tap to reveal text',
                },
                { key: 'showEnglishSub' as const, label: 'EN', title: 'Subtle English subtitle' },
              ].map((item) => {
                const active = settings[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => toggleSetting(item.key)}
                    title={item.title}
                    className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wide transition cursor-pointer ${
                      active
                        ? 'bg-[#f5efe3]/12 text-[#f5efe3]'
                        : 'text-[#9c907f] hover:text-[#e6dccb]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition ${
                        active ? 'bg-[#d4a353]' : 'bg-white/15'
                      }`}
                    />
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Companion Tools Pill (Log, Notizbuch, DeutschPhone) */}
            <div className="surface-pill flex items-center rounded-full p-1 gap-0.5">
              <button
                type="button"
                onClick={() => setHistoryOpen(true)}
                title="Verlauf (Dialogue Log)"
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium text-[#c8bca8] hover:bg-white/10 hover:text-[#f5efe3] transition cursor-pointer"
              >
                <History className="w-3.5 h-3.5" strokeWidth={1.7} />
                <span className="hidden lg:inline">Log</span>
              </button>

              <button
                type="button"
                onClick={() => setNotizbuchOpen(true)}
                title={
                  srsStats.dueCount > 0
                    ? `Mein Notizbuch (${srsStats.dueCount} SRS-Karten heute fällig)`
                    : 'Mein Notizbuch'
                }
                className="relative inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium text-[#c8bca8] hover:bg-white/10 hover:text-[#f5efe3] transition cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#d4a353]" strokeWidth={1.7} />
                <span className="hidden md:inline">Notizbuch</span>
                <span className="font-mono text-[10px] text-[#e6c589]">{notizbuch.length}</span>
                {srsStats.dueCount > 0 && (
                  <span className="rounded-full bg-[#e88c7d]/24 border border-[#e88c7d]/45 px-1.5 py-0.2 font-mono text-[9px] font-semibold text-[#f7cbc3]">
                    {srsStats.dueCount} fällig
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setPhoneOpen(true)}
                title="DeutschPhone öffnen"
                className="relative inline-flex items-center gap-1.5 rounded-full bg-[#d4a353]/16 hover:bg-[#d4a353]/26 px-3 py-1 text-xs font-semibold text-[#f5efe3] transition cursor-pointer"
              >
                <Smartphone className="w-3.5 h-3.5 text-[#e6c589]" strokeWidth={1.75} />
                <span className="hidden sm:inline">Phone</span>
                {unreadCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#c94a3c] font-mono text-[10px] font-semibold text-white ring-2 ring-[#110f0d]">
                    {unreadCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Editorial Floating Toast Captions */}
      <div className="pointer-events-none fixed right-5 top-18 z-40 flex flex-col items-end gap-2">
        <AnimatePresence>
          {toasts.map((toast) => {
            const accent =
              toast.kind === 'kultur_up'
                ? 'border-l-[#7bc99f]'
                : toast.kind === 'kultur_down'
                ? 'border-l-[#e88c7d]'
                : toast.kind === 'phone'
                ? 'border-l-[#7db4e8]'
                : 'border-l-[#d4a353]';

            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: -8, x: 12 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.25 }}
                className={`surface-pill rounded-lg border-l-2 ${accent} px-3.5 py-2 text-xs font-medium text-[#f5efe3]`}
              >
                {toast.text}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </>
  );
}
