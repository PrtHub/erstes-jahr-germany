import { useEffect, useRef, useState } from 'react';
import { BookPlus, Check, Layers, Play, Square, X } from 'lucide-react';
import { pronouncer, type SpeechState } from '../../engine/pronouncer';
import { soundEngine } from '../../engine/soundEngine';
import { tokenizeGermanText, type TextToken } from '../../engine/tokenizer';
import { useGameStore } from '../../store/useGameStore';
import type { LexiconEntry, NounGender, XrayRule } from '../../types/game';

interface InteractiveTextProps {
  text: string;
  xrayRules?: XrayRule[];
  sceneTitle?: string;
  className?: string;
  popoverPosition?: 'above' | 'inline';
  enableLookup?: boolean;
  disableGenderColors?: boolean;
  /** Optional external handler so narrow grid props can render one clean full-width decode tray */
  onWordSelect?: (entry: LexiconEntry) => void;
  activeExternalWordId?: string | null;
}

const GENDER_TEXT_CLASSES: Record<Exclude<NounGender, null>, string> = {
  der: 'text-[#8ec0f0] decoration-[#7db4e8]/55',
  die: 'text-[#f0a092] decoration-[#e88c7d]/55',
  das: 'text-[#8fd8b0] decoration-[#7bc99f]/55',
  plural: 'text-[#d2b4f2] decoration-[#c4a0e8]/55',
};

export const GENDER_BADGE_CLASSES: Record<Exclude<NounGender, null>, string> = {
  der: 'bg-[#7db4e8]/12 text-[#8ec0f0] border-[#7db4e8]/35',
  die: 'bg-[#e88c7d]/12 text-[#f0a092] border-[#e88c7d]/35',
  das: 'bg-[#7bc99f]/12 text-[#8fd8b0] border-[#7bc99f]/35',
  plural: 'bg-[#c4a0e8]/12 text-[#d2b4f2] border-[#c4a0e8]/35',
};

const XRAY_RING_CLASSES: Record<XrayRule['role'], string> = {
  v2: 'bg-[#d4a353]/18 ring-1 ring-[#d4a353]/55 text-[#f5e3ba] px-1 rounded',
  v1: 'bg-[#d4a353]/22 ring-1 ring-[#e6c589]/65 text-[#f5efe3] px-1 rounded',
  sep: 'bg-[#c4a0e8]/18 ring-1 ring-[#c4a0e8]/55 text-[#e8d5fa] px-1 rounded',
  end: 'bg-[#e88c7d]/18 ring-1 ring-[#e88c7d]/55 text-[#f7c8c0] px-1 rounded',
  acc: 'border-b-2 border-[#7db4e8] pb-0.5',
  nom: 'border-b-2 border-[#7bc99f] pb-0.5',
};

/** Reusable Pocket Dictionary Card used by both floating dialogue popovers and PropInspector's full-width tray */
export function PocketDictionaryCard({
  entry,
  sceneTitle,
  onClose,
}: {
  entry: LexiconEntry;
  sceneTitle: string;
  onClose: () => void;
}) {
  const { notizbuch, addNotebookEntry, currentEpisode } = useGameStore();
  const [speechState, setSpeechState] = useState<SpeechState>(() => pronouncer.getState());
  const isSaved = notizbuch.some((n) => n.id === entry.id);
  const canSpeak = pronouncer.isSupported();
  const spokenPhrase = pronouncer.formatEntrySpeech(entry);

  useEffect(() => {
    return pronouncer.subscribe(setSpeechState);
  }, []);

  const isThisSpeaking =
    speechState.isSpeaking && speechState.activeText === spokenPhrase;
  const isNormalActive = isThisSpeaking && !speechState.slow;
  const isSlowActive = isThisSpeaking && speechState.slow;

  const handleSave = () => {
    addNotebookEntry({
      id: entry.id,
      german: entry.gender ? `${entry.gender} ${entry.lemma}` : entry.lemma,
      english: entry.english,
      gender: entry.gender,
      note: entry.note ?? entry.breakdown,
      episode: currentEpisode,
      sceneTitle,
    });
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="rounded-2xl border border-[#e6c589]/30 bg-[#171411]/98 p-4 shadow-[0_24px_60px_-10px_rgba(0,0,0,0.88)] backdrop-blur-xl"
    >
      {/* Clean Header: Word Lemma + Merken + Close */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-2 min-w-0">
          {entry.gender && (
            <span
              className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium lowercase shrink-0 ${
                GENDER_BADGE_CLASSES[entry.gender]
              }`}
            >
              {entry.gender}
            </span>
          )}
          <span className="font-editorial text-lg font-medium text-[#f5efe3] break-words">
            {entry.lemma}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9c907f] shrink-0">
            {entry.partOfSpeech} · {entry.cefr}
          </span>
          {entry.plural && entry.plural !== '—' && (
            <span className="text-xs text-[#9c907f]">
              Pl. <span className="text-[#d2b4f2]">{entry.plural}</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaved}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium transition ${
              isSaved
                ? 'border border-[#7bc99f]/35 bg-[#7bc99f]/12 text-[#8fd8b0]'
                : 'border border-[#d4a353]/40 bg-[#d4a353]/12 hover:bg-[#d4a353]/22 text-[#e6c589] cursor-pointer'
            }`}
          >
            {isSaved ? <Check className="w-3 h-3" /> : <BookPlus className="w-3 h-3" />}
            {isSaved ? 'Gespeichert' : 'Merken'}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close word popover"
            className="rounded-full p-1 text-[#9c907f] hover:bg-white/10 hover:text-[#f5efe3] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* English Gloss */}
      <p className="mt-2 text-sm sm:text-[15px] font-medium text-[#f5efe3]">{entry.english}</p>

      {/* Unified Tactile Pronunciation Bar (Live Waveform + Segmented Speed Control) */}
      {canSpeak && (
        <div
          className={`mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2 transition ${
            isThisSpeaking
              ? 'border-[#d4a353]/55 bg-[#d4a353]/10'
              : 'border-[#f5efe3]/10 bg-[#12100e]/90'
          }`}
        >
          {/* Primary Play / Live Waveform Trigger */}
          <button
            type="button"
            onClick={() =>
              pronouncer.toggleSpeakGerman(spokenPhrase, { slow: isSlowActive })
            }
            className="group flex items-center gap-2.5 text-left cursor-pointer min-w-0"
          >
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition ${
                isThisSpeaking
                  ? 'bg-[#d4a353] text-[#110f0d]'
                  : 'bg-[#f5efe3]/12 text-[#f5efe3] group-hover:bg-[#f5efe3] group-hover:text-[#110f0d]'
              }`}
            >
              {isThisSpeaking ? (
                <Square className="w-2.5 h-2.5 fill-current" />
              ) : (
                <Play className="w-3 h-3 fill-current ml-0.5" />
              )}
            </span>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-editorial text-sm font-medium text-[#f5efe3] truncate">
                  „{spokenPhrase}“
                </span>
                {isThisSpeaking && (
                  <span className="inline-flex items-end gap-[2px] h-3 shrink-0">
                    <span className="animate-eq-1 w-[2px] h-full rounded-full bg-[#d4a353]" />
                    <span className="animate-eq-2 w-[2px] h-full rounded-full bg-[#d4a353]" />
                    <span className="animate-eq-3 w-[2px] h-full rounded-full bg-[#d4a353]" />
                  </span>
                )}
              </div>
              <p className="font-mono text-[10px] text-[#9c907f]">
                {isThisSpeaking
                  ? speechState.slow
                    ? 'Spricht langsam (0.6×)…'
                    : 'Spricht auf Deutsch…'
                  : 'Aussprache anhören · de-DE'}
              </p>
            </div>
          </button>

          {/* Tactile Segmented Speed Control (1× Normal | 0.6× Langsam) */}
          <div className="flex items-center rounded-full border border-[#f5efe3]/12 bg-[#1a1613] p-0.5 shrink-0">
            <button
              type="button"
              onClick={() => pronouncer.toggleSpeakGerman(spokenPhrase, { slow: false })}
              className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-medium transition cursor-pointer ${
                isNormalActive
                  ? 'bg-[#f5efe3] text-[#110f0d]'
                  : 'text-[#c8bca8] hover:text-[#f5efe3]'
              }`}
            >
              1× Normal
            </button>
            <button
              type="button"
              onClick={() => pronouncer.toggleSpeakGerman(spokenPhrase, { slow: true })}
              className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-medium transition cursor-pointer ${
                isSlowActive
                  ? 'bg-[#e6c589] text-[#110f0d]'
                  : 'text-[#c8bca8] hover:text-[#f5efe3]'
              }`}
            >
              0.6× Langsam
            </button>
          </div>
        </div>
      )}

      {entry.breakdown && (
        <div className="mt-2.5 flex items-center gap-2 rounded-lg border border-[#7db4e8]/20 bg-[#7db4e8]/8 px-3 py-1.5 text-xs text-[#c7ddf2]">
          <Layers className="w-3.5 h-3.5 shrink-0 text-[#7db4e8]" strokeWidth={1.7} />
          <span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#8ec0f0] mr-1.5">
              Word pieces
            </span>
            {entry.breakdown}
          </span>
        </div>
      )}

      {entry.note && (
        <p className="mt-2 text-xs text-[#c8bca8] leading-relaxed">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d4a353] mr-1.5">
            Hinweis ·
          </span>
          {entry.note}
        </p>
      )}
    </div>
  );
}

interface TokenGroup {
  id: string;
  wordToken?: TextToken;
  trailingPunct?: string;
  plain?: string;
}

/**
 * Pairs each word token with any immediately attached closing punctuation (?, !, ., ,, “, ))
 * inside a nowrap span so trailing punctuation never wraps alone onto a new line.
 */
function groupTokensWithPunctuation(tokens: TextToken[]): TokenGroup[] {
  const groups: TokenGroup[] = [];
  let i = 0;

  while (i < tokens.length) {
    const current = tokens[i];
    if (!current.isWord) {
      groups.push({ id: current.id, plain: current.raw });
      i++;
      continue;
    }

    const next = tokens[i + 1];
    if (next && !next.isWord) {
      const m = /^([.,!?;:„“”»«)\]]+)(.*)$/s.exec(next.raw);
      if (m) {
        groups.push({
          id: current.id,
          wordToken: current,
          trailingPunct: m[1],
        });
        if (m[2]) {
          groups.push({ id: `${next.id}-rest`, plain: m[2] });
        }
        i += 2;
        continue;
      }
    }

    groups.push({ id: current.id, wordToken: current });
    i++;
  }

  return groups;
}

export function InteractiveText({
  text,
  xrayRules = [],
  sceneTitle = 'Freiburg',
  className = '',
  popoverPosition = 'above',
  enableLookup = true,
  disableGenderColors = false,
  onWordSelect,
  activeExternalWordId,
}: InteractiveTextProps) {
  const { settings } = useGameStore();
  const [selectedWord, setSelectedWord] = useState<LexiconEntry | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!selectedWord || onWordSelect) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedWord(null);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setSelectedWord(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('click', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('click', onPointerDown);
    };
  }, [selectedWord, onWordSelect]);

  useEffect(() => {
    setSelectedWord(null);
  }, [text]);

  if (!enableLookup) {
    return <p className={`leading-relaxed ${className}`}>{text}</p>;
  }

  const groups = groupTokensWithPunctuation(tokenizeGermanText(text, xrayRules));

  return (
    <div ref={containerRef} className="relative">
      <p className={`leading-[1.66] ${className}`}>
        {groups.map((grp) => {
          if (!grp.wordToken) {
            return <span key={grp.id}>{grp.plain}</span>;
          }

          const tok = grp.wordToken;
          const hasEntry = Boolean(tok.lexicon);
          const gender =
            settings.showGenderColors && !disableGenderColors ? tok.lexicon?.gender ?? null : null;
          const genderClass = gender ? GENDER_TEXT_CLASSES[gender] : 'text-inherit';
          const xrayClass =
            settings.showGrammarXray && tok.xray ? XRAY_RING_CLASSES[tok.xray.role] : '';

          if (!hasEntry) {
            return (
              <span key={grp.id} className="whitespace-nowrap">
                <span className={xrayClass}>{tok.raw}</span>
                {grp.trailingPunct}
              </span>
            );
          }

          const activeId = onWordSelect ? activeExternalWordId : selectedWord?.id;
          const isSelected = activeId === tok.lexicon?.id;

          return (
            <span key={grp.id} className="whitespace-nowrap">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (!tok.lexicon) return;
                  const opening =
                    (onWordSelect ? activeExternalWordId : selectedWord?.id) !== tok.lexicon.id;
                  if (opening) {
                    soundEngine.playWordTap(tok.lexicon.gender);
                    pronouncer.speakEntry(tok.lexicon, { muted: settings.audioMuted });
                  }
                  if (onWordSelect) {
                    onWordSelect(tok.lexicon);
                  } else {
                    setSelectedWord((prev) =>
                      prev?.id === tok.lexicon?.id ? null : tok.lexicon!
                    );
                  }
                }}
                title={`Tap to decode „${tok.raw}“`}
                className={`inline cursor-pointer rounded px-0.5 -mx-0.5 transition-colors underline decoration-dotted decoration-1 underline-offset-[5px] hover:bg-[#d4a353]/18 hover:decoration-solid ${genderClass} ${xrayClass} ${
                  isSelected ? 'bg-[#d4a353]/22 ring-1 ring-[#d4a353]/70' : ''
                }`}
              >
                {tok.raw}
              </button>
              {grp.trailingPunct}
            </span>
          );
        })}
      </p>

      {/* Subtle Editorial X-Ray Legend */}
      {settings.showGrammarXray && xrayRules.length > 0 && (
        <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px]">
          <span className="font-mono uppercase tracking-[0.14em] text-[#d4a353]">X-Ray</span>
          {xrayRules.map((rule, idx) => (
            <span
              key={`${rule.role}-${idx}`}
              className="rounded-full border border-[#f5efe3]/12 bg-[#f5efe3]/5 px-2.5 py-0.5 text-[#c8bca8]"
            >
              <strong className="font-medium text-[#f5efe3]">{rule.match}</strong> · {rule.label}
            </span>
          ))}
        </div>
      )}

      {/* Pocket Dictionary Popover (constrained max-w-lg left-aligned when 'above' so it never clips portrait) */}
      {!onWordSelect && selectedWord && (
        <div
          className={
            popoverPosition === 'above'
              ? 'absolute bottom-full left-0 mb-3.5 z-40 w-full max-w-lg'
              : 'mt-2.5 z-40 w-full'
          }
        >
          <PocketDictionaryCard
            entry={selectedWord}
            sceneTitle={sceneTitle}
            onClose={() => setSelectedWord(null)}
          />
        </div>
      )}
    </div>
  );
}
