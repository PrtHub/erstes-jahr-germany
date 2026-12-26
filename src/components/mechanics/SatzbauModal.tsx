import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  RotateCcw,
} from 'lucide-react';
import { lookupWord } from '../../data/dictionary';
import { soundEngine } from '../../engine/soundEngine';
import type { SatzbauChallenge } from '../../types/game';

interface SatzbauModalProps {
  challenge: SatzbauChallenge;
  onComplete: (usedFreezeTier: number) => void;
  onBack?: () => void;
}

interface PoolTile {
  id: string;
  text: string;
}

export function SatzbauModal({ challenge, onComplete, onBack }: SatzbauModalProps) {
  const initialPool = useMemo<PoolTile[]>(() => {
    const all = [...challenge.targetTokens, ...(challenge.distractorTokens ?? [])];
    return all
      .map((text, idx) => ({ id: `tile-${idx}`, text, sortKey: (idx * 7 + text.length * 3) % 19 }))
      .sort((a, b) => a.sortKey - b.sortKey)
      .map(({ id, text }) => ({ id, text }));
  }, [challenge]);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [solved, setSolved] = useState(false);
  const [freezeTier, setFreezeTier] = useState(0);
  const [showTileGlosses, setShowTileGlosses] = useState(false);

  const getTileGloss = (tileText: string): string | undefined => {
    const lower = tileText.trim().toLowerCase();
    if (lower === 'der') return 'the (masc.)';
    if (lower === 'die') return 'the (fem./pl.)';
    if (lower === 'das') return 'the (neut.)';
    const firstWord = tileText.split(/\s+/)[0];
    const hit = lookupWord(tileText) ?? lookupWord(firstWord);
    return hit?.english.split('(')[0].trim();
  };

  const selectedTiles = selectedIds
    .map((id) => initialPool.find((t) => t.id === id))
    .filter((t): t is PoolTile => Boolean(t));

  const remainingTiles = initialPool.filter((t) => !selectedIds.includes(t.id));

  const handleToggleAdd = (id: string) => {
    if (solved) return;
    soundEngine.playStep();
    setFeedback(null);
    setSelectedIds((prev) => [...prev, id]);
  };

  const handleRemove = (id: string) => {
    if (solved) return;
    soundEngine.playStep();
    setFeedback(null);
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  };

  const handleReset = () => {
    if (solved) return;
    setSelectedIds([]);
    setFeedback(null);
  };

  const handleCheck = () => {
    const attempt = selectedTiles.map((t) => t.text);
    const isCorrect = challenge.acceptedSolutions.some(
      (sol) => sol.length === attempt.length && sol.every((tok, idx) => tok === attempt[idx])
    );

    if (isCorrect) {
      setSolved(true);
      soundEngine.playSatzbauSuccess();
      setFeedback({
        ok: true,
        msg: 'Perfekt — natürliche deutsche Wortstellung.',
      });
    } else {
      soundEngine.playKulturDown();
      const hasDistractor = attempt.some((t) => challenge.distractorTokens?.includes(t));
      setFeedback({
        ok: false,
        msg: hasDistractor
          ? 'Fast — mindestens ein Wort passt grammatisch nicht (prüfe Verbform oder Artikel).'
          : 'Noch nicht ganz — prüfe die Verbposition (Position 1 bei Ja/Nein-Fragen, Position 2 im Aussagesatz).',
      });
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0c0a09]/82 p-4 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="surface-cinema w-full max-w-2xl overflow-hidden rounded-[22px]"
      >
        {/* Editorial Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f5efe3]/10 px-6 py-4.5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#d4a353]">
              Satzbau · Active German Production
            </p>
            <h2 className="mt-1 font-editorial text-lg font-medium text-[#f5efe3]">
              {challenge.contextDe}
            </h2>
          </div>

          {!solved && (
            <div className="flex items-center gap-1.5">
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/14 px-3 py-1 text-xs font-medium text-[#c8bca8] hover:text-[#f5efe3] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Zurück
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowTileGlosses((s) => !s)}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-medium transition cursor-pointer ${
                  showTileGlosses
                    ? 'border-[#d4a353]/60 bg-[#d4a353]/15 text-[#e6c589]'
                    : 'border-[#f5efe3]/14 text-[#c8bca8] hover:text-[#f5efe3]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" strokeWidth={1.7} />
                {showTileGlosses ? 'Hide Meanings' : 'Word Meanings'}
              </button>
              <button
                type="button"
                onClick={handleReset}
                title="Reset tiles"
                className="inline-flex items-center justify-center rounded-full border border-[#f5efe3]/14 p-1.5 text-[#c8bca8] hover:text-[#f5efe3] transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        <div className="p-6 space-y-5">
          <p className="text-sm sm:text-[15px] text-[#e6dccb] leading-relaxed">
            {challenge.promptEn}
          </p>

          {/* Letterpress Sentence Composition Tray */}
          <div className="min-h-[82px] rounded-2xl border border-dashed border-[#e6c589]/30 bg-[#110f0d]/85 p-4 flex flex-wrap items-center gap-2">
            {selectedTiles.length === 0 ? (
              <span className="font-editorial italic text-sm text-[#7d7263]">
                Klicke die Wörter unten in der richtigen Reihenfolge an…
              </span>
            ) : (
              selectedTiles.map((tile) => (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => handleRemove(tile.id)}
                  className={`rounded-xl px-3.5 py-2 text-sm font-semibold transition cursor-pointer ${
                    solved
                      ? 'border border-[#7bc99f]/50 bg-[#7bc99f]/15 text-[#b5e8cc]'
                      : 'border border-[#d4a353]/50 bg-[#f5efe3] text-[#110f0d] hover:bg-[#e88c7d]/90 hover:text-white'
                  }`}
                >
                  {tile.text}
                </button>
              ))
            )}
          </div>

          {/* Available Letterpress Word Pool */}
          {!solved && (
            <div className="flex flex-wrap gap-2">
              {remainingTiles.map((tile) => {
                const gloss = showTileGlosses ? getTileGloss(tile.text) : undefined;
                return (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => handleToggleAdd(tile.id)}
                    className="flex flex-col items-start rounded-xl border border-[#f5efe3]/15 bg-[#1e1a16] hover:border-[#d4a353]/65 hover:bg-[#26201b] px-3.5 py-2 text-left transition cursor-pointer"
                  >
                    <span className="text-sm font-medium text-[#f5efe3]">{tile.text}</span>
                    {gloss && (
                      <span className="text-[10px] text-[#d4a353] mt-0.5">{gloss}</span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Quiet Freeze Shield */}
          {!solved && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#f5efe3]/8 pt-3.5">
              <div className="flex items-center gap-2 text-xs text-[#c8bca8]">
                <Compass className="w-3.5 h-3.5 text-[#7db4e8] shrink-0" strokeWidth={1.7} />
                {freezeTier === 0 ? (
                  <span>Need a grammar nudge?</span>
                ) : (
                  <span className="text-[#d6e7f7]">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#8ec0f0] mr-1.5">
                      Tier {freezeTier}/3
                    </span>
                    {challenge.freezeHints[freezeTier - 1]}
                  </span>
                )}
              </div>
              {freezeTier < 3 && (
                <button
                  type="button"
                  onClick={() => setFreezeTier((t) => Math.min(3, t + 1))}
                  className="rounded-full border border-[#7db4e8]/35 bg-[#7db4e8]/10 hover:bg-[#7db4e8]/20 px-3 py-1 text-[11px] font-medium text-[#a5ccf0] transition cursor-pointer"
                >
                  {freezeTier === 0 ? 'Freeze Shield' : `Next Hint (${freezeTier + 1}/3)`}
                </button>
              )}
            </div>
          )}

          {/* Validation & Grammar Note */}
          {feedback && (
            <div
              className={`rounded-xl border-l-2 p-4 text-sm ${
                feedback.ok
                  ? 'border-l-[#7bc99f] bg-[#7bc99f]/10 text-[#d8f3e4]'
                  : 'border-l-[#e88c7d] bg-[#e88c7d]/10 text-[#f7cbc3]'
              }`}
            >
              <p className="font-semibold">{feedback.msg}</p>
              {feedback.ok && (
                <p className="mt-1.5 text-xs text-[#c8bca8] leading-relaxed">
                  {challenge.grammarTip}
                </p>
              )}
            </div>
          )}

          {/* Footer CTA */}
          <div className="flex justify-end pt-1">
            {!solved ? (
              <button
                type="button"
                onClick={handleCheck}
                disabled={selectedTiles.length === 0}
                className="inline-flex items-center gap-2 rounded-full bg-[#f5efe3] hover:bg-[#e6c589] disabled:opacity-35 px-5 py-2.5 text-xs font-semibold tracking-wide text-[#110f0d] transition cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                Satz prüfen
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onComplete(freezeTier)}
                className="inline-flex items-center gap-2 rounded-full bg-[#f5efe3] hover:bg-[#e6c589] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#110f0d] transition cursor-pointer"
              >
                Satz sprechen & weiter
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
