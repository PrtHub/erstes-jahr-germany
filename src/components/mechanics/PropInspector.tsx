import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Check,
  CreditCard,
  TrainFront,
  X,
} from 'lucide-react';
import type { LexiconEntry } from '../../types/game';
import { InteractiveText, PocketDictionaryCard } from '../dialogue/InteractiveText';

export interface TicketPurchaseResult {
  ticketType: 'single' | 'day' | 'none';
  cost: number;
  label: string;
}

interface PropInspectorProps {
  propId: string;
  onClose: () => void;
  onBack?: () => void;
  onTicketSelect?: (result: TicketPurchaseResult) => void;
}

export function PropInspector({
  propId,
  onClose,
  onBack,
  onTicketSelect,
}: PropInspectorProps) {
  const [decodedWord, setDecodedWord] = useState<LexiconEntry | null>(null);

  useEffect(() => {
    setDecodedWord(null);
  }, [propId]);

  useEffect(() => {
    if (!decodedWord) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDecodedWord(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [decodedWord]);

  const handleWordSelect = (entry: LexiconEntry) => {
    setDecodedWord((prev) => (prev?.id === entry.id ? null : entry));
  };

  const sceneLabel =
    propId === 'hbf_signboard' ? 'Freiburg Hbf Schild' : 'VAG Fahrkartenautomat';

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0c0a09]/82 p-4 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-[22px] border border-[#f5efe3]/16 bg-[#151210] shadow-[0_32px_90px_-12px_rgba(0,0,0,0.88)]"
      >
        {propId === 'hbf_signboard' && (
          <div>
            {/* Authentic Deutsche Bahn Bahnhofsblau Enamel Signboard */}
            <div className="flex items-center justify-between bg-[#0a214b] px-6 py-5 text-white border-b-[3px] border-[#e8b931]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-white/8">
                  <TrainFront className="w-5 h-5 text-[#f5efe3]" strokeWidth={1.7} />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                    Freiburg (Breisgau) Hbf
                  </h2>
                  <InteractiveText
                    text="Gleis 3 · Orientierungstafel"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-mono text-xs text-sky-200/90"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                {onBack && (
                  <button
                    type="button"
                    onClick={onBack}
                    className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/8 hover:bg-white/15 px-3 py-1 text-xs font-medium text-white transition cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Zurück
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close signboard"
                  className="rounded-full p-1.5 text-sky-200 hover:bg-white/12 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quiet decoding note */}
            <div className="border-b border-[#f5efe3]/8 bg-[#1a1613] px-6 py-2.5 text-xs text-[#c8bca8]">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d4a353] mr-2">
                Real German Sign
              </span>
              Tap any underlined word below to decode it in the dictionary tray.
            </div>

            {/* Dedicated Full-Width Decode Tray (never explodes 2-column grid tiles or clips X) */}
            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            {/* DB Blue Directional Enamel Panels */}
            <div className="grid gap-3.5 p-6 sm:grid-cols-2 bg-[#14110f]">
              <div className="rounded-xl bg-[#0e2a5e] p-4.5 border border-white/12 shadow-inner">
                <div className="flex items-center gap-2.5 text-[#f7d265]">
                  <ArrowUp className="w-5 h-5 shrink-0" strokeWidth={2.2} />
                  <InteractiveText
                    text="Stadtbahnbrücke · Straßenbahn"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-sm font-bold text-white"
                  />
                </div>
                <div className="mt-2.5 pl-7">
                  <InteractiveText
                    text="VAG Linien 1, 2, 3, 4 · oben auf der Brücke"
                    sceneTitle={sceneLabel}
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-xs text-sky-100/90"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-[#0e2a5e] p-4.5 border border-white/12 shadow-inner">
                <div className="flex items-center gap-2.5 text-[#8fd8b0]">
                  <ArrowLeft className="w-5 h-5 shrink-0" strokeWidth={2.2} />
                  <InteractiveText
                    text="Aufzug / Fahrstuhl"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-sm font-bold text-white"
                  />
                </div>
                <div className="mt-2.5 pl-7">
                  <InteractiveText
                    text="Barrierefrei zur Stadtbahnbrücke · mit Koffern"
                    sceneTitle={sceneLabel}
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-xs text-sky-100/90"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-[#1d1916] p-4.5 border border-[#f5efe3]/10 sm:col-span-2">
                <div className="flex items-center gap-2.5 text-[#c8bca8]">
                  <ArrowDown className="w-5 h-5 shrink-0" strokeWidth={2} />
                  <InteractiveText
                    text="Ausgang Altstadt · Hauptausgang"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-sm font-bold text-[#f5efe3]"
                  />
                </div>
                <div className="mt-1.5 pl-7">
                  <InteractiveText
                    text="Richtung Bertoldsbrunnen · ZOB Fernbusse"
                    sceneTitle={sceneLabel}
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-xs text-[#c8bca8]"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[#f5efe3]/8 bg-[#110f0d] px-6 py-4">
              <p className="text-xs text-[#9c907f]">
                Found the step-free way up to the tram bridge?
              </p>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full bg-[#f5efe3] hover:bg-[#e6c589] px-5 py-2 text-xs font-semibold tracking-wide text-[#110f0d] transition cursor-pointer shrink-0"
              >
                <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                Alles klar · Weiter
              </button>
            </div>
          </div>
        )}

        {propId === 'vag_ticket_kiosk' && (
          <div>
            {/* Authentic Freiburg VAG / RVF Kiosk Touchscreen Bezel */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#a82320] px-6 py-5 text-white border-b border-white/15">
              <div>
                <InteractiveText
                  text="VAG Freiburg · RVF Tarifverbund"
                  sceneTitle={sceneLabel}
                  disableGenderColors
                  onWordSelect={handleWordSelect}
                  activeExternalWordId={decodedWord?.id}
                  className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/80"
                />
                <InteractiveText
                  text="Fahrkartenautomat · Ticket wählen"
                  sceneTitle={sceneLabel}
                  disableGenderColors
                  onWordSelect={handleWordSelect}
                  activeExternalWordId={decodedWord?.id}
                  className="mt-0.5 text-lg font-bold tracking-tight text-white"
                />
              </div>
              <div className="flex items-center gap-2">
                <div className="rounded-full bg-black/25 px-3.5 py-1">
                  <InteractiveText
                    text="Preisstufe 1 · Stadt Freiburg"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-mono text-[11px] font-medium text-white"
                  />
                </div>
                {onBack && (
                  <button
                    type="button"
                    onClick={onBack}
                    className="inline-flex items-center gap-1 rounded-full bg-black/25 hover:bg-black/40 px-3 py-1 text-xs font-medium text-white transition cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Zurück
                  </button>
                )}
              </div>
            </div>

            <div className="border-b border-[#f5efe3]/8 bg-[#1a1613] px-6 py-2.5 text-xs text-[#c8bca8]">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d4a353] mr-2">
                Touchscreen
              </span>
              Tap any German word to decode first — then select a fare on the right.
            </div>

            {/* Full-Width Decode Tray for VAG Kiosk */}
            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 space-y-3.5">
              <div className="rounded-xl border border-[#f5efe3]/10 bg-[#1c1815] px-4 py-2.5">
                <InteractiveText
                  text="Strecke: Hauptbahnhof bis Berliner Allee / Studentensiedlung (ca. 10 Minuten)"
                  sceneTitle={sceneLabel}
                  onWordSelect={handleWordSelect}
                  activeExternalWordId={decodedWord?.id}
                  className="font-mono text-xs text-[#e6dccb]"
                />
              </div>

              {/* Fare 1: Einzelfahrschein — equal visual weight with Fare 2 so learners actually read! */}
              <div className="rounded-xl border border-[#f5efe3]/12 bg-[#1a1613] p-4.5 transition hover:border-[#f5efe3]/28">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex-1 space-y-1.5">
                    <InteractiveText
                      text="Einzelfahrschein Erwachsene (Preisstufe 1)"
                      sceneTitle={sceneLabel}
                      onWordSelect={handleWordSelect}
                      activeExternalWordId={decodedWord?.id}
                      className="text-base font-semibold text-[#f5efe3]"
                    />
                    <InteractiveText
                      text="Gültig für eine einfache Fahrt im Stadtgebiet Freiburg. Bitte beim Einsteigen im Fahrzeug entwerten!"
                      sceneTitle={sceneLabel}
                      onWordSelect={handleWordSelect}
                      activeExternalWordId={decodedWord?.id}
                      className="text-xs text-[#c8bca8]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onTicketSelect?.({
                        ticketType: 'single',
                        cost: 2.8,
                        label: 'VAG Einzelfahrschein (Preisstufe 1)',
                      })
                    }
                    className="shrink-0 rounded-full bg-[#f5efe3] hover:bg-[#e6c589] px-4 py-2 font-mono text-xs font-semibold text-[#110f0d] transition cursor-pointer"
                  >
                    Kaufen · 2,80 €
                  </button>
                </div>
              </div>

              {/* Fare 2: Regio24 — equal visual weight */}
              <div className="rounded-xl border border-[#f5efe3]/12 bg-[#1a1613] p-4.5 transition hover:border-[#f5efe3]/28">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex-1 space-y-1.5">
                    <InteractiveText
                      text="Regio24 Tagesticket (1 Person · Gesamtnetz)"
                      sceneTitle={sceneLabel}
                      onWordSelect={handleWordSelect}
                      activeExternalWordId={decodedWord?.id}
                      className="text-base font-semibold text-[#f5efe3]"
                    />
                    <InteractiveText
                      text="24 Stunden unbegrenzt fahren in Freiburg und im Schwarzwald Umland."
                      sceneTitle={sceneLabel}
                      onWordSelect={handleWordSelect}
                      activeExternalWordId={decodedWord?.id}
                      className="text-xs text-[#c8bca8]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onTicketSelect?.({
                        ticketType: 'day',
                        cost: 10.8,
                        label: 'RVF Regio24 Tagesticket',
                      })
                    }
                    className="shrink-0 rounded-full bg-[#f5efe3] hover:bg-[#e6c589] px-4 py-2 font-mono text-xs font-semibold text-[#110f0d] transition cursor-pointer"
                  >
                    Kaufen · 10,80 €
                  </button>
                </div>
              </div>

              {/* Option 3: Skip */}
              <div className="rounded-xl border border-[#f5efe3]/8 bg-[#12100e] p-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex-1 space-y-1">
                    <InteractiveText
                      text="Kein Ticket kaufen — sofort ohne Fahrkarte einsteigen"
                      sceneTitle={sceneLabel}
                      onWordSelect={handleWordSelect}
                      activeExternalWordId={decodedWord?.id}
                      className="text-sm font-medium text-[#c8bca8]"
                    />
                    <InteractiveText
                      text="Risiko: Schwarzfahren — 60 Euro Geldstrafe bei Kontrolle"
                      sceneTitle={sceneLabel}
                      onWordSelect={handleWordSelect}
                      activeExternalWordId={decodedWord?.id}
                      className="text-[11px] text-[#e88c7d]/85"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onTicketSelect?.({
                        ticketType: 'none',
                        cost: 0,
                        label: 'Kein Ticket gekauft',
                      })
                    }
                    className="shrink-0 rounded-full border border-[#f5efe3]/15 hover:border-[#e88c7d]/50 hover:text-[#f0a092] px-4 py-1.5 font-mono text-xs font-medium text-[#9c907f] transition cursor-pointer"
                  >
                    Ohne Ticket · 0 €
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1 text-[11px] text-[#7d7263]">
                <CreditCard className="w-3.5 h-3.5 text-[#9c907f] shrink-0" strokeWidth={1.6} />
                <InteractiveText
                  text="Kartenzahlung und Münzen akzeptiert · Betrag vom Konto."
                  sceneTitle={sceneLabel}
                  onWordSelect={handleWordSelect}
                  activeExternalWordId={decodedWord?.id}
                  className="text-[11px] text-[#9c907f]"
                />
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
