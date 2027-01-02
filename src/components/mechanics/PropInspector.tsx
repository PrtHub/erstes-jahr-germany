import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Banknote,
  Bike,
  CalendarDays,
  Check,
  ClipboardCheck,
  CloudSun,
  Coffee,
  Compass,
  CreditCard,
  FileText,
  GraduationCap,
  Landmark,
  Mail,
  Package,
  Pill,
  Receipt,
  Recycle,
  Scale,
  Smartphone,
  Stethoscope,
  TrainFront,
  Trash2,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import type { LexiconEntry } from '../../types/game';
import { InteractiveText, PocketDictionaryCard } from '../dialogue/InteractiveText';

export interface TicketPurchaseResult {
  ticketType: 'single' | 'day' | 'none';
  cost: number;
  label: string;
}

export interface UebergabeSubmitResult {
  notedLampDefect: boolean;
}

export interface BakeryCheckoutResult {
  triedCard: boolean;
  totalCost: number;
  label: string;
}

export interface MensaOrderResult {
  mealId: 'spaetzle' | 'curry' | 'schnitzel';
  usedUniCard: boolean;
  cost: number;
  label: string;
}

export interface MarketPurchaseResult {
  boughtSausage: boolean;
  cost: number;
  label: string;
}

export interface ApothekePayResult {
  understoodDosage: boolean;
  cost: number;
  label: string;
}

export interface BankAccountChoiceResult {
  pickedCampus: boolean;
}

export interface SimTariffResult {
  pickedPrepaid: boolean;
  cost: number;
  label: string;
}

export interface DhlCardResult {
  broughtPassport: boolean;
}

export interface DhlLabelResult {
  checkedLabelCarefully: boolean;
}

export interface UniEnrollmentResult {
  activatedSemesterticket: boolean;
}

export interface UniTimetableResult {
  decodedCtCorrectly: boolean;
}

export interface CafeOrderChoiceResult {
  orderId: 'kirschtorte' | 'apfelstrudel';
}

export interface CafeBillResult {
  billChoice: 'getrennt_tip' | 'getrennt_exact' | 'zusammen_all';
  cost: number;
  label: string;
}

export interface BikeInspectResult {
  spottedLightDefect: boolean;
}

export interface BikeBuyResult {
  negotiated: boolean;
  cost: number;
  label: string;
}

export interface WohnungsgeberResult {
  caughtRoomTypo: boolean;
}

export interface AnmeldeformularResult {
  filledCleanly: boolean;
}

export interface MeldebestaetigungResult {
  caughtStreetSwap: boolean;
}

export interface GleiswechselResult {
  caughtGleiswechsel: boolean;
}

interface PropInspectorProps {
  propId: string;
  playerName?: string;
  bakeryTotal?: number;
  bakeryBoughtBread?: boolean;
  reweUsedPfandbon?: boolean;
  onClose: () => void;
  onBack?: () => void;
  onTicketSelect?: (result: TicketPurchaseResult) => void;
  onUebergabeSubmit?: (result: UebergabeSubmitResult) => void;
  onBakeryPay?: (result: BakeryCheckoutResult) => void;
  onMensaSelect?: (result: MensaOrderResult) => void;
  onMarketBuy?: (result: MarketPurchaseResult) => void;
  onApothekePay?: (result: ApothekePayResult) => void;
  onBankSelect?: (result: BankAccountChoiceResult) => void;
  onSimSelect?: (result: SimTariffResult) => void;
  onDhlCardDecision?: (result: DhlCardResult) => void;
  onDhlLabelSign?: (result: DhlLabelResult) => void;
  onUniEnroll?: (result: UniEnrollmentResult) => void;
  onUniTimetable?: (result: UniTimetableResult) => void;
  onCafeOrderSelect?: (result: CafeOrderChoiceResult) => void;
  onCafeBillPay?: (result: CafeBillResult) => void;
  onBikeInspect?: (result: BikeInspectResult) => void;
  onBikeBuy?: (result: BikeBuyResult) => void;
  onWohnungsgeberCheck?: (result: WohnungsgeberResult) => void;
  onAnmeldeformularSubmit?: (result: AnmeldeformularResult) => void;
  onMeldebestaetigungCheck?: (result: MeldebestaetigungResult) => void;
  onGleiswechselSelect?: (result: GleiswechselResult) => void;
}

const PFAND_ITEMS = [
  {
    id: 'pet',
    label: 'Plastikflasche (Einweg · 1,5 L)',
    accepted: true,
    pfand: 0.25,
    statusDe: 'Angenommen · +0,25 € Einweg-Pfand',
  },
  {
    id: 'glass',
    label: 'Bierflasche Glas (Mehrweg · 0,5 L)',
    accepted: true,
    pfand: 0.08,
    statusDe: 'Angenommen · +0,08 € Mehrweg-Pfand',
  },
  {
    id: 'can',
    label: 'Aludose Cola (Einweg · 0,33 L)',
    accepted: true,
    pfand: 0.25,
    statusDe: 'Angenommen · +0,25 € Einweg-Pfand',
  },
  {
    id: 'milk',
    label: 'Milchtüte / Tetrapak (1 L)',
    accepted: false,
    pfand: 0,
    statusDe: 'Artikel nicht erkannt — kein Pfand! Bitte im Gelben Sack entsorgen.',
  },
] as const;

type TrashBinId = 'bio' | 'gelb' | 'papier' | 'rest';

const TRASH_BINS: Array<{
  id: TrashBinId;
  label: string;
  colorClass: string;
}> = [
  {
    id: 'bio',
    label: 'Biomüll (Braun)',
    colorClass: 'border-[#c48d56]/45 bg-[#c48d56]/14 text-[#e8bf90] hover:bg-[#c48d56]/24',
  },
  {
    id: 'gelb',
    label: 'Gelber Sack (Gelb)',
    colorClass: 'border-[#e6c563]/45 bg-[#e6c563]/14 text-[#f5de8a] hover:bg-[#e6c563]/24',
  },
  {
    id: 'papier',
    label: 'Altpapier (Grün)',
    colorClass: 'border-[#7bc99f]/45 bg-[#7bc99f]/14 text-[#8fd8b0] hover:bg-[#7bc99f]/24',
  },
  {
    id: 'rest',
    label: 'Restmüll (Schwarz)',
    colorClass: 'border-[#c8bca8]/35 bg-white/8 text-[#e6dccb] hover:bg-white/14',
  },
];

const TRASH_ITEMS: Array<{
  id: string;
  label: string;
  correctBin: TrashBinId;
  hintDe: string;
}> = [
  {
    id: 'banana',
    label: 'Bananenschale (Obstrest)',
    correctBin: 'bio',
    hintDe: 'Bananenschalen sind organisch — sie gehören in den Biomüll (Braun)!',
  },
  {
    id: 'tetrapak',
    label: 'Leere Milchtüte (Tetrapak)',
    correctBin: 'gelb',
    hintDe: 'Milchtüten sind Verpackungen — immer in den Gelben Sack (Gelb)!',
  },
  {
    id: 'paperbox',
    label: 'Sauberer Karton (Nudelpackung)',
    correctBin: 'papier',
    hintDe: 'Sauberes Papier und Pappe gehören ins Altpapier (Grün)!',
  },
  {
    id: 'mug',
    label: 'Kaputter Keramikbecher',
    correctBin: 'rest',
    hintDe: 'Kaputte Keramik ist kein Recycling — sie gehört in den Restmüll (Schwarz)!',
  },
  {
    id: 'coffee',
    label: 'Kaffeefilter mit Kaffeesatz',
    correctBin: 'bio',
    hintDe: 'Papier-Kaffeefilter und Kaffeesatz sind kompostierbar — Biomüll (Braun)!',
  },
];

export function PropInspector({
  propId,
  playerName = 'Alex',
  bakeryTotal = 4.2,
  bakeryBoughtBread = false,
  reweUsedPfandbon = true,
  onClose,
  onBack,
  onTicketSelect,
  onUebergabeSubmit,
  onBakeryPay,
  onMensaSelect,
  onMarketBuy,
  onApothekePay,
  onBankSelect,
  onSimSelect,
  onDhlCardDecision,
  onDhlLabelSign,
  onUniEnroll,
  onUniTimetable,
  onCafeOrderSelect,
  onCafeBillPay,
  onBikeInspect,
  onBikeBuy,
  onWohnungsgeberCheck,
  onAnmeldeformularSubmit,
  onMeldebestaetigungCheck,
  onGleiswechselSelect,
}: PropInspectorProps) {
  const [decodedWord, setDecodedWord] = useState<LexiconEntry | null>(null);
  const [lampDefectChecked, setLampDefectChecked] = useState(false);
  const [cardRejected, setCardRejected] = useState(false);
  const [processedPfandIds, setProcessedPfandIds] = useState<string[]>([]);
  const [pfandRejectionMsg, setPfandRejectionMsg] = useState<string | null>(null);
  const [sortedTrashIds, setSortedTrashIds] = useState<string[]>([]);
  const [trashErrorMsg, setTrashErrorMsg] = useState<string | null>(null);
  const [mensaUseCard, setMensaUseCard] = useState(true);
  const [marketAddSausage, setMarketAddSausage] = useState(true);
  const [dosageChoice, setDosageChoice] = useState<'nach' | 'vor' | null>(null);

  useEffect(() => {
    setDecodedWord(null);
    setLampDefectChecked(false);
    setCardRejected(false);
    setProcessedPfandIds([]);
    setPfandRejectionMsg(null);
    setSortedTrashIds([]);
    setTrashErrorMsg(null);
    setMensaUseCard(true);
    setMarketAddSausage(true);
    setDosageChoice(null);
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

  const sceneLabelMap: Record<string, string> = {
    hbf_signboard: 'Freiburg Hbf Schild',
    vag_ticket_kiosk: 'VAG Fahrkartenautomat',
    stusie_hausordnung: 'StuSie Hausordnung',
    uebergabe_form: 'Übergabeprotokoll · Zimmer 204',
    baeckerei_speisekarte: 'Bäckerei Becker · Preistafel',
    baeckerei_kasse: 'Bäckerei Becker · Kasse',
    rewe_pfandautomat: 'REWE · Pfandautomat',
    rewe_kassenbon: 'REWE · Kassenbon',
    stusie_muelltrennung: 'StuSie · Mülltrennung',
    freiburg_altstadt_karte: 'Freiburg Altstadt · Wegweiser',
    mensa_speiseplan: 'Uni-Mensa · Speiseplan',
    uni_wochenplan: 'Uni Freiburg · Schwarzes Brett',
    muenstermarkt_stand: 'Freiburger Münstermarkt',
    freiburg_wetter_app: 'Wetterbericht · Freiburg',
    praxis_sprechstunde: 'Hausarztpraxis Dr. Lindner',
    apotheke_dosierung: 'Löwen-Apotheke · Dosierung',
    sparkasse_konto_info: 'Sparkasse Freiburg · Girokonto',
    sim_tarif_karte: 'Handy-Shop · Prepaid-Tarife',
    dhl_abholkarte: 'DHL · Benachrichtigungskarte',
    dhl_paket_etikett: 'DHL-Paketshop Demir · Etikett',
    uni_immatrikulation_check: 'Uni Freiburg · Service Center',
    uni_stundenplan_ct: 'Kollegiengebäude I · Stundenplan',
    cafe_kuchen_karte: 'Café Dreisamblick · Karte',
    cafe_rechnung_split: 'Café Dreisamblick · Rechnung',
    kleinanzeigen_fahrrad: 'Kleinanzeigen · Fahrrad-Check',
    fahrrad_verhandlung: 'Stühlinger Kirchplatz · VB',
    wohnungsgeber_bestaetigung: 'Hausmeisterbüro · § 19 BMG',
    anmeldeformular_prep: 'Bürgeramt · Anmeldeformular',
    meldebestaetigung_check: 'Rathaus im Stühlinger · Schalter 4',
    db_gleiswechsel_tafel: 'Freiburg Hbf · Abfahrtstafel',
  };
  const sceneLabel = sceneLabelMap[propId] ?? 'Freiburg';

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0c0a09]/82 p-4 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-[22px] border border-[#f5efe3]/16 bg-[#151210] shadow-[0_32px_90px_-12px_rgba(0,0,0,0.88)]"
      >
        {/* ================================================================ */}
        {/* EPISODE 1 PROP 1: DB Station Signboard                           */}
        {/* ================================================================ */}
        {propId === 'hbf_signboard' && (
          <div>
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

            <div className="border-b border-[#f5efe3]/8 bg-[#1a1613] px-6 py-2.5 text-xs text-[#c8bca8]">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d4a353] mr-2">
                Real German Sign
              </span>
              Tap any underlined word below to decode it in the dictionary tray.
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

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

        {/* ================================================================ */}
        {/* EPISODE 1 PROP 2: VAG Freiburg Ticket Kiosk                      */}
        {/* ================================================================ */}
        {propId === 'vag_ticket_kiosk' && (
          <div>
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

        {/* ================================================================ */}
        {/* EPISODE 2 PROP 1: StuSie Hausordnung (Dorm Rules Notice Board)   */}
        {/* ================================================================ */}
        {propId === 'stusie_hausordnung' && (
          <div>
            <div className="flex items-center justify-between bg-[#2b241d] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#d4a353]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e6c589]/30 bg-[#d4a353]/12">
                  <FileText className="w-5 h-5 text-[#e6c589]" strokeWidth={1.7} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#d4a353]">
                    Studentenwerk Freiburg · Wohnheim StuSie
                  </p>
                  <InteractiveText
                    text="Hausordnung — Wichtige Regeln"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                {onBack && (
                  <button
                    type="button"
                    onClick={onBack}
                    className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Zurück
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Hausordnung"
                  className="rounded-full p-1.5 text-[#c8bca8] hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="border-b border-[#f5efe3]/8 bg-[#1a1613] px-6 py-2.5 text-xs text-[#c8bca8]">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d4a353] mr-2">
                Real Dorm Notice
              </span>
              Tap any German word to decode it — Herr Hoffmann will quiz you on these rules!
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            {/* Authentic Structured German Dorm Rules Sheet */}
            <div className="p-6 space-y-3 bg-[#14110f]">
              <div className="rounded-xl border border-[#f5efe3]/12 bg-[#1c1815] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#d4a353] mb-1">
                  § 1 · Nacht- & Sonntagsruhe
                </p>
                <InteractiveText
                  text="Ruhezeit: ab 22 Uhr bis 7 Uhr und ganztägig am Sonntag. Bitte leise sein — keine laute Musik!"
                  sceneTitle={sceneLabel}
                  onWordSelect={handleWordSelect}
                  activeExternalWordId={decodedWord?.id}
                  className="text-sm text-[#f5efe3]"
                />
              </div>

              <div className="rounded-xl border border-[#f5efe3]/12 bg-[#1c1815] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8ec0f0] mb-1">
                  § 2 · Waschküche
                </p>
                <InteractiveText
                  text="Die Waschmaschinen stehen unten im Keller. Eine Waschmarke kostet 2,50 Euro im Hausmeisterbüro."
                  sceneTitle={sceneLabel}
                  onWordSelect={handleWordSelect}
                  activeExternalWordId={decodedWord?.id}
                  className="text-sm text-[#f5efe3]"
                />
              </div>

              <div className="rounded-xl border border-[#f5efe3]/12 bg-[#1c1815] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8fd8b0] mb-1">
                  § 3 · Fenster & Lüften
                </p>
                <InteractiveText
                  text="Wichtig: Stoßlüften! Das Fenster zweimal täglich 10 Minuten ganz öffnen — nicht dauerhaft auf Kipp lassen."
                  sceneTitle={sceneLabel}
                  onWordSelect={handleWordSelect}
                  activeExternalWordId={decodedWord?.id}
                  className="text-sm text-[#f5efe3]"
                />
              </div>

              <div className="rounded-xl border border-[#f5efe3]/12 bg-[#1c1815] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#e88c7d] mb-1">
                  § 4 · Mülltrennung
                </p>
                <InteractiveText
                  text="Müll immer sauber trennen: Restmüll (schwarz), Biomüll (braun), Papier (grün/blau) und Gelber Sack (Plastik)."
                  sceneTitle={sceneLabel}
                  onWordSelect={handleWordSelect}
                  activeExternalWordId={decodedWord?.id}
                  className="text-sm text-[#f5efe3]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[#f5efe3]/8 bg-[#110f0d] px-6 py-4">
              <p className="text-xs text-[#9c907f]">
                Got the quiet hours & laundry room memorized?
              </p>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full bg-[#f5efe3] hover:bg-[#e6c589] px-5 py-2 text-xs font-semibold tracking-wide text-[#110f0d] transition cursor-pointer shrink-0"
              >
                <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                Gelesen · Weiter
              </button>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EPISODE 2 PROP 2: Interactive Übergabeprotokoll Handover Form    */}
        {/* ================================================================ */}
        {propId === 'uebergabe_form' && (
          <div>
            <div className="flex items-center justify-between bg-[#1f2937] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#d4a353]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/8">
                  <ClipboardCheck className="w-5 h-5 text-[#e6c589]" strokeWidth={1.7} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#c8bca8]">
                    Studentenwerk Freiburg · Einzug Tag 1
                  </p>
                  <InteractiveText
                    text="Übergabeprotokoll · Zimmer 204"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-white"
                  />
                </div>
              </div>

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
            </div>

            <div className="border-b border-[#f5efe3]/8 bg-[#1a1613] px-6 py-2.5 text-xs text-[#c8bca8]">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d4a353] mr-2">
                Handover Form
              </span>
              Inspect every room item before signing — tap words to decode, and mark any defect!
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 space-y-4 bg-[#14110f]">
              {/* Pre-filled Tenant Metadata */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 rounded-xl border border-[#f5efe3]/10 bg-[#1a1613] p-4 text-xs">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#9c907f] block">
                    Vorname / Mieter
                  </span>
                  <span className="font-editorial text-sm text-[#f5efe3]">{playerName}</span>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#9c907f] block">
                    Zimmernummer
                  </span>
                  <span className="font-mono text-sm text-[#e6c589]">204 · 2. Stock</span>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#9c907f] block">
                    Schlüssel erhalten
                  </span>
                  <span className="font-mono text-sm text-[#f5efe3]">2 Stück</span>
                </div>
              </div>

              {/* Room Checklist */}
              <div className="divide-y divide-[#f5efe3]/8 rounded-xl border border-[#f5efe3]/12 bg-[#1a1613]">
                {[
                  { item: 'Bett und Schrank — sauber, in Ordnung', ok: true },
                  { item: 'Schreibtisch und Stuhl — in Ordnung', ok: true },
                  { item: 'Heizung und Fenster — funktionieren', ok: true },
                ].map((row) => (
                  <div key={row.item} className="flex items-center justify-between gap-3 px-4 py-3">
                    <InteractiveText
                      text={row.item}
                      sceneTitle={sceneLabel}
                      onWordSelect={handleWordSelect}
                      activeExternalWordId={decodedWord?.id}
                      className="text-xs sm:text-sm text-[#e6dccb]"
                    />
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#7bc99f]/15 px-2.5 py-0.5 font-mono text-[10px] text-[#8fd8b0] shrink-0">
                      <Check className="w-3 h-3" /> OK
                    </span>
                  </div>
                ))}

                {/* Interactive Flaw Toggle: Broken Desk Lamp! */}
                <div className="px-4 py-3.5 bg-[#201915]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-2.5 flex-1">
                      <AlertTriangle className="w-4 h-4 text-[#e88c7d] shrink-0 mt-0.5" />
                      <div>
                        <InteractiveText
                          text="Schreibtischlampe: Mangel melden — die Lampe ist kaputt und funktioniert nicht!"
                          sceneTitle={sceneLabel}
                          onWordSelect={handleWordSelect}
                          activeExternalWordId={decodedWord?.id}
                          className="text-xs sm:text-sm font-medium text-[#f5efe3]"
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setLampDefectChecked((c) => !c)}
                      className={`shrink-0 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold transition cursor-pointer ${
                        lampDefectChecked
                          ? 'border-[#e88c7d] bg-[#e88c7d] text-[#110f0d]'
                          : 'border-[#f5efe3]/25 bg-white/5 text-[#e6dccb] hover:border-[#d4a353]'
                      }`}
                    >
                      {lampDefectChecked ? (
                        <>
                          <Check className="w-3.5 h-3.5" strokeWidth={2.4} />
                          Mangel notiert
                        </>
                      ) : (
                        'Als Mangel markieren'
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#f5efe3]/8">
                <span className="font-editorial italic text-xs text-[#9c907f]">
                  Unterschrift: <strong className="text-[#e6dccb] not-italic">{playerName}</strong>
                </span>

                <button
                  type="button"
                  onClick={() =>
                    onUebergabeSubmit?.({ notedLampDefect: lampDefectChecked })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#f5efe3] hover:bg-[#e6c589] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#110f0d] transition cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                  Unterschreiben & abgeben
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EPISODE 3 PROP 1: Bäckerei Becker Chalkboard Speisekarte         */}
        {/* ================================================================ */}
        {propId === 'baeckerei_speisekarte' && (
          <div>
            <div className="flex items-center justify-between bg-[#2a2119] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#d4a353]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e6c589]/30 bg-[#d4a353]/12">
                  <Coffee className="w-5 h-5 text-[#e6c589]" strokeWidth={1.7} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#d4a353]">
                    Bäckerei Becker · Sedanstraße
                  </p>
                  <InteractiveText
                    text="Tagesangebot & Preistafel"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                {onBack && (
                  <button
                    type="button"
                    onClick={onBack}
                    className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Zurück
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close bakery menu"
                  className="rounded-full p-1.5 text-[#c8bca8] hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="border-b border-[#f5efe3]/8 bg-[#1a1613] px-6 py-2.5 text-xs text-[#c8bca8]">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d4a353] mr-2">
                Chalkboard Menu
              </span>
              Tap any German word to decode — pay close attention to the payment note at the bottom!
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 bg-[#181614] space-y-2.5">
              {[
                { name: 'Weckle / Brötchen (frisch)', price: '0,55 €' },
                { name: 'Körnerbrötchen', price: '0,95 €' },
                { name: 'Laugenbrezel (warm)', price: '1,30 €' },
                { name: 'Buttercroissant', price: '1,90 €' },
                { name: 'Vollkornbrot (500 g · geschnitten oder am Stück)', price: '3,60 €' },
                { name: 'Kaffee zum Mitnehmen (Becher · Milch & Zucker frei)', price: '2,90 €' },
              ].map((item) => (
                <div
                  key={item.name}
                  className="flex items-baseline justify-between gap-4 border-b border-dashed border-[#f5efe3]/12 pb-2.5 last:border-b-0"
                >
                  <InteractiveText
                    text={item.name}
                    sceneTitle={sceneLabel}
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-sm text-[#f5efe3]"
                  />
                  <span className="font-mono text-sm font-medium text-[#e6c589] shrink-0">
                    {item.price}
                  </span>
                </div>
              ))}

              {/* Authentic German cash-only chalkboard notice */}
              <div className="mt-4 rounded-xl border border-[#e88c7d]/35 bg-[#e88c7d]/10 px-4 py-3">
                <InteractiveText
                  text="Wichtig: Kartenzahlung erst ab 10,00 Euro — darunter nur Barzahlung!"
                  sceneTitle={sceneLabel}
                  onWordSelect={handleWordSelect}
                  activeExternalWordId={decodedWord?.id}
                  className="text-xs font-medium text-[#f5efe3]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[#f5efe3]/8 bg-[#110f0d] px-6 py-4">
              <p className="text-xs text-[#9c907f]">
                Ready to step up to Frau Becker’s counter?
              </p>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full bg-[#f5efe3] hover:bg-[#e6c589] px-5 py-2 text-xs font-semibold tracking-wide text-[#110f0d] transition cursor-pointer shrink-0"
              >
                <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                An die Theke · Weiter
              </button>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EPISODE 3 PROP 2: Bäckerei Becker Cash-Only Checkout & Wallet    */}
        {/* ================================================================ */}
        {propId === 'baeckerei_kasse' && (
          <div>
            <div className="flex items-center justify-between bg-[#2a2119] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#d4a353]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e6c589]/30 bg-[#d4a353]/12">
                  <Banknote className="w-5 h-5 text-[#e6c589]" strokeWidth={1.7} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#d4a353]">
                    Bäckerei Becker · Kasse
                  </p>
                  <InteractiveText
                    text="Bezahlen · Barzahlung oder Karte?"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                  />
                </div>
              </div>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Zurück
                </button>
              )}
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 space-y-4 bg-[#14110f]">
              {/* Itemized Bakery Receipt */}
              <div className="rounded-xl border border-[#f5efe3]/12 bg-[#1a1613] p-4 space-y-2 text-xs">
                <div className="flex justify-between text-[#e6dccb]">
                  <span>1× Laugenbrezel (warm)</span>
                  <span className="font-mono">1,30 €</span>
                </div>
                <div className="flex justify-between text-[#e6dccb]">
                  <span>1× Kaffee zum Mitnehmen</span>
                  <span className="font-mono">2,90 €</span>
                </div>
                {bakeryBoughtBread && (
                  <div className="flex justify-between text-[#e6dccb]">
                    <span>1× Vollkornbrot (500 g)</span>
                    <span className="font-mono">3,60 €</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-[#f5efe3]/12 pt-2.5 text-sm font-bold text-[#f5efe3]">
                  <span>Gesamtbetrag</span>
                  <span className="font-mono text-[#e6c589]">
                    {bakeryTotal.toFixed(2).replace('.', ',')} €
                  </span>
                </div>
              </div>

              {/* Authentic Card Rejection Alert */}
              {cardRejected && (
                <div className="rounded-xl border-l-2 border-l-[#e88c7d] bg-[#e88c7d]/12 p-4">
                  <InteractiveText
                    text="Tut mir leid! Kartenzahlung erst ab 10,00 Euro — darunter nur Barzahlung, bitte!"
                    sceneTitle={sceneLabel}
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-sm font-medium text-[#f7cbc3]"
                  />
                </div>
              )}

              {/* Payment Methods */}
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setCardRejected(true)}
                  className={`flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition cursor-pointer ${
                    cardRejected
                      ? 'border-[#e88c7d]/40 bg-[#1a1412] opacity-65'
                      : 'border-[#f5efe3]/14 bg-[#1a1613] hover:border-[#f5efe3]/30'
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#f5efe3]">
                    <CreditCard className="w-4 h-4 text-[#8ec0f0]" />
                    Mit Karte zahlen
                  </div>
                  <p className="text-xs text-[#9c907f]">
                    EC-Karte / Visa an das Gerät halten
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onBakeryPay?.({
                      triedCard: cardRejected,
                      totalCost: bakeryTotal,
                      label: bakeryBoughtBread
                        ? 'Bäckerei Becker (Brezel, Kaffee & Vollkornbrot)'
                        : 'Bäckerei Becker (Brezel & Kaffee)',
                    })
                  }
                  className="flex flex-col items-start gap-2 rounded-xl border border-[#d4a353]/50 bg-[#1e1914] hover:border-[#e6c589] hover:bg-[#261f18] p-4 text-left transition cursor-pointer"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#f5efe3]">
                    <Banknote className="w-4 h-4 text-[#8fd8b0]" />
                    Bar bezahlen (10 € Schein)
                  </div>
                  <p className="text-xs text-[#c8bca8]">
                    Wechselgeld:{' '}
                    <span className="font-mono text-[#e6c589]">
                      {(10 - bakeryTotal).toFixed(2).replace('.', ',')} €
                    </span>
                  </p>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EPISODE 4 PROP 1: Interactive REWE Pfandautomat                  */}
        {/* ================================================================ */}
        {propId === 'rewe_pfandautomat' && (() => {
          const acceptedCount = PFAND_ITEMS.filter(
            (i) => i.accepted && processedPfandIds.includes(i.id)
          ).length;
          const totalPfand = PFAND_ITEMS.filter(
            (i) => i.accepted && processedPfandIds.includes(i.id)
          ).reduce((sum, i) => sum + i.pfand, 0);
          const allAcceptedDone = acceptedCount === 3;

          return (
            <div>
              <div className="flex items-center justify-between bg-[#162721] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#7bc99f]">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#7bc99f]/35 bg-[#7bc99f]/14">
                    <Recycle className="w-5 h-5 text-[#8fd8b0]" strokeWidth={1.7} />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8fd8b0]">
                      REWE Freiburg · Leergutrücknahme
                    </p>
                    <InteractiveText
                      text="Pfandautomat · Flaschen & Dosen einwerfen"
                      sceneTitle={sceneLabel}
                      disableGenderColors
                      onWordSelect={handleWordSelect}
                      activeExternalWordId={decodedWord?.id}
                      className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                    />
                  </div>
                </div>

                {onBack && (
                  <button
                    type="button"
                    onClick={onBack}
                    className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Zurück
                  </button>
                )}
              </div>

              <div className="border-b border-[#f5efe3]/8 bg-[#1a1613] px-6 py-2.5 text-xs text-[#c8bca8]">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8fd8b0] mr-2">
                  Pfandautomat
                </span>
                Tap any German word to decode, then feed your empty containers into the machine!
              </div>

              {decodedWord && (
                <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                  <PocketDictionaryCard
                    entry={decodedWord}
                    sceneTitle={sceneLabel}
                    onClose={() => setDecodedWord(null)}
                  />
                </div>
              )}

              <div className="p-6 space-y-4 bg-[#14110f]">
                {/* Live Green Machine Screen */}
                <div className="flex items-center justify-between rounded-xl border border-[#7bc99f]/30 bg-[#101c17] px-4 py-3">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8fd8b0] block">
                      Guthaben · Pfandbon
                    </span>
                    <span className="font-mono text-xs text-[#c8bca8]">
                      {acceptedCount} / 3 Pfandflaschen erkannt
                    </span>
                  </div>
                  <span className="font-mono text-2xl font-bold text-[#8fd8b0]">
                    {totalPfand.toFixed(2).replace('.', ',')} €
                  </span>
                </div>

                {/* Authentic Red Machine Rejection Banner (Milchtüte!) */}
                {pfandRejectionMsg && (
                  <div className="flex items-start gap-2.5 rounded-xl border-l-2 border-l-[#e88c7d] bg-[#e88c7d]/12 p-3.5">
                    <AlertTriangle className="w-4 h-4 text-[#e88c7d] shrink-0 mt-0.5" />
                    <InteractiveText
                      text={pfandRejectionMsg}
                      sceneTitle={sceneLabel}
                      onWordSelect={handleWordSelect}
                      activeExternalWordId={decodedWord?.id}
                      className="text-xs sm:text-sm font-medium text-[#f7cbc3]"
                    />
                  </div>
                )}

                {/* 4 Empty Containers to Test */}
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {PFAND_ITEMS.map((item) => {
                    const done = processedPfandIds.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        className={`rounded-xl border p-3.5 transition ${
                          done
                            ? item.accepted
                              ? 'border-[#7bc99f]/45 bg-[#121d18]'
                              : 'border-[#e88c7d]/45 bg-[#201614]'
                            : 'border-[#f5efe3]/12 bg-[#1a1613]'
                        }`}
                      >
                        <InteractiveText
                          text={item.label}
                          sceneTitle={sceneLabel}
                          onWordSelect={handleWordSelect}
                          activeExternalWordId={decodedWord?.id}
                          className="text-xs sm:text-sm font-medium text-[#f5efe3]"
                        />

                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          {done ? (
                            <span
                              className={`font-mono text-[11px] font-medium ${
                                item.accepted ? 'text-[#8fd8b0]' : 'text-[#f0a092]'
                              }`}
                            >
                              {item.accepted
                                ? `+${item.pfand.toFixed(2).replace('.', ',')} € ✓`
                                : 'Kein Pfand ✕'}
                            </span>
                          ) : (
                            <span className="font-mono text-[10px] text-[#9c907f]">
                              Bereit zum Einwurf
                            </span>
                          )}

                          <button
                            type="button"
                            disabled={done}
                            onClick={() => {
                              setProcessedPfandIds((prev) => [...prev, item.id]);
                              if (!item.accepted) {
                                setPfandRejectionMsg(item.statusDe);
                              } else {
                                setPfandRejectionMsg(null);
                              }
                            }}
                            className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                              done
                                ? 'bg-white/8 text-[#7d7263] cursor-default'
                                : 'bg-[#f5efe3] hover:bg-[#e6c589] text-[#110f0d] cursor-pointer'
                            }`}
                          >
                            {done ? 'Geprüft' : 'Einwerfen'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#f5efe3]/8 bg-[#110f0d] px-6 py-4">
                <p className="text-xs text-[#9c907f]">
                  {allAcceptedDone
                    ? 'Alle Pfandflaschen drin — jetzt grünen Knopf drücken!'
                    : 'Wirf alle 3 Pfandflaschen ein (und teste gern die Milchtüte!).'}
                </p>
                <button
                  type="button"
                  disabled={!allAcceptedDone}
                  onClick={onClose}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition shrink-0 ${
                    allAcceptedDone
                      ? 'bg-[#7bc99f] hover:bg-[#95dfb7] text-[#110f0d] cursor-pointer'
                      : 'bg-white/10 text-[#7d7263] cursor-not-allowed'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                  Pfandbon drucken ({totalPfand.toFixed(2).replace('.', ',')} €)
                </button>
              </div>
            </div>
          );
        })()}

        {/* ================================================================ */}
        {/* EPISODE 4 PROP 2: Pure-German REWE Kassenbon Receipt             */}
        {/* ================================================================ */}
        {propId === 'rewe_kassenbon' && (() => {
          const finalTotal = reweUsedPfandbon ? 7.67 : 8.25;
          return (
            <div>
              <div className="flex items-center justify-between bg-[#251917] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#e88c7d]">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e88c7d]/35 bg-[#e88c7d]/14">
                    <Receipt className="w-5 h-5 text-[#f0a092]" strokeWidth={1.7} />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#f0a092]">
                      REWE Markt Freiburg · Kasse 02
                    </p>
                    <InteractiveText
                      text="Kassenbon · Dein Einkauf im Überblick"
                      sceneTitle={sceneLabel}
                      disableGenderColors
                      onWordSelect={handleWordSelect}
                      activeExternalWordId={decodedWord?.id}
                      className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                    />
                  </div>
                </div>

                {onBack && (
                  <button
                    type="button"
                    onClick={onBack}
                    className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Zurück
                  </button>
                )}
              </div>

              {decodedWord && (
                <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                  <PocketDictionaryCard
                    entry={decodedWord}
                    sceneTitle={sceneLabel}
                    onClose={() => setDecodedWord(null)}
                  />
                </div>
              )}

              <div className="p-6 bg-[#14110f]">
                {/* Crisp Thermal-Paper Styled Receipt Card */}
                <div className="mx-auto max-w-md rounded-xl border border-[#f5efe3]/14 bg-[#1c1916] p-5 font-mono text-xs space-y-2.5">
                  <div className="text-center border-b border-dashed border-[#f5efe3]/15 pb-3">
                    <p className="text-[#f5efe3] font-semibold tracking-wider">
                      REWE MARKT FREIBURG
                    </p>
                    <p className="text-[10px] text-[#9c907f] mt-0.5">
                      Kasse 02 · Bediener: Kevin B. · Tag 3 · 16:31
                    </p>
                  </div>

                  {[
                    { item: 'Vollmilch (1 L)', price: '1,19 €' },
                    { item: 'Nudeln (500 g)', price: '1,49 €' },
                    { item: 'Tomatensoße', price: '1,29 €' },
                    { item: 'Äpfel (4 Stück)', price: '1,99 €' },
                    { item: 'Eier (6 Stück)', price: '2,29 €' },
                  ].map((row) => (
                    <div key={row.item} className="flex items-baseline justify-between gap-3">
                      <InteractiveText
                        text={row.item}
                        sceneTitle={sceneLabel}
                        onWordSelect={handleWordSelect}
                        activeExternalWordId={decodedWord?.id}
                        className="font-sans text-sm text-[#f5efe3]"
                      />
                      <span className="text-[#e6dccb] shrink-0">{row.price}</span>
                    </div>
                  ))}

                  {reweUsedPfandbon && (
                    <div className="flex items-baseline justify-between gap-3 border-t border-dashed border-[#f5efe3]/15 pt-2.5 text-[#8fd8b0]">
                      <InteractiveText
                        text="Pfandbon (Leergut abgezogen)"
                        sceneTitle={sceneLabel}
                        disableGenderColors
                        onWordSelect={handleWordSelect}
                        activeExternalWordId={decodedWord?.id}
                        className="font-sans text-sm font-medium text-[#8fd8b0]"
                      />
                      <span className="shrink-0">-0,58 €</span>
                    </div>
                  )}

                  <div className="flex items-baseline justify-between border-t border-[#f5efe3]/20 pt-3 text-sm font-bold text-[#f5efe3]">
                    <InteractiveText
                      text="Summe (Kartenzahlung erfolgt)"
                      sceneTitle={sceneLabel}
                      disableGenderColors
                      onWordSelect={handleWordSelect}
                      activeExternalWordId={decodedWord?.id}
                      className="font-sans text-sm font-semibold text-[#f5efe3]"
                    />
                    <span className="text-[#e6c589]">
                      {finalTotal.toFixed(2).replace('.', ',')} €
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#f5efe3]/8 bg-[#110f0d] px-6 py-4">
                <p className="text-xs text-[#9c907f]">
                  Alles korrekt abgerechnet — ab zum Packtisch!
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full bg-[#f5efe3] hover:bg-[#e6c589] px-5 py-2 text-xs font-semibold tracking-wide text-[#110f0d] transition cursor-pointer shrink-0"
                >
                  <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                  Bon einstecken · Weiter
                </button>
              </div>
            </div>
          );
        })()}

        {/* ================================================================ */}
        {/* EPISODE 5 PROP 1: Interactive 4-Bin German Mülltrennung Sorter   */}
        {/* ================================================================ */}
        {propId === 'stusie_muelltrennung' && (() => {
          const remaining = TRASH_ITEMS.filter((i) => !sortedTrashIds.includes(i.id));
          const currentTrash = remaining[0];
          const allSorted = remaining.length === 0;

          return (
            <div>
              <div className="flex items-center justify-between bg-[#1d221c] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#d4a353]">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#d4a353]/35 bg-[#d4a353]/12">
                    <Trash2 className="w-5 h-5 text-[#e6c589]" strokeWidth={1.7} />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#d4a353]">
                      StuSie Flur 2 · Gemeinschaftsküche
                    </p>
                    <InteractiveText
                      text="Mülltrennung · Vier Tonnen richtig sortieren"
                      sceneTitle={sceneLabel}
                      disableGenderColors
                      onWordSelect={handleWordSelect}
                      activeExternalWordId={decodedWord?.id}
                      className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                    />
                  </div>
                </div>

                {onBack && (
                  <button
                    type="button"
                    onClick={onBack}
                    className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Zurück
                  </button>
                )}
              </div>

              <div className="border-b border-[#f5efe3]/8 bg-[#1a1613] px-6 py-2.5 text-xs text-[#c8bca8]">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d4a353] mr-2">
                  4-Bin Challenge
                </span>
                Tap any German item word to decode it, then click the right German bin!
              </div>

              {decodedWord && (
                <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                  <PocketDictionaryCard
                    entry={decodedWord}
                    sceneTitle={sceneLabel}
                    onClose={() => setDecodedWord(null)}
                  />
                </div>
              )}

              <div className="p-6 space-y-4 bg-[#14110f]">
                {/* Progress Strip */}
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[11px] text-[#c8bca8]">
                    Sortiert: {sortedTrashIds.length} / {TRASH_ITEMS.length}
                  </span>
                  <div className="flex gap-1.5">
                    {TRASH_ITEMS.map((item) => (
                      <span
                        key={item.id}
                        className={`h-2 w-6 rounded-full transition ${
                          sortedTrashIds.includes(item.id) ? 'bg-[#7bc99f]' : 'bg-white/12'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {trashErrorMsg && (
                  <div className="flex items-start gap-2.5 rounded-xl border-l-2 border-l-[#e88c7d] bg-[#e88c7d]/12 p-3.5">
                    <AlertTriangle className="w-4 h-4 text-[#e88c7d] shrink-0 mt-0.5" />
                    <InteractiveText
                      text={trashErrorMsg}
                      sceneTitle={sceneLabel}
                      onWordSelect={handleWordSelect}
                      activeExternalWordId={decodedWord?.id}
                      className="text-xs sm:text-sm font-medium text-[#f7cbc3]"
                    />
                  </div>
                )}

                {allSorted ? (
                  <div className="rounded-xl border border-[#7bc99f]/35 bg-[#121e18] p-5 text-center space-y-1.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8fd8b0]">
                      Alle vier Tonnen perfekt sortiert!
                    </p>
                    <p className="font-editorial text-lg text-[#f5efe3]">
                      Herr Hoffmann ist heute sicher stolz auf unseren Flur!
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="rounded-xl border border-[#d4a353]/30 bg-[#1c1814] p-5 text-center">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9c907f] block mb-1.5">
                        Wohin gehört das?
                      </span>
                      <InteractiveText
                        text={currentTrash.label}
                        sceneTitle={sceneLabel}
                        onWordSelect={handleWordSelect}
                        activeExternalWordId={decodedWord?.id}
                        className="font-editorial text-xl font-medium text-[#f5efe3]"
                      />
                    </div>

                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {TRASH_BINS.map((bin) => (
                        <button
                          key={bin.id}
                          type="button"
                          onClick={() => {
                            if (bin.id === currentTrash.correctBin) {
                              setSortedTrashIds((prev) => [...prev, currentTrash.id]);
                              setTrashErrorMsg(null);
                            } else {
                              setTrashErrorMsg(currentTrash.hintDe);
                            }
                          }}
                          className={`rounded-xl border px-4 py-3.5 text-left font-mono text-xs font-semibold transition cursor-pointer ${bin.colorClass}`}
                        >
                          {bin.label}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#f5efe3]/8 bg-[#110f0d] px-6 py-4">
                <p className="text-xs text-[#9c907f]">
                  {allSorted
                    ? 'Perfekte Mülltrennung! Bereit für den Hausmeister-Check.'
                    : 'Sortiere alle 5 Sachen in die richtige Tonne.'}
                </p>
                <button
                  type="button"
                  disabled={!allSorted}
                  onClick={onClose}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition shrink-0 ${
                    allSorted
                      ? 'bg-[#f5efe3] hover:bg-[#e6c589] text-[#110f0d] cursor-pointer'
                      : 'bg-white/10 text-[#7d7263] cursor-not-allowed'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                  Küche fertig · Weiter
                </button>
              </div>
            </div>
          );
        })()}

        {/* ================================================================ */}
        {/* EPISODE 5 PROP 2: Freiburg Altstadt Historic Sightseeing Signpost*/}
        {/* ================================================================ */}
        {propId === 'freiburg_altstadt_karte' && (
          <div>
            <div className="flex items-center justify-between bg-[#2b2017] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#d4a353]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e6c589]/35 bg-[#d4a353]/14">
                  <Compass className="w-5 h-5 text-[#e6c589]" strokeWidth={1.7} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#e6c589]">
                    Stadt Freiburg im Breisgau · Altstadt
                  </p>
                  <InteractiveText
                    text="Wegweiser · Sehenswürdigkeiten am Augustinerplatz"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                  />
                </div>
              </div>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Zurück
                </button>
              )}
            </div>

            <div className="border-b border-[#f5efe3]/8 bg-[#1a1613] px-6 py-2.5 text-xs text-[#c8bca8]">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d4a353] mr-2">
                Altstadt Signpost
              </span>
              Roam Freiburg at sunset — tap any German landmark description to decode!
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 grid gap-3 sm:grid-cols-2 bg-[#14110f]">
              {[
                {
                  title: 'Freiburger Münster',
                  dist: '3 Min. zu Fuß',
                  desc: 'Roter Turm (116 Meter hoch) — über siebenhundert Jahre Geschichte mitten in der Altstadt.',
                },
                {
                  title: 'Schlossberg & Aussicht',
                  dist: '12 Min. bergauf',
                  desc: 'Grüner Berg direkt hinter der Stadt — bester Blick im Sonnenuntergang über Freiburg und den Schwarzwald.',
                },
                {
                  title: 'Dreisam-Ufer',
                  dist: '5 Min. südlich',
                  desc: 'Frischer Fluss, Fahrradweg und ruhige Steine zum Sitzen am Abend.',
                },
                {
                  title: 'Uni-Mensa Rempartstraße',
                  dist: '4 Min. westlich',
                  desc: 'Studenten-Mensa und sonniger Innenhof mitten im Uni-Viertel — täglicher Mittagstisch.',
                },
              ].map((spot) => (
                <div
                  key={spot.title}
                  className="rounded-xl border border-[#f5efe3]/12 bg-[#1b1714] p-4 space-y-1.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-editorial text-base font-medium text-[#e6c589]">
                      {spot.title}
                    </span>
                    <span className="font-mono text-[10px] text-[#8fd8b0] shrink-0">
                      {spot.dist}
                    </span>
                  </div>
                  <InteractiveText
                    text={spot.desc}
                    sceneTitle={sceneLabel}
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-xs sm:text-sm text-[#e6dccb] leading-relaxed"
                  />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[#f5efe3]/8 bg-[#110f0d] px-6 py-4">
              <p className="text-xs text-[#9c907f]">
                Blick nach oben zum leuchtenden Münster…
              </p>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full bg-[#f5efe3] hover:bg-[#e6c589] px-5 py-2 text-xs font-semibold tracking-wide text-[#110f0d] transition cursor-pointer shrink-0"
              >
                <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                Weiter spazieren
              </button>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EPISODE 6 PROP 1: Pure-German Uni-Mensa Speiseplan & UniCard     */}
        {/* ================================================================ */}
        {propId === 'mensa_speiseplan' && (
          <div>
            <div className="flex items-center justify-between bg-[#221d17] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#d4a353]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e6c589]/35 bg-[#d4a353]/14">
                  <UtensilsCrossed className="w-5 h-5 text-[#e6c589]" strokeWidth={1.7} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#e6c589]">
                    Studierendenwerk Freiburg · Mensa Rempartstraße
                  </p>
                  <InteractiveText
                    text="Speiseplan · Tagesgerichte & Preise"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                  />
                </div>
              </div>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Zurück
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f5efe3]/8 bg-[#1a1613] px-6 py-2.5 text-xs text-[#c8bca8]">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d4a353] mr-2">
                  Mensa Speiseplan
                </span>
                Tap words to decode, toggle your UniCard, and pick today’s lunch!
              </div>
              <button
                type="button"
                onClick={() => setMensaUseCard((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold transition cursor-pointer ${
                  mensaUseCard
                    ? 'border-[#7bc99f]/55 bg-[#7bc99f]/16 text-[#8fd8b0]'
                    : 'border-[#e88c7d]/50 bg-[#e88c7d]/14 text-[#f0a092]'
                }`}
              >
                <CreditCard className="w-3.5 h-3.5" />
                {mensaUseCard ? 'UniCard aktiv (Studierendenpreis)' : 'Ohne UniCard (Gästepreis!)'}
              </button>
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 space-y-3 bg-[#14110f]">
              {[
                {
                  id: 'spaetzle' as const,
                  badge: 'Vegetarisch · Badisch',
                  title: 'Tagesgericht 1: Käsespätzle mit Röstzwiebeln und Salat',
                  studPrice: 3.4,
                  guestPrice: 5.9,
                },
                {
                  id: 'curry' as const,
                  badge: 'Vegan · Klimateller',
                  title: 'Tagesgericht 2: Linsencurry mit Basmatireis (Beilage: Salat)',
                  studPrice: 3.1,
                  guestPrice: 5.6,
                },
                {
                  id: 'schnitzel' as const,
                  badge: 'Klassiker',
                  title: 'Tagesgericht 3: Hähnchen-Schnitzel mit Pommes',
                  studPrice: 3.9,
                  guestPrice: 6.4,
                },
              ].map((dish) => {
                const price = mensaUseCard ? dish.studPrice : dish.guestPrice;
                return (
                  <div
                    key={dish.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#f5efe3]/12 bg-[#1b1714] p-4"
                  >
                    <div className="space-y-1 flex-1">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8fd8b0]">
                        {dish.badge}
                      </span>
                      <InteractiveText
                        text={dish.title}
                        sceneTitle={sceneLabel}
                        onWordSelect={handleWordSelect}
                        activeExternalWordId={decodedWord?.id}
                        className="text-sm font-medium text-[#f5efe3]"
                      />
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                      <div className="text-right">
                        <span className="font-mono text-base font-bold text-[#e6c589] block">
                          {price.toFixed(2).replace('.', ',')} €
                        </span>
                        <span className="font-mono text-[10px] text-[#9c907f]">
                          {mensaUseCard ? 'Studierende' : 'Gästepreis'}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onMensaSelect?.({
                            mealId: dish.id,
                            usedUniCard: mensaUseCard,
                            cost: price,
                            label: `Uni-Mensa (${
                              dish.id === 'spaetzle'
                                ? 'Käsespätzle'
                                : dish.id === 'curry'
                                ? 'Linsencurry'
                                : 'Schnitzel'
                            })`,
                          })
                        }
                        className="rounded-full bg-[#f5efe3] hover:bg-[#e6c589] px-4 py-2 text-xs font-semibold text-[#110f0d] transition cursor-pointer"
                      >
                        Wählen
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EPISODE 6 PROP 2: Campus „Schwarzes Brett“ Weekly Pinboard       */}
        {/* ================================================================ */}
        {propId === 'uni_wochenplan' && (
          <div>
            <div className="flex items-center justify-between bg-[#1b222c] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#7db4e8]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#7db4e8]/35 bg-[#7db4e8]/14">
                  <CalendarDays className="w-5 h-5 text-[#8ec0f0]" strokeWidth={1.7} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8ec0f0]">
                    Universität Freiburg · Kollegiengebäude I
                  </p>
                  <InteractiveText
                    text="Schwarzes Brett · Wochenplan & Freizeit"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                  />
                </div>
              </div>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Zurück
                </button>
              )}
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 grid gap-3 sm:grid-cols-2 bg-[#14110f]">
              {[
                {
                  day: 'Am Montag · 10:00 Uhr',
                  title: 'Erste Vorlesung im Hörsaal',
                  desc: 'Alle neuen Studierenden können direkt im Innenhof Kaffee holen.',
                },
                {
                  day: 'Am Mittwoch · 18:00 Uhr',
                  title: 'Sprachcafé International',
                  desc: 'Deutsch sprechen, neue Freunde treffen und zusammen plaudern!',
                },
                {
                  day: 'Am Freitag · 16:00 Uhr',
                  title: 'Fahrrad-Werkstatt am Campus',
                  desc: 'Hier kannst du dein Fahrrad kostenlos reparieren und prüfen.',
                },
                {
                  day: 'Am Samstag · 10:00 Uhr',
                  title: 'Münstermarkt & Schlossberg-Wanderung',
                  desc: 'Frisches Obst kaufen, fotografieren und hoch in den Schwarzwald wandern!',
                },
              ].map((card) => (
                <div
                  key={card.day}
                  className="rounded-xl border border-[#f5efe3]/12 bg-[#1b1714] p-4 space-y-1.5"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8ec0f0] block">
                    {card.day}
                  </span>
                  <InteractiveText
                    text={card.title}
                    sceneTitle={sceneLabel}
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-base font-medium text-[#e6c589]"
                  />
                  <InteractiveText
                    text={card.desc}
                    sceneTitle={sceneLabel}
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-xs sm:text-sm text-[#e6dccb] leading-relaxed"
                  />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[#f5efe3]/8 bg-[#110f0d] px-6 py-4">
              <p className="text-xs text-[#9c907f]">
                Zurück zu Lukas, Mina und Jonas auf die sonnige Bank!
              </p>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full bg-[#f5efe3] hover:bg-[#e6c589] px-5 py-2 text-xs font-semibold tracking-wide text-[#110f0d] transition cursor-pointer shrink-0"
              >
                <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                Gelesen · Weiter
              </button>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EPISODE 7 PROP 1: Münstermarkt Black Forest Stand & Weight Math  */}
        {/* ================================================================ */}
        {propId === 'muenstermarkt_stand' && (() => {
          const baseTotal = 6.4; // 4,80 € Bergkäse (200g) + 1,60 € Trauben (500g)
          const total = marketAddSausage ? baseTotal + 4.0 : baseTotal;

          return (
            <div>
              <div className="flex items-center justify-between bg-[#2b2016] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#d4a353]">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e6c589]/35 bg-[#d4a353]/14">
                    <Scale className="w-5 h-5 text-[#e6c589]" strokeWidth={1.7} />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#e6c589]">
                      Freiburger Münstermarkt · Schwarzwald-Stand
                    </p>
                    <InteractiveText
                      text="Preistafel · Gewichte & Spezialitäten"
                      sceneTitle={sceneLabel}
                      disableGenderColors
                      onWordSelect={handleWordSelect}
                      activeExternalWordId={decodedWord?.id}
                      className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                    />
                  </div>
                </div>

                {onBack && (
                  <button
                    type="button"
                    onClick={onBack}
                    className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Zurück
                  </button>
                )}
              </div>

              {decodedWord && (
                <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                  <PocketDictionaryCard
                    entry={decodedWord}
                    sceneTitle={sceneLabel}
                    onClose={() => setDecodedWord(null)}
                  />
                </div>
              )}

              <div className="p-6 space-y-3 bg-[#14110f]">
                {[
                  {
                    item: 'Bergkäse aus dem Schwarzwald (200 Gramm · 2,40 € / 100 g)',
                    price: '4,80 €',
                    included: true,
                  },
                  {
                    item: 'Frische Trauben (ein halbes Kilo · 3,20 € / Kilo)',
                    price: '1,60 €',
                    included: true,
                  },
                ].map((row) => (
                  <div
                    key={row.item}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#f5efe3]/12 bg-[#1b1714] px-4 py-3"
                  >
                    <InteractiveText
                      text={row.item}
                      sceneTitle={sceneLabel}
                      onWordSelect={handleWordSelect}
                      activeExternalWordId={decodedWord?.id}
                      className="text-xs sm:text-sm text-[#f5efe3]"
                    />
                    <span className="font-mono text-sm font-semibold text-[#e6c589] shrink-0">
                      {row.price}
                    </span>
                  </div>
                ))}

                {/* Optional Iconic Freiburg Lange Rote Toggle */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#d4a353]/35 bg-[#201913] px-4 py-3.5">
                  <div className="flex-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#e6c589] block mb-0.5">
                      Freiburger Klassiker (+4,00 €)
                    </span>
                    <InteractiveText
                      text="Eine Lange Rote im Brötchen (frisch vom Grill, mit oder ohne Zwiebeln!)"
                      sceneTitle={sceneLabel}
                      onWordSelect={handleWordSelect}
                      activeExternalWordId={decodedWord?.id}
                      className="text-xs sm:text-sm font-medium text-[#f5efe3]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setMarketAddSausage((v) => !v)}
                    className={`shrink-0 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold transition cursor-pointer ${
                      marketAddSausage
                        ? 'border-[#7bc99f] bg-[#7bc99f] text-[#110f0d]'
                        : 'border-[#f5efe3]/25 bg-white/6 text-[#e6dccb]'
                    }`}
                  >
                    {marketAddSausage ? 'Mit dabei ✓ (+4,00 €)' : 'Hinzufügen (+4,00 €)'}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#f5efe3]/8 bg-[#110f0d] px-6 py-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9c907f] block">
                    Gesamtbetrag (Barzahlung)
                  </span>
                  <span className="font-mono text-lg font-bold text-[#e6c589]">
                    {total.toFixed(2).replace('.', ',')} €
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onMarketBuy?.({
                      boughtSausage: marketAddSausage,
                      cost: total,
                      label: marketAddSausage
                        ? 'Münstermarkt (Bergkäse, Trauben & Lange Rote)'
                        : 'Münstermarkt (Bergkäse & Trauben)',
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#f5efe3] hover:bg-[#e6c589] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#110f0d] transition cursor-pointer shrink-0"
                >
                  <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                  Bar bezahlen · Weiter
                </button>
              </div>
            </div>
          );
        })()}

        {/* ================================================================ */}
        {/* EPISODE 7 PROP 2: Pure-German Freiburg Wetterbericht Forecast    */}
        {/* ================================================================ */}
        {propId === 'freiburg_wetter_app' && (
          <div>
            <div className="flex items-center justify-between bg-[#162330] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#7db4e8]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#7db4e8]/35 bg-[#7db4e8]/14">
                  <CloudSun className="w-5 h-5 text-[#8ec0f0]" strokeWidth={1.7} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8ec0f0]">
                    Wetterbericht · Freiburg im Breisgau
                  </p>
                  <InteractiveText
                    text="Wochenend-Wetter & Hinweis zur Sonntagsruhe"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                  />
                </div>
              </div>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Zurück
                </button>
              )}
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 grid gap-3 sm:grid-cols-3 bg-[#14110f]">
              {[
                {
                  day: 'Heute · Samstag',
                  temp: '16 °C',
                  desc: 'Sonnig am Vormittag, oben auf dem Schlossberg kühl und windig!',
                  accent: 'text-[#e6c589]',
                },
                {
                  day: 'Morgen · Sonntag',
                  temp: '11 °C',
                  desc: 'Bewölkt und abends regnerisch. Hinweis: Sonntagsruhe — Geschäfte geschlossen!',
                  accent: 'text-[#8ec0f0]',
                },
                {
                  day: 'Montag',
                  temp: '13 °C',
                  desc: 'Kühl am Morgen, später freundlich. Warme Jacke und Schal mitnehmen!',
                  accent: 'text-[#8fd8b0]',
                },
              ].map((w) => (
                <div
                  key={w.day}
                  className="rounded-xl border border-[#f5efe3]/12 bg-[#1a1816] p-4 space-y-2"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9c907f] block">
                    {w.day}
                  </span>
                  <span className={`font-mono text-2xl font-bold block ${w.accent}`}>
                    {w.temp}
                  </span>
                  <InteractiveText
                    text={w.desc}
                    sceneTitle={sceneLabel}
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-xs text-[#e6dccb] leading-relaxed"
                  />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[#f5efe3]/8 bg-[#110f0d] px-6 py-4">
              <p className="text-xs text-[#9c907f]">
                Brrr — der Herbstwind auf dem Schlossberg wird frisch!
              </p>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full bg-[#f5efe3] hover:bg-[#e6c589] px-5 py-2 text-xs font-semibold tracking-wide text-[#110f0d] transition cursor-pointer shrink-0"
              >
                <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                Handy einstecken · Weiter
              </button>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EPISODE 8 PROP 1: Pure-German Hausarztpraxis Sprechzeiten Plaque */}
        {/* ================================================================ */}
        {propId === 'praxis_sprechstunde' && (
          <div>
            <div className="flex items-center justify-between bg-[#152421] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#7bc99f]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#7bc99f]/35 bg-[#7bc99f]/14">
                  <Stethoscope className="w-5 h-5 text-[#8fd8b0]" strokeWidth={1.7} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8fd8b0]">
                    Praxis Dr. med. Sabine Lindner · Allgemeinmedizin
                  </p>
                  <InteractiveText
                    text="Sprechzeiten & Akutsprechstunde (Alle Kassen)"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                  />
                </div>
              </div>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Zurück
                </button>
              )}
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 space-y-3 bg-[#14110f]">
              {[
                {
                  label: 'Reguläre Sprechzeiten',
                  text: 'Montag bis Freitag: von 08:00 bis 12:00 Uhr · Dienstag & Donnerstag: von 15:00 bis 18:00 Uhr.',
                },
                {
                  label: 'Offene Akutsprechstunde (ohne Termin)',
                  text: 'Jeden Vormittag ab 09:30 Uhr bei Fieber, Husten oder akuten Schmerzen.',
                },
                {
                  label: 'Wichtiger Hinweis für Kassenpatienten',
                  text: 'Bitte am Empfang immer sofort Ihre elektronische Versichertenkarte vorzeigen!',
                },
              ].map((block) => (
                <div
                  key={block.label}
                  className="rounded-xl border border-[#f5efe3]/12 bg-[#1a1816] p-4 space-y-1"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8fd8b0] block">
                    {block.label}
                  </span>
                  <InteractiveText
                    text={block.text}
                    sceneTitle={sceneLabel}
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-xs sm:text-sm text-[#f5efe3]"
                  />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[#f5efe3]/8 bg-[#110f0d] px-6 py-4">
              <p className="text-xs text-[#9c907f]">
                Es ist 09:40 Uhr — die Akutsprechstunde läuft gerade!
              </p>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full bg-[#f5efe3] hover:bg-[#e6c589] px-5 py-2 text-xs font-semibold tracking-wide text-[#110f0d] transition cursor-pointer shrink-0"
              >
                <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                Praxis betreten · Weiter
              </button>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EPISODE 8 PROP 2: Löwen-Apotheke Dosage Label & Checkout         */}
        {/* ================================================================ */}
        {propId === 'apotheke_dosierung' && (
          <div>
            <div className="flex items-center justify-between bg-[#261a18] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#e88c7d]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e88c7d]/35 bg-[#e88c7d]/14">
                  <Pill className="w-5 h-5 text-[#f0a092]" strokeWidth={1.7} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#f0a092]">
                    Löwen-Apotheke Freiburg · Rezept & Packung
                  </p>
                  <InteractiveText
                    text="Dosierung & Einnahme · Bitte genau prüfen"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                  />
                </div>
              </div>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Zurück
                </button>
              )}
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 space-y-4 bg-[#14110f]">
              <div className="rounded-xl border border-[#f5efe3]/14 bg-[#1b1714] p-4 space-y-3">
                <div className="flex items-baseline justify-between gap-2 border-b border-dashed border-[#f5efe3]/12 pb-2.5">
                  <InteractiveText
                    text="Halstabletten (Rezept-Zuzahlung): 3× täglich 1 Tablette nach dem Essen mit viel Wasser."
                    sceneTitle={sceneLabel}
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-xs sm:text-sm text-[#f5efe3]"
                  />
                  <span className="font-mono text-sm font-semibold text-[#e6c589] shrink-0">
                    5,00 €
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <InteractiveText
                    text="Kräuter-Hustensaft: Abends 1 Löffel vor dem Schlafen — nicht auf leeren Magen!"
                    sceneTitle={sceneLabel}
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-xs sm:text-sm text-[#f5efe3]"
                  />
                  <span className="font-mono text-sm font-semibold text-[#e6c589] shrink-0">
                    7,50 €
                  </span>
                </div>
              </div>

              {/* Active Comprehension Verification before checkout */}
              <div className="space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d4a353]">
                  Herr Kramer fragt: Wann nehmen Sie die Halstabletten?
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setDosageChoice('nach')}
                    className={`rounded-xl border px-4 py-3 text-left text-xs sm:text-sm font-medium transition cursor-pointer ${
                      dosageChoice === 'nach'
                        ? 'border-[#7bc99f] bg-[#7bc99f]/18 text-[#f5efe3]'
                        : 'border-[#f5efe3]/14 bg-[#1a1613] text-[#c8bca8] hover:border-[#d4a353]'
                    }`}
                  >
                    3× täglich <strong>nach dem Essen</strong>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDosageChoice('vor')}
                    className={`rounded-xl border px-4 py-3 text-left text-xs sm:text-sm font-medium transition cursor-pointer ${
                      dosageChoice === 'vor'
                        ? 'border-[#e88c7d] bg-[#e88c7d]/16 text-[#f5efe3]'
                        : 'border-[#f5efe3]/14 bg-[#1a1613] text-[#c8bca8] hover:border-[#d4a353]'
                    }`}
                  >
                    3× täglich <strong>vor dem Essen</strong> (leerer Magen)
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[#f5efe3]/8 bg-[#110f0d] px-6 py-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9c907f] block">
                  Gesamt (Zuzahlung + Hustensaft)
                </span>
                <span className="font-mono text-lg font-bold text-[#e6c589]">12,50 €</span>
              </div>
              <button
                type="button"
                disabled={!dosageChoice}
                onClick={() =>
                  onApothekePay?.({
                    understoodDosage: dosageChoice === 'nach',
                    cost: 12.5,
                    label: 'Löwen-Apotheke (Halstabletten & Hustensaft)',
                  })
                }
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide transition shrink-0 ${
                  dosageChoice
                    ? 'bg-[#f5efe3] hover:bg-[#e6c589] text-[#110f0d] cursor-pointer'
                    : 'bg-white/10 text-[#7d7263] cursor-not-allowed'
                }`}
              >
                <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                12,50 € bezahlen · Weiter
              </button>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EPISODE 9 PROP 1: Sparkasse Freiburg Kontomodelle (Campus vs Pay)*/}
        {/* ================================================================ */}
        {propId === 'sparkasse_konto_info' && (
          <div>
            <div className="flex items-center justify-between bg-[#2b1719] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#e88c7d]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e88c7d]/35 bg-[#e88c7d]/14">
                  <Landmark className="w-5 h-5 text-[#f0a092]" strokeWidth={1.7} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#f0a092]">
                    Sparkasse Freiburg · Kontoeröffnung
                  </p>
                  <InteractiveText
                    text="Girokonto-Vergleich · Welches Konto passt zu Ihnen?"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                  />
                </div>
              </div>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Zurück
                </button>
              )}
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 grid gap-3 sm:grid-cols-2 bg-[#14110f]">
              <div className="flex flex-col justify-between rounded-xl border border-[#7bc99f]/40 bg-[#15201a] p-4 space-y-3">
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-editorial text-lg font-medium text-[#8fd8b0]">
                      Girokonto Campus
                    </span>
                    <span className="font-mono text-base font-bold text-[#8fd8b0]">
                      0,00 € / Monat
                    </span>
                  </div>
                  <InteractiveText
                    text="Kontoführung gebührenfrei für Studierende. Inklusive Girocard, deutsche IBAN und Lastschrift für die Miete!"
                    sceneTitle={sceneLabel}
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-xs sm:text-sm text-[#e6dccb] leading-relaxed"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => onBankSelect?.({ pickedCampus: true })}
                  className="w-full rounded-full bg-[#f5efe3] hover:bg-[#e6c589] py-2 text-xs font-semibold text-[#110f0d] transition cursor-pointer"
                >
                  Girokonto Campus wählen (0,00 €)
                </button>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-[#f5efe3]/14 bg-[#1a1613] p-4 space-y-3">
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-editorial text-lg font-medium text-[#f5efe3]">
                      Klassik-Konto
                    </span>
                    <span className="font-mono text-base font-bold text-[#e6c589]">
                      6,90 € / Monat
                    </span>
                  </div>
                  <InteractiveText
                    text="Standard-Girokonto mit monatlicher Gebühr. Gleiche Girocard und IBAN wie beim Campus-Konto."
                    sceneTitle={sceneLabel}
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-xs sm:text-sm text-[#c8bca8] leading-relaxed"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => onBankSelect?.({ pickedCampus: false })}
                  className="w-full rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 py-2 text-xs font-semibold text-[#e6dccb] transition cursor-pointer"
                >
                  Klassik-Konto wählen (6,90 €)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EPISODE 9 PROP 2: German Prepaid SIM vs 24-Month Contract Trap   */}
        {/* ================================================================ */}
        {propId === 'sim_tarif_karte' && (
          <div>
            <div className="flex items-center justify-between bg-[#18222e] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#7db4e8]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#7db4e8]/35 bg-[#7db4e8]/14">
                  <Smartphone className="w-5 h-5 text-[#8ec0f0]" strokeWidth={1.7} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8ec0f0]">
                    Freiburger Handy-Shop · Neue +49 Nummer
                  </p>
                  <InteractiveText
                    text="Mobilfunk-Tarife · Prepaid oder Laufzeitvertrag?"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                  />
                </div>
              </div>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Zurück
                </button>
              )}
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 grid gap-3 sm:grid-cols-2 bg-[#14110f]">
              <div className="flex flex-col justify-between rounded-xl border border-[#7bc99f]/40 bg-[#15201a] p-4 space-y-3">
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-editorial text-lg font-medium text-[#8fd8b0]">
                      Prepaid-Starterpaket
                    </span>
                    <span className="font-mono text-base font-bold text-[#8fd8b0]">
                      9,99 € / 4 Wo.
                    </span>
                  </div>
                  <InteractiveText
                    text="15 GB Datenvolumen, Allnet-Flat, ohne Vertrag und jederzeit kündbar. Aktivierung sofort nach Ausweis-Prüfung!"
                    sceneTitle={sceneLabel}
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-xs sm:text-sm text-[#e6dccb] leading-relaxed"
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onSimSelect?.({
                      pickedPrepaid: true,
                      cost: 9.99,
                      label: 'Handy-Shop (Prepaid SIM-Karte 15 GB)',
                    })
                  }
                  className="w-full rounded-full bg-[#f5efe3] hover:bg-[#e6c589] py-2 text-xs font-semibold text-[#110f0d] transition cursor-pointer"
                >
                  Prepaid kaufen (9,99 €)
                </button>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-[#e88c7d]/30 bg-[#1d1514] p-4 space-y-3">
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-editorial text-lg font-medium text-[#f0a092]">
                      Premium-Vertrag
                    </span>
                    <span className="font-mono text-base font-bold text-[#e6c589]">
                      29,99 € / Monat
                    </span>
                  </div>
                  <InteractiveText
                    text="Mindestlaufzeit: 24 Monate fester Vertrag! Kündigung erst nach zwei Jahren möglich."
                    sceneTitle={sceneLabel}
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-xs sm:text-sm text-[#c8bca8] leading-relaxed"
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onSimSelect?.({
                      pickedPrepaid: false,
                      cost: 9.99,
                      label: 'Handy-Shop (auf Prepaid gewechselt · 9,99 €)',
                    })
                  }
                  className="w-full rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 py-2 text-xs font-semibold text-[#e6dccb] transition cursor-pointer"
                >
                  24-Monate-Vertrag wählen
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EPISODE 10 PROP 1: Yellow German DHL Benachrichtigungskarte      */}
        {/* ================================================================ */}
        {propId === 'dhl_abholkarte' && (
          <div>
            <div className="flex items-center justify-between bg-[#2b2410] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#e8b931]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e8b931]/50 bg-[#e8b931]/16">
                  <Mail className="w-5 h-5 text-[#f5cf5b]" strokeWidth={1.8} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#f5cf5b]">
                    DHL · Benachrichtigungskarte
                  </p>
                  <InteractiveText
                    text="Leider konnten wir Sie nicht antreffen!"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-[#faf6ee]"
                  />
                </div>
              </div>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Zurück
                </button>
              )}
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 space-y-4 bg-[#14110f]">
              <div className="rounded-xl border border-[#e8b931]/35 bg-[#1e1a10] p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f5efe3]/10 pb-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f5cf5b]">
                    Empfänger: {playerName} · Zimmer 204
                  </span>
                  <span className="font-mono text-[11px] text-[#c8bca8]">
                    Zustellversuch: Donnerstag
                  </span>
                </div>

                <InteractiveText
                  text="Ihr Paket liegt ab sofort zur Abholung bereit: Kiosk & DHL-Paketshop Demir, Sundgauallee 42 (Mo–Sa 08:00–19:00 Uhr)."
                  sceneTitle={sceneLabel}
                  onWordSelect={handleWordSelect}
                  activeExternalWordId={decodedWord?.id}
                  className="text-sm text-[#f5efe3] leading-relaxed"
                />

                <div className="grid gap-2 sm:grid-cols-2 pt-1">
                  <div className="rounded-lg border border-[#f5efe3]/10 bg-[#14110d] px-3 py-2">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d4a353]">
                      Abholfrist
                    </p>
                    <InteractiveText
                      text="Lagerfrist: 7 Werktage — danach geht das Paket zurück an den Absender."
                      sceneTitle={sceneLabel}
                      onWordSelect={handleWordSelect}
                      activeExternalWordId={decodedWord?.id}
                      className="text-xs text-[#e6dccb] mt-0.5"
                    />
                  </div>
                  <div className="rounded-lg border border-[#7bc99f]/25 bg-[#121a15] px-3 py-2">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8fd8b0]">
                      Wichtiger Hinweis
                    </p>
                    <InteractiveText
                      text="Bitte diese Karte und Ihren gültigen Ausweis (Reisepass) mitbringen!"
                      sceneTitle={sceneLabel}
                      onWordSelect={handleWordSelect}
                      activeExternalWordId={decodedWord?.id}
                      className="text-xs text-[#e6dccb] mt-0.5"
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => onDhlCardDecision?.({ broughtPassport: true })}
                  className="rounded-full bg-[#f5efe3] hover:bg-[#e6c589] py-2.5 px-4 text-xs font-semibold text-[#110f0d] transition cursor-pointer"
                >
                  Gelbe Karte + Reisepass einpacken
                </button>
                <button
                  type="button"
                  onClick={() => onDhlCardDecision?.({ broughtPassport: false })}
                  className="rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 py-2.5 px-4 text-xs font-semibold text-[#e6dccb] transition cursor-pointer"
                >
                  Nur mit der gelben Karte loslaufen
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EPISODE 10 PROP 2: DHL Shipping Label & Scanner Signature Check  */}
        {/* ================================================================ */}
        {propId === 'dhl_paket_etikett' && (
          <div>
            <div className="flex items-center justify-between bg-[#1c1813] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#d4a353]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#d4a353]/40 bg-[#d4a353]/14">
                  <Package className="w-5 h-5 text-[#e6c589]" strokeWidth={1.7} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#e6c589]">
                    Kiosk & Paketshop Demir · Paket-Etikett
                  </p>
                  <InteractiveText
                    text="Sendungsnummer prüfen & unterschreiben"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                  />
                </div>
              </div>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Zurück
                </button>
              )}
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 space-y-4 bg-[#14110f]">
              <div className="rounded-xl border border-[#f5efe3]/15 bg-[#1b1815] p-5 font-mono text-xs space-y-3">
                <div className="flex items-center justify-between border-b border-dashed border-[#f5efe3]/15 pb-2.5">
                  <span className="text-[#e6c589] font-semibold">DHL PAKET INTERNATIONAL</span>
                  <span className="text-[#9c907f]">Nr. 0034 0434 2048 91</span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#9c907f]">
                      Absender
                    </p>
                    <InteractiveText
                      text="Familie aus der Heimat · Heimatadresse"
                      sceneTitle={sceneLabel}
                      onWordSelect={handleWordSelect}
                      activeExternalWordId={decodedWord?.id}
                      className="text-xs text-[#c8bca8]"
                    />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#8fd8b0]">
                      Empfänger
                    </p>
                    <InteractiveText
                      text={`${playerName} · Studentensiedlung Sundgauallee 36 · Zimmer 204 · 79114 Freiburg`}
                      sceneTitle={sceneLabel}
                      onWordSelect={handleWordSelect}
                      activeExternalWordId={decodedWord?.id}
                      className="text-xs text-[#f5efe3]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => onDhlLabelSign?.({ checkedLabelCarefully: true })}
                  className="rounded-full bg-[#f5efe3] hover:bg-[#e6c589] py-2.5 px-4 text-xs font-semibold text-[#110f0d] transition cursor-pointer"
                >
                  Empfänger & Zimmer 204 prüfen → unterschreiben
                </button>
                <button
                  type="button"
                  onClick={() => onDhlLabelSign?.({ checkedLabelCarefully: false })}
                  className="rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 py-2.5 px-4 text-xs font-semibold text-[#e6dccb] transition cursor-pointer"
                >
                  Sofort blind auf dem Scanner unterschreiben
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EPISODE 11 PROP 1: Uni Freiburg Immatrikulation & Semesterticket */}
        {/* ================================================================ */}
        {propId === 'uni_immatrikulation_check' && (
          <div>
            <div className="flex items-center justify-between bg-[#15241e] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#7bc99f]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#7bc99f]/40 bg-[#7bc99f]/15">
                  <GraduationCap className="w-5 h-5 text-[#8fd8b0]" strokeWidth={1.8} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8fd8b0]">
                    Albert-Ludwigs-Universität Freiburg · Service Center
                  </p>
                  <InteractiveText
                    text="Immatrikulation & Semesterticket"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                  />
                </div>
              </div>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Zurück
                </button>
              )}
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 space-y-4 bg-[#14110f]">
              <div className="rounded-xl border border-[#f5efe3]/14 bg-[#1b1815] p-4 space-y-2.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#d4a353]">
                  Vollständige Unterlagen · {playerName}
                </p>
                {[
                  'Gültiger Reisepass & Zulassungsbescheid — geprüft',
                  'Nachweis der deutschen Krankenkasse — bestätigt',
                  'Semesterbeitrag & UniCard — bereit zur Freischaltung',
                ].map((line) => (
                  <div key={line} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#7bc99f] mt-0.5 shrink-0" strokeWidth={2.2} />
                    <InteractiveText
                      text={line}
                      sceneTitle={sceneLabel}
                      onWordSelect={handleWordSelect}
                      activeExternalWordId={decodedWord?.id}
                      className="text-xs sm:text-sm text-[#f5efe3]"
                    />
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[#7bc99f]/35 bg-[#142019] p-4">
                <InteractiveText
                  text="Option Semesterticket: Freie Fahrt mit allen VAG-Straßenbahnen und Bussen in Freiburg im ganzen Semester direkt auf Ihrer UniCard."
                  sceneTitle={sceneLabel}
                  onWordSelect={handleWordSelect}
                  activeExternalWordId={decodedWord?.id}
                  className="text-xs sm:text-sm text-[#e6dccb] leading-relaxed"
                />
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => onUniEnroll?.({ activatedSemesterticket: true })}
                  className="rounded-full bg-[#f5efe3] hover:bg-[#e6c589] py-2.5 px-4 text-xs font-semibold text-[#110f0d] transition cursor-pointer"
                >
                  Studienbescheinigung + Semesterticket aktivieren
                </button>
                <button
                  type="button"
                  onClick={() => onUniEnroll?.({ activatedSemesterticket: false })}
                  className="rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 py-2.5 px-4 text-xs font-semibold text-[#e6dccb] transition cursor-pointer"
                >
                  Nur Studienbescheinigung (ohne Semesterticket)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EPISODE 11 PROP 2: German University Timetable (c.t. vs s.t.)    */}
        {/* ================================================================ */}
        {propId === 'uni_stundenplan_ct' && (
          <div>
            <div className="flex items-center justify-between bg-[#1d1914] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#d4a353]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#d4a353]/40 bg-[#d4a353]/14">
                  <CalendarDays className="w-5 h-5 text-[#e6c589]" strokeWidth={1.7} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#e6c589]">
                    Kollegiengebäude I (KG I) · Stundenplan Wintersemester
                  </p>
                  <InteractiveText
                    text="Wann beginnt Ihr Deutschkurs heute genau?"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                  />
                </div>
              </div>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Zurück
                </button>
              )}
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 space-y-4 bg-[#14110f]">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[#d4a353]/40 bg-[#1d1812] p-4 space-y-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#e6c589]">
                    Dienstag · 16. Oktober
                  </p>
                  <InteractiveText
                    text="Deutschkurs A1 · 12:00 Uhr c.t. · KG I, Raum 1015 (1. OG)"
                    sceneTitle={sceneLabel}
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-sm font-medium text-[#faf6ee]"
                  />
                </div>
                <div className="rounded-xl border border-[#f5efe3]/14 bg-[#1a1714] p-4 space-y-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9c907f]">
                    Mittwoch · 17. Oktober
                  </p>
                  <InteractiveText
                    text="Einführungsvorlesung · 14:00 Uhr s.t. · Audimax (EG)"
                    sceneTitle={sceneLabel}
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-sm font-medium text-[#c8bca8]"
                  />
                </div>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => onUniTimetable?.({ decodedCtCorrectly: true })}
                  className="rounded-full bg-[#f5efe3] hover:bg-[#e6c589] py-2.5 px-4 text-xs font-semibold text-[#110f0d] transition cursor-pointer"
                >
                  Um 12:15 Uhr im 1. Obergeschoss (Raum 1015)
                </button>
                <button
                  type="button"
                  onClick={() => onUniTimetable?.({ decodedCtCorrectly: false })}
                  className="rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 py-2.5 px-4 text-xs font-semibold text-[#e6dccb] transition cursor-pointer"
                >
                  Um 12:00 Uhr pünktlich im Erdgeschoss
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EPISODE 12 PROP 1: Café Dreisamblick Cake & Coffee Menu          */}
        {/* ================================================================ */}
        {propId === 'cafe_kuchen_karte' && (
          <div>
            <div className="flex items-center justify-between bg-[#211813] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#d4a353]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#d4a353]/40 bg-[#d4a353]/15">
                  <Coffee className="w-5 h-5 text-[#e6c589]" strokeWidth={1.7} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#e6c589]">
                    Café Dreisamblick · Hausgemachte Kuchen
                  </p>
                  <InteractiveText
                    text="Kaffee & Kuchen · Samstags-Tafel"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                  />
                </div>
              </div>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Zurück
                </button>
              )}
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 grid gap-3 sm:grid-cols-2 bg-[#14110f]">
              <div className="flex flex-col justify-between rounded-xl border border-[#d4a353]/40 bg-[#1d1712] p-4 space-y-3">
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-editorial text-lg font-medium text-[#faf6ee]">
                      Schwarzwälder Kirschtorte
                    </span>
                    <span className="font-mono text-sm font-bold text-[#e6c589]">
                      8,40 €
                    </span>
                  </div>
                  <InteractiveText
                    text="Ein Stück frische Schwarzwälder Kirschtorte (4,80 €) plus ein großer Cappuccino (3,60 €)."
                    sceneTitle={sceneLabel}
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-xs sm:text-sm text-[#e6dccb] leading-relaxed"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => onCafeOrderSelect?.({ orderId: 'kirschtorte' })}
                  className="w-full rounded-full bg-[#f5efe3] hover:bg-[#e6c589] py-2 text-xs font-semibold text-[#110f0d] transition cursor-pointer"
                >
                  Kirschtorte + Cappuccino aussuchen
                </button>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-[#f5efe3]/16 bg-[#1a1714] p-4 space-y-3">
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-editorial text-lg font-medium text-[#faf6ee]">
                      Warmer Apfelstrudel
                    </span>
                    <span className="font-mono text-sm font-bold text-[#e6c589]">
                      8,40 €
                    </span>
                  </div>
                  <InteractiveText
                    text="Warmer Apfelstrudel mit Vanillesoße (4,80 €) plus eine große Apfelschorle oder Cappuccino (3,60 €)."
                    sceneTitle={sceneLabel}
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-xs sm:text-sm text-[#c8bca8] leading-relaxed"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => onCafeOrderSelect?.({ orderId: 'apfelstrudel' })}
                  className="w-full rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 py-2 text-xs font-semibold text-[#f5efe3] transition cursor-pointer"
                >
                  Apfelstrudel + Getränk aussuchen
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EPISODE 12 PROP 2: „Zusammen oder getrennt?“ & German Tipping    */}
        {/* ================================================================ */}
        {propId === 'cafe_rechnung_split' && (
          <div>
            <div className="flex items-center justify-between bg-[#1c1713] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#7bc99f]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#7bc99f]/35 bg-[#7bc99f]/15">
                  <Receipt className="w-5 h-5 text-[#8fd8b0]" strokeWidth={1.7} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8fd8b0]">
                    Café Dreisamblick · Tischrechnung
                  </p>
                  <InteractiveText
                    text="Zusammen oder getrennt zahlen?"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                  />
                </div>
              </div>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Zurück
                </button>
              )}
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 space-y-4 bg-[#14110f]">
              <div className="rounded-xl border border-[#f5efe3]/14 bg-[#1b1815] p-4 font-mono text-xs space-y-2">
                <div className="flex justify-between text-[#c8bca8]">
                  <span>Dein Anteil (Kuchen + Getränk)</span>
                  <span className="text-[#faf6ee] font-semibold">8,40 €</span>
                </div>
                <div className="flex justify-between text-[#9c907f] border-t border-dashed border-[#f5efe3]/12 pt-2">
                  <span>Ganzer Tisch (4 Personen zusammen)</span>
                  <span>32,60 €</span>
                </div>
              </div>

              <div className="grid gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onCafeBillPay?.({
                      billChoice: 'getrennt_tip',
                      cost: 9.0,
                      label: 'Café Dreisamblick (getrennt + Trinkgeld · Stimmt so!)',
                    })
                  }
                  className="rounded-full bg-[#f5efe3] hover:bg-[#e6c589] py-2.5 px-4 text-xs font-semibold text-[#110f0d] transition cursor-pointer text-left sm:text-center"
                >
                  „Getrennt, bitte! Machen Sie 9,00 Euro — stimmt so!“ (9,00 €)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onCafeBillPay?.({
                      billChoice: 'getrennt_exact',
                      cost: 8.4,
                      label: 'Café Dreisamblick (getrennt · genau)',
                    })
                  }
                  className="rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 py-2.5 px-4 text-xs font-semibold text-[#e6dccb] transition cursor-pointer"
                >
                  „Getrennt, bitte — hier genau 8,40 Euro.“ (ohne Trinkgeld)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onCafeBillPay?.({
                      billChoice: 'zusammen_all',
                      cost: 32.6,
                      label: 'Café Dreisamblick (ganzer Tisch zusammen!)',
                    })
                  }
                  className="rounded-full border border-[#e88c7d]/30 bg-[#1e1413] hover:bg-[#2a1a18] py-2.5 px-4 text-xs font-semibold text-[#f0a092] transition cursor-pointer"
                >
                  „Zusammen, bitte!“ (32,60 € für alle vier)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EPISODE 13 PROP 1: Kleinanzeigen Ad & 5-Point Bike Safety Check  */}
        {/* ================================================================ */}
        {propId === 'kleinanzeigen_fahrrad' && (
          <div>
            <div className="flex items-center justify-between bg-[#15241c] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#7bc99f]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#7bc99f]/40 bg-[#7bc99f]/15">
                  <Bike className="w-5 h-5 text-[#8fd8b0]" strokeWidth={1.8} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8fd8b0]">
                    Freiburg Kleinanzeigen · 95 € VB
                  </p>
                  <InteractiveText
                    text="Dunkelgrünes Stadtrad · Sicherheits-Check"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                  />
                </div>
              </div>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Zurück
                </button>
              )}
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 space-y-4 bg-[#14110f]">
              <div className="rounded-xl border border-[#f5efe3]/14 bg-[#1b1815] p-4 space-y-2.5">
                {[
                  { ok: true, text: 'Bremsen (vorn & hinten): greifen stark und sicher' },
                  { ok: true, text: 'Reifen & Gangschaltung: gutes Profil, 7 Gänge laufen leicht' },
                  { ok: true, text: 'Klingel & schweres Schloss: inklusive!' },
                  { ok: false, text: 'Rücklicht hinten: leuchtet nicht (kaputt — neues Licht kostet ~10 €!)' },
                ].map((item) => (
                  <div key={item.text} className="flex items-start gap-2.5">
                    {item.ok ? (
                      <Check className="w-4 h-4 text-[#7bc99f] mt-0.5 shrink-0" strokeWidth={2.2} />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-[#e88c7d] mt-0.5 shrink-0" strokeWidth={2} />
                    )}
                    <InteractiveText
                      text={item.text}
                      sceneTitle={sceneLabel}
                      onWordSelect={handleWordSelect}
                      activeExternalWordId={decodedWord?.id}
                      className={`text-xs sm:text-sm ${item.ok ? 'text-[#f5efe3]' : 'text-[#f2b3a7] font-medium'}`}
                    />
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onBikeInspect?.({ spottedLightDefect: true })}
                className="w-full rounded-full bg-[#f5efe3] hover:bg-[#e6c589] py-2.5 px-4 text-xs font-semibold text-[#110f0d] transition cursor-pointer"
              >
                Check gemerkt (Rücklicht defekt!) → Weiter zur Probefahrt
              </button>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EPISODE 13 PROP 2: Polite „VB“ Bike Bargaining & Purchase        */}
        {/* ================================================================ */}
        {propId === 'fahrrad_verhandlung' && (
          <div>
            <div className="flex items-center justify-between bg-[#1e1a12] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#d4a353]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#d4a353]/40 bg-[#d4a353]/15">
                  <Banknote className="w-5 h-5 text-[#e6c589]" strokeWidth={1.7} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#e6c589]">
                    Stühlinger Kirchplatz · Verhandlungsbasis (95 € VB)
                  </p>
                  <InteractiveText
                    text="Höflich verhandeln oder vollen Preis zahlen?"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                  />
                </div>
              </div>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Zurück
                </button>
              )}
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 grid gap-3 sm:grid-cols-2 bg-[#14110f]">
              <div className="flex flex-col justify-between rounded-xl border border-[#7bc99f]/40 bg-[#15201a] p-4 space-y-3">
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-editorial text-lg font-medium text-[#8fd8b0]">
                      Fair verhandeln
                    </span>
                    <span className="font-mono text-base font-bold text-[#8fd8b0]">
                      80,00 € (+ 9,90 € Licht)
                    </span>
                  </div>
                  <InteractiveText
                    text="„Das Fahrrad läuft super, aber das Rücklicht ist kaputt — gehen 80 Euro inklusive Schloss?“"
                    sceneTitle={sceneLabel}
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-xs sm:text-sm text-[#e6dccb] leading-relaxed"
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onBikeBuy?.({
                      negotiated: true,
                      cost: 89.9,
                      label: 'Stadtrad (80 € VB verhandelt) + Rücklicht (9,90 €)',
                    })
                  }
                  className="w-full rounded-full bg-[#f5efe3] hover:bg-[#e6c589] py-2 text-xs font-semibold text-[#110f0d] transition cursor-pointer"
                >
                  Auf 80 € einigen & kaufen
                </button>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-[#f5efe3]/16 bg-[#1a1714] p-4 space-y-3">
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-editorial text-lg font-medium text-[#f5efe3]">
                      Vollen VB-Preis zahlen
                    </span>
                    <span className="font-mono text-base font-bold text-[#e6c589]">
                      95,00 € (+ 9,90 € Licht)
                    </span>
                  </div>
                  <InteractiveText
                    text="„Super, ich nehme es direkt für 95 Euro — hier ist das Geld!“ (ohne Rücklicht-Hinweis)"
                    sceneTitle={sceneLabel}
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-xs sm:text-sm text-[#c8bca8] leading-relaxed"
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onBikeBuy?.({
                      negotiated: false,
                      cost: 104.9,
                      label: 'Stadtrad (95 € voll gezahlt) + Rücklicht (9,90 €)',
                    })
                  }
                  className="w-full rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 py-2 text-xs font-semibold text-[#e6dccb] transition cursor-pointer"
                >
                  Direkt 95 € bezahlen
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EPISODE 14 PROP 1: § 19 BMG Wohnungsgeberbestätigung Typo Hunt   */}
        {/* ================================================================ */}
        {propId === 'wohnungsgeber_bestaetigung' && (
          <div>
            <div className="flex items-center justify-between bg-[#1d1914] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#d4a353]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#d4a353]/40 bg-[#d4a353]/15">
                  <FileText className="w-5 h-5 text-[#e6c589]" strokeWidth={1.7} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#e6c589]">
                    § 19 BMG · Wohnungsgeberbestätigung
                  </p>
                  <InteractiveText
                    text="Bitte jede Zeile vor dem Stempel genau prüfen!"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                  />
                </div>
              </div>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Zurück
                </button>
              )}
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 space-y-4 bg-[#14110f]">
              <div className="rounded-xl border border-[#f5efe3]/15 bg-[#1b1815] p-5 font-mono text-xs space-y-2.5">
                <div className="flex justify-between border-b border-dashed border-[#f5efe3]/12 pb-2">
                  <span className="text-[#9c907f]">Einziehende Person</span>
                  <span className="text-[#faf6ee] font-semibold">{playerName}</span>
                </div>
                <div className="flex justify-between border-b border-dashed border-[#f5efe3]/12 pb-2">
                  <span className="text-[#9c907f]">Einzugsdatum</span>
                  <span className="text-[#faf6ee]">01. Oktober (Tag 1)</span>
                </div>
                <div className="flex justify-between border-b border-dashed border-[#f5efe3]/12 pb-2">
                  <span className="text-[#9c907f]">Anschrift der Wohnung</span>
                  <span className="text-[#faf6ee] font-semibold">
                    Sundgauallee 36 · Zimmer 205 · 79114 Freiburg
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9c907f]">Wohnungsgeber</span>
                  <span className="text-[#faf6ee]">Studierendenwerk Freiburg · i. A. Hoffmann</span>
                </div>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => onWohnungsgeberCheck?.({ caughtRoomTypo: true })}
                  className="rounded-full bg-[#f5efe3] hover:bg-[#e6c589] py-2.5 px-4 text-xs font-semibold text-[#110f0d] transition cursor-pointer"
                >
                  „Entschuldigung — hier steht Zimmer 205 statt 204!“
                </button>
                <button
                  type="button"
                  onClick={() => onWohnungsgeberCheck?.({ caughtRoomTypo: false })}
                  className="rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 py-2.5 px-4 text-xs font-semibold text-[#e6dccb] transition cursor-pointer"
                >
                  „Alles richtig — bitte direkt stempeln!“
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EPISODE 14 PROP 2: Real German Bürgeramt Anmeldeformular         */}
        {/* ================================================================ */}
        {propId === 'anmeldeformular_prep' && (
          <div>
            <div className="flex items-center justify-between bg-[#15202b] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#7db4e8]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#7db4e8]/40 bg-[#7db4e8]/15">
                  <ClipboardCheck className="w-5 h-5 text-[#8ec0f0]" strokeWidth={1.7} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8ec0f0]">
                    Stadt Freiburg · Bürgeramt · Anmeldung einer Wohnung
                  </p>
                  <InteractiveText
                    text="Anmeldeformular sauber ausfüllen"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                  />
                </div>
              </div>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Zurück
                </button>
              )}
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 space-y-4 bg-[#14110f]">
              <div className="rounded-xl border border-[#f5efe3]/14 bg-[#1b1815] p-4 space-y-2.5 text-xs sm:text-sm">
                <InteractiveText
                  text={`Vorname & Familienname: ${playerName} · Neue Anschrift: Sundgauallee 36, Zi. 204, 79114 Freiburg · Einzugsdatum: 01.10. · Alleinige Wohnung.`}
                  sceneTitle={sceneLabel}
                  onWordSelect={handleWordSelect}
                  activeExternalWordId={decodedWord?.id}
                  className="text-[#f5efe3] leading-relaxed"
                />
                <div className="border-t border-[#f5efe3]/10 pt-2.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8ec0f0] mb-1">
                    Letztes Feld · Familienstand
                  </p>
                  <InteractiveText
                    text="Welches Kreuz passt für eine unverheiratete Studentin oder einen unverheirateten Studenten?"
                    sceneTitle={sceneLabel}
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="text-[#e6dccb]"
                  />
                </div>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => onAnmeldeformularSubmit?.({ filledCleanly: true })}
                  className="rounded-full bg-[#f5efe3] hover:bg-[#e6c589] py-2.5 px-4 text-xs font-semibold text-[#110f0d] transition cursor-pointer"
                >
                  [×] ledig (unverheiratet) → Formular fertig!
                </button>
                <button
                  type="button"
                  onClick={() => onAnmeldeformularSubmit?.({ filledCleanly: false })}
                  className="rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 py-2.5 px-4 text-xs font-semibold text-[#e6dccb] transition cursor-pointer"
                >
                  [×] verheiratet → Formular fertig!
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EPISODE 15 PROP 1: Amtliche Meldebestätigung Boss Check          */}
        {/* ================================================================ */}
        {propId === 'meldebestaetigung_check' && (
          <div>
            <div className="flex items-center justify-between bg-[#1c1812] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#d4a353]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#d4a353]/45 bg-[#d4a353]/15">
                  <Landmark className="w-5 h-5 text-[#e6c589]" strokeWidth={1.7} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#e6c589]">
                    Stadt Freiburg im Breisgau · Amtliche Meldebestätigung
                  </p>
                  <InteractiveText
                    text="Letzte Prüfung vor dem Dienstsiegel (Schalter 4)"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-[#f5efe3]"
                  />
                </div>
              </div>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Zurück
                </button>
              )}
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 space-y-4 bg-[#14110f]">
              <div className="rounded-xl border border-[#d4a353]/30 bg-[#1b1815] p-5 font-mono text-xs space-y-2.5">
                <div className="flex justify-between border-b border-dashed border-[#f5efe3]/12 pb-2">
                  <span className="text-[#9c907f]">Familien- & Vorname</span>
                  <span className="text-[#faf6ee] font-semibold">{playerName}</span>
                </div>
                <div className="flex justify-between border-b border-dashed border-[#f5efe3]/12 pb-2">
                  <span className="text-[#9c907f]">Familienstand</span>
                  <span className="text-[#faf6ee]">ledig</span>
                </div>
                <div className="flex justify-between border-b border-dashed border-[#f5efe3]/12 pb-2">
                  <span className="text-[#9c907f]">Einzugsdatum</span>
                  <span className="text-[#faf6ee]">01.10. · Alleinige Wohnung</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9c907f]">Gemeldete Anschrift</span>
                  <span className="text-[#faf6ee] font-semibold">
                    Sundgauallee 63 · Zi. 204 · 79114 Freiburg
                  </span>
                </div>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => onMeldebestaetigungCheck?.({ caughtStreetSwap: true })}
                  className="rounded-full bg-[#f5efe3] hover:bg-[#e6c589] py-2.5 px-4 text-xs font-semibold text-[#110f0d] transition cursor-pointer"
                >
                  „Halt — Sundgauallee 36, nicht 63!“
                </button>
                <button
                  type="button"
                  onClick={() => onMeldebestaetigungCheck?.({ caughtStreetSwap: false })}
                  className="rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 py-2.5 px-4 text-xs font-semibold text-[#e6dccb] transition cursor-pointer"
                >
                  „Alles stimmt — bitte stempeln!“
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EPISODE 15 PROP 2: Live DB Departure Board + Gleiswechsel        */}
        {/* ================================================================ */}
        {propId === 'db_gleiswechsel_tafel' && (
          <div>
            <div className="flex items-center justify-between bg-[#0f2347] px-6 py-5 text-[#f5efe3] border-b-[3px] border-[#f5cf5b]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#f5cf5b]/45 bg-[#f5cf5b]/15">
                  <TrainFront className="w-5 h-5 text-[#f5cf5b]" strokeWidth={1.8} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#f5cf5b]">
                    DB · Freiburg (Breisgau) Hbf · Abfahrt
                  </p>
                  <InteractiveText
                    text="Achtung, Gleiswechsel! Welches Gleis fährt nach Titisee?"
                    sceneTitle={sceneLabel}
                    disableGenderColors
                    onWordSelect={handleWordSelect}
                    activeExternalWordId={decodedWord?.id}
                    className="font-editorial text-lg sm:text-xl font-medium text-[#faf6ee]"
                  />
                </div>
              </div>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-full border border-[#f5efe3]/20 bg-white/6 hover:bg-white/12 px-3 py-1 text-xs font-medium text-[#f5efe3] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Zurück
                </button>
              )}
            </div>

            {decodedWord && (
              <div className="border-b border-[#f5efe3]/10 bg-[#120f0d] px-6 py-4">
                <PocketDictionaryCard
                  entry={decodedWord}
                  sceneTitle={sceneLabel}
                  onClose={() => setDecodedWord(null)}
                />
              </div>
            )}

            <div className="p-6 space-y-4 bg-[#0b162c]">
              <div className="space-y-2 font-mono text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#f5cf5b]/55 bg-[#15284c] p-3.5">
                  <div>
                    <span className="text-[#f5cf5b] font-bold mr-2">10:25 · S1</span>
                    <span className="text-[#faf6ee] font-semibold">Titisee-Neustadt · Schwarzwald</span>
                    <p className="text-[11px] text-[#f5cf5b] mt-1">
                      +++ GLEISWECHSEL: Heute von Gleis 5 (statt Gleis 7)! +++
                    </p>
                  </div>
                  <span className="rounded-md bg-[#f5cf5b] px-2.5 py-1 text-xs font-bold text-[#0b162c]">
                    Gleis 5
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/12 bg-[#10203d] p-3.5">
                  <div>
                    <span className="text-[#9cb6df] font-bold mr-2">10:28 · RE 7</span>
                    <span className="text-[#d6e4fa]">Basel Bad Bf · Schweiz</span>
                  </div>
                  <span className="rounded-md border border-white/20 px-2.5 py-1 text-xs text-[#d6e4fa]">
                    Gleis 7
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/12 bg-[#10203d] p-3.5">
                  <div>
                    <span className="text-[#9cb6df] font-bold mr-2">10:34 · ICE 204</span>
                    <span className="text-[#d6e4fa]">Karlsruhe · Frankfurt · Hamburg</span>
                  </div>
                  <span className="rounded-md border border-white/20 px-2.5 py-1 text-xs text-[#d6e4fa]">
                    Gleis 3
                  </span>
                </div>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => onGleiswechselSelect?.({ caughtGleiswechsel: true })}
                  className="rounded-full bg-[#f5cf5b] hover:bg-[#ffe184] py-2.5 px-4 text-xs font-semibold text-[#0b162c] transition cursor-pointer"
                >
                  Schnell zu Gleis 5 (S1 nach Titisee!)
                </button>
                <button
                  type="button"
                  onClick={() => onGleiswechselSelect?.({ caughtGleiswechsel: false })}
                  className="rounded-full border border-white/20 bg-white/8 hover:bg-white/14 py-2.5 px-4 text-xs font-semibold text-[#e6effc] transition cursor-pointer"
                >
                  Auf Gleis 7 bleiben
                </button>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
