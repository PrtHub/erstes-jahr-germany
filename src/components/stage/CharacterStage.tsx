import { motion, AnimatePresence } from 'framer-motion';
import { CHARACTERS } from '../../data/characters';
import type { CharacterMood } from '../../types/game';

interface CharacterStageProps {
  speakerId: string;
  mood: CharacterMood;
  hasChoices?: boolean;
}

const MOOD_META: Record<CharacterMood, { labelDe: string; dot: string }> = {
  neutral: { labelDe: 'Ruhig', dot: 'bg-[#c8bca8]' },
  warm: { labelDe: 'Herzlich', dot: 'bg-[#d4a353]' },
  friendly: { labelDe: 'Freundlich', dot: 'bg-[#7bc99f]' },
  confused: { labelDe: 'Überrascht', dot: 'bg-[#7db4e8]' },
  impatient: { labelDe: 'Ungeduldig', dot: 'bg-[#e6a45c]' },
  amused: { labelDe: 'Amüsiert', dot: 'bg-[#e6c589]' },
  stern: { labelDe: 'Streng', dot: 'bg-[#e88c7d]' },
};

export function CharacterStage({
  speakerId,
  mood,
  hasChoices = false,
}: CharacterStageProps) {
  const character = CHARACTERS[speakerId];

  const showCharacter = Boolean(
    character &&
      speakerId !== 'narrator' &&
      speakerId !== 'player' &&
      speakerId !== 'thought' &&
      speakerId !== 'pa'
  );
  const moodInfo = MOOD_META[mood] ?? MOOD_META.neutral;

  return (
    /* Decoupled from vertical flex flow so choices NEVER push DialogueBox below the viewport */
    <div
      className={`pointer-events-none fixed inset-x-0 z-10 flex justify-end px-4 sm:px-8 max-w-5xl mx-auto transition-all duration-300 ${
        hasChoices
          ? 'top-20 items-start'
          : 'bottom-[246px] sm:bottom-[264px] items-end'
      }`}
    >
      <AnimatePresence mode="wait">
        {showCharacter && character && (
          <motion.div
            key={`${character.id}-${mood}`}
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="animate-portrait-breathe relative"
          >
            {/* Gallery Lithograph Matte Portrait Frame */}
            <div className="rounded-[18px] bg-[#f4ebd9] p-[6px] shadow-[0_28px_65px_-12px_rgba(0,0,0,0.78)] ring-1 ring-[#1a1613]/40">
              <div
                className={`relative overflow-hidden rounded-[12px] bg-[#f4ebd9] transition-all duration-300 ${
                  hasChoices
                    ? 'h-40 w-30 sm:h-48 sm:w-36 lg:h-56 lg:w-42'
                    : 'h-48 w-36 sm:h-60 sm:w-44 lg:h-72 lg:w-54'
                }`}
              >
                {character.portraitUrl && (
                  <img
                    src={character.portraitUrl}
                    alt={character.name}
                    className="h-full w-full object-cover object-top"
                  />
                )}

                {/* Quiet Mood Pill in Top-Right so Full Character Names Never Truncate */}
                <span className="absolute top-2 right-2 inline-flex items-center gap-1.5 rounded-full bg-[#161310]/82 border border-[#f5efe3]/18 px-2 py-0.5 text-[10px] font-medium tracking-wide text-[#e6dccb] backdrop-blur-sm">
                  <span className={`h-1.5 w-1.5 rounded-full ${moodInfo.dot}`} />
                  {moodInfo.labelDe}
                </span>

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#161310]/94 via-[#161310]/55 to-transparent px-3 pb-2.5 pt-9">
                  <span className="block font-editorial text-xs sm:text-sm font-medium leading-tight text-[#f5efe3]">
                    {character.name}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
