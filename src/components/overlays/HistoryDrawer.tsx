import { AnimatePresence, motion } from 'framer-motion';
import { History, X } from 'lucide-react';
import { CHARACTERS } from '../../data/characters';
import { SCENES } from '../../data/scenes';
import { useGameStore } from '../../store/useGameStore';
import { InteractiveText } from '../dialogue/InteractiveText';

export function HistoryDrawer() {
  const { activeHistoryOpen, setHistoryOpen, beatHistory, playerName } = useGameStore();

  return (
    <AnimatePresence>
      {activeHistoryOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#0c0a09]/68 backdrop-blur-sm">
          <div className="flex-1" onClick={() => setHistoryOpen(false)} />
          <motion.aside
            initial={{ x: 420, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 420, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full max-w-md flex-col border-l border-[#f5efe3]/12 bg-[#151210] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#f5efe3]/10 px-6 py-5">
              <div className="flex items-center gap-3">
                <History className="w-5 h-5 text-[#d4a353]" strokeWidth={1.6} />
                <div>
                  <h2 className="font-editorial text-xl font-medium text-[#f5efe3]">
                    Verlauf · Drehbuch
                  </h2>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9c907f]">
                    Tap any previous German word to decode
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setHistoryOpen(false)}
                aria-label="Close history"
                className="rounded-full p-1.5 text-[#9c907f] hover:bg-white/10 hover:text-[#f5efe3] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-3 divide-y divide-[#f5efe3]/8">
              {beatHistory.length === 0 ? (
                <p className="py-12 text-center font-editorial italic text-sm text-[#7d7263]">
                  Noch keine Dialogzeilen im Verlauf.
                </p>
              ) : (
                beatHistory.map((beat) => {
                  const char = CHARACTERS[beat.speakerId] ?? CHARACTERS.narrator;
                  const scene = SCENES[beat.sceneId];
                  const isThought = beat.speakerId === 'thought' || beat.register === 'thought';
                  const name =
                    beat.speakerId === 'thought' || beat.speakerId === 'player'
                      ? `${playerName} · Gedanken`
                      : char.name;

                  return (
                    <div key={beat.id} className="py-4">
                      <div className="flex items-baseline justify-between mb-1.5">
                        <span className="font-editorial text-xs font-medium text-[#d4a353]">
                          {name}
                        </span>
                        <span className="font-mono text-[10px] text-[#7d7263]">
                          {scene?.title ?? 'Freiburg'}
                        </span>
                      </div>
                      <InteractiveText
                        text={beat.text}
                        sceneTitle={scene?.title ?? 'Freiburg'}
                        popoverPosition="inline"
                        enableLookup={!isThought}
                        className={`text-sm ${
                          isThought
                            ? 'font-editorial italic text-[#c8bca8]'
                            : 'text-[#f5efe3]'
                        }`}
                      />
                    </div>
                  );
                })
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
